"use client";

// Interactieve onderdelen voor het kennisartikel "Hoeveel stroom leveren zonnepanelen per jaar op?":
// dak-heatmap, schaduwslider, weerscenario's en de rekenhulp. Alles rekent in de browser met de
// regels uit lib/content/zonnepanelen-opbrengst; geen API, geen persoonsgegevens.

import { useId, useRef, useState, type ReactNode } from "react";
import { track } from "@/lib/analytics";
import {
  DAK_FACTOREN, DAKRICHTINGEN, HELLINGEN, PANEEL_VERMOGENS, REFERENTIE_KWH, STANDAARD_INVOER, VERBRUIK_HUISHOUDENS,
  berekenInstallatie, getal, kwh, opTientallen, opbrengstPerPaneel, panelenVoorJaarverbruik, referentieOpbrengst,
  type Dakrichting, type Helling, type Invoer,
} from "@/lib/content/zonnepanelen-opbrengst";

const FIGUUR = "my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7";
const TITEL = "!m-0 text-[1em] font-semibold leading-snug text-[var(--gijs-donkergroen)]";
const UITLEG = "!mb-5 !mt-1 text-sm text-zinc-600";
const INVOER = "rounded-[10px] border border-black/[0.12] bg-white px-3 py-1.5 text-[15px] font-semibold text-[var(--gijs-donkergroen)] focus:border-[var(--accent-600)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-200)]";

function SliderStijl() {
  return (
    <style>{`
      .zp-slider{-webkit-appearance:none;appearance:none;width:100%;height:28px;background:transparent;cursor:pointer}
      .zp-slider::-webkit-slider-runnable-track{height:6px;border-radius:999px;background:var(--grey-200)}
      .zp-slider::-moz-range-track{height:6px;border-radius:999px;background:var(--grey-200)}
      .zp-slider::-webkit-slider-thumb{-webkit-appearance:none;margin-top:-9px;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid var(--gijs-donkergroen);box-shadow:0 1px 4px rgba(0,0,0,.15)}
      .zp-slider::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--gijs-donkergroen)}
      .zp-slider:focus-visible{outline:none}
      .zp-slider:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 4px var(--accent-200)}
      .zp-slider:focus-visible::-moz-range-thumb{box-shadow:0 0 0 4px var(--accent-200)}
    `}</style>
  );
}

/** Schuifregelaar met label en actuele waarde. */
function Schuif({ label, waarde, min, max, stap, tekst, onWaarde, hulp }: {
  label: string; waarde: number; min: number; max: number; stap: number; tekst: (n: number) => string; onWaarde: (n: number) => void; hulp?: ReactNode;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-zinc-700">{label}</label>
        <span className="shrink-0 text-[15px] font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{tekst(waarde)}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={stap} value={waarde} aria-valuetext={tekst(waarde)} onChange={e => onWaarde(Number(e.target.value))} className="zp-slider" />
      {hulp && <p className="!m-0 text-[12px] leading-snug text-zinc-500">{hulp}</p>}
    </div>
  );
}

/** Getalveld in kWh dat ook tijdelijk ongeldige invoer toestaat tijdens het typen. */
export function KwhVeld({ label, waarde, onWaarde, min = 0, max = 20000, leegTekst }: { label: string; waarde: number; onWaarde: (n: number) => void; min?: number; max?: number; leegTekst?: string }) {
  const id = useId();
  const [concept, setConcept] = useState<string | null>(null);
  const lees = (t: string) => { const n = Number(t.replace(/[.\s]|kwh/gi, "")); return Number.isFinite(n) ? n : null; };
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
      <label htmlFor={id} className="text-sm font-medium text-zinc-700">{label}</label>
      <span className="relative ml-auto shrink-0">
        <input
          id={id} type="text" inputMode="numeric" placeholder={leegTekst}
          value={concept ?? (waarde === 0 && leegTekst ? "" : getal(waarde))}
          onFocus={() => setConcept(waarde === 0 && leegTekst ? "" : String(waarde))}
          onChange={e => { setConcept(e.target.value); const n = lees(e.target.value); if (n !== null && n >= min && n <= max) onWaarde(n); }}
          onBlur={() => { const n = lees(concept ?? ""); if (n !== null) onWaarde(Math.min(max, Math.max(min, n))); setConcept(null); }}
          onKeyDown={e => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }}
          className={INVOER + " w-[8.5rem] pr-12 text-right tabular-nums placeholder:font-normal placeholder:text-zinc-400"}
        />
        <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[14px] text-zinc-500">kWh</span>
      </span>
    </div>
  );
}

