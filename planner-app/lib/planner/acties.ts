"use server";
import "server-only";

// Server Actions van de GIJS-app. Volgt de flow uit paragraaf 2.2 van het plan van aanpak:
//   aanvraag -> passend? -> welke planroute? -> vrije momenten / beschikbaarheid + wachten
//   -> controle vlak voor het boeken -> vastleggen -> pas dan een definitieve bevestiging.
// De klant ziet nooit of hij intern wel, niet of twijfelachtig gekwalificeerd is.
// Elke vervolgstap vraagt de geheime sleutel van de aanvraag: alleen de browser die de aanvraag
// deed, kan er een afspraak bij boeken.

import { magDoorgaan } from "@/lib/rate-limit";
import { MAATREGEL_IDS, leesBron } from "@/lib/maatregelen";
import { kwalificeer } from "./kwalificatie";
import { zoekAdressen, bagGegevens, geldigePostcode, normaliseerPostcode } from "./adres";
import { db, laadAdviseurs, laadAfspraken, log, maakTaak } from "./opslag";
import { reistijden } from "./reistijd";
import { vrijeMomenten, momentPastNog, isDichtbij, type Moment } from "./plannen";
import { legVast } from "./vastleggen";
import { koppelAlles } from "./koppelen";
import { dagNaam, klok, lokaal } from "./tijd";
import { REGELS, type Dagdeel } from "./regels";
import type { AanvraagAntwoord, AanvraagInvoer, AdresAntwoord, PlanAntwoord, Toegang } from "./typen";

const label = (m: Moment) => `${dagNaam(m.dag)} om ${klok(m.start)}`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FOUT: PlanAntwoord = { soort: "fout", melding: "Er ging iets mis. Probeer het opnieuw of bel ons." };

type Aanvraag = { id: string; plaats: string; lat: number; lon: number };

/** De aanvraag bij deze toegang, of null als id en sleutel niet kloppen. */
async function aanvraag(t: Toegang): Promise<Aanvraag | null> {
  if (!UUID.test(t?.id ?? "") || !UUID.test(t?.sleutel ?? "")) return null;
  const { data } = await db().from("planner_aanvraag").select("id, plaats, lat, lon").eq("id", t.id).eq("sleutel", t.sleutel).maybeSingle();
  return data && data.lat !== null && data.lon !== null ? (data as Aanvraag) : null;
}

async function neutraal(aanvraagId: string, omschrijving: string): Promise<PlanAntwoord> {
  await maakTaak("opvolgen", aanvraagId, omschrijving);
  await log("neutrale melding + interne opvolgtaak", aanvraagId, { omschrijving });
  return { soort: "neutraal" };
}

async function zoekMomenten(a: Aanvraag, opnieuw = false): Promise<PlanAntwoord> {
  const plek = { lat: a.lat, lon: a.lon };
  const adviseurs = await laadAdviseurs();
  if (!adviseurs.length) return neutraal(a.id, "Geen actieve adviseur in de planner.");
  const afspraken = await laadAfspraken();
  const { reistijd, bron } = await reistijden([plek], [...adviseurs.map(x => x.vertrek), ...afspraken.map(x => x.punt)]);
  const momenten = vrijeMomenten(adviseurs, afspraken, plek, lokaal(new Date()).dag, reistijd);
  const route = adviseurs.some(x => isDichtbij(x, plek, reistijd)) ? "dichtbij" : "verder weg";
  await log("momenten gezocht", a.id, { route, aantal: momenten.length, reistijden: bron, plaats: a.plaats });
  if (momenten.length) return { soort: "momenten", momenten: momenten.map(m => ({ ...m, label: label(m) })), opnieuw };
  return { soort: "beschikbaarheid" };
}

// ── Stap 1: adres ───────────────────────────────────────────────────────────────────────────────

export async function zoekAdres(postcode: string, huisnummer: string): Promise<AdresAntwoord> {
  if (!(await magDoorgaan("adres", 30))) return { status: "te-vaak" };
  const adressen = await zoekAdressen(String(postcode ?? ""), String(huisnummer ?? ""));
  if (adressen === null) return { status: "onbereikbaar" };
  if (!adressen.length) return { status: "niet-gevonden" };
  return { status: "gevonden", opties: adressen.map(a => ({ id: a.id, label: `${a.straat} ${a.huisnummer}, ${a.postcode.replace(/^(\d{4})/, "$1 ")} ${a.plaats}`, postcode: a.postcode, huisnummer: a.huisnummer })) };
}

// ── Stap 2: aanvraag versturen en direct plannen ────────────────────────────────────────────────

const tekst = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const geldigeEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function telefoon(t: string): string | null {
  const s = t.replace(/[\s\-().]/g, "");
  return /^(\+|00)?\d{10,13}$/.test(s) ? s : null;
}

