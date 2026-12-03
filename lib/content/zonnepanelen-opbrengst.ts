// Brondata en rekenregels voor het kennisartikel "Hoeveel stroom leveren zonnepanelen per jaar op?".
// Eén plek, zodat tabellen, grafieken en de rekenhulp dezelfde cijfers gebruiken.
//
// Bronnen (gecontroleerd 2 december 2026):
// - Milieu Centraal, kosten en opbrengst: 10 panelen van 435 Wp ≈ 3.800 kWh per jaar.
// - Milieu Centraal, hoe geschikt is je dak: relatieve opbrengst per dakrichting en hellingshoek.
// - Nibud (2025) via Vereniging Eigen Huis: gemiddeld stroomverbruik per huishouden.

export const MC_OPBRENGST_URL = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/kosten-en-opbrengst-zonnepanelen/";
export const MC_DAK_URL = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/zonnepanelen-hoe-geschikt-is-je-dak/";
export const VEH_VERBRUIK_URL = "https://www.eigenhuis.nl/verduurzamen/energierekening/gemiddeld-energieverbruik";

/** Referentie Milieu Centraal: 10 × 435 Wp levert ongeveer 3.800 kWh per jaar. */
export const REFERENTIE_KWH = 3800;
export const REFERENTIE_WP = 4350;
export const KWH_PER_WP = REFERENTIE_KWH / REFERENTIE_WP;

export const PANEEL_VERMOGENS = [420, 435, 450, 465] as const;
export const AANTALLEN_TABEL = [4, 6, 8, 10, 12] as const;

/** Afronden op tientallen kWh. */
export const opTientallen = (n: number) => Math.round(n / 10) * 10;

/** Jaaropbrengst onder referentieomstandigheden (zuid, gunstige helling, geen schaduw). */
export const referentieOpbrengst = (aantal: number, wp: number) => aantal * wp * KWH_PER_WP;

export type Huishouden = { label: string; kort: string; personen: number; kwh: number };

/** Nibud (2025) via Vereniging Eigen Huis. */
export const VERBRUIK_HUISHOUDENS: Huishouden[] = [
  { label: "1 persoon", kort: "1 persoon", personen: 1, kwh: 1640 },
  { label: "2 personen", kort: "2 personen", personen: 2, kwh: 2550 },
  { label: "3 personen", kort: "3 personen", personen: 3, kwh: 3080 },
  { label: "4 personen", kort: "4 personen", personen: 4, kwh: 3600 },
  { label: "5 personen of meer", kort: "5 of meer", personen: 5, kwh: 3980 },
];

export const HELLINGEN = [15, 30, 45] as const;
export type Helling = (typeof HELLINGEN)[number];

export const DAKRICHTINGEN = ["Zuid", "Zuidwest", "Zuidoost", "Oost", "West", "Noordoost", "Noordwest", "Noord"] as const;
export type Dakrichting = (typeof DAKRICHTINGEN)[number];

/** Milieu Centraal: relatieve opbrengst in procenten (100 = gunstigste ligging), kolommen 15°, 30°, 45°. */
export const DAK_FACTOREN: Record<Dakrichting, Record<Helling, number>> = {
  Zuid: { 15: 95, 30: 100, 45: 100 },
  Zuidwest: { 15: 90, 30: 95, 45: 95 },
  Zuidoost: { 15: 90, 30: 95, 45: 90 },
  Oost: { 15: 85, 30: 80, 45: 75 },
  West: { 15: 85, 30: 80, 45: 75 },
  Noordoost: { 15: 75, 30: 65, 45: 55 },
  Noordwest: { 15: 75, 30: 65, 45: 55 },
  Noord: { 15: 75, 30: 60, 45: 45 },
};

export type Invoer = {
  verbruik: number;          // kWh per jaar
  toekomstigVerbruik: number; // kWh per jaar, 0 = onbekend
  aantal: number;
  wp: number;
  richting: Dakrichting;
  helling: Helling;
  schaduw: number;           // % opbrengstverlies
  weer: number;              // % afwijking, negatief = lager
  eigenGebruik: number;      // % van de opbrengst dat direct zelf wordt gebruikt (aanname)
};

