// Rekenen met Nederlandse kloktijd (Europe/Amsterdam), los van de tijdzone van de server.
// Een "dag" is een string JJJJ-MM-DD; tijden binnen een dag zijn minuten na middernacht.

const TZ = "Europe/Amsterdam";

const delen = new Intl.DateTimeFormat("en-CA", {
  timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short",
});

const WEEKDAG: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };

/** Dag, ISO-weekdag en minuten na middernacht van een moment, in Nederlandse tijd. */
export function lokaal(moment: Date): { dag: string; weekdag: number; minuten: number } {
  const p = Object.fromEntries(delen.formatToParts(moment).map(x => [x.type, x.value]));
  return { dag: `${p.year}-${p.month}-${p.day}`, weekdag: WEEKDAG[p.weekday], minuten: Number(p.hour) * 60 + Number(p.minute) };
}

/** Het UTC-moment dat hoort bij een Nederlandse dag + kloktijd. */
export function naarMoment(dag: string, minuten: number): Date {
  const [j, m, d] = dag.split("-").map(Number);
  const gok = Date.UTC(j, m - 1, d, 0, minuten);
  // Verschil tussen de gok (als UTC gelezen) en de Nederlandse kloktijd van dat moment = de offset.
  const l = lokaal(new Date(gok));
  const lokaalAlsUtc = Date.UTC(Number(l.dag.slice(0, 4)), Number(l.dag.slice(5, 7)) - 1, Number(l.dag.slice(8, 10)), 0, l.minuten);
  return new Date(gok - (lokaalAlsUtc - gok));
}

/** ISO-weekdag (1 = maandag) van een dag. */
export function weekdagVan(dag: string): number {
  return lokaal(naarMoment(dag, 12 * 60)).weekdag;
}

/** De dag die n dagen na `dag` valt. */
export function plusDagen(dag: string, n: number): string {
  const [j, m, d] = dag.split("-").map(Number);
  const t = new Date(Date.UTC(j, m - 1, d + n));
  return t.toISOString().slice(0, 10);
}

/** "09:30" */
export function klok(minuten: number): string {
  return `${String(Math.floor(minuten / 60)).padStart(2, "0")}:${String(minuten % 60).padStart(2, "0")}`;
}

/** "dinsdag 15 december" */
export function dagNaam(dag: string): string {
  return new Intl.DateTimeFormat("nl-NL", { timeZone: TZ, weekday: "long", day: "numeric", month: "long" }).format(naarMoment(dag, 12 * 60));
}
