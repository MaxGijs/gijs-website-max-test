// Visuals voor het kennisartikel "Wat is het verschil tussen een omvormer en micro-omvormers?".
// Huisstijl als de andere kennisgrafieken: lichtgrijs vlak, titel als figcaption, koppen en
// conclusies in HTML zodat ze op mobiel leesbaar blijven. Toelichting staat als <Bron> onder de figuur.

import type { ReactNode } from "react";
import { FIGUUR, TITEL } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";

// Geen DS-tokens: gedempt zongeel voor gelijkstroom (zelfde tint als de warmtepompgrafieken) en
// de paneelkleur uit de rekenhulp op de zonnepanelenpagina.
const DC = "#b8913a";
const AC = "var(--accent-700)";
const PANEEL = "#2b4256";
const KAST = "var(--grey-400)";

/* ---------- 1. Werkingsschema centrale omvormer en micro-omvormers ---------- */

// Vier panelen naast elkaar; middelpunt van paneel i.
const PX = [26, 86, 146, 206];
const PB = 50, PH = 56, PY = 10;
const pm = (i: number) => PX[i] + PB / 2;
const MIDDEN = 141;

/** Zonnepaneel in de huisstijl van de kennisvisuals; ook gebruikt in ZonnepanelenWeerVisuals. */
export function Paneel({ x, y, b, h, gedimd = false }: { x: number; y: number; b: number; h: number; gedimd?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={b} height={h} rx="3" fill={PANEEL} />
      <path d={`M${x + b / 2} ${y + 2} V${y + h - 2} M${x + 2} ${y + h / 3} H${x + b - 2} M${x + 2} ${y + (2 * h) / 3} H${x + b - 2}`} stroke="var(--accent-200)" strokeWidth="1.2" strokeOpacity={gedimd ? 0.35 : 1} />
    </g>
  );
}

/** Woning onderaan het schema: hier komt de wisselstroom binnen via de meterkast. */
function Woning() {
  return (
    <g>
      <polygon points={`${MIDDEN - 32},222 ${MIDDEN},200 ${MIDDEN + 32},222`} fill="white" stroke={KAST} strokeWidth="2" strokeLinejoin="round" />
      <rect x={MIDDEN - 25} y="222" width="50" height="32" fill="white" stroke={KAST} strokeWidth="2" />
      <rect x={MIDDEN - 6} y="236" width="12" height="18" fill="var(--grey-200)" />
    </g>
  );
}

function Legenda({ kleur, label }: { kleur: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 28 8" className="h-2 w-7" aria-hidden>
        <line x1="1" y1="4" x2="27" y2="4" stroke={kleur} strokeWidth="4" strokeLinecap="round" />
      </svg>
      {label}
    </span>
  );
}

function SchemaKaart({ titel, beschrijving, children }: { titel: string; beschrijving: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-md bg-white p-4 sm:p-5">
      <p className="!m-0 text-[16px] font-semibold text-[var(--gijs-donkergroen)]">{titel}</p>
      <svg viewBox="0 0 282 258" className="mx-auto mt-4 block h-auto w-full max-w-[300px]" role="img" aria-label={beschrijving}>
        {children}
        <Woning />
      </svg>
      <p className="!m-0 mt-2 text-center text-[13px] text-zinc-600">Naar meterkast en woning</p>
    </div>
  );
}

