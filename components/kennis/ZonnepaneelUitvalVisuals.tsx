// Visuals voor het kennisartikel over zonnepanelen die uitvallen bij zon. Zelfde huisstijl als de
// andere kennisgrafieken: lichtgrijs vlak, titel als figcaption. Teksten staan in HTML (niet in de
// SVG), zodat ze op mobiel leesbaar blijven. Toelichting staat als <Bron> onder de figuur.

const FIGUUR = "my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7";
const TITEL = "mb-5 font-semibold text-[var(--gijs-donkergroen)]";

// Geen DS-token: gedempt rood voor uitval en zongeel, dezelfde tinten als in NettariefGrafiek.
const ROOD = "#a84f3e";
const ZON = "#d8bb6c";

const HUIZEN = [
  { cx: 100, label: "Levert terug", uit: false },
  { cx: 300, label: "Levert terug", uit: false },
  { cx: 500, label: "Omvormer uit", uit: true },
];

function Huis({ cx, uit }: { cx: number; uit: boolean }) {
  return (
    <g>
      {/* dak met zonnepanelen */}
      <polygon points={`${cx - 88},112 ${cx - 46},52 ${cx + 46},52 ${cx + 88},112`} fill="var(--grey-400)" />
      <polygon points={`${cx + 4},60 ${cx + 40},60 ${cx + 60},102 ${cx + 14},102`} fill="#2b4256" stroke="var(--accent-200)" strokeWidth="1.5" />
      <line x1={cx + 22} y1="60" x2={cx + 37} y2="102" stroke="var(--accent-200)" strokeWidth="1.5" />
      <line x1={cx + 9} y1="81" x2={cx + 50} y2="81" stroke="var(--accent-200)" strokeWidth="1.5" />
      {/* gevel */}
      <rect x={cx - 72} y="112" width="144" height="92" fill="white" stroke="var(--grey-200)" strokeWidth="2" />
      <rect x={cx - 58} y="128" width="28" height="24" fill="var(--accent-100)" />
      <rect x={cx + 30} y="128" width="28" height="24" fill="var(--accent-100)" />
      <rect x={cx - 13} y="152" width="26" height="52" fill="var(--grey-200)" />
      {/* omvormer met status */}
      <rect x={cx + 34} y="164" width="20" height="26" rx="3" fill="var(--grey-100)" stroke="var(--grey-400)" strokeWidth="1.5" />
      {uit ? (
        <g>
          <circle cx={cx + 54} cy="164" r="11" fill={ROOD} />
          <path d={`M${cx + 49.5},159.5 l9,9 M${cx + 58.5},159.5 l-9,9`} stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ) : (
        <circle cx={cx + 44} cy="172" r="3.5" fill="var(--accent-600)" />
      )}
      {/* pijl naar het net */}
      {uit ? (
        <line x1={cx} y1="212" x2={cx} y2="254" stroke={ROOD} strokeWidth="4" strokeDasharray="5 6" />
      ) : (
        <>
          <line x1={cx} y1="212" x2={cx} y2="248" stroke="var(--accent-700)" strokeWidth="4" />
          <polygon points={`${cx - 8},244 ${cx + 8},244 ${cx},258`} fill="var(--accent-700)" />
        </>
      )}
    </g>
  );
}

/** Meerdere woningen leveren tegelijk terug, de spanning loopt op en één omvormer schakelt uit. */
export function NetspanningIllustratie() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Waarom loopt de netspanning op?</figcaption>
      <svg
        viewBox="0 0 600 274"
        className="block h-auto w-full"
        role="img"
        aria-label="Drie woningen met zonnepanelen. Twee woningen leveren stroom terug aan hetzelfde lokale net. Daardoor loopt de spanning op en schakelt de omvormer van de derde woning zichzelf uit."
      >
        <circle cx="30" cy="34" r="17" fill={ZON} />
        {HUIZEN.map(h => <Huis key={h.cx} cx={h.cx} uit={h.uit} />)}
        <line x1="40" y1="264" x2="560" y2="264" stroke="var(--grey-400)" strokeWidth="10" strokeLinecap="round" />
      </svg>
      <div className="mt-2 grid grid-cols-3 text-center text-[13px] font-medium sm:text-sm" aria-hidden>
        {HUIZEN.map(h => <span key={h.cx} style={h.uit ? { color: ROOD } : undefined} className={h.uit ? "" : "text-zinc-700"}>{h.label}</span>)}
      </div>
      <div className="mx-auto mt-5 max-w-sm rounded-[var(--radius-md,10px)] px-4 py-3 text-center" style={{ background: "rgba(168,79,62,0.1)" }}>
        <p className="!m-0 text-[15px] text-zinc-800">Spanning loopt lokaal op</p>
        <p className="!m-0 text-[15px] font-semibold" style={{ color: ROOD }}>Bovengrens: 253 volt</p>
      </div>
    </figure>
  );
}

