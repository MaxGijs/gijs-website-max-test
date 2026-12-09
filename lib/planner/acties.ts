"use server";
import "server-only";

// Server Actions die de woningscan aanroept na een energiescan-aanvraag. Volgt de flow uit
// paragraaf 2.2 van het plan van aanpak:
//   aanvraag passend? -> welke planroute? -> vrije momenten / beschikbaarheid + wachten
//   -> controle vlak voor het boeken -> vastleggen -> pas dan een definitieve bevestiging.
// De klant ziet nooit of hij intern wel, niet of twijfelachtig gekwalificeerd is.

import { readScan, UUID } from "@/lib/scan-session";
import { magDoorgaan } from "@/lib/rate-limit";
import { kwalificeer } from "./kwalificatie";
import { coordinaten, db, laadAdviseurs, laadAfspraken, log, maakTaak } from "./opslag";
import { reistijden } from "./reistijd";
import { vrijeMomenten, momentPastNog, isDichtbij, type Moment } from "./plannen";
import { legVast } from "./vastleggen";
import { koppelAlles } from "./koppelen";
import { dagNaam, klok, lokaal } from "./tijd";
import { REGELS, type Dagdeel } from "./regels";
import type { PlanAntwoord } from "./typen";

const aan = () => process.env.NEXT_PUBLIC_PLANNER_AAN === "1";
const label = (m: Moment) => `${dagNaam(m.dag)} om ${klok(m.start)}`;

/** Haalt de aanvraag op en controleert dat er echt een energiescan-aanvraag voor dit dossier is. */
async function aanvraag(ruweSessie: string) {
  const s = readScan(ruweSessie);
  if (!s || !UUID.test(s.dossierId) || !s.scanAfgerond) return null;
  const { data } = await db().from("energiescanaanvraag").select("id").eq("woningdossier_id", s.dossierId).limit(1);
  return data?.length ? s : null;
}

async function neutraal(dossierId: string, omschrijving: string): Promise<PlanAntwoord> {
  await maakTaak("opvolgen", dossierId, omschrijving);
  await log("neutrale melding + interne opvolgtaak", dossierId, { omschrijving });
  return { soort: "neutraal" };
}

async function zoekMomenten(dossierId: string, postcode: string, huisnummer: string, opnieuw = false): Promise<PlanAntwoord> {
  const plek = await coordinaten(postcode, huisnummer);
  if (!plek) return neutraal(dossierId, "Adres kon niet op de kaart worden gevonden; handmatig plannen.");
  const adviseurs = await laadAdviseurs();
  if (!adviseurs.length) return neutraal(dossierId, "Geen actieve adviseur in de planner.");
  const afspraken = await laadAfspraken();
  const { reistijd, bron } = await reistijden([plek], [...adviseurs.map(a => a.vertrek), ...afspraken.map(a => a.punt)]);
  const momenten = vrijeMomenten(adviseurs, afspraken, plek, lokaal(new Date()).dag, reistijd);
  const route = adviseurs.some(a => isDichtbij(a, plek, reistijd)) ? "dichtbij" : "verder weg";
  await log("momenten gezocht", dossierId, { route, aantal: momenten.length, reistijden: bron, plaats: plek.plaats });
  if (momenten.length) return { soort: "momenten", momenten: momenten.map(m => ({ ...m, label: label(m) })), opnieuw };
  return { soort: "beschikbaarheid" };
}

async function eerdereUitkomst(dossierId: string): Promise<PlanAntwoord | null> {
  const { data: afspraak } = await db().from("planner_afspraak").select("start_tijd, status").eq("woningdossier_id", dossierId).neq("status", "geannuleerd").limit(1);
  if (afspraak?.length) {
    const l = lokaal(new Date(afspraak[0].start_tijd));
    return afspraak[0].status === "bevestigd" ? { soort: "bevestigd", label: `${dagNaam(l.dag)} om ${klok(l.minuten)}` } : { soort: "verwerking" };
  }
  const { data: wacht } = await db().from("planner_wachtrij").select("status").eq("woningdossier_id", dossierId).eq("status", "wacht").limit(1);
  if (wacht?.length) return { soort: "wacht" };
  const { data: taak } = await db().from("planner_taak").select("id").eq("woningdossier_id", dossierId).eq("soort", "opvolgen").limit(1);
  if (taak?.length) return { soort: "neutraal" };
  return null;
}

/** Stap na het versturen van de aanvraag: kwalificeren en de juiste planroute kiezen. */
export async function planOpties(ruweSessie: string): Promise<PlanAntwoord> {
  if (!aan()) return { soort: "uit" };
  if (!(await magDoorgaan("planner", 20))) return { soort: "neutraal" };
  const s = await aanvraag(ruweSessie);
  if (!s) return { soort: "uit" };
  try {
    // Al eerder door de planner gegaan (bijvoorbeeld na het herladen van de pagina)? Dan niets dubbel doen.
    const eerder = await eerdereUitkomst(s.dossierId);
    if (eerder) return eerder;
    const k = kwalificeer({ bouwjaar: s.bouwjaar, gekozenMaatregelen: s.measures, bestaandeMaatregelen: s.bestaandeMaatregelen, wensen: s.wishes, wensenOnbekend: s.wensenOnbekend });
    await log("kwalificatie", s.dossierId, { uitkomst: k.uitkomst });
    if (k.uitkomst !== "passend") return neutraal(s.dossierId, `${k.uitkomst === "twijfel" ? "Twijfel" : "Niet gekwalificeerd"}: ${k.reden} Nabellen.`);
    return zoekMomenten(s.dossierId, s.postcode, s.huisnummer);
  } catch (e) {
    console.error("[planner] planOpties:", e);
    return { soort: "uit" };
  }
}