export async function verstuurAanvraag(invoer: AanvraagInvoer): Promise<AanvraagAntwoord> {
  if (!(await magDoorgaan("aanvraag", 5))) return { toegang: null, antwoord: { soort: "fout", melding: "Je hebt al een paar aanvragen gedaan. Probeer het later opnieuw." } };
  const voornaam = tekst(invoer?.voornaam, 80), achternaam = tekst(invoer?.achternaam, 120), email = tekst(invoer?.email, 200).toLowerCase();
  const tel = telefoon(tekst(invoer?.telefoon, 40));
  const bestaand = [...new Set((invoer?.bestaand ?? []).filter(m => MAATREGEL_IDS.includes(m)))];
  const gewenst = [...new Set((invoer?.gewenst ?? []).filter(m => MAATREGEL_IDS.includes(m)))];
  if (!voornaam || !achternaam || !geldigeEmail(email) || !tel || invoer?.akkoordPrivacy !== true || !geldigePostcode(String(invoer?.postcode ?? ""))) {
    return { toegang: null, antwoord: { soort: "fout", melding: "Niet alle gegevens zijn goed ingevuld." } };
  }
  // Het adres opnieuw opzoeken op de server: coördinaten en plaats komen nooit uit de browser.
  const adressen = await zoekAdressen(invoer.postcode, invoer.huisnummer);
  const adres = adressen?.find(a => a.id === invoer.adresId) ?? (adressen?.length === 1 ? adressen[0] : undefined);
  if (!adres) return { toegang: null, antwoord: { soort: "fout", melding: "We konden je adres niet vinden. Controleer postcode en huisnummer." } };

  try {
    const bag = await bagGegevens(adres.id);
    const k = bag.woonfunctie === false
      ? { uitkomst: "twijfel" as const, reden: "Volgens de BAG geen woonfunctie." }
      : kwalificeer({ bouwjaar: bag.bouwjaar ? String(bag.bouwjaar) : "", gekozenMaatregelen: gewenst, bestaandeMaatregelen: bestaand, wensen: [], wensenOnbekend: invoer.wensenOnbekend === true });

    // Al een lopende afspraak of wachtende aanvraag op dit adres? Dan niet dubbel plannen.
    const { data: eerder } = await db().from("planner_aanvraag").select("id, planner_afspraak(status, start_tijd), planner_wachtrij(status)")
      .eq("postcode", normaliseerPostcode(adres.postcode)).eq("huisnummer", adres.huisnummer);
    const lopend = (eerder ?? []).some(r =>
      (r.planner_afspraak as { status: string; start_tijd: string }[]).some(x => x.status !== "geannuleerd" && new Date(x.start_tijd) > new Date())
      || (r.planner_wachtrij as { status: string }[]).some(x => x.status === "wacht"));

    const { data: rij, error } = await db().from("planner_aanvraag").insert({
      bron: leesBron(invoer.bron), voornaam, achternaam, email, telefoon: tel,
      straat: adres.straat, huisnummer: adres.huisnummer, postcode: normaliseerPostcode(adres.postcode), plaats: adres.plaats,
      lat: adres.lat, lon: adres.lon, bouwjaar: bag.bouwjaar,
      bestaande_maatregelen: bestaand, gewenste_maatregelen: gewenst, wensen_onbekend: invoer.wensenOnbekend === true,
      opmerking: tekst(invoer.opmerking, 1000) || null, akkoord_privacy_op: new Date().toISOString(),
      kwalificatie: k.uitkomst, kwalificatie_reden: k.reden,
    }).select("id, sleutel, plaats, lat, lon").single();
    if (error || !rij) throw new Error(error?.message ?? "geen rij");
    const toegang = { id: rij.id as string, sleutel: rij.sleutel as string };
    await log("aanvraag ontvangen", rij.id, { bron: leesBron(invoer.bron), kwalificatie: k.uitkomst, plaats: adres.plaats });

    if (lopend) return { toegang, antwoord: await neutraal(rij.id, "Er loopt al een afspraak of wachtende aanvraag op dit adres. Controleren en zo nodig contact opnemen.") };
    if (k.uitkomst !== "passend") return { toegang, antwoord: await neutraal(rij.id, `${k.uitkomst === "twijfel" ? "Twijfel" : "Niet gekwalificeerd"}: ${k.reden} Nabellen.`) };
    return { toegang, antwoord: await zoekMomenten(rij as Aanvraag) };
  } catch (e) {
    console.error("[planner] verstuurAanvraag:", e);
    return { toegang: null, antwoord: FOUT };
  }
}

