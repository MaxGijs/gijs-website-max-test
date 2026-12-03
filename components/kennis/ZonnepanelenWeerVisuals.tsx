// Visuals voor het kennisartikel "Wat leveren zonnepanelen op bij bewolkt weer?".
// Huisstijl als de andere kennisgrafieken: lichtgrijs vlak, titel als figcaption, teksten in HTML
// zodat ze op mobiel leesbaar blijven. Bron en toelichting staan als <Bron> onder de figuur.
// Cijfers: Milieu Centraal, "Hoe werken zonnepanelen?" (maandverdeling van Siderea, 1991-2020,
// en ongeveer 3,5 procent minder opbrengst per 10 graden temperatuurstijging). Gecontroleerd 3 december 2026.

import { FIGUUR, TITEL } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";
import { Paneel } from "@/components/kennis/OmvormerVisuals";

// Geen DS-tokens: gedempt zongeel (zelfde tint als de andere zonvisuals), lichtgrijze wolk en een
// gedempt saliegroen voor de maanden met minder opbrengst.
const ZON = "#c9a54e";
const WOLK = "#b9c1c6";
const WOLK_RAND = "#8f989e";
const LICHT_GROEN = "#9cb5a8";

/* ---------- 1. Direct en indirect zonlicht ---------- */

const PANELEN_X = [38, 96, 154, 212];

function DakMetPanelen() {
  return (
    <g>
      <polygon points="38,134 262,134 278,150 278,202 22,202 22,150" fill="var(--grey-200)" />
      {PANELEN_X.map(x => <Paneel key={x} x={x} y={142} b={50} h={54} />)}
    </g>
  );
}

function Pijlpunt({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
      <path d="M1,1 L9,5 L1,9" fill="none" stroke={ZON} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </marker>
  );
}

const STRALEN = [62, 106, 150, 194, 238];
const WOLKVORMEN = (
  <>
    <rect x="82" y="66" width="136" height="32" rx="16" />
    <circle cx="110" cy="70" r="24" />
    <circle cx="146" cy="56" r="32" />
    <circle cx="188" cy="68" r="25" />
  </>
);

function DirectZonlicht() {
  return (
    <svg viewBox="0 0 300 206" className="block h-auto w-full" role="img" aria-label="De zon schijnt rechtstreeks op vier zonnepanelen op een dak.">
      <defs><Pijlpunt id="zonlicht-pijl-direct" /></defs>
      <circle cx="150" cy="36" r="25" fill={ZON} />
      {STRALEN.map(x => (
        <line key={x} x1="150" y1="62" x2={x} y2="136" stroke={ZON} strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#zonlicht-pijl-direct)" />
      ))}
      <DakMetPanelen />
    </svg>
  );
}