/** De klant kiest een moment. GIJS controleert opnieuw en legt pas dan vast. */
export async function boekMoment(ruweSessie: string, keuze: { adviseurId: string; dag: string; start: number }): Promise<PlanAntwoord> {
  if (!aan()) return { soort: "uit" };
  if (!(await magDoorgaan("planner-boek", 10))) return { soort: "neutraal" };
  const s = await aanvraag(ruweSessie);
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(keuze.dag) || !Number.isInteger(keuze.start)) return { soort: "uit" };
  try {
    const plek = await coordinaten(s.postcode, s.huisnummer);
    const adviseur = (await laadAdviseurs()).find(a => a.id === keuze.adviseurId);
    if (!plek || !adviseur) return neutraal(s.dossierId, "Boeking kon niet worden gecontroleerd; handmatig plannen.");
    const afspraken = await laadAfspraken();
    const { reistijd } = await reistijden([plek], [adviseur.vertrek, ...afspraken.map(a => a.punt)]);
    if (!momentPastNog(adviseur, afspraken, keuze, plek, reistijd)) {
      await log("moment niet meer vrij bij hercontrole", s.dossierId);
      return zoekMomenten(s.dossierId, s.postcode, s.huisnummer, true);
    }
    const uit = await legVast([{ ...keuze, punt: plek, plaats: plek.plaats, woningdossierId: s.dossierId }]);
    if (uit.resultaat === "bezet") return zoekMomenten(s.dossierId, s.postcode, s.huisnummer, true);
    if (uit.resultaat === "mislukt") return { soort: "verwerking" };
    return { soort: "bevestigd", label: label(keuze) };
  } catch (e) {
    console.error("[planner] boekMoment:", e);
    return { soort: "verwerking" };
  }
}

/** Geen van de getoonde momenten past de klant. */
export async function geenMomentPast(ruweSessie: string): Promise<PlanAntwoord> {
  if (!aan()) return { soort: "uit" };
  const s = await aanvraag(ruweSessie);
  if (!s) return { soort: "uit" };
  return neutraal(s.dossierId, "Klant koos geen van de getoonde momenten. Bellen om een moment af te spreken.");
}

/** Verre regio: de klant geeft beschikbaarheid en akkoord voor automatisch boeken. */
export async function geefBeschikbaarheid(ruweSessie: string, dagen: number[], dagdelen: Dagdeel[], akkoord: boolean): Promise<PlanAntwoord> {
  if (!aan()) return { soort: "uit" };
  if (!(await magDoorgaan("planner-wacht", 5))) return { soort: "neutraal" };
  const s = await aanvraag(ruweSessie);
  const geldigeDagen = [...new Set(dagen)].filter(d => Number.isInteger(d) && d >= 1 && d <= 5);
  const geldigeDelen = [...new Set(dagdelen)].filter((d): d is Dagdeel => d === "ochtend" || d === "middag");
  if (!s || !akkoord || !geldigeDagen.length || !geldigeDelen.length) return { soort: "uit" };
  try {
    const plek = await coordinaten(s.postcode, s.huisnummer);
    if (!plek) return neutraal(s.dossierId, "Adres kon niet op de kaart worden gevonden; handmatig plannen.");
    const verloopt = new Date(); verloopt.setMonth(verloopt.getMonth() + REGELS.wachtMaanden);
    const { error } = await db().from("planner_wachtrij").insert({
      woningdossier_id: s.dossierId, plaats: plek.plaats, lat: plek.lat, lon: plek.lon,
      dagen: geldigeDagen, dagdelen: geldigeDelen, akkoord_op: new Date().toISOString(), verloopt_op: verloopt.toISOString(),
    });
    if (error) throw new Error(error.message);
    await maakTaak("wachtend", s.dossierId, `Verre aanvraag (${plek.plaats}) wacht op een tweede scan in de buurt, uiterlijk tot ${verloopt.toLocaleDateString("nl-NL")}.`);
    await log("aanvraag in wacht", s.dossierId, { dagen: geldigeDagen, dagdelen: geldigeDelen });
    const gekoppeld = await koppelAlles();
    const eigen = gekoppeld.find(g => g.woningdossierId === s.dossierId);
    return eigen ? { soort: "bevestigd", label: eigen.label } : { soort: "wacht" };
  } catch (e) {
    console.error("[planner] geefBeschikbaarheid:", e);
    return neutraal(s.dossierId, "Beschikbaarheid kon niet worden opgeslagen; handmatig opvolgen.");
  }
}
