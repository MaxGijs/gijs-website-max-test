// Maatregelen, gelijk aan de woningscan van groeninjestraat.nl (zelfde id's), zodat de gegevens later samengaan.
export const MAATREGELEN = [
  { id: "dakisolatie", label: "Dakisolatie" },
  { id: "gevelisolatie", label: "Spouwmuurisolatie" },
  { id: "vloerisolatie", label: "Vloerisolatie" },
  { id: "glas-kozijnen", label: "Isolatieglas en kozijnen" },
  { id: "zonnepanelen", label: "Zonnepanelen" },
  { id: "warmtepomp", label: "Warmtepomp" },
  { id: "vloerverwarming", label: "Vloerverwarming" },
  { id: "thuisbatterij", label: "Thuisbatterij" },
] as const;

export const MAATREGEL_IDS: readonly string[] = MAATREGELEN.map(m => m.id);

// Waar de klant op de knop drukte (?bron=... in de link op de site).
export const BRONNEN = {
  groeninjestraat: "Groen in je straat",
  "jouw-energieloket": "Jouw Energieloket",
  "energieloket-twente": "Energieloket Twente",
} as const;
export type Bron = keyof typeof BRONNEN | "direct";
export const leesBron = (b: string | undefined | null): Bron => (b && b in BRONNEN ? (b as Bron) : "direct");
