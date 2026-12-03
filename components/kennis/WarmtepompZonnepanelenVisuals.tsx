// Visuals voor het kennisartikel "Kun je met zonnepanelen je warmtepomp laten draaien?".
// Huisstijl als de andere kennisgrafieken: lichtgrijs vlak, titel als figcaption, teksten in HTML
// zodat ze op mobiel leesbaar blijven. Toelichting en bron staan als <Bron> onder de figuur.

import { FIGUUR, TITEL } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";
import { getal } from "@/lib/content/zonnepanelen-opbrengst";

// Geen DS-token: gedempt zongeel, iets donkerder dan in de andere grafieken zodat de lijn op
// het lichtgrijze vlak genoeg contrast heeft.
const ZON = "#b8913a";

/* ---------- 1. Seizoensgrafiek ---------- */

const MAANDEN = ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];
// Schematisch relatief verloop (0 tot 1), bewust zonder kWh-as.
const ZONNESTROOM = [0.14, 0.28, 0.52, 0.76, 0.93, 1, 0.98, 0.86, 0.64, 0.4, 0.2, 0.11];
const WARMTEVRAAG = [1, 0.92, 0.76, 0.52, 0.27, 0.1, 0.06, 0.08, 0.22, 0.48, 0.76, 0.94];

const B = 600, H = 200, BOVEN = 14, ONDER = 186;
const x = (i: number) => ((i + 0.5) / 12) * B;
const y = (v: number) => ONDER - v * (ONDER - BOVEN);

/** Vloeiende lijn door de punten (Catmull-Rom omgezet naar Bézier). */
function pad(waarden: number[]) {
  const p = waarden.map((v, i) => [x(i), y(v)] as const);
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  return d;
}

function Legenda({ kleur, streep, label }: { kleur: string; streep?: boolean; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 28 8" className="h-2 w-7" aria-hidden>
        <line x1="1" y1="4" x2="27" y2="4" stroke={kleur} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={streep ? "5 5" : undefined} />
      </svg>
      {label}
    </span>
  );
}

/** Zonnestroom hoog in de zomer, warmtevraag hoog in de winter; voorjaar en najaar licht gemarkeerd. */
export function SeizoensGrafiek() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Zonnestroom en warmtevraag door het jaar heen</figcaption>
      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-zinc-700">
        <Legenda kleur={ZON} label="Zonnestroom" />
        <Legenda kleur="var(--gijs-donkergroen)" streep label="Warmtevraag" />
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-5 rounded-sm bg-[var(--accent-100)]" aria-hidden />
          Vullen elkaar goed aan
        </span>
      </div>
      <div
        role="img"
        aria-label="Schematische grafiek: zonnestroom is hoog van april tot en met augustus en laag in de winter. De warmtevraag is juist hoog van november tot en met februari en laag in de zomer. In het voorjaar en najaar zijn beide gemiddeld."
      >
        <svg viewBox={`0 0 ${B} ${H}`} preserveAspectRatio="none" className="block h-44 w-full sm:h-52" aria-hidden>
          {/* voorjaar (mrt-apr) en najaar (sep-okt) */}
          <rect x={x(2) - B / 24} y={0} width={B / 6} height={H} fill="var(--accent-100)" opacity="0.7" />
          <rect x={x(8) - B / 24} y={0} width={B / 6} height={H} fill="var(--accent-100)" opacity="0.7" />
          <line x1="0" y1={ONDER} x2={B} y2={ONDER} stroke="var(--grey-200)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <path d={pad(WARMTEVRAAG)} fill="none" stroke="var(--gijs-donkergroen)" strokeWidth="3" strokeDasharray="7 6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={pad(ZONNESTROOM)} fill="none" stroke={ZON} strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="mt-2 grid grid-cols-12 text-center text-[11px] text-zinc-600 sm:text-[13px]" aria-hidden>
          {MAANDEN.map(m => <span key={m}>{m}</span>)}
        </div>
        <div className="mt-1 flex justify-between text-[12px] text-zinc-500 sm:text-[13px]" aria-hidden>
          <span>Winter</span><span>Zomer</span><span>Winter</span>
        </div>
      </div>
    </figure>
  );
}