export function OmvormerSchema() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Zo loopt de stroom bij beide systemen</figcaption>
      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-zinc-700" aria-hidden>
        <Legenda kleur={DC} label="Gelijkstroom" />
        <Legenda kleur={AC} label="Wisselstroom" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <SchemaKaart
          titel="Centrale omvormer"
          beschrijving="Vier zonnepanelen zijn met elkaar verbonden. De gelijkstroom van alle vier gaat naar één centrale omvormer. Daarna gaat de wisselstroom naar de meterkast en de woning."
        >
          {/* panelen in serie: gelijkstroom tussen de panelen en naar de omvormer */}
          <g stroke={DC} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {[0, 1, 2].map(i => <line key={i} x1={PX[i] + PB} y1={PY + PH / 2} x2={PX[i + 1]} y2={PY + PH / 2} />)}
            <path d={`M${pm(0)} ${PY + PH} V96 H${MIDDEN - 13} V118`} />
            <path d={`M${pm(3)} ${PY + PH} V96 H${MIDDEN + 13} V118`} />
          </g>
          {PX.map(x => <Paneel key={x} x={x} y={PY} b={PB} h={PH} />)}
          {/* omvormer met het symbool gelijkstroom naar wisselstroom */}
          <rect x={MIDDEN - 30} y="118" width="60" height="48" rx="6" fill="white" stroke={KAST} strokeWidth="2" />
          <line x1={MIDDEN - 24} y1="160" x2={MIDDEN + 24} y2="124" stroke={KAST} strokeWidth="1.5" />
          <path d={`M${MIDDEN - 22} 130 h14 M${MIDDEN - 22} 136 h14`} stroke={DC} strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M${MIDDEN + 6} 153 q4 -7 8 0 t8 0`} stroke={AC} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <text x={MIDDEN + 38} y="147" fontSize="14" fill="#52525b">Omvormer</text>
          <line x1={MIDDEN} y1="166" x2={MIDDEN} y2="198" stroke={AC} strokeWidth="3.5" strokeLinecap="round" />
        </SchemaKaart>
        <SchemaKaart
          titel="Micro-omvormers"
          beschrijving="Vier zonnepanelen met onder elk paneel een eigen micro-omvormer. Elk paneel levert gelijkstroom aan zijn eigen micro-omvormer. De wisselstroom van alle vier komt samen in één leiding naar de meterkast en de woning."
        >
          {PX.map((x, i) => (
            <g key={x}>
              <line x1={pm(i)} y1={PY + PH} x2={pm(i)} y2="82" stroke={DC} strokeWidth="3.5" strokeLinecap="round" />
              <line x1={pm(i)} y1="102" x2={pm(i)} y2="140" stroke={AC} strokeWidth="3.5" strokeLinecap="round" />
              <Paneel x={x} y={PY} b={PB} h={PH} />
              <rect x={pm(i) - 15} y="82" width="30" height="20" rx="4" fill="white" stroke={KAST} strokeWidth="2" />
              <path d={`M${pm(i) - 8} 92 q4 -6 8 0 t8 0`} stroke={AC} strokeWidth="2" fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d={`M${pm(0)} 140 H${pm(3)} M${MIDDEN} 140 V198`} stroke={AC} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </SchemaKaart>
      </div>
    </figure>
  );
}

/* ---------- 2. Hetzelfde dak met en zonder schaduw ---------- */

// Tien panelen in twee rijen van vijf op een dak in bovenaanzicht.
const DAK = { x: 74, y: 34, b: 230, h: 150 };
const KOLOMMEN = [0, 1, 2, 3, 4];
const RIJEN = [0, 1];
const KB = 38, KH = 56, TUSSEN = 5;
const kx = (k: number) => DAK.x + 12 + k * (KB + TUSSEN);
const ry = (r: number) => DAK.y + 17 + r * (KH + TUSSEN);

function Dak({ schaduw }: { schaduw: boolean }) {
  return (
    <svg
      viewBox="0 0 320 200"
      className="block h-auto w-full"
      role="img"
      aria-label={schaduw
        ? "Bovenaanzicht van een dak met tien zonnepanelen in twee rijen van vijf. Een boom links naast het huis werpt schaduw op de twee panelen in de linker kolom."
        : "Bovenaanzicht van een dak met tien zonnepanelen in twee rijen van vijf. Er valt geen schaduw op de panelen."}
    >
      {/* zon linksboven: de schaduw van de boom valt daardoor naar rechts, over het dak */}
      <circle cx="26" cy="24" r="14" fill="#c9a54e" />
      <rect x={DAK.x} y={DAK.y} width={DAK.b} height={DAK.h} rx="4" fill="var(--grey-200)" stroke={KAST} strokeWidth="2" />
      {RIJEN.map(r => KOLOMMEN.map(k => <Paneel key={`${r}-${k}`} x={kx(k)} y={ry(r)} b={KB} h={KH} gedimd={schaduw && k === 0} />))}
      {schaduw && (
        <g>
          <defs>
            <filter id="omvormer-schaduw-zacht" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          <rect x={DAK.x - 14} y={ry(0) - 8} width={kx(0) + KB - DAK.x + 12} height={2 * KH + TUSSEN + 16} rx="22" fill="#141c22" opacity="0.55" filter="url(#omvormer-schaduw-zacht)" />
          {/* boom naast het huis */}
          <rect x="36" y="118" width="9" height="40" rx="3" fill="#7a5c3e" />
          <circle cx="40" cy="104" r="24" fill="var(--accent-700)" />
          <circle cx="26" cy="86" r="17" fill="var(--accent-600)" />
          <circle cx="54" cy="82" r="18" fill="var(--accent-600)" />
          <circle cx="40" cy="70" r="16" fill="var(--accent-500)" />
        </g>
      )}
    </svg>
  );
}

const DAKEN = [
  {
    schaduw: false,
    titel: "Dak zonder veel schaduw",
    zin: "Alle tien de zonnepanelen ontvangen ongeveer evenveel zonlicht.",
    conclusie: "Een centrale omvormer kan goed passen.",
  },
  {
    schaduw: true,
    titel: "Dak met gedeeltelijke schaduw",
    zin: "Door een boom ontvangen twee zonnepanelen minder zonlicht.",
    conclusie: "Micro-omvormers of optimizers kunnen extra voordeel bieden.",
  },
];

export function SchaduwOpDak() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Hetzelfde dak, met en zonder schaduw</figcaption>
      <div className="grid gap-4 sm:grid-cols-2">
        {DAKEN.map(d => (
          <div key={d.titel} className="flex min-w-0 flex-col rounded-md bg-white p-4 sm:p-5">
            <Dak schaduw={d.schaduw} />
            <div className="flex-1 pb-3">
              <p className="!m-0 mt-4 text-[16px] font-semibold leading-snug text-[var(--gijs-donkergroen)]">{d.titel}</p>
              <p className="!m-0 mt-1 text-[15px] leading-relaxed text-zinc-700">{d.zin}</p>
            </div>
            <p className="!m-0 border-t border-[var(--border-default)] pt-3 text-[15px] font-semibold leading-snug text-[var(--accent-700)]">{d.conclusie}</p>
          </div>
        ))}
      </div>
      <p className="!m-0 mt-4 text-[13px] leading-relaxed text-zinc-500">
        Illustratief voorbeeld met tien zonnepanelen. De werkelijke opbrengst verschilt per installatie.
      </p>
    </figure>
  );
}
