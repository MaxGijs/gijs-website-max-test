// Gedeelde typen voor de planner (apart, omdat een "use server"-bestand alleen async functies mag exporteren).

export type MomentKeuze = { adviseurId: string; dag: string; start: number; label: string };

export type PlanAntwoord =
  | { soort: "momenten"; momenten: MomentKeuze[]; opnieuw?: boolean }
  | { soort: "beschikbaarheid" }
  | { soort: "neutraal" }
  | { soort: "wacht" }
  | { soort: "bevestigd"; label: string }
  | { soort: "verwerking" }
  | { soort: "fout"; melding: string };

export type AdresOptie = { id: string; label: string; postcode: string; huisnummer: string };

export type AdresAntwoord =
  | { status: "gevonden"; opties: AdresOptie[] }
  | { status: "niet-gevonden" | "onbereikbaar" | "te-vaak" };

export type AanvraagInvoer = {
  bron: string;
  postcode: string;
  huisnummer: string;
  adresId: string;
  bestaand: string[];
  gewenst: string[];
  wensenOnbekend: boolean;
  voornaam: string;
  achternaam: string;
  email: string;
  telefoon: string;
  opmerking: string;
  akkoordPrivacy: boolean;
};

export type Toegang = { id: string; sleutel: string };

export type AanvraagAntwoord = { toegang: Toegang | null; antwoord: PlanAntwoord };