// Opbrengstcurve van 06:00 tot 18:00 met een piek van 4 kW rond 12:00 (illustratief).
const B = 600, H = 260, KW_MAX = 4.4;
const START = 6, EIND = 18;
const UITVAL: [number, number][] = [[10, 11.25], [12.5, 14]];
const x = (t: number) => ((t - START) / (EIND - START)) * B;
const y = (kw: number) => H - (kw / KW_MAX) * H;
const opbrengst = (t: number) => 4 * Math.pow(Math.sin((Math.PI * (t - START)) / (EIND - START)), 1.5);
const stappen = (van: number, tot: number) => Array.from({ length: Math.round((tot - van) * 20) + 1 }, (_, i) => van + i / 20);
const pt = (t: number, kw: number) => `${x(t).toFixed(1)},${y(kw).toFixed(1)}`;

const normaal = "M" + stappen(START, EIND).map(t => pt(t, opbrengst(t))).join(" L");
const gemist = UITVAL.map(([a, b]) => `M${pt(a, 0)} L` + stappen(a, b).map(t => pt(t, opbrengst(t))).join(" L") + ` L${pt(b, 0)} Z`);
const metUitval = (() => {
  let d = "M" + stappen(START, UITVAL[0][0]).map(t => pt(t, opbrengst(t))).join(" L");
  UITVAL.forEach(([a, b], i) => {
    const volgende = UITVAL[i + 1]?.[0] ?? EIND;
    d += ` L${pt(a, 0)} L${pt(b, 0)} L` + stappen(b, volgende).map(t => pt(t, opbrengst(t))).join(" L");
  });
  return d;
})();

const RASTER = [0, 1, 2, 3, 4];
const UREN = [6, 9, 12, 15, 18];

/** Normale opbrengst tegenover een opbrengst met twee onderbrekingen; het verschil is de gemiste opbrengst. */
export function OpbrengstUitvalGrafiek() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Hoe herken je uitval in de opbrengstgrafiek?</figcaption>
      <div className="flex gap-2">
        <div className="relative w-9 shrink-0 text-right text-[12px] tabular-nums text-zinc-500" aria-hidden>
          {RASTER.map(r => <span key={r} className="absolute right-0 translate-y-1/2" style={{ bottom: `${(r / KW_MAX) * 100}%` }}>{r} kW</span>)}
        </div>
        <div className="min-w-0 flex-1">
          <svg
            viewBox={`0 0 ${B} ${H}`}
            className="block h-auto w-full overflow-visible"
            role="img"
            aria-label="Op een zonnige dag stijgt de opbrengst vanaf 06:00 naar ongeveer 4 kW rond 12:00 en daalt richting 18:00. Bij uitval zakt de opbrengst tussen 10:00 en 11:15 en tussen 12:30 en 14:00 naar nul. Het vlak tussen beide lijnen is de gemiste opbrengst."
          >
            {RASTER.map(r => <line key={r} x1="0" x2={B} y1={y(r)} y2={y(r)} stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />)}
            {gemist.map((d, i) => <path key={i} d={d} fill={ROOD} fillOpacity="0.14" />)}
            <path d={metUitval} fill="none" stroke={ROOD} strokeWidth="3.5" strokeLinejoin="round" />
            <path d={normaal} fill="none" stroke="var(--accent-700)" strokeWidth="3.5" strokeDasharray="9 7" />
          </svg>
          <div className="relative mt-2 h-4 text-[12px] tabular-nums text-zinc-500" aria-hidden>
            {UREN.map((u, i) => (
              <span key={u} className={(i % 2 ? "hidden sm:inline " : "") + "absolute " +(i === 0 ? "" : i === UREN.length - 1 ? "-translate-x-full" : "-translate-x-1/2")} style={{ left: `${(x(u) / B) * 100}%` }}>
                {String(u).padStart(2, "0")}:00
              </span>
            ))}
          </div>
        </div>
      </div>
      <ul className="mt-5 mb-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[13px] text-zinc-600" aria-hidden>
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-0 w-5 border-t-[3px] border-dashed border-[var(--accent-700)]" />Normale opbrengst</li>
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-[3px] w-5" style={{ background: ROOD }} />Opbrengst met uitval</li>
        <li className="m-0 flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-[3px]" style={{ background: "rgba(168,79,62,0.18)" }} />Gemiste opbrengst</li>
      </ul>
    </figure>
  );
}
