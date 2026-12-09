import "server-only";

// Wachtende verre aanvragen automatisch koppelen tot een dag met twee scans, en verlopen aanvragen
// (na 3 maanden) doorzetten naar een medewerker. Draait na elke nieuwe wachtende aanvraag en
// periodiek via de cron.

import { db, laadAdviseurs, laadAfspraken, log, maakTaak } from "./opslag";
import { reistijden } from "./reistijd";
import { zoekKoppeling, type Wachtende } from "./plannen";
import { legVast } from "./vastleggen";
import { lokaal, dagNaam, klok } from "./tijd";
import type { Dagdeel } from "./regels";

type WachtRij = { id: string; woningdossier_id: string; plaats: string; lat: number; lon: number; dagen: number[]; dagdelen: Dagdeel[]; verloopt_op: string };

export type Gekoppeld = { woningdossierId: string; dag: string; start: number; label: string };

export async function verwerkVerlopen(): Promise<number> {
  const { data } = await db().from("planner_wachtrij").select("id, woningdossier_id, plaats").eq("status", "wacht").lt("verloopt_op", new Date().toISOString());
  for (const r of data ?? []) {
    await db().from("planner_wachtrij").update({ status: "verlopen" }).eq("id", r.id);
    await maakTaak("beslissen", r.woningdossier_id, `Verre aanvraag (${r.plaats}) heeft na 3 maanden geen tweede scan gevonden. Medewerker beslist over het vervolg.`);
    await log("wachtende aanvraag verlopen", r.woningdossier_id);
  }
  return data?.length ?? 0;
}

/** Zoekt paren en boekt ze. Geeft de gekoppelde aanvragen terug. */
export async function koppelAlles(): Promise<Gekoppeld[]> {
  const { data } = await db().from("planner_wachtrij").select("id, woningdossier_id, plaats, lat, lon, dagen, dagdelen, verloopt_op")
    .eq("status", "wacht").gte("verloopt_op", new Date().toISOString()).order("created_at");
  const rijen = (data ?? []) as WachtRij[];
  if (rijen.length < 2) return [];

  const adviseurs = await laadAdviseurs();
  let afspraken = await laadAfspraken();
  const punten = rijen.map(r => ({ lat: r.lat, lon: r.lon }));
  const { reistijd } = await reistijden(punten, [...punten, ...adviseurs.map(a => a.vertrek), ...afspraken.map(a => a.punt)]);
  const vandaag = lokaal(new Date()).dag;
  const gekoppeld: Gekoppeld[] = [];
  const bezet = new Set<string>();

  for (let i = 0; i < rijen.length; i++) {
    for (let j = i + 1; j < rijen.length; j++) {
      const x = rijen[i], y = rijen[j];
      if (bezet.has(x.id) || bezet.has(y.id)) continue;
      const w = (r: WachtRij): Wachtende => ({ id: r.id, punt: { lat: r.lat, lon: r.lon }, dagen: r.dagen, dagdelen: r.dagdelen });
      const k = zoekKoppeling(w(x), w(y), adviseurs, afspraken, vandaag, reistijd);
      if (!k) continue;
      const eerste = k.eerste.id === x.id ? x : y, tweede = eerste === x ? y : x;
      // Vlak voor het boeken legt de database de controle op overlap nog een keer af (legVast).
      const uit = await legVast([
        { adviseurId: k.adviseurId, dag: k.dag, start: k.eerste.start, punt: { lat: eerste.lat, lon: eerste.lon }, plaats: eerste.plaats, woningdossierId: eerste.woningdossier_id },
        { adviseurId: k.adviseurId, dag: k.dag, start: k.tweede.start, punt: { lat: tweede.lat, lon: tweede.lon }, plaats: tweede.plaats, woningdossierId: tweede.woningdossier_id },
      ]);
      if (uit.resultaat === "bezet") { afspraken = await laadAfspraken(); continue; }
      await db().from("planner_wachtrij").update({ status: "gekoppeld" }).in("id", [x.id, y.id]);
      bezet.add(x.id); bezet.add(y.id);
      await db().from("planner_taak").update({ afgehandeld_op: new Date().toISOString() })
        .eq("soort", "wachtend").is("afgehandeld_op", null).in("woningdossier_id", [x.woningdossier_id, y.woningdossier_id]);
      await log("twee verre aanvragen gekoppeld", null, { dag: k.dag, adviseurId: k.adviseurId, resultaat: uit.resultaat });
      for (const [r, start] of [[eerste, k.eerste.start], [tweede, k.tweede.start]] as const) {
        const label = `${dagNaam(k.dag)} om ${klok(start)}`;
        gekoppeld.push({ woningdossierId: r.woningdossier_id, dag: k.dag, start, label });
        if (uit.resultaat === "bevestigd") {
          // Klantberichten worden pas gekoppeld na akkoord van Thom; tot die tijd stuurt een medewerker de bevestiging.
          await maakTaak("bevestiging_sturen", r.woningdossier_id, `Gekoppelde scan geboekt op ${label} (${r.plaats}). Definitieve bevestiging naar de klant sturen.`);
        }
      }
      afspraken = await laadAfspraken();
    }
  }
  return gekoppeld;
}
