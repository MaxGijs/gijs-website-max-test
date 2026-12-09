import "server-only";

// Een of twee afspraken vastleggen: eerst in de planner-database (die weigert overlap), dan in de
// Google Agenda van de adviseur en in Teamleader. Alleen als alles gelukt is, staat de afspraak op
// "bevestigd" en krijgt de klant een definitieve bevestiging. Anders: status "mislukt", een
// herstel-taak, en de cron probeert het later opnieuw (app/api/planner/cron/route.ts).
//
// Google Agenda en Teamleader zijn nog niet gekoppeld (toegang volgt in fase 1). Zolang
// PLANNER_TESTMODUS=1 staat, telt "niet gekoppeld" als verwerkt en staat dat in het logboek.
// Zonder testmodus telt "niet gekoppeld" als mislukt: dan krijgt niemand een onterechte bevestiging.

import { randomUUID } from "node:crypto";
import { db, log, maakTaak } from "./opslag";
import { naarMoment } from "./tijd";
import { BEZET_MINUTEN } from "./regels";
import type { Punt } from "./geo";

export type NieuweAfspraak = { adviseurId: string; dag: string; start: number; punt: Punt; plaats: string; woningdossierId: string };

const testmodus = () => process.env.PLANNER_TESTMODUS === "1";

type Stap = { ok: boolean; melding: string };

async function zetInGoogleAgenda(afspraakId: string): Promise<Stap> {
  // TODO fase 1: Google Calendar API (events.insert) met de agenda van de adviseur.
  void afspraakId;
  return testmodus() ? { ok: true, melding: "Google Agenda nog niet gekoppeld (testmodus)" } : { ok: false, melding: "Google Agenda nog niet gekoppeld" };
}

async function zetInTeamleader(afspraakId: string): Promise<Stap> {
  // TODO fase 1: Teamleader Focus API (contact, afspraak, taak).
  void afspraakId;
  return testmodus() ? { ok: true, melding: "Teamleader nog niet gekoppeld (testmodus)" } : { ok: false, melding: "Teamleader nog niet gekoppeld" };
}

/** Rond een afspraak af die al in de database staat (ook gebruikt bij opnieuw proberen). */
export async function verwerk(afspraakId: string): Promise<boolean> {
  const { data: a } = await db().from("planner_afspraak").select("id, agenda_verwerkt, teamleader_verwerkt, woningdossier_id").eq("id", afspraakId).single();
  if (!a) return false;
  const agenda = a.agenda_verwerkt ? { ok: true, melding: "al verwerkt" } : await zetInGoogleAgenda(afspraakId);
  const teamleader = a.teamleader_verwerkt ? { ok: true, melding: "al verwerkt" } : await zetInTeamleader(afspraakId);
  const ok = agenda.ok && teamleader.ok;
  await db().from("planner_afspraak").update({ agenda_verwerkt: agenda.ok, teamleader_verwerkt: teamleader.ok, status: ok ? "bevestigd" : "mislukt" }).eq("id", afspraakId);
  await log(ok ? "afspraak bevestigd" : "afspraak niet volledig verwerkt", a.woningdossier_id, { afspraakId, agenda, teamleader });
  return ok;
}

/**
 * Legt één afspraak, of twee gekoppelde afspraken, vast. Geeft per afspraak terug of die
 * definitief is. Lukt het vastleggen in de database niet (bijvoorbeeld omdat iemand via een andere
 * website net hetzelfde moment boekte), dan wordt er niets vastgelegd: "bezet".
 */
export async function legVast(afspraken: NieuweAfspraak[]): Promise<{ resultaat: "bevestigd" | "mislukt" | "bezet"; ids: string[] }> {
  const koppelId = afspraken.length > 1 ? randomUUID() : null;
  const rijen = afspraken.map(a => {
    const start = naarMoment(a.dag, a.start);
    return {
      id: randomUUID(), adviseur_id: a.adviseurId, start_tijd: start.toISOString(),
      eind_tijd: new Date(start.getTime() + BEZET_MINUTEN * 60e3).toISOString(),
      plaats: a.plaats, lat: a.punt.lat, lon: a.punt.lon, bron: "gijs", woningdossier_id: a.woningdossierId,
      koppel_id: koppelId, status: "verwerking",
    };
  });
  // Eén insert voor beide rijen: de database legt ze samen vast of geen van beide.
  const { error } = await db().from("planner_afspraak").insert(rijen);
  if (error) {
    await log("boeking geweigerd", afspraken[0]?.woningdossierId ?? null, { reden: error.code === "23P01" ? "moment intussen bezet" : error.message });
    return { resultaat: "bezet", ids: [] };
  }
  const uitkomsten = await Promise.all(rijen.map(r => verwerk(r.id)));
  if (uitkomsten.every(Boolean)) return { resultaat: "bevestigd", ids: rijen.map(r => r.id) };
  for (const a of afspraken) {
    await maakTaak("herstel", a.woningdossierId, "Boeking niet volledig verwerkt (zie logboek). Geen bevestiging verstuurd; GIJS probeert het automatisch opnieuw. Melding aan adviseur en taakeigenaar.");
  }
  return { resultaat: "mislukt", ids: rijen.map(r => r.id) };
}