// ── Stap 3: moment kiezen of beschikbaarheid doorgeven ──────────────────────────────────────────

/** De klant kiest een moment. GIJS controleert opnieuw en legt pas dan vast. */
export async function boekMoment(t: Toegang, keuze: { adviseurId: string; dag: string; start: number }): Promise<PlanAntwoord> {
  if (!(await magDoorgaan("boek", 10))) return FOUT;
  const a = await aanvraag(t);
  if (!a || !UUID.test(keuze?.adviseurId ?? "") || !/^\d{4}-\d{2}-\d{2}$/.test(keuze?.dag ?? "") || !Number.isInteger(keuze?.start)) return FOUT;
  try {
    const { data: al } = await db().from("planner_afspraak").select("start_tijd, status").eq("aanvraag_id", a.id).neq("status", "geannuleerd").limit(1);
    if (al?.length) {
      const l = lokaal(new Date(al[0].start_tijd));
      return al[0].status === "bevestigd" ? { soort: "bevestigd", label: `${dagNaam(l.dag)} om ${klok(l.minuten)}` } : { soort: "verwerking" };
    }
    const plek = { lat: a.lat, lon: a.lon };
    const adviseur = (await laadAdviseurs()).find(x => x.id === keuze.adviseurId);
    if (!adviseur) return neutraal(a.id, "Gekozen adviseur niet gevonden; handmatig plannen.");
    const afspraken = await laadAfspraken();
    const { reistijd } = await reistijden([plek], [adviseur.vertrek, ...afspraken.map(x => x.punt)]);
    if (!momentPastNog(adviseur, afspraken, keuze, plek, reistijd)) {
      await log("moment niet meer vrij bij hercontrole", a.id);
      return zoekMomenten(a, true);
    }
    const uit = await legVast([{ ...keuze, punt: plek, plaats: a.plaats, aanvraagId: a.id }]);
    if (uit.resultaat === "bezet") return zoekMomenten(a, true);
    if (uit.resultaat === "mislukt") return { soort: "verwerking" };
    return { soort: "bevestigd", label: label(keuze) };
  } catch (e) {
    console.error("[planner] boekMoment:", e);
    return { soort: "verwerking" };
  }
}

/** Geen van de getoonde momenten past de klant. */
export async function geenMomentPast(t: Toegang): Promise<PlanAntwoord> {
  const a = await aanvraag(t);
  if (!a) return FOUT;
  return neutraal(a.id, "Klant koos geen van de getoonde momenten. Bellen om een moment af te spreken.");
}

/** Verre regio: de klant geeft beschikbaarheid en akkoord voor automatisch boeken. */
export async function geefBeschikbaarheid(t: Toegang, dagen: number[], dagdelen: Dagdeel[], akkoord: boolean): Promise<PlanAntwoord> {
  if (!(await magDoorgaan("wacht", 5))) return FOUT;
  const a = await aanvraag(t);
  const geldigeDagen = [...new Set(dagen ?? [])].filter(d => Number.isInteger(d) && d >= 1 && d <= 5);
  const geldigeDelen = [...new Set(dagdelen ?? [])].filter((d): d is Dagdeel => d === "ochtend" || d === "middag");
  if (!a || akkoord !== true || !geldigeDagen.length || !geldigeDelen.length) return FOUT;
  try {
    const { data: al } = await db().from("planner_wachtrij").select("id").eq("aanvraag_id", a.id).eq("status", "wacht").limit(1);
    if (al?.length) return { soort: "wacht" };
    const verloopt = new Date(); verloopt.setMonth(verloopt.getMonth() + REGELS.wachtMaanden);
    const { error } = await db().from("planner_wachtrij").insert({
      aanvraag_id: a.id, plaats: a.plaats, lat: a.lat, lon: a.lon,
      dagen: geldigeDagen, dagdelen: geldigeDelen, akkoord_op: new Date().toISOString(), verloopt_op: verloopt.toISOString(),
    });
    if (error) throw new Error(error.message);
    await maakTaak("wachtend", a.id, `Verre aanvraag (${a.plaats}) wacht op een tweede scan in de buurt, uiterlijk tot ${verloopt.toLocaleDateString("nl-NL")}.`);
    await log("aanvraag in wacht", a.id, { dagen: geldigeDagen, dagdelen: geldigeDelen });
    const gekoppeld = await koppelAlles();
    const eigen = gekoppeld.find(g => g.aanvraagId === a.id);
    return eigen ? { soort: "bevestigd", label: eigen.label } : { soort: "wacht" };
  } catch (e) {
    console.error("[planner] geefBeschikbaarheid:", e);
    return neutraal(a.id, "Beschikbaarheid kon niet worden opgeslagen; handmatig opvolgen.");
  }
}