function IndirectZonlicht() {
  return (
    <svg viewBox="0 0 300 206" className="block h-auto w-full" role="img" aria-label="De zon staat achter een wolk. Een deel van het licht komt door de wolk heen en bereikt de vier zonnepanelen op het dak.">
      <defs><Pijlpunt id="zonlicht-pijl-indirect" /></defs>
      <circle cx="184" cy="34" r="22" fill={ZON} />
      {/* eerst de vormen met rand, daarna dezelfde vormen zonder rand: alleen de buitenrand blijft zichtbaar */}
      <g fill={WOLK} stroke={WOLK_RAND} strokeWidth="4">{WOLKVORMEN}</g>
      <g fill={WOLK}>{WOLKVORMEN}</g>
      {[92, 150, 208].map(x => (
        <line key={x} x1={x} y1="106" x2={x + 10} y2="136" stroke={ZON} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 5" markerEnd="url(#zonlicht-pijl-indirect)" />
      ))}
      <DakMetPanelen />
    </svg>
  );
}

const ZONLICHT = [
  { titel: "Direct zonlicht", tekst: "Veel licht bereikt de zonnepanelen rechtstreeks.", Beeld: DirectZonlicht },
  { titel: "Indirect zonlicht", tekst: "Ook door de wolken bereikt een deel van het licht jouw zonnepanelen.", Beeld: IndirectZonlicht },
];

export function DirectIndirectZonlicht() {
  return (
    <figure className={FIGUUR}>
      <figcaption className="sr-only">Direct en indirect zonlicht op zonnepanelen</figcaption>
      <div className="grid gap-4 sm:grid-cols-2">
        {ZONLICHT.map(({ titel, tekst, Beeld }) => (
          <div key={titel} className="min-w-0 rounded-md bg-white p-4 sm:p-5">
            <Beeld />
            <p className="!m-0 mt-4 text-[16px] font-semibold leading-snug text-[var(--gijs-donkergroen)]">{titel}</p>
            <p className="!m-0 mt-1 text-[15px] leading-relaxed text-zinc-700">{tekst}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/* ---------- 2. Opbrengst per maand ---------- */

// Aandeel van de jaaropbrengst per maand in procenten (Siderea via Milieu Centraal, 1991-2020).
const MAANDEN: { maand: string; voluit: string; procent: number }[] = [
  { maand: "Jan", voluit: "januari", procent: 3 },
  { maand: "Feb", voluit: "februari", procent: 5 },
  { maand: "Mrt", voluit: "maart", procent: 9 },
  { maand: "Apr", voluit: "april", procent: 12 },
  { maand: "Mei", voluit: "mei", procent: 13 },
  { maand: "Jun", voluit: "juni", procent: 13 },
  { maand: "Jul", voluit: "juli", procent: 13 },
  { maand: "Aug", voluit: "augustus", procent: 11 },
  { maand: "Sep", voluit: "september", procent: 9 },
  { maand: "Okt", voluit: "oktober", procent: 7 },
  { maand: "Nov", voluit: "november", procent: 3 },
  { maand: "Dec", voluit: "december", procent: 2 },
];
const ZOMER = (i: number) => i >= 3 && i <= 8; // april tot en met september
const ZOMER_PROCENT = MAANDEN.filter((_, i) => ZOMER(i)).reduce((t, m) => t + m.procent, 0); // 71
const WINTER_PROCENT = 100 - ZOMER_PROCENT; // 29
const AS_MAX = 15;
const AS = [0, 5, 10, 15];
const hoogte = (p: number) => `${(p / AS_MAX) * 100}%`;

export function OpbrengstPerMaand() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL + " !mb-1"}>Opbrengst van zonnepanelen per maand</figcaption>
      <p className="!mt-0 !mb-7 text-[14px] text-zinc-500">Percentage van de jaarlijkse elektriciteitsopbrengst</p>
      <div
        role="img"
        aria-label={`Staafdiagram van de opbrengst per maand als percentage van de jaaropbrengst: ${MAANDEN.map(m => `${m.voluit} ${m.procent} procent`).join(", ")}.`}
      >
        <div className="flex gap-2 sm:gap-3" aria-hidden>
          <div className="relative w-8 shrink-0 text-right text-[12px] tabular-nums text-zinc-500 sm:w-9 sm:text-[13px]">
            {AS.map(a => <span key={a} className="absolute right-0 translate-y-1/2" style={{ bottom: hoogte(a) }}>{a}%</span>)}
          </div>
          <div className="relative h-52 min-w-0 flex-1 sm:h-60">
            {AS.map(a => (
              <div key={a} className={`absolute inset-x-0 border-t ${a === 0 ? "border-black/25" : "border-dashed border-black/10"}`} style={{ bottom: hoogte(a) }} />
            ))}
            <div className="absolute inset-0 grid grid-cols-12 gap-1 sm:gap-2">
              {MAANDEN.map((m, i) => (
                <div key={m.maand} className="relative h-full">
                  <span className="absolute inset-x-0 text-center text-[10px] font-medium tabular-nums text-zinc-700 min-[420px]:text-[12px] sm:text-[13px]" style={{ bottom: `calc(${hoogte(m.procent)} + 4px)` }}>
                    {m.procent}<span className="hidden min-[460px]:inline">%</span>
                  </span>
                  <div className="absolute inset-x-0 bottom-0 rounded-t-[4px]" style={{ height: hoogte(m.procent), background: ZOMER(i) ? "var(--accent-700)" : LICHT_GROEN }} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-2 flex gap-2 sm:gap-3" aria-hidden>
          <div className="w-8 shrink-0 sm:w-9" />
          <div className="grid min-w-0 flex-1 grid-cols-12 gap-1 text-center text-[10px] text-zinc-600 min-[420px]:text-[12px] sm:gap-2 sm:text-[13px]">
            {MAANDEN.map(m => <span key={m.maand}>{m.maand}</span>)}
          </div>
        </div>
      </div>
      <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-black/10 pt-5">
        <div>
          <dt className="text-[14px] text-zinc-600">April t/m september</dt>
          <dd className="m-0 mt-1 text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)] font-bold leading-none tracking-[-0.02em] text-[var(--accent-700)]">{ZOMER_PROCENT}%</dd>
          <dd className="m-0 mt-2 text-[14px] text-zinc-600">van de jaaropbrengst</dd>
        </div>
        <div>
          <dt className="text-[14px] text-zinc-600">Oktober t/m maart</dt>
          <dd className="m-0 mt-1 text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)] font-bold leading-none tracking-[-0.02em] text-[var(--gijs-donkergroen)]">{WINTER_PROCENT}%</dd>
          <dd className="m-0 mt-2 text-[14px] text-zinc-600">van de jaaropbrengst</dd>
        </div>
      </dl>
    </figure>
  );
}

/* ---------- 3. Warmte en opbrengst ---------- */

const WARMTE = [
  { label: "Referentietemperatuur", procent: 100, kleur: "var(--accent-700)" },
  { label: "Paneel 10 graden warmer", procent: 96.5, kleur: LICHT_GROEN },
];

export function WarmteEnOpbrengst() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL + " !mb-1"}>Meer warmte betekent niet automatisch meer elektriciteit</figcaption>
      <p className="!mt-0 !mb-7 text-[14px] text-zinc-500">Rekenvoorbeeld bij dezelfde hoeveelheid zonlicht</p>
      <dl className="m-0 space-y-5">
        {WARMTE.map(w => (
          <div key={w.label}>
            <div className="flex items-baseline justify-between gap-3 text-[15px]">
              <dt className="font-semibold text-zinc-800">{w.label}</dt>
              <dd className="m-0 font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{w.procent.toLocaleString("nl-NL")}%</dd>
            </div>
            <div className="mt-2 h-5 rounded-[5px]" aria-hidden style={{ width: `${w.procent}%`, background: w.kleur }} />
          </div>
        ))}
      </dl>
    </figure>
  );
}
