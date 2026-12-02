// Statische visuals voor het kennisartikel "Hoeveel stroom leveren zonnepanelen per jaar op?".
// Huisstijl als de andere kennisgrafieken: lichtgrijs vlak, titel als figcaption, teksten in HTML
// zodat ze op mobiel leesbaar blijven. Alle cijfers komen uit lib/content/zonnepanelen-opbrengst.

import {
  AANTALLEN_TABEL, PANEEL_VERMOGENS, REFERENTIE_KWH, VERBRUIK_HUISHOUDENS, getal, opTientallen, referentieOpbrengst,
} from "@/lib/content/zonnepanelen-opbrengst";

export const FIGUUR = "my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7";
export const TITEL = "mb-5 font-semibold text-[var(--gijs-donkergroen)]";

/* ---------- 1. Wattpiek versus kilowattuur ---------- */

function AutoIcoon() {
  return (
    <svg viewBox="0 0 64 36" className="h-9 w-16" aria-hidden>
      <path d="M6 24 L10 14 Q12 10 17 10 L40 10 Q45 10 49 14 L54 19 Q60 20 60 25 L60 27 L4 27 L4 25 Q4 24 6 24 Z" fill="var(--gijs-donkergroen)" />
      <path d="M16 13 L24 13 L24 19 L13 19 Z M27 13 L38 13 Q41 13 44 16 L46 19 L27 19 Z" fill="var(--accent-100)" />
      <circle cx="17" cy="28" r="5" fill="var(--grey-800)" /><circle cx="17" cy="28" r="2" fill="var(--grey-200)" />
      <circle cx="47" cy="28" r="5" fill="var(--grey-800)" /><circle cx="47" cy="28" r="2" fill="var(--grey-200)" />
    </svg>
  );
}

