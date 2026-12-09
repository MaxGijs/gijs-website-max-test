# GIJS – Gestroomlijnd in je schema

Zelf een energiescan plannen, direct na de aanvraag in de woningscan. Staat standaard **uit**.

## Instellingen (Vercel → Environment Variables)

| Naam | Wat | Nodig |
|---|---|---|
| `NEXT_PUBLIC_PLANNER_AAN` | `1` = planner tonen na de aanvraag. Leeg = huidige bedankt-melding. | pas na akkoord Thom |
| `PLANNER_TESTMODUS` | `1` = Google Agenda/Teamleader nog niet gekoppeld, afspraak telt als verwerkt. Zonder: afspraak blijft "mislukt" + interne taak, nooit een valse bevestiging. | proefperiode |
| `SUPABASE_SECRET_KEY` | bestaat al; de planner leest en schrijft alleen via de server. | ja |
| `GOOGLE_MAPS_API_KEY` | Routes API (Compute Route Matrix). Leeg = geschatte reistijd. Er gaan alleen coördinaten heen. | aanbevolen |
| `CRON_SECRET` | beveiligt `/api/planner/cron` (dagelijks: herstel, koppelen, verlopen). | ja |
| `INTERN_GEBRUIKER`, `INTERN_WACHTWOORD` | inlog voor `/intern/planner`. Leeg = pagina bestaat niet (404). | ja |

## Onderdelen

- `regels.ts` – planregels (30 min dichtbij, 45 min koppelen, max 3 scans, 2–28 dagen vooruit, 3 maanden wachten).
- `plannen.ts`, `kwalificatie.ts` – rekenkern, getest met `npx tsx scripts/test-planner.ts`.
- `acties.ts` – server actions voor `components/woning/EnergiescanPlanner.tsx`.
- `vastleggen.ts` – boeken; Google Agenda en Teamleader zijn nog stubs.
- Database: `supabase/migrations/20261209_gijs_planner.sql` (tabellen `planner_*`, RLS aan zonder policies; overlap geweigerd door de database).
