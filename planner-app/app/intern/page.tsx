import { db } from "@/lib/planner/opslag";
import { dagNaam, klok, lokaal } from "@/lib/planner/tijd";
import { BRONNEN } from "@/lib/maatregelen";

// Intern overzicht van GIJS: aanvragen, afspraken, wachtende aanvragen, taken en het logboek.
// Alleen bereikbaar met de inlog uit INTERN_GEBRUIKER / INTERN_WACHTWOORD (zie proxy.ts).

export const dynamic = "force-dynamic";
export const metadata = { title: "GIJS intern", robots: { index: false, follow: false } };

const wanneer = (iso: string) => { const l = lokaal(new Date(iso)); return `${dagNaam(l.dag)} ${klok(l.minuten)}`; };
const DAG = ["", "ma", "di", "wo", "do", "vr", "za", "zo"];
type Naam = { id: string; voornaam: string; achternaam: string; plaats: string };

async function laad(sinds: string) {
  return Promise.all([
    db().from("planner_aanvraag").select("id, created_at, bron, voornaam, achternaam, email, telefoon, straat, huisnummer, plaats, bouwjaar, gewenste_maatregelen, wensen_onbekend, kwalificatie, kwalificatie_reden, test").order("created_at", { ascending: false }).limit(100),
    db().from("planner_afspraak").select("start_tijd, plaats, status, bron, koppel_id, agenda_verwerkt, teamleader_verwerkt, aanvraag_id").gte("start_tijd", sinds).order("start_tijd").limit(100),
    db().from("planner_wachtrij").select("created_at, plaats, dagen, dagdelen, verloopt_op, status, aanvraag_id").order("created_at", { ascending: false }).limit(50),
    db().from("planner_taak").select("aangemaakt_op, soort, omschrijving, eigenaar, klant_gesproken_op, afgehandeld_op, aanvraag_id").order("aangemaakt_op", { ascending: false }).limit(100),
    db().from("planner_log").select("op, gebeurtenis, aanvraag_id, details").order("op", { ascending: false }).limit(100),
  ]);
}

export default async function Intern() {
  const [aanvragen, afspraken, wacht, taken, logboek] = await laad(new Date(new Date().getTime() - 864e5).toISOString());
  const namen = new Map<string, Naam>((aanvragen.data ?? []).map(a => [a.id, a as Naam]));
  const wie = (id: string | null) => { const a = id ? namen.get(id) : undefined; return a ? `${a.voornaam} ${a.achternaam}` : id ? id.slice(0, 8) : "–"; };
  const fout = [aanvragen, afspraken, wacht, taken, logboek].find(r => r.error)?.error?.message;

  return (
    <main className="intern">
      <h1>GIJS intern</h1>
      {fout && <p className="foutmelding">Database: {fout}</p>}

      <h2>Aanvragen</h2>
      <table><thead><tr>{["Ontvangen", "Naam", "Contact", "Adres", "Bouwjaar", "Wens", "Bron", "Kwalificatie"].map(k => <th key={k}>{k}</th>)}</tr></thead>
        <tbody>{(aanvragen.data ?? []).map(a => <tr key={a.id}>
          <td>{wanneer(a.created_at)}{a.test ? " (test)" : ""}</td><td>{a.voornaam} {a.achternaam}</td><td>{a.email}<br />{a.telefoon}</td>
          <td>{a.straat} {a.huisnummer}, {a.plaats}</td><td>{a.bouwjaar ?? "onbekend"}</td>
          <td>{a.wensen_onbekend ? "weet het nog niet" : (a.gewenste_maatregelen as string[]).join(", ")}</td>
          <td>{a.bron in BRONNEN ? BRONNEN[a.bron as keyof typeof BRONNEN] : a.bron}</td>
          <td><strong>{a.kwalificatie}</strong><br /><span className="subtiel">{a.kwalificatie_reden}</span></td>
        </tr>)}</tbody></table>

      <h2>Afspraken</h2>
      <table><thead><tr>{["Wanneer", "Plaats", "Klant", "Status", "Agenda", "Teamleader", "Gekoppeld"].map(k => <th key={k}>{k}</th>)}</tr></thead>
        <tbody>{(afspraken.data ?? []).map((a, i) => <tr key={i}>
          <td>{wanneer(a.start_tijd)}</td><td>{a.plaats}</td><td>{a.bron === "bestaand" ? <span className="subtiel">al in agenda (test)</span> : wie(a.aanvraag_id)}</td>
          <td>{a.status}</td><td>{a.agenda_verwerkt ? "ja" : "nee"}</td><td>{a.teamleader_verwerkt ? "ja" : "nee"}</td><td>{a.koppel_id ? "ja" : ""}</td>
        </tr>)}</tbody></table>

      <h2>Wachtende verre aanvragen</h2>
      <table><thead><tr>{["Sinds", "Klant", "Plaats", "Dagen", "Dagdelen", "Verloopt", "Status"].map(k => <th key={k}>{k}</th>)}</tr></thead>
        <tbody>{(wacht.data ?? []).map((w, i) => <tr key={i}>
          <td>{wanneer(w.created_at)}</td><td>{wie(w.aanvraag_id)}</td><td>{w.plaats}</td><td>{(w.dagen as number[]).map(d => DAG[d]).join(", ")}</td>
          <td>{(w.dagdelen as string[]).join(", ")}</td><td>{new Date(w.verloopt_op).toLocaleDateString("nl-NL")}</td><td>{w.status}</td>
        </tr>)}</tbody></table>

      <h2>Interne taken</h2>
      <table><thead><tr>{["Aangemaakt", "Soort", "Klant", "Omschrijving", "Eigenaar", "Klant gesproken", "Afgehandeld"].map(k => <th key={k}>{k}</th>)}</tr></thead>
        <tbody>{(taken.data ?? []).map((t, i) => <tr key={i}>
          <td>{wanneer(t.aangemaakt_op)}</td><td>{t.soort}</td><td>{wie(t.aanvraag_id)}</td><td>{t.omschrijving}</td><td>{t.eigenaar}</td>
          <td>{t.klant_gesproken_op ? wanneer(t.klant_gesproken_op) : "nog niet"}</td><td>{t.afgehandeld_op ? wanneer(t.afgehandeld_op) : ""}</td>
        </tr>)}</tbody></table>

      <h2>Logboek</h2>
      <table><tbody>{(logboek.data ?? []).map((l, i) => <tr key={i}>
        <td className="subtiel">{wanneer(l.op)}</td><td>{l.gebeurtenis}</td><td>{wie(l.aanvraag_id)}</td><td className="subtiel">{l.details ? JSON.stringify(l.details) : ""}</td>
      </tr>)}</tbody></table>
    </main>
  );
}
