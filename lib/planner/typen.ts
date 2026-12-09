// Gedeelde typen voor de planner (apart, omdat een "use server"-bestand alleen async functies mag exporteren).

export type MomentKeuze = { adviseurId: string; dag: string; start: number; label: string };

export type PlanAntwoord =
  | { soort: "momenten"; momenten: MomentKeuze[]; opnieuw?: boolean }
  | { soort: "beschikbaarheid" }
  | { soort: "neutraal" }
  | { soort: "wacht" }
  | { soort: "bevestigd"; label: string }
  | { soort: "verwerking" }
  | { soort: "uit" };