/* ---------- 2. Aantal zonnepanelen ---------- */

export const KWH_PER_PANEEL = 380;
const VERBRUIKEN = [1000, 2000, 3000, 4000, 5000];

function Paneel() {
  return (
    <svg viewBox="0 0 14 20" className="h-5 w-3.5 shrink-0 sm:h-6 sm:w-[17px]" aria-hidden>
      <rect x="0.5" y="0.5" width="13" height="19" rx="1.5" fill="#2b4256" />
      <path d="M7 1 V19 M1 7 H13 M1 13 H13" stroke="var(--accent-200)" strokeWidth="0.9" />
    </svg>
  );
}

/** Vijf rijen paneeliconen: zoveel panelen wekken op jaarbasis evenveel op als de warmtepomp verbruikt. */
export function PanelenVoorWarmtepomp() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Hoeveel panelen wekken op jaarbasis evenveel op als je warmtepomp verbruikt?</figcaption>
      <ul className="space-y-4 sm:space-y-3">
        {VERBRUIKEN.map(kwh => {
          const n = Math.ceil(kwh / KWH_PER_PANEEL);
          return (
            <li key={kwh} className="sm:grid sm:grid-cols-[170px_1fr] sm:items-center sm:gap-4">
              <p className="!m-0 flex justify-between gap-3 text-[14px] text-zinc-700 sm:block">
                <span>{getal(kwh)} kWh per jaar</span>
                <span className="font-semibold text-[var(--gijs-donkergroen)] sm:hidden">{n} panelen</span>
              </p>
              <div className="mt-1.5 flex items-center gap-3 sm:mt-0">
                <span className="flex flex-wrap gap-[3px]" role="img" aria-label={`${n} panelen`}>
                  {Array.from({ length: n }, (_, i) => <Paneel key={i} />)}
                </span>
                <span className="hidden whitespace-nowrap text-[14px] font-semibold text-[var(--gijs-donkergroen)] sm:inline">{n} panelen</span>
              </div>
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

/* ---------- 3. Zelf gebruiken of terugleveren ---------- */

const RIJEN = [
  { label: "Zelf gebruiken", toelichting: "1.000 kWh × € 0,30 die je niet hoeft in te kopen", bedrag: 300, kleur: "var(--accent-700)" },
  { label: "Terugleveren", toelichting: "1.000 kWh × € 0,05 terugleververgoeding", bedrag: 50, kleur: "var(--grey-400)" },
];

const euro = (n: number) => "€ " + getal(n);

/** Twee staven op dezelfde schaal: de waarde van 1.000 kWh zelf gebruikt of teruggeleverd. */
export function ZelfGebruikenOfTerugleveren() {
  const max = Math.max(...RIJEN.map(r => r.bedrag));
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Wat is 1.000 kWh zonnestroom waard?</figcaption>
      <dl className="space-y-4">
        {RIJEN.map(r => (
          <div key={r.label}>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[15px] font-semibold text-[var(--gijs-donkergroen)]">{r.label}</dt>
              <dd className="text-[15px] font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{euro(r.bedrag)}</dd>
            </div>
            <div className="mt-1.5 h-7 overflow-hidden rounded-md bg-white" aria-hidden>
              <div className="h-full rounded-md" style={{ width: `${(r.bedrag / max) * 100}%`, background: r.kleur }} />
            </div>
            <p className="!m-0 mt-1 text-[13px] text-zinc-600">{r.toelichting}</p>
          </div>
        ))}
      </dl>
      <p className="!m-0 mt-5 rounded-md bg-white px-4 py-3 text-[15px] text-zinc-700">
        <span className="font-semibold text-[var(--gijs-donkergroen)]">{euro(RIJEN[0].bedrag - RIJEN[1].bedrag)} verschil</span> in dit voorbeeld
      </p>
    </figure>
  );
}
