import "server-only";

// Lezen en schrijven van de planner-tabellen (supabase/001_gijs_planner.sql).
// Alleen met SUPABASE_SECRET_KEY: de tabellen hebben RLS zonder policies, de browser kan er niet bij.

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Adviseur, DagAfspraak } from "./plannen";
import { lokaal } from "./tijd";

let client: SupabaseClient | null = null;

export function db(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Planner: NEXT_PUBLIC_SUPABASE_URL of SUPABASE_SECRET_KEY ontbreekt.");
  client ??= createClient(url, key, { auth: { persistSession: false } });
  return client;
}

const minuten = (t: string) => { const [u, m] = t.split(":").map(Number); return u * 60 + m; };

export async function laadAdviseurs(): Promise<Adviseur[]> {
  const { data, error } = await db().from("planner_adviseur").select("*").eq("actief", true);
  if (error) throw new Error(`adviseurs laden: ${error.message}`);
  return (data ?? []).map(r => ({
    id: r.id, naam: r.naam, vertrek: { lat: r.vertrek_lat, lon: r.vertrek_lon },
    werkdagen: r.werkdagen, dagStart: minuten(r.dag_start), dagEind: minuten(r.dag_eind), maxScans: r.max_scans_per_dag,
  }));
}

/** Alle actieve afspraken vanaf vandaag tot `dagen` dagen vooruit, in Nederlandse kloktijd. */
export async function laadAfspraken(dagen = 35): Promise<DagAfspraak[]> {
  const nu = new Date(), tot = new Date(nu.getTime() + dagen * 864e5);
  const { data, error } = await db().from("planner_afspraak")
    .select("id, adviseur_id, start_tijd, eind_tijd, lat, lon")
    .neq("status", "geannuleerd").gte("start_tijd", nu.toISOString()).lte("start_tijd", tot.toISOString());
  if (error) throw new Error(`afspraken laden: ${error.message}`);
  return (data ?? []).map(r => {
    const s = lokaal(new Date(r.start_tijd)), e = lokaal(new Date(r.eind_tijd));
    return { id: r.id, adviseurId: r.adviseur_id, dag: s.dag, start: s.minuten, eind: e.minuten, punt: { lat: r.lat, lon: r.lon } };
  });
}

export async function log(gebeurtenis: string, aanvraagId: string | null, details?: Record<string, unknown>) {
  const { error } = await db().from("planner_log").insert({ gebeurtenis, aanvraag_id: aanvraagId, details: details ?? null });
  if (error) console.error("[planner] log mislukt:", error.message);
}

export type TaakSoort = "opvolgen" | "wachtend" | "herstel" | "beslissen" | "bevestiging_sturen";

export async function maakTaak(soort: TaakSoort, aanvraagId: string | null, omschrijving: string) {
  const { error } = await db().from("planner_taak").insert({ soort, aanvraag_id: aanvraagId, omschrijving });
  if (error) console.error("[planner] taak aanmaken mislukt:", error.message);
}
