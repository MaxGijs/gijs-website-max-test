-- Testafspraken ("al in de agenda") voor de proefperiode, zodat ook de route voor verre adressen
-- te testen is. Weg te halen met: delete from planner_afspraak where bron = 'bestaand';
insert into public.planner_afspraak (adviseur_id, start_tijd, eind_tijd, plaats, lat, lon, bron, status)
select a.id, t.s::timestamptz, t.s::timestamptz + interval '105 minutes', t.plaats, t.lat, t.lon, 'bestaand', 'bevestigd'
from public.planner_adviseur a,
(values
  ('2026-12-15 10:00 Europe/Amsterdam', 'Zwolle', 52.5168, 6.0830),
  ('2026-12-17 13:00 Europe/Amsterdam', 'Deventer', 52.2550, 6.1639),
  ('2026-12-18 08:30 Europe/Amsterdam', 'Almelo', 52.3567, 6.6625),
  ('2026-12-21 09:00 Europe/Amsterdam', 'Enschede', 52.2215, 6.8937),
  ('2026-12-30 10:00 Europe/Amsterdam', 'Apeldoorn', 52.2112, 5.9699)
) as t(s, plaats, lat, lon)
where a.naam = 'Testadviseur (Max)';
