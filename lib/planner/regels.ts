// Planregels van GIJS (bijlage C.3 van het plan van aanpak). Alle getallen staan hier op één plek.
// Geen "server-only": dit bestand bevat geen geheimen en wordt ook door de tests gebruikt.

export const REGELS = {
  /** Binnen zoveel minuten van Hengelo mag elk vrij moment, ook één losse scan op een dag. */
  dichtbijMinuten: 30,
  /** Verder weg: maximaal zoveel minuten reistijd tussen twee afspraken op dezelfde dag. */
  verMaxTussenMinuten: 45,
  /** Duur van een energiescan in minuten. */
  scanMinuten: 90,
  /** Buffer na elke scan in minuten. */
  bufferMinuten: 15,
  /** Direct boeken: vanaf zoveel dagen vooruit... */
  boekVanafDagen: 2,
  /** ...tot zoveel dagen vooruit. */
  boekTotDagen: 28,
  /** Verre aanvraag wacht maximaal zoveel maanden op een tweede scan. */
  wachtMaanden: 3,
  /** Mogelijke begintijden worden in stappen van zoveel minuten bekeken. */
  stapMinuten: 30,
  /** Hoeveel momenten de klant maximaal te zien krijgt. */
  maxMomenten: 8,
  /** Hoeveel momenten per dag maximaal worden getoond. */
  maxMomentenPerDag: 2,
} as const;

/** Duur die een scan in de agenda bezet houdt (scan + buffer). */
export const BEZET_MINUTEN = REGELS.scanMinuten + REGELS.bufferMinuten;

/** Dagdelen voor de beschikbaarheid van wachtende klanten, in minuten na middernacht. */
export const DAGDELEN = {
  ochtend: { van: 8 * 60, tot: 12 * 60 },
  middag: { van: 12 * 60, tot: 17 * 60 },
} as const;
export type Dagdeel = keyof typeof DAGDELEN;

/** Landelijke feestdagen waarop niet wordt gepland (aan te vullen). Formaat JJJJ-MM-DD. */
export const FEESTDAGEN = new Set([
  "2026-12-25", "2026-12-26",
  "2027-01-01", "2027-03-28", "2027-03-29", "2027-04-27", "2027-05-05", "2027-05-06",
  "2027-05-16", "2027-05-17", "2027-12-25", "2027-12-26",
]);