export const STANDAARD_INVOER: Invoer = {
  verbruik: 3600,
  toekomstigVerbruik: 0,
  aantal: 10,
  wp: 435,
  richting: "Zuid",
  helling: 30,
  schaduw: 0,
  weer: 0,
  eigenGebruik: 30,
};

/** Opbrengst per paneel per jaar bij de gekozen omstandigheden. */
export function opbrengstPerPaneel(i: Pick<Invoer, "wp" | "richting" | "helling" | "schaduw" | "weer">) {
  return i.wp * KWH_PER_WP * (DAK_FACTOREN[i.richting][i.helling] / 100) * (1 - i.schaduw / 100) * (1 + i.weer / 100);
}

export function berekenInstallatie(i: Invoer, aantal = i.aantal) {
  const perPaneel = opbrengstPerPaneel(i);
  const opbrengst = aantal * perPaneel;
  const eigen = Math.min(i.verbruik, opbrengst * (i.eigenGebruik / 100));
  return {
    aantal,
    vermogenWp: aantal * i.wp,
    opbrengst,
    perPaneel,
    dekking: i.verbruik > 0 ? opbrengst / i.verbruik : 0,
    eigen,
    terug: opbrengst - eigen,
    inkoop: Math.max(0, i.verbruik - eigen),
  };
}

/** Aantal panelen om op jaarbasis evenveel op te wekken als `verbruik` (geen advies). */
export function panelenVoorJaarverbruik(verbruik: number, perPaneel: number) {
  return perPaneel > 0 ? Math.ceil(verbruik / perPaneel - 1e-9) : 0;
}

export const getal = (n: number, dec = 0) => n.toLocaleString("nl-NL", { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const kwh = (n: number) => `${getal(opTientallen(n))} kWh`;

/* ---------- Maatregelpagina zonnepanelen: "Hoeveel zonnepanelen heb je nodig?" ---------- */
// Referentie Milieu Centraal (kosten en opbrengst, laatst gewijzigd 5-11-2026): panelen op het zuiden
// onder 36 graden. In DAK_FACTOREN is zuid 30° en 45° allebei 100, dus de factor voor zuid/30° corrigeert
// niet dubbel ten opzichte van die referentie.

/** Vermogens in de calculator: gangbaar (435 Wp, Milieu Centraal) en twee sterkere panelen binnen het Gijs-aanbod (420-465 Wp). */
export const CALCULATOR_VERMOGENS = [435, 450, 465] as const;

/** Jaarverbruik voor de tabel "aantal panelen per verbruik" (380 kWh per paneel, naar boven afgerond). */
export const VERBRUIK_TABEL = [1500, 2000, 2500, 3000, 3500, 4000, 5000] as const;

/** Dakrichtingen zoals in de grafiek, met de Milieu Centraal-factor bij 30 graden. */
export const RICHTING_GROEPEN: { label: string; richting: Dakrichting }[] = [
  { label: "Zuid", richting: "Zuid" },
  { label: "Zuidoost / zuidwest", richting: "Zuidwest" },
  { label: "Oost / west", richting: "Oost" },
  { label: "Noordoost / noordwest", richting: "Noordoost" },
  { label: "Noord", richting: "Noord" },
];

/** Fictieve scenario's voor toekomstig verbruik (geen praktijkgemiddelden). */
export const TOEKOMST_SCENARIOS = [
  { label: "Huidige situatie", huidig: 3000, extra: 0 },
  { label: "Met warmtepomp", huidig: 3000, extra: 2000 },
  { label: "Met elektrische auto", huidig: 3000, extra: 2000 },
  { label: "Met beide", huidig: 3000, extra: 4000 },
] as const;

/** Opbrengst per paneel bij een gekozen vermogen, richting en helling (zonder schaduw- of weercorrectie). */
export const opbrengstVoorDak = (wp: number, richting: Dakrichting, helling: Helling) =>
  opbrengstPerPaneel({ wp, richting, helling, schaduw: 0, weer: 0 });
