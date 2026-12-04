// Visuals en cijfers voor het kennisartikel "Warmtenet wordt duurder in 2027: wat kun je doen tegen de hoge kosten?".
// Alle bedragen zijn ACM-maximumtarieven inclusief btw voor een kleine aansluiting (tot 100 kW) met verwarming en
// warm kraanwater, inclusief meettarief en huur van een individuele afleverset. Bron: ACM, "Tarieven warmte en koude"
// en "Tarievenbesluit warmte 2027" (4 december 2026), gecontroleerd op 4 december 2026. De vaste kosten 2026 komen
// overeen met de ACM-publicatie (maximaal € 827,91). Met 25 GJ geeft dit € 1.852 (2026) en € 2.386 (2027), net als
// het ACM-voorbeeld. Het artikel rekent met 20 GJ: volgens Milieu Centraal het gemiddelde verbruik van huishoudens
// met een warmtenet.

import { FIGUUR, TITEL } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";

export const ACM_TARIEVEN_URL = "https://www.acm.nl/nl/energie/warmte-en-koude/warmtetarieven/tarieven-warmte-en-koude";

const TARIEVEN = {
  2026: { perGj: 40.97, vastrecht: 615.66, meettarief: 33.73, afleverset: 178.51, afsluiten: 3904.26 },
  2027: { perGj: 59.31, vastrecht: 683.95, meettarief: 35.51, afleverset: 184.08, afsluiten: 1180.09 },
} as const;
type Jaar = keyof typeof TARIEVEN;

/** Gemiddeld warmteverbruik van huishoudens met een warmtenet (Milieu Centraal). */
export const VOORBEELD_GJ = 20;
/** Rekenvoorbeeld van de ACM, waar de vaak genoemde stijging van € 534 vandaan komt. */
export const ACM_VOORBEELD_GJ = 25;

export const vasteKosten = (j: Jaar) => TARIEVEN[j].vastrecht + TARIEVEN[j].meettarief + TARIEVEN[j].afleverset;
export const tariefPerGj = (j: Jaar) => TARIEVEN[j].perGj;
export const totaal = (j: Jaar, gj = VOORBEELD_GJ) => vasteKosten(j) + gj * TARIEVEN[j].perGj;
export const afsluitTarief = (j: Jaar) => TARIEVEN[j].afsluiten;

/** "€ 1.852" of met centen "€ 59,31". */
export const euro = (n: number, centen = false) =>
  "€ " + n.toLocaleString("nl-NL", { minimumFractionDigits: centen ? 2 : 0, maximumFractionDigits: centen ? 2 : 0 });

// Geen DS-tokens: gedempt saliegroen voor de vaste kosten, zelfde tint als de andere kennisgrafieken.
const VAST = "#9cb5a8";
const VERBRUIK = "var(--accent-700)";
const ONDERTITEL = "!mt-0 !mb-5 text-[14px] text-zinc-500";
const VOETNOOT = "!m-0 mt-6 border-t border-black/10 pt-4 text-[16px] font-semibold text-[var(--accent-700)]";

const JAREN: Jaar[] = [2026, 2027];

export function WarmtenetKosten() {
  const max = totaal(2027);
  const verschil = totaal(2027) - totaal(2026);
  const procent = (totaal(2027) / totaal(2026) - 1) * 100;
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL + " !mb-1"}>Wat kost stadsverwarming per jaar?</figcaption>
      <p className={ONDERTITEL}>Voorbeeld: {VOORBEELD_GJ} GJ per jaar, het gemiddelde bij een warmtenet, bij de maximale ACM-tarieven</p>
      <div className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-zinc-700" aria-hidden>
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-[3px]" style={{ background: VAST }} />Vaste kosten</span>
        <span className="inline-flex items-center gap-2"><span className="size-3 rounded-[3px]" style={{ background: VERBRUIK }} />Warmteverbruik</span>
      </div>
      <dl className="m-0 space-y-6">
        {JAREN.map(j => (
          <div key={j}>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[15px] font-semibold text-zinc-800">{j}</dt>
              <dd className="m-0 text-[17px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{euro(totaal(j))}</dd>
            </div>
            <div className="mt-2 flex h-6 overflow-hidden rounded-[5px]" aria-hidden style={{ width: `${(totaal(j) / max) * 100}%` }}>
              <div style={{ width: `${(vasteKosten(j) / totaal(j)) * 100}%`, background: VAST }} />
              <div className="flex-1" style={{ background: VERBRUIK }} />
            </div>
            <dd className="m-0 mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] tabular-nums text-zinc-600">
              <span>Vaste kosten {euro(vasteKosten(j))}</span>
              <span>Verbruik {VOORBEELD_GJ} GJ × {euro(tariefPerGj(j), true)}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className={VOETNOOT}>
        {euro(verschil)} meer per jaar (+{procent.toLocaleString("nl-NL", { maximumFractionDigits: 1 })}%)
      </p>
    </figure>
  );
}

/** Rekenvoorbeelden, geen gemeten isolatiebesparingen: x procent van {VOORBEELD_GJ} GJ tegen het maximumtarief 2027. */
export const BESPARING_SCENARIOS = [10, 20, 30].map(procent => {
  const gj = (VOORBEELD_GJ * procent) / 100;
  return { procent, gj, besparing: gj * tariefPerGj(2027) };
});

export function WarmtenetBesparing() {
  const max = Math.max(...BESPARING_SCENARIOS.map(s => s.besparing));
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL + " !mb-1"}>Besparing per jaar bij minder warmteverbruik</figcaption>
      <p className={ONDERTITEL}>Voorbeeld: {VOORBEELD_GJ} GJ per jaar en {euro(tariefPerGj(2027), true)} per GJ, het maximumtarief voor 2027</p>
      <dl className="m-0 space-y-5">
        {BESPARING_SCENARIOS.map(s => (
          <div key={s.procent}>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[15px] font-semibold text-zinc-800">
                {s.procent}% minder <span className="font-normal text-zinc-500">({s.gj.toLocaleString("nl-NL")} GJ)</span>
              </dt>
              <dd className="m-0 text-[17px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{euro(s.besparing)}</dd>
            </div>
            <div className="mt-2 h-6 rounded-[5px]" aria-hidden style={{ width: `${(s.besparing / max) * 100}%`, background: VERBRUIK }} />
          </div>
        ))}
      </dl>
      <p className={VOETNOOT}>De vaste kosten van {euro(vasteKosten(2027))} per jaar blijven gelijk</p>
    </figure>
  );
}