function PaneelIcoon() {
  return (
    <svg viewBox="0 0 64 36" className="h-9 w-16" aria-hidden>
      <circle cx="56" cy="7" r="5" fill="#d8bb6c" />
      <polygon points="12,6 46,6 54,30 4,30" fill="#2b4256" />
      <path d="M29 6 L29 30 M8 18 L50 18 M20.5 6 L16.5 30 M37.5 6 L41.5 30" stroke="var(--accent-200)" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

type Kant = {
  titel: string; icoon: React.ReactNode;
  max: { label: string; kort: string; waarde: string }; nu: { label: string; waarde: string; deel: number };
  tijd: string; uitkomst: { label: string; waarde: string }; som: string;
};

const KANTEN: Kant[] = [
  {
    titel: "Auto", icoon: <AutoIcoon />,
    max: { label: "Topsnelheid", kort: "top", waarde: "240 km/u" },
    nu: { label: "Werkelijke snelheid", waarde: "100 km/u", deel: 100 / 240 },
    tijd: "2 uur rijden",
    uitkomst: { label: "Afgelegde afstand", waarde: "200 km" },
    som: "100 km/u × 2 uur = 200 km",
  },
  {
    titel: "Zonnepanelen", icoon: <PaneelIcoon />,
    max: { label: "Wattpiekvermogen", kort: "wattpiek", waarde: "4.350 Wp" },
    nu: { label: "Werkelijk vermogen", waarde: "3.000 W", deel: 3000 / 4350 },
    tijd: "2 uur zon",
    uitkomst: { label: "Opgewekte elektriciteit", waarde: "6 kWh" },
    som: "3 kW × 2 uur = 6 kWh",
  },
];

/** Vermogen (moment) tegenover hoeveelheid (over tijd): auto en zonnepanelen naast elkaar. */
export function WattpiekKwhVergelijking() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Wat is het verschil tussen wattpiek en kilowattuur?</figcaption>
      <div className="grid gap-4 sm:grid-cols-2">
        {KANTEN.map(k => (
          <div key={k.titel} className="rounded-md bg-white p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="!m-0 font-semibold text-[var(--gijs-donkergroen)]">{k.titel}</p>
              {k.icoon}
            </div>
            <p className="!m-0 text-[12px] font-semibold uppercase tracking-[0.06em] text-zinc-500">Vermogen op één moment</p>
            <div className="mt-2" role="img" aria-label={`${k.nu.label} ${k.nu.waarde} van ${k.max.waarde} ${k.max.label.toLowerCase()}`}>
              <div className="relative h-6 overflow-hidden rounded-md bg-[var(--grey-100)]">
                <div className="h-full bg-[var(--accent-600)]" style={{ width: `${k.nu.deel * 100}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between gap-2 text-[13px] text-zinc-600">
                <span><span className="font-semibold text-[var(--gijs-donkergroen)]">{k.nu.waarde}</span> nu</span>
                <span className="text-right">{k.max.kort} {k.max.waarde}</span>
              </div>
            </div>
            <p className="!mb-0 !mt-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-zinc-500">Hoeveelheid na {k.tijd}</p>
            <p className="!m-0 mt-1 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{k.uitkomst.waarde}</p>
            <p className="!m-0 text-[13px] text-zinc-600">{k.uitkomst.label}</p>
            <p className="!mb-0 !mt-3 rounded-md bg-[var(--accent-050)] px-3 py-2 text-[14px] font-medium tabular-nums text-[var(--gijs-donkergroen)]">{k.som}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ---------- 2. Stroomverbruik per huishouden ---------- */

const VERBRUIK_SCHAAL = 4500;

/** Horizontale staven per huishoudgrootte met een referentielijn bij 3.800 kWh. */
export function VerbruikHuishoudensGrafiek() {
  const lijn = (REFERENTIE_KWH / VERBRUIK_SCHAAL) * 100;
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Hoeveel elektriciteit verbruikt jouw huishouden per jaar?</figcaption>
      <div className="grid grid-cols-[78px_1fr_70px] gap-x-2.5 sm:gap-x-3 sm:grid-cols-[150px_1fr_84px]">
        <div className="space-y-3">
          {VERBRUIK_HUISHOUDENS.map(h => (
            <div key={h.label} className="flex h-7 items-center text-sm font-medium text-zinc-700">
              <span className="sm:hidden">{h.kort}</span><span className="hidden sm:inline">{h.label}</span>
            </div>
          ))}
        </div>
        <div className="relative space-y-3">
          {VERBRUIK_HUISHOUDENS.map(h => (
            <div key={h.label} role="img" aria-label={`${h.label}: gemiddeld ${getal(h.kwh)} kWh per jaar`} className="h-7 overflow-hidden rounded-md bg-white">
              <div className="h-full bg-[var(--accent-600)]" style={{ width: `${(h.kwh / VERBRUIK_SCHAAL) * 100}%` }} />
            </div>
          ))}
          <div className="pointer-events-none absolute -bottom-1.5 -top-1.5 border-l-2 border-dashed border-[var(--gijs-donkergroen)]" style={{ left: `${lijn}%` }} aria-hidden />
        </div>
        <div className="space-y-3">
          {VERBRUIK_HUISHOUDENS.map(h => (
            <div key={h.label} className="flex h-7 items-center justify-end whitespace-nowrap text-[13px] sm:text-sm font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{getal(h.kwh)} kWh</div>
          ))}
        </div>
      </div>
      <ul className="mt-5 mb-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[13px] text-zinc-600">
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-[3px] bg-[var(--accent-600)]" aria-hidden />Gemiddeld jaarverbruik</li>
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-3.5 w-0 border-l-2 border-dashed border-[var(--gijs-donkergroen)]" aria-hidden />Voorbeeldopbrengst van 10 zonnepanelen van 435 Wp ({getal(REFERENTIE_KWH)} kWh)</li>
      </ul>
    </figure>
  );
}

/* ---------- 3. Opbrengst per paneel en installatie ---------- */

/** Vergelijkingstabel, berekend: aantal × Wp × (3.800 / 4.350), afgerond op tientallen. */
export function OpbrengstTabel() {
  return (
    <div className="-mx-1 my-6 overflow-x-auto rounded-lg border border-black/[0.06]">
      <table className="w-full min-w-[600px] border-collapse text-[15px] leading-[1.55]">
        <caption className="sr-only">Geschatte jaaropbrengst in kWh per vermogen per paneel en aantal panelen</caption>
        <thead>
          <tr className="bg-[var(--gijs-donkergroen)] text-white">
            <th scope="col" className="sticky left-0 bg-[var(--gijs-donkergroen)] px-4 py-3 text-left font-semibold">Vermogen per paneel</th>
            <th scope="col" className="px-3 py-3 text-right font-semibold">Per paneel</th>
            {AANTALLEN_TABEL.map(n => <th key={n} scope="col" className="px-3 py-3 text-right font-semibold">{n} panelen</th>)}
          </tr>
        </thead>
        <tbody>
          {PANEEL_VERMOGENS.map((wp, r) => {
            const achter = r % 2 === 0 ? "bg-[var(--gijs-lichtgroen,#f0f5f0)]" : "bg-white";
            return (
              <tr key={wp} className={achter}>
                <th scope="row" className={`sticky left-0 border-t border-black/[0.06] px-4 py-3 text-left font-semibold ${achter}`}>{wp} Wp</th>
                <td className="border-t border-black/[0.06] px-3 py-3 text-right tabular-nums">{getal(Math.round(referentieOpbrengst(1, wp)))}</td>
                {AANTALLEN_TABEL.map(n => <td key={n} className="border-t border-black/[0.06] px-3 py-3 text-right tabular-nums">{getal(opTientallen(referentieOpbrengst(n, wp)))}</td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- 5. Zuid versus oost-west (schematisch) ---------- */

const T0 = 5, T1 = 21, B = 600, H = 240;
const stappen = Array.from({ length: (T1 - T0) * 10 + 1 }, (_, i) => T0 + i / 10);
const klok = (t: number, midden: number, breedte: number) => {
  const d = (t - midden) / breedte;
  return Math.abs(d) >= 1 ? 0 : Math.pow(Math.cos((d * Math.PI) / 2), 2);
};
const zuid = (t: number) => klok(t, 13.5, 7);
const oostWestRuw = (t: number) => klok(t, 10.5, 6) + klok(t, 16.5, 6);
// Schaal oost-west zo dat de dagopbrengst ongeveer 80% van zuid is (Milieu Centraal, 30°).
const som = (f: (t: number) => number) => stappen.reduce((s, t) => s + f(t), 0);
const OW_SCHAAL = (0.8 * som(zuid)) / som(oostWestRuw);
const oostWest = (t: number) => oostWestRuw(t) * OW_SCHAAL;
const pad = (f: (t: number) => number) =>
  "M" + stappen.map(t => `${(((t - T0) / (T1 - T0)) * B).toFixed(1)},${(H - f(t) * H).toFixed(1)}`).join(" L");

/** Schematische dagcurves van dezelfde installatie op het zuiden en verdeeld over oost en west. */
export function ZuidOostWestGrafiek() {
  const uren = [6, 9, 12, 15, 18, 21];
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Zonnepanelen op het zuiden of verdeeld over oost en west</figcaption>
      <div className="flex gap-2">
        <div className="relative w-10 shrink-0 text-right text-[12px] tabular-nums text-zinc-500" aria-hidden>
          {[0, 50, 100].map(r => <span key={r} className="absolute right-0 translate-y-1/2" style={{ bottom: `${r}%` }}>{r}%</span>)}
        </div>
        <div className="min-w-0 flex-1">
          <svg viewBox={`0 0 ${B} ${H}`} className="block h-auto w-full overflow-visible" role="img"
            aria-label="Schematisch: de installatie op het zuiden heeft één hoge piek rond het midden van de dag. Dezelfde installatie verdeeld over oost en west heeft een lagere, bredere curve met meer opwek in de ochtend en de late middag.">
            {[0, 0.25, 0.5, 0.75, 1].map(r => <line key={r} x1="0" x2={B} y1={H - r * H} y2={H - r * H} stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />)}
            <path d={pad(oostWest)} fill="none" stroke="var(--accent-500)" strokeWidth="3.5" strokeDasharray="10 7" strokeLinejoin="round" />
            <path d={pad(zuid)} fill="none" stroke="var(--gijs-donkergroen)" strokeWidth="3.5" strokeLinejoin="round" />
          </svg>
          <div className="relative mt-2 h-4 text-[12px] tabular-nums text-zinc-500" aria-hidden>
            {uren.map((u, i) => (
              <span key={u} className={(i % 2 ? "hidden sm:inline " : "") + "absolute -translate-x-1/2"} style={{ left: `${((u - T0) / (T1 - T0)) * 100}%` }}>
                {String(u).padStart(2, "0")}:00
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="!mb-0 !mt-3 text-[12px] text-zinc-500">Verticaal: opgewekt vermogen als percentage van de piek op het zuiden. Horizontaal: tijdstip op een zonnige dag.</p>
      <ul className="mt-4 mb-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[13px] text-zinc-600" aria-hidden>
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-[3px] w-5 bg-[var(--gijs-donkergroen)]" />Alle panelen op het zuiden</li>
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-0 w-5 border-t-[3px] border-dashed border-[var(--accent-500)]" />Zelfde panelen, half oost en half west</li>
      </ul>
      <p className="!mb-0 !mt-4 border-t border-black/[0.08] pt-4 text-[15px] leading-relaxed text-zinc-700">
        Meer elektriciteit opwekken betekent niet automatisch dat je meer bespaart. Het moment waarop je elektriciteit opwekt en gebruikt, speelt ook een belangrijke rol.
      </p>
    </figure>
  );
}