export function Keuze<T extends string | number>({ label, waarde, opties, onWaarde, tekst = String }: { label: string; waarde: T; opties: readonly T[]; onWaarde: (v: T) => void; tekst?: (v: T) => string }) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className="text-sm font-medium text-zinc-700">{label}</label>
      <select id={id} value={String(waarde)} onChange={e => onWaarde(opties.find(o => String(o) === e.target.value) as T)} className={INVOER + " w-[8.5rem]"}>
        {opties.map(o => <option key={String(o)} value={String(o)}>{tekst(o)}</option>)}
      </select>
    </div>
  );
}

/* ---------- 4. Heatmap dakrichting en hellingshoek ---------- */

// Kleurverloop van neutraal (45%) naar Gijs-groen (100%); bewust geen rood.
function celKleur(p: number) {
  const t = Math.max(0, Math.min(1, (p - 45) / 55));
  return { background: `color-mix(in srgb, var(--accent-700) ${Math.round(t * 100)}%, var(--grey-100))`, color: t > 0.55 ? "#fff" : "var(--gijs-donkergroen)" };
}

export function DakHeatmap() {
  const [cel, setCel] = useState<{ richting: Dakrichting; helling: Helling }>({ richting: "Oost", helling: 30 });
  const [aantal, setAantal] = useState(10);
  const [wp, setWp] = useState<number>(435);
  const procent = DAK_FACTOREN[cel.richting][cel.helling];
  const basis = referentieOpbrengst(aantal, wp);
  const uitkomst = basis * (procent / 100);
  return (
    <section aria-labelledby="dak-heatmap-titel" className={FIGUUR}>
      <h3 id="dak-heatmap-titel" className={TITEL}>Hoeveel levert jouw dakrichting en hellingshoek op?</h3>
      <p className={UITLEG}>Kies een combinatie in de tabel. 100% staat voor de gunstigste ligging.</p>
      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-1 text-[15px]">
          <caption className="sr-only">Relatieve opbrengst per dakrichting en hellingshoek, volgens Milieu Centraal. Kies een cel om het effect op een installatie te zien.</caption>
          <thead>
            <tr>
              <th scope="col" className="px-2 py-1 text-left text-[13px] font-semibold text-zinc-600">Dakrichting</th>
              {HELLINGEN.map(h => <th key={h} scope="col" className="px-2 py-1 text-center text-[13px] font-semibold text-zinc-600">{h}°</th>)}
            </tr>
          </thead>
          <tbody>
            {DAKRICHTINGEN.map(r => (
              <tr key={r}>
                <th scope="row" className="px-2 py-0 text-left text-sm font-medium text-zinc-700">{r}</th>
                {HELLINGEN.map(h => {
                  const p = DAK_FACTOREN[r][h];
                  const actief = cel.richting === r && cel.helling === h;
                  return (
                    <td key={h} className="p-0">
                      <button
                        type="button" aria-pressed={actief} aria-label={`${r}, ${h} graden: ${p} procent`}
                        onClick={() => setCel({ richting: r, helling: h })}
                        style={celKleur(p)}
                        className={"block h-10 w-full rounded-md text-center font-semibold tabular-nums transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-200)] " + (actief ? "ring-2 ring-[var(--gijs-donkergroen)] ring-offset-2 ring-offset-[var(--grey-050)]" : "hover:ring-1 hover:ring-black/20")}
                      >
                        {p}%
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5 rounded-md bg-white p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <Keuze label="Aantal panelen" waarde={aantal} opties={[4, 6, 8, 10, 12, 14, 16] as const} onWaarde={setAantal} />
          <Keuze label="Vermogen per paneel" waarde={wp} opties={PANEEL_VERMOGENS} onWaarde={setWp} tekst={v => `${v} Wp`} />
        </div>
        <p aria-live="polite" className="!mb-0 !mt-4 border-t border-black/[0.06] pt-4 text-[15px] leading-relaxed text-zinc-700">
          Op het <strong>{cel.richting.toLowerCase()}</strong> met een helling van <strong>{cel.helling}°</strong> levert deze installatie naar verhouding <strong>{procent}%</strong>.
          Wekt hij in de gunstigste ligging {kwh(basis)} per jaar op, dan is dat hier ongeveer{" "}
          <strong className="text-[var(--gijs-donkergroen)]">{kwh(uitkomst)} per jaar</strong>.
        </p>
      </div>
    </section>
  );
}

/* ---------- 6. Schaduw ---------- */

const SCHADUW_SCENARIOS = [0, 5, 10, 20, 30];

export function SchaduwGrafiek() {
  const [referentie, setReferentie] = useState(REFERENTIE_KWH);
  const [verlies, setVerlies] = useState(10);
  const rest = referentie * (1 - verlies / 100);
  const gemist = referentie - rest;
  return (
    <section aria-labelledby="schaduw-titel" className={FIGUUR}>
      <SliderStijl />
      <h3 id="schaduw-titel" className={TITEL}>Wat kost schaduw aan opbrengst?</h3>
      <p className={UITLEG}>Kies een aangenomen opbrengstverlies. De referentieopbrengst kun je aanpassen.</p>
      <div className="space-y-4 rounded-md bg-white p-4 sm:p-5">
        <KwhVeld label="Opbrengst zonder schaduw" waarde={referentie} onWaarde={setReferentie} min={500} max={20000} />
        <Schuif label="Aangenomen opbrengstverlies" waarde={verlies} min={0} max={50} stap={1} tekst={n => `${n}%`} onWaarde={setVerlies} />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Voorbeeldpercentages">
          {SCHADUW_SCENARIOS.map(s => (
            <button key={s} type="button" aria-pressed={verlies === s} onClick={() => setVerlies(s)}
              className={"rounded-full border px-3 py-1 text-[13px] font-semibold tabular-nums " + (verlies === s ? "border-[var(--gijs-donkergroen)] bg-[var(--gijs-donkergroen)] text-white" : "border-black/[0.12] bg-white text-zinc-700 hover:border-[var(--gijs-donkergroen)]")}>
              {s}%
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5" aria-live="polite">
        <div role="img" aria-label={`Resterende opbrengst ${kwh(rest)}, gemiste elektriciteit ${kwh(gemist)}`} className="flex h-9 overflow-hidden rounded-md bg-white">
          <div className="h-full bg-[var(--accent-600)] transition-[width] duration-300" style={{ width: `${100 - verlies}%` }} />
          <div className="h-full bg-[var(--grey-400)] transition-[width] duration-300" style={{ width: `${verlies}%` }} />
        </div>
        <dl className="!mb-0 mt-4 grid grid-cols-2 gap-4">
          <div>
            <dt className="flex items-center gap-2 text-sm text-zinc-600"><span className="inline-block h-3 w-3 rounded-[3px] bg-[var(--accent-600)]" aria-hidden />Resterende opbrengst</dt>
            <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{kwh(rest)}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-2 text-sm text-zinc-600"><span className="inline-block h-3 w-3 rounded-[3px] bg-[var(--grey-400)]" aria-hidden />Gemiste elektriciteit</dt>
            <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{kwh(gemist)}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ---------- 7. Weer ---------- */

const WEER_SCENARIOS = [
  { label: "10% lager", kort: "−10%", afwijking: -10 },
  { label: "5% lager", kort: "−5%", afwijking: -5 },
  { label: "Verwachte opbrengst", kort: "Verwacht", afwijking: 0 },
  { label: "5% hoger", kort: "+5%", afwijking: 5 },
  { label: "10% hoger", kort: "+10%", afwijking: 10 },
];

export function WeerGrafiek() {
  const [referentie, setReferentie] = useState(REFERENTIE_KWH);
  const max = referentie * 1.1;
  return (
    <section aria-labelledby="weer-titel" className={FIGUUR}>
      <h3 id="weer-titel" className={TITEL}>Wat als het een zonnig of somber jaar is?</h3>
      <p className={UITLEG}>Dezelfde installatie, verschillende jaren. De verwachte opbrengst kun je aanpassen.</p>
      <div className="mb-5 rounded-md bg-white p-4 sm:p-5">
        <KwhVeld label="Verwachte jaaropbrengst" waarde={referentie} onWaarde={setReferentie} min={500} max={20000} />
      </div>
      <div className="flex h-52 items-end gap-2 sm:gap-4" aria-live="polite">
        {WEER_SCENARIOS.map(s => {
          const waarde = referentie * (1 + s.afwijking / 100);
          const ref = s.afwijking === 0;
          return (
            <div key={s.label} className="flex h-full min-w-0 flex-1 flex-col justify-end text-center" role="img" aria-label={`${s.label}: ${kwh(waarde)}`}>
              <span className="mb-1 text-[12px] font-semibold tabular-nums text-[var(--gijs-donkergroen)] sm:text-[13px]">{getal(opTientallen(waarde))}</span>
              <div className="w-full rounded-t-md" style={{ height: `${(waarde / max) * 78}%`, background: ref ? "var(--accent-600)" : "var(--grey-200)" }} />
              <span className={"mt-2 h-8 text-[12px] leading-tight sm:text-[13px] " + (ref ? "font-semibold text-[var(--gijs-donkergroen)]" : "text-zinc-600")}>
                <span className="sm:hidden">{s.kort}</span><span className="hidden sm:inline">{s.label}</span>
              </span>
            </div>
          );
        })}
      </div>
      <p className="!mb-0 !mt-3 text-[12px] text-zinc-500">Jaaropbrengst in kWh.</p>
    </section>
  );
}

/* ---------- 8. Rekenhulp ---------- */

function Verdeling({ titel, delen, totaal }: { titel: string; totaal: number; delen: { label: string; waarde: number; kleur: string }[] }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between gap-3 text-sm">
        <span className="font-medium text-zinc-700">{titel}</span>
        <span className="font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{kwh(totaal)}</span>
      </div>
      <div role="img" aria-label={`${titel}: ` + delen.map(d => `${d.label} ${kwh(d.waarde)}`).join(", ")} className="flex h-7 overflow-hidden rounded-md bg-white">
        {delen.filter(d => d.waarde > 0).map(d => <div key={d.label} className="h-full transition-[width] duration-300" style={{ width: `${totaal > 0 ? (d.waarde / totaal) * 100 : 0}%`, background: d.kleur }} />)}
      </div>
    </div>
  );
}

const KLEUR_EIGEN = "var(--accent-600)";
const KLEUR_TERUG = "var(--accent-200)";
const KLEUR_INKOOP = "var(--grey-400)";

export function ZonnepanelenRekenhulp({ artikel }: { artikel: string }) {
  const [w, setW] = useState<Invoer>(STANDAARD_INVOER);
  const [personen, setPersonen] = useState(4);
  const gemeten = useRef(false);
  const zet = <K extends keyof Invoer>(k: K, v: Invoer[K]) => {
    if (w[k] === v) return;
    if (!gemeten.current) { gemeten.current = true; track({ name: "zonnepanelen_rekenhulp_used", artikel }); }
    setW(oud => ({ ...oud, [k]: v }));
  };
  const huishouden = VERBRUIK_HUISHOUDENS.find(h => h.personen === personen)!;
  const r = berekenInstallatie(w);
  const perPaneel = opbrengstPerPaneel(w);
  const nodigNu = panelenVoorJaarverbruik(w.verbruik, perPaneel);
  const nodigLater = w.toekomstigVerbruik > 0 ? panelenVoorJaarverbruik(w.toekomstigVerbruik, perPaneel) : null;
  const vergelijk = [w.aantal - 2, w.aantal, w.aantal + 2].filter(n => n >= 1).map(n => berekenInstallatie(w, n));
  const procent = (n: number) => `${getal(Math.round(n * 100))}%`;

  return (
    <section aria-labelledby="rekenhulp-titel" className={FIGUUR}>
      <SliderStijl />
      <h3 id="rekenhulp-titel" className={TITEL}>Rekenhulp: hoeveel zonnepanelen passen bij jouw woning?</h3>
      <p className={UITLEG}>Vul je eigen situatie in en vergelijk verschillende installaties. De uitkomsten veranderen direct.</p>

      <div className="grid gap-4">
        <fieldset className="m-0 min-w-0 space-y-4 rounded-md border-0 bg-white p-4 sm:p-5">
          <legend className="sr-only">Jouw verbruik</legend>
          <p aria-hidden className="!m-0 text-[14px] font-semibold text-zinc-500">Jouw verbruik</p>
          <KwhVeld label="Jaarlijks stroomverbruik" waarde={w.verbruik} onWaarde={n => zet("verbruik", n)} min={500} max={20000} />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Keuze label="Aantal bewoners" waarde={personen} opties={[1, 2, 3, 4, 5] as const} onWaarde={setPersonen} tekst={n => (n === 5 ? "5 of meer" : String(n))} />
            <button type="button" onClick={() => zet("verbruik", huishouden.kwh)} disabled={w.verbruik === huishouden.kwh}
              className="text-[13px] font-semibold text-[var(--accent-700)] underline underline-offset-[3px] decoration-[var(--accent-200)] hover:text-[var(--gijs-donkergroen)] disabled:no-underline disabled:text-zinc-400">
              {w.verbruik === huishouden.kwh ? `Gemiddelde (${getal(huishouden.kwh)} kWh) overgenomen` : `Neem gemiddelde over: ${getal(huishouden.kwh)} kWh`}
            </button>
          </div>
          <KwhVeld label="Toekomstig verbruik (optioneel)" waarde={w.toekomstigVerbruik} onWaarde={n => zet("toekomstigVerbruik", n)} min={0} max={30000} leegTekst="onbekend" />
          <Schuif label="Direct eigen verbruik (aanname)" waarde={w.eigenGebruik} min={10} max={80} stap={5} tekst={n => `${n}%`} onWaarde={n => zet("eigenGebruik", n)}
            hulp="Welk deel van de opgewekte stroom je direct zelf gebruikt. Dit is een aanname, geen berekend verbruiksprofiel. Milieu Centraal rekent gemiddeld met 30%." />
        </fieldset>

        <fieldset className="m-0 min-w-0 space-y-4 rounded-md border-0 bg-white p-4 sm:p-5">
          <legend className="sr-only">Jouw installatie en dak</legend>
          <p aria-hidden className="!m-0 text-[14px] font-semibold text-zinc-500">Jouw installatie en dak</p>
          <Schuif label="Aantal zonnepanelen" waarde={w.aantal} min={1} max={30} stap={1} tekst={n => `${n} ${n === 1 ? "paneel" : "panelen"}`} onWaarde={n => zet("aantal", n)} />
          <Keuze label="Vermogen per paneel" waarde={w.wp} opties={[400, 420, 435, 450, 465, 480] as const} onWaarde={n => zet("wp", n)} tekst={v => `${v} Wp`} />
          <Keuze label="Dakrichting" waarde={w.richting} opties={DAKRICHTINGEN} onWaarde={v => zet("richting", v)} />
          <Keuze label="Hellingshoek" waarde={w.helling} opties={HELLINGEN} onWaarde={v => zet("helling", v)} tekst={v => `${v}°`} />
          <Schuif label="Opbrengstverlies door schaduw" waarde={w.schaduw} min={0} max={50} stap={5} tekst={n => `${n}%`} onWaarde={n => zet("schaduw", n)} />
          <Schuif label="Afwijking door het weer" waarde={w.weer} min={-10} max={10} stap={5} tekst={n => (n > 0 ? `+${n}%` : n < 0 ? `−${-n}%` : "Gemiddeld jaar")} onWaarde={n => zet("weer", n)} />
        </fieldset>
      </div>

      <div className="mt-6" aria-live="polite">
        <dl className="!mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div><dt className="text-sm text-zinc-600">Geïnstalleerd vermogen</dt><dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{getal(r.vermogenWp)} Wp</dd></div>
          <div><dt className="text-sm text-zinc-600">Geschatte jaaropbrengst</dt><dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{kwh(r.opbrengst)}</dd></div>
          <div><dt className="text-sm text-zinc-600">Per paneel</dt><dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{getal(Math.round(r.perPaneel))} kWh</dd></div>
          <div><dt className="text-sm text-zinc-600">Opwek ten opzichte van verbruik</dt><dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{procent(r.dekking)}</dd></div>
        </dl>

        <div className="space-y-4">
          <Verdeling titel="Wat gebeurt er met je opgewekte stroom?" totaal={r.opbrengst} delen={[
            { label: "Direct zelf gebruikt", waarde: r.eigen, kleur: KLEUR_EIGEN },
            { label: "Teruggeleverd", waarde: r.terug, kleur: KLEUR_TERUG },
          ]} />
          <Verdeling titel="Waar komt je verbruikte stroom vandaan?" totaal={w.verbruik} delen={[
            { label: "Eigen zonnestroom", waarde: r.eigen, kleur: KLEUR_EIGEN },
            { label: "Ingekocht", waarde: r.inkoop, kleur: KLEUR_INKOOP },
          ]} />
          <ul className="!m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[13px] text-zinc-600">
            <li className="m-0 flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-[3px]" style={{ background: KLEUR_EIGEN }} aria-hidden />Direct zelf gebruikt: <strong className="tabular-nums text-[var(--gijs-donkergroen)]">{kwh(r.eigen)}</strong></li>
            <li className="m-0 flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-[3px]" style={{ background: KLEUR_TERUG }} aria-hidden />Teruggeleverd: <strong className="tabular-nums text-[var(--gijs-donkergroen)]">{kwh(r.terug)}</strong></li>
            <li className="m-0 flex items-center gap-2"><span className="inline-block h-3 w-3 rounded-[3px]" style={{ background: KLEUR_INKOOP }} aria-hidden />Ingekocht: <strong className="tabular-nums text-[var(--gijs-donkergroen)]">{kwh(r.inkoop)}</strong></li>
          </ul>
        </div>

        <p className="!mb-0 !mt-6 text-[14px] font-semibold text-zinc-500">Vergelijk met minder of meer panelen</p>
        <div className="-mx-1 mt-2 overflow-x-auto rounded-lg border border-black/[0.06] bg-white max-sm:mx-0 max-sm:overflow-visible max-sm:border-0 max-sm:bg-transparent">
          {/* Op de telefoon een kaartje per optie (geen horizontaal schuiven), vanaf sm een gewone tabel. */}
          <table className="w-full sm:min-w-[520px] border-collapse text-[14px] max-sm:block">
            <caption className="sr-only">Vergelijking van de gekozen installatie met twee panelen minder en twee panelen meer</caption>
            <thead className="max-sm:sr-only">
              <tr className="text-left text-zinc-600">
                {["Panelen", "Opbrengst", "Zelf gebruikt", "Teruggeleverd", "Ingekocht"].map((k, i) => <th key={k} scope="col" className={"px-3 py-2.5 font-semibold " + (i ? "text-right" : "")}>{k}</th>)}
              </tr>
            </thead>
            <tbody className="max-sm:block max-sm:space-y-2">
              {vergelijk.map(v => {
                const gekozen = v.aantal === w.aantal;
                return (
                  <tr key={v.aantal} className={"border-t border-black/[0.06] max-sm:block max-sm:rounded-lg max-sm:border max-sm:py-1 " + (gekozen ? "bg-[var(--accent-050)] font-semibold text-[var(--gijs-donkergroen)]" : "max-sm:bg-white")}>
                    <th scope="row" className="px-3 py-2.5 text-left font-[inherit] max-sm:block max-sm:pb-1 max-sm:font-semibold">{v.aantal}<span className="sm:hidden"> panelen</span>{gekozen ? " (jouw keuze)" : ""}</th>
                    <td data-label="Opbrengst" className="px-3 py-2.5 text-right tabular-nums max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-1 max-sm:before:font-normal max-sm:before:text-zinc-600 max-sm:before:content-[attr(data-label)]">{kwh(v.opbrengst)}</td>
                    <td data-label="Zelf gebruikt" className="px-3 py-2.5 text-right tabular-nums max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-1 max-sm:before:font-normal max-sm:before:text-zinc-600 max-sm:before:content-[attr(data-label)]">{kwh(v.eigen)}</td>
                    <td data-label="Teruggeleverd" className="px-3 py-2.5 text-right tabular-nums max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-1 max-sm:before:font-normal max-sm:before:text-zinc-600 max-sm:before:content-[attr(data-label)]">{kwh(v.terug)}</td>
                    <td data-label="Ingekocht" className="px-3 py-2.5 text-right tabular-nums max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:py-1 max-sm:before:font-normal max-sm:before:text-zinc-600 max-sm:before:content-[attr(data-label)]">{kwh(v.inkoop)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="!mb-0 !mt-5 rounded-md bg-white px-4 py-3 text-[15px] leading-relaxed text-zinc-700">
          Om op jaarbasis evenveel op te wekken als je nu verbruikt, zou je onder deze aannames ongeveer <strong className="text-[var(--gijs-donkergroen)]">{nodigNu} panelen</strong> nodig hebben.
          {nodigLater !== null && <> Voor je verwachte toekomstige verbruik van {getal(w.toekomstigVerbruik)} kWh zijn dat er ongeveer <strong className="text-[var(--gijs-donkergroen)]">{nodigLater}</strong>.</>}
          {" "}Dit is geen advies: ook dan koop je doorgaans nog stroom in op momenten dat je panelen weinig opwekken.
        </p>
      </div>
    </section>
  );
}
