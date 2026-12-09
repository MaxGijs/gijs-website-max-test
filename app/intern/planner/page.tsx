import { db } from "@/lib/planner/opslag";
import { dagNaam, klok, lokaal } from "@/lib/planner/tijd";

// Intern overzicht van GIJS: afspraken, wachtende aanvragen, taken en het logboek.
// Alleen bereikbaar met de inlog uit INTERN_GEBRUIKER / INTERN_WACHTWOORD (zie middleware.ts).
// Toont geen naam of contactgegevens; die staan in Teamleader en in de energiescan-aanvraag.

export const dynamic = "force-dynamic";
export const metadata = { title: "GIJS intern", robots: { index: false, follow: false } };

const wanneer = (iso: string) => { const l = lokaal(new Date(iso)); return `${dagNaam(l.dag)} ${klok(l.minuten)}`; };
const kort = (id: string | null) => (id ? id.slice(0, 8) : "–");

async function laad(sinds: string) {
  return Promise.all([
    db().from("planner_afspraak").select("start_tijd, plaats, status, bron, koppel_id, agenda_verwerkt, teamleader_verwerkt, woningdossier_id").gte("start_tijd", sinds).order("start_tijd").limit(100),
    db().from("planner_wachtrij").select("created_at, plaats, dagen, dagdelen, verloopt_op, status, woningdossier_id").order("created_at", { ascending: false }).limit(50),
    db().from("planner_taak").select("aangemaakt_op, soort, omschrijving, eigenaar, klant_gesproken_op, afgehandeld_op, woningdossier_id").order("aangemaakt_op", { ascending: false }).limit(100),
    db().from("planner_log").select("op, gebeurtenis, woningdossier_id, details").order("op", { ascending: false }).limit(100),
  ]);
}

export default async function InternPlanner() {
  const [afspraken, wacht, taken, logboek] = await laad(new Date(new Date().getTime() - 864e5).toISOString());
  const cel = "border-b border-[var(--border-default)] px-2 py-1.5 text-left align-top";
  const DAG = ["", "ma", "di", "wo", "do", "vr", "za", "zo"];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 text-[15px]">
      <h1 className="text-[28px] font-bold text-[var(--gijs-donkergroen)]">GIJS intern</h1>
      <p className="text-[var(--text-subtle)]">Dossiers staan als korte code; zoek de klant op in Teamleader of de energiescan-aanvraag.</p>

      <h2 className="mt-8 text-[20px] font-bold">Afspraken</h2>
      <table className="mt-2 w-full border-collapse"><thead><tr>{["Wanneer", "Plaats", "Status", "Agenda", "Teamleader", "Gekoppeld", "Dossier"].map(k => <th key={k} className={cel}>{k}</th>)}</tr></thead>
        <tbody>{(afspraken.data ?? []).map((a, i) => <tr key={i}><td className={cel}>{wanneer(a.start_tijd)}</td><td className={cel}>{a.plaats}{a.bron === "bestaand" ? " (bestaand)" : ""}</td><td className={cel}>{a.status}</td><td className={cel}>{a.agenda_verwerkt ? "ja" : "nee"}</td><td className={cel}>{a.teamleader_verwerkt ? "ja" : "nee"}</td><td className={cel}>{a.koppel_id ? "ja" : ""}</td><td className={cel}>{kort(a.woningdossier_id)}</td></tr>)}</tbody></table>

      <h2 className="mt-8 text-[20px] font-bold">Wachtende verre aanvragen</h2>
      <table className="mt-2 w-full border-collapse"><thead><tr>{["Sinds", "Plaats", "Dagen", "Dagdelen", "Verloopt", "Status", "Dossier"].map(k => <th key={k} className={cel}>{k}</th>)}</tr></thead>
        <tbody>{(wacht.data ?? []).map((w, i) => <tr key={i}><td className={cel}>{wanneer(w.created_at)}</td><td className={cel}>{w.plaats}</td><td className={cel}>{(w.dagen as number[]).map(d => DAG[d]).join(", ")}</td><td className={cel}>{(w.dagdelen as string[]).join(", ")}</td><td className={cel}>{new Date(w.verloopt_op).toLocaleDateString("nl-NL")}</td><td className={cel}>{w.status}</td><td className={cel}>{kort(w.woningdossier_id)}</td></tr>)}</tbody></table>

      <h2 className="mt-8 text-[20px] font-bold">Interne taken</h2>
      <table className="mt-2 w-full border-collapse"><thead><tr>{["Aangemaakt", "Soort", "Omschrijving", "Eigenaar", "Klant gesproken of bevestigd", "Afgehandeld", "Dossier"].map(k => <th key={k} className={cel}>{k}</th>)}</tr></thead>
        <tbody>{(taken.data ?? []).map((t, i) => <tr key={i}><td className={cel}>{wanneer(t.aangemaakt_op)}</td><td className={cel}>{t.soort}</td><td className={cel}>{t.omschrijving}</td><td className={cel}>{t.eigenaar}</td><td className={cel}>{t.klant_gesproken_op ? wanneer(t.klant_gesproken_op) : "nog niet"}</td><td className={cel}>{t.afgehandeld_op ? wanneer(t.afgehandeld_op) : ""}</td><td className={cel}>{kort(t.woningdossier_id)}</td></tr>)}</tbody></table>

      <h2 className="mt-8 text-[20px] font-bold">Logboek</h2>
      <ul className="mt-2 space-y-1">{(logboek.data ?? []).map((l, i) => <li key={i} className="border-b border-[var(--border-default)] py-1"><span className="text-[var(--text-subtle)]">{wanneer(l.op)}</span> · {l.gebeurtenis} · {kort(l.woningdossier_id)}{l.details ? <span className="text-[var(--text-subtle)]"> · {JSON.stringify(l.details)}</span> : null}</li>)}</ul>
    </main>
  );
}
