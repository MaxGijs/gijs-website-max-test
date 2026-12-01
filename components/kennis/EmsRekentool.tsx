"use client";

import { useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { Button } from "@/components/ds/core/Button";

// Interactieve EMS-rekentool voor het kennisartikel /kennis/energiemanagementsysteem-ems.
// Alles rekent in de browser; geen API, geen persoonsgegevens. Eén analytics-event
// (`ems_calculator_used`) bij de eerste echte interactie per weergave.

type Sleutel = "opwek" | "eigen" | "inkoop" | "terug" | "maand" | "aanschaf";

type VeldDef = { sleutel: Sleutel; label: string; min: number; max: number; stap: number; soort: "kwh" | "procent" | "euro2" | "euro0" };

const VELDEN: VeldDef[] = [
  { sleutel: "opwek", label: "Jaarlijkse opbrengst zonnepanelen", min: 1000, max: 10000, stap: 250, soort: "kwh" },
  { sleutel: "eigen", label: "Huidig eigen gebruik zonnestroom", min: 10, max: 90, stap: 5, soort: "procent" },
  { sleutel: "inkoop", label: "Inkoopprijs per kWh", min: 0.1, max: 0.5, stap: 0.01, soort: "euro2" },
  { sleutel: "terug", label: "Netto terugleververgoeding per kWh", min: -0.05, max: 0.25, stap: 0.01, soort: "euro2" },
  { sleutel: "maand", label: "Maandelijkse EMS-kosten", min: 0, max: 25, stap: 1, soort: "euro0" },
  { sleutel: "aanschaf", label: "Aanschaf- en installatiekosten", min: 0, max: 1500, stap: 50, soort: "euro0" },
];

export const EMS_STANDAARD: Record<Sleutel, number> = { opwek: 3500, eigen: 30, inkoop: 0.25, terug: 0.05, maand: 10, aanschaf: 300 };
export const EMS_SCENARIOS = [250, 500, 750, 1000, 1500];

const getal = (n: number, dec = 0) => n.toLocaleString("nl-NL", { minimumFractionDigits: dec, maximumFractionDigits: dec });
/** Eurobedrag in Nederlandse notatie; negatief als "−€ 70". */
export const euro = (n: number, dec = 0) => {
  const afgerond = Number(n.toFixed(dec));
  return (afgerond < 0 ? "−" : "") + "€ " + getal(Math.abs(afgerond), dec);
};

function toon(v: VeldDef, n: number) {
  if (v.soort === "kwh") return `${getal(n)} kWh`;
  if (v.soort === "procent") return `${getal(n)}%`;
  return euro(n, v.soort === "euro2" ? 2 : 0);
}

function invoerTekst(v: VeldDef, n: number) {
  return v.soort === "euro2" ? getal(n, 2) : String(n);
}

/** Leest "0,25", "0.25", "3.500" of "€ 10" als getal; null bij ongeldige invoer. */
function leesGetal(tekst: string, v: VeldDef): number | null {
  let t = tekst.replace(/[€%\s]|kwh/gi, "").replace(/[−–]/g, "-");
  if (v.soort === "euro2") t = t.replace(",", ".");
  else t = t.replace(/[.,]/g, "");
  if (t === "" || t === "-") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

const klem = (v: VeldDef, n: number) => Math.min(v.max, Math.max(v.min, n));

export type EmsScenario = { kwh: number; binnenOverschot: boolean; bruto: number; netto: number; terugverdientijd: number | null };

/** Alle berekeningen van de rekentool, los van de weergave zodat ze te testen zijn. */
export function berekenEms(w: Record<Sleutel, number>) {
  const overschot = Math.round(w.opwek * (1 - w.eigen / 100));
  const waardePerKwh = Math.round((w.inkoop - w.terug) * 100) / 100;
  const abonnementJaar = w.maand * 12;
  const nodigVoorAbonnement = abonnementJaar === 0 ? 0 : waardePerKwh > 0 ? Math.ceil(abonnementJaar / waardePerKwh - 1e-9) : null;
  const scenarios: EmsScenario[] = EMS_SCENARIOS.map(kwh => {
    const bruto = kwh * waardePerKwh;
    const netto = bruto - abonnementJaar;
    return { kwh, binnenOverschot: kwh <= overschot, bruto, netto, terugverdientijd: netto > 0 ? w.aanschaf / netto : null };
  });
  return { overschot, waardePerKwh, abonnementJaar, nodigVoorAbonnement, scenarios };
}

const POSITIEF = "var(--accent-700)";
const NEGATIEF = "#a84f3e";

function Netto({ n }: { n: number }) {
  const r = Math.round(n);
  if (r === 0) return <span className="font-semibold text-zinc-600">€ 0 <span className="text-[12px] font-normal">(quitte)</span></span>;
  return (
    <span className="font-semibold" style={{ color: r > 0 ? POSITIEF : NEGATIEF }}>
      {euro(n)} <span className="text-[12px] font-normal">{r > 0 ? "voordeel" : "nadeel"}</span>
    </span>
  );
}

function terugverdienTekst(s: EmsScenario, aanschaf: number) {
  if (s.terugverdientijd === null) return <><span aria-hidden>–</span><span className="sr-only">Niet terug te verdienen</span></>;
  if (aanschaf === 0) return "Geen aanschafkosten";
  return `${getal(s.terugverdientijd, 1)} jaar`;
}

function Veld({ v, waarde, onWaarde }: { v: VeldDef; waarde: number; onWaarde: (n: number) => void }) {
  const id = useId();
  const [concept, setConcept] = useState<string | null>(null);
  return (
    <div className="py-4 first:pt-0 last:pb-1">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-zinc-700">{v.label}</label>
        <span className="relative shrink-0">
          {v.soort.startsWith("euro") && <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-zinc-500">€</span>}
          <input
          type="text"
          inputMode={v.soort === "euro2" ? "decimal" : "numeric"}
          aria-label={`${v.label}, invoeren`}
          value={concept ?? invoerTekst(v, waarde)}
          onFocus={() => setConcept(invoerTekst(v, waarde))}
          onChange={e => {
            setConcept(e.target.value);
            const n = leesGetal(e.target.value, v);
            if (n !== null && n >= v.min && n <= v.max) onWaarde(n);
          }}
          onBlur={() => {
            const n = leesGetal(concept ?? "", v);
            if (n !== null) onWaarde(klem(v, n));
            setConcept(null);
          }}
          onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
          className={"w-[8.5rem] rounded-[10px] border border-black/[0.12] bg-white py-1.5 text-right text-[15px] font-semibold tabular-nums text-[var(--gijs-donkergroen)] focus:border-[var(--accent-600)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-200)] " + (v.soort === "kwh" ? "pl-3 pr-12" : v.soort === "procent" ? "pl-3 pr-8" : "pl-7 pr-3")}
          />
          {(v.soort === "kwh" || v.soort === "procent") && <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-zinc-500">{v.soort === "kwh" ? "kWh" : "%"}</span>}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={v.min}
        max={v.max}
        step={v.stap}
        value={waarde}
        aria-valuetext={toon(v, waarde)}
        onChange={e => onWaarde(Number(e.target.value))}
        className="ems-slider w-full"
      />
      <div className="mt-1 flex justify-between text-[12px] tabular-nums text-zinc-500" aria-hidden>
        <span>{toon(v, v.min)}</span>
        <span>{toon(v, v.max)}</span>
      </div>
    </div>
  );
}

export function EmsRekentool({ artikel }: { artikel: string }) {
  const [w, setW] = useState(EMS_STANDAARD);
  const gemeten = useRef(false);
  const gebruikt = () => {
    if (gemeten.current) return;
    gemeten.current = true;
    track({ name: "ems_calculator_used", artikel });
  };
  const zet = (k: Sleutel, n: number) => {
    const nieuw = Math.round(n * 100) / 100;
    if (w[k] === nieuw) return;
    gebruikt();
    setW(oud => ({ ...oud, [k]: nieuw }));
  };
  const r = berekenEms(w);
  const geenWaarde = r.waardePerKwh <= 0;
  const teWeinigOverschot = r.nodigVoorAbonnement !== null && r.nodigVoorAbonnement > r.overschot;
  const isStandaard = (Object.keys(EMS_STANDAARD) as Sleutel[]).every(k => w[k] === EMS_STANDAARD[k]);

  return (
    <section aria-labelledby="ems-rekentool-titel" className="my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7">
      <style>{`
        .ems-slider{-webkit-appearance:none;appearance:none;height:28px;background:transparent;cursor:pointer}
        .ems-slider::-webkit-slider-runnable-track{height:6px;border-radius:999px;background:var(--grey-200)}
        .ems-slider::-moz-range-track{height:6px;border-radius:999px;background:var(--grey-200)}
        .ems-slider::-webkit-slider-thumb{-webkit-appearance:none;margin-top:-9px;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid var(--gijs-donkergroen);box-shadow:0 1px 4px rgba(0,0,0,.15)}
        .ems-slider::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--gijs-donkergroen)}
        .ems-slider:focus-visible{outline:none}
        .ems-slider:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 4px var(--accent-200)}
        .ems-slider:focus-visible::-moz-range-thumb{box-shadow:0 0 0 4px var(--accent-200)}
      `}</style>
      <h3 id="ems-rekentool-titel" className="!m-0 text-[1em] font-semibold leading-snug text-[var(--gijs-donkergroen)]">Is een EMS voor jou het geld waard?</h3>
      <p className="!mb-5 !mt-1 text-sm text-zinc-600">Pas de gegevens aan op basis van jouw woning, energiecontract en de kosten van het EMS. De uitkomsten veranderen direct.</p>

      <div className="divide-y divide-black/[0.06] rounded-md bg-white px-4 py-4 sm:px-5">
        {VELDEN.map(v => <Veld key={v.sleutel} v={v} waarde={w[v.sleutel]} onWaarde={n => zet(v.sleutel, n)} />)}
      </div>

      <div className="mt-6">
        <dl aria-live="polite" className="!mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-zinc-600">Huidig jaarlijks overschot zonnestroom</dt>
            <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{getal(Math.round(r.overschot))} kWh</dd>
          </div>
          <div>
            <dt className="text-sm text-zinc-600">Waarde per extra zelf gebruikte kWh</dt>
            <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{euro(r.waardePerKwh, 2)}</dd>
          </div>
          <div>
            <dt className="text-sm text-zinc-600">Extra zelfverbruik nodig voor de abonnementskosten</dt>
            <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{r.nodigVoorAbonnement === null ? "Niet haalbaar" : `${getal(r.nodigVoorAbonnement)} kWh`}</dd>
          </div>
        </dl>

        {geenWaarde && (
          <p role="status" className="!mb-5 rounded-md border-l-4 px-4 py-3 text-[14px] leading-relaxed" style={{ borderColor: NEGATIEF, background: "#a84f3e12" }}>
            <strong>Let op:</strong> bij deze prijzen is je terugleververgoeding gelijk aan of hoger dan je inkoopprijs. Extra eigen gebruik van zonnestroom levert dan geen financieel voordeel op.
          </p>
        )}
        {!geenWaarde && teWeinigOverschot && (
          <p role="status" className="!mb-5 rounded-md border-l-4 px-4 py-3 text-[14px] leading-relaxed" style={{ borderColor: NEGATIEF, background: "#a84f3e12" }}>
            <strong>Let op:</strong> om alleen de abonnementskosten terug te verdienen, moet je jaarlijks {getal(r.nodigVoorAbonnement ?? 0)} kWh extra zelf gebruiken. Dat is meer dan je huidige overschot van {getal(Math.round(r.overschot))} kWh. Met deze uitgangspunten verdien je het EMS financieel niet terug.
          </p>
        )}

        {/* Tabel vanaf sm; op mobiel dezelfde gegevens als kaartjes. */}
        <div className="-mx-1 hidden overflow-hidden rounded-lg border border-black/[0.06] sm:block">
          <table className="w-full border-collapse text-[15px] leading-[1.55]">
            <caption className="sr-only">Resultaat per scenario voor extra eigen zonnestroomgebruik per jaar</caption>
            <thead>
              <tr className="bg-[var(--gijs-donkergroen)] text-white">
                <th scope="col" className="px-4 py-3 text-left font-semibold">Extra zelfverbruik per jaar</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Bruto voordeel</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Netto voordeel per jaar</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Terugverdientijd</th>
              </tr>
            </thead>
            <tbody>
              {r.scenarios.map((s, i) => (
                <tr key={s.kwh} className={(i % 2 === 0 ? "bg-[var(--gijs-lichtgroen,#f0f5f0)]" : "bg-white") + " tabular-nums"}>
                  <th scope="row" className="border-t border-black/[0.06] px-4 py-3 text-left font-normal">{getal(s.kwh)} kWh</th>
                  {s.binnenOverschot ? <>
                    <td className="border-t border-black/[0.06] px-4 py-3 text-right">{euro(s.bruto)}</td>
                    <td className="border-t border-black/[0.06] px-4 py-3 text-right"><Netto n={s.netto} /></td>
                    <td className="border-t border-black/[0.06] px-4 py-3 text-right">{terugverdienTekst(s, w.aanschaf)}</td>
                  </> : (
                    <td colSpan={3} className="border-t border-black/[0.06] px-4 py-3 text-right text-sm text-zinc-500">Meer dan je huidige overschot, geen resultaat</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 sm:hidden">
          {r.scenarios.map(s => (
            <li key={s.kwh} className="m-0 rounded-md bg-white px-4 py-3 text-[15px] tabular-nums">
              <p className="!m-0 font-semibold text-[var(--gijs-donkergroen)]">{getal(s.kwh)} kWh extra zelfverbruik per jaar</p>
              {s.binnenOverschot ? (
                <dl className="!m-0 mt-2 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1">
                  <dt className="text-zinc-600">Bruto voordeel</dt><dd className="m-0 text-right">{euro(s.bruto)}</dd>
                  <dt className="text-zinc-600">Netto voordeel</dt><dd className="m-0 text-right"><Netto n={s.netto} /></dd>
                  <dt className="text-zinc-600">Terugverdientijd</dt><dd className="m-0 text-right">{terugverdienTekst(s, w.aanschaf)}</dd>
                </dl>
              ) : (
                <p className="!mb-0 !mt-1 text-[13px] text-zinc-500">Meer dan je huidige overschot, geen resultaat.</p>
              )}
            </li>
          ))}
        </ul>
      </div>

      <p className="!mb-0 !mt-5 text-[15px] italic leading-relaxed text-zinc-600">
        Een beschikbaar jaarlijks overschot betekent niet dat je dat in de praktijk volledig kunt benutten. Dit is een indicatief rekenmodel voor de situatie na het stoppen van de salderingsregeling. Eventuele batterijverliezen, onderhoud, toekomstige prijsveranderingen en andere mogelijke financiële voordelen zijn niet meegenomen. De scenario&apos;s zijn geen gegarandeerde prestaties van een EMS. Het extra eigen zonnestroomgebruik moet daadwerkelijk door de aanvullende slimme aansturing worden gerealiseerd.
      </p>
      <Button
        type="button"
        variant="secondary"
        size="md"
        fullWidth
        className="mt-5"
        onClick={() => { gebruikt(); setW(EMS_STANDAARD); }}
        disabled={isStandaard}
      >
        Herstel voorbeeldwaarden
      </Button>
    </section>
  );
}
