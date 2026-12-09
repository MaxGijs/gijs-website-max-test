# GIJS – Gestroomlijnd in je schema (testomgeving)

Losse app waar de knoppen van de sites op landen. De klant vult adres, woning en wensen en
contactgegevens in en plant direct een energiescan. Staat los van de woningscan-code; gebruikt
dezelfde Supabase, maar alleen eigen tabellen (`planner_*`).

Links voor de knoppen:

- groeninjestraat.nl, "Ik wil mijn woning verduurzamen": `/?bron=groeninjestraat`
- jouw-energieloket, "Energiescan aanvragen": `/?bron=jouw-energieloket`
- energieloket twente, "Gratis advies": `/?bron=energieloket-twente`

## Instellingen (Vercel → Settings → Environment Variables)

| Naam | Wat |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase-adres van de woningscan |
| `SUPABASE_SECRET_KEY` | geheime sleutel (Supabase → Project Settings → API Keys) |
| `PLANNER_TESTMODUS` | `1` = Google Agenda/Teamleader nog niet gekoppeld; testbalk boven de pagina |
| `GOOGLE_MAPS_API_KEY` | Routes API voor echte reistijden; leeg = schatting |
| `CRON_SECRET` | beveiligt `/api/cron` (dagelijks) |
| `INTERN_GEBRUIKER`, `INTERN_WACHTWOORD` | inlog voor `/intern`; leeg = pagina bestaat niet |

## Lokaal

    npm install
    npm test        # planregels en kwalificatie
    npm run dev

Database: `supabase/001_gijs_planner.sql` (tabellen) en `002_testafspraken.sql` (testafspraken).
Testgegevens wissen: `delete from planner_aanvraag where test; delete from planner_afspraak where bron = 'bestaand';`
