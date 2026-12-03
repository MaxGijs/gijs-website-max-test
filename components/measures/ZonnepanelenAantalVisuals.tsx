// Grafieken voor "Hoeveel zonnepanelen heb je nodig?" op /maatregelen/zonnepanelen. Server-rendered:
// tekst en waarden staan in de HTML, ook zonder JavaScript leesbaar. Cijfers uit lib/content/zonnepanelen-opbrengst.

import {
  DAK_FACTOREN, RICHTING_GROEPEN, TOEKOMST_SCENARIOS, getal, opbrengstVoorDak, panelenVoorJaarverbruik,
} from "@/lib/content/zonnepanelen-opbrengst";

// Staan in een kaart met eigen kop en uitleg: daarom geen eigen vlak, de titel alleen voor schermlezers.
const FIGUUR = "m-0";
const TITEL = "sr-only";
// Geen DS-token: gedempt zongeel voor extra verbruik, zelfde tint als in de kennisgrafieken.
const ZON = "#c9a54e";

const PANELEN = 8;
const WP = 435;

/** Horizontale staven: opbrengst van dezelfde acht panelen per dakrichting, 30 graden helling. */
export function DakrichtingGrafiek() {
  const rijen = RICHTING_GROEPEN.map(g => ({ ...g, kwh: Math.round(PANELEN * opbrengstVoorDak(WP, g.richting, 30)), factor: DAK_FACTOREN[g.richting][30] }));
  const max = Math.max(...rijen.map(r => r.kwh));
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Jaaropbrengst van 8 panelen van 435 Wp per dakrichting</figcaption>
      <dl className="space-y-3.5">
        {rijen.map(r => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between gap-3 text-[14px]">
              <dt className="text-zinc-700">{r.label}</dt>
              <dd className="font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{getal(r.kwh)} kWh</dd>
            </div>
            <div className="mt-1 h-4 overflow-hidden rounded bg-[var(--grey-100)]" aria-hidden>
              <div className="h-full rounded bg-[var(--accent-700)]" style={{ width: `${(r.kwh / max) * 100}%`, opacity: 0.45 + 0.55 * (r.factor / 100) }} />
            </div>
          </div>
        ))}
      </dl>
    </figure>
  );
}

/** Gestapelde staven: huidig verbruik plus extra verbruik in vier fictieve scenario's. */
export function ToekomstVerbruikGrafiek() {
  const perPaneel = opbrengstVoorDak(WP, "Zuid", 30);
  const rijen = TOEKOMST_SCENARIOS.map(s => ({ ...s, totaal: s.huidig + s.extra, aantal: panelenVoorJaarverbruik(s.huidig + s.extra, perPaneel) }));
  const max = Math.max(...rijen.map(r => r.totaal));
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Aantal panelen bij een hoger stroomverbruik</figcaption>
      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-zinc-700" aria-hidden>
        <span className="inline-flex items-center gap-2"><span className="h-3 w-4 rounded-sm bg-[var(--accent-700)]" />Huidig verbruik</span>
        <span className="inline-flex items-center gap-2"><span className="h-3 w-4 rounded-sm" style={{ background: ZON }} />Extra verbruik</span>
      </div>
      <ul className="space-y-3.5">
        {rijen.map(r => (
          <li key={r.label} aria-label={`${r.label}: ${getal(r.totaal)} kWh per jaar, ${r.aantal} panelen`}>
            <div className="flex items-baseline justify-between gap-3 text-[14px]" aria-hidden>
              <span className="text-zinc-700">{r.label}</span>
              <span className="whitespace-nowrap tabular-nums"><span className="text-zinc-500">{getal(r.totaal)} kWh · </span><span className="font-semibold text-[var(--gijs-donkergroen)]">{r.aantal} panelen</span></span>
            </div>
            <div className="mt-1 flex h-4 overflow-hidden rounded" aria-hidden style={{ width: `${(r.totaal / max) * 100}%` }}>
              <div className="h-full bg-[var(--accent-700)]" style={{ width: `${(r.huidig / r.totaal) * 100}%` }} />
              {r.extra > 0 && <div className="h-full" style={{ width: `${(r.extra / r.totaal) * 100}%`, background: ZON }} />}
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}
