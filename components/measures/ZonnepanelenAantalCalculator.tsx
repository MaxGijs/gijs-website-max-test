"use client";

// Calculator "Hoeveel zonnepanelen heb je nodig?" voor /maatregelen/zonnepanelen.
// Rekenregels (redactieconcept Gijs, december 2026):
//   opbrengst per paneel = 380 × (Wp / 435) × dakfactor   (dakfactor: Milieu Centraal)
//   aantal               = ceil((huidig + extra verbruik) / opbrengst per paneel)
//   jaaropbrengst        = aantal × opbrengst per paneel
//   totaalvermogen       = aantal × Wp
// Voorbeeldtest: 3.000 kWh, 435 Wp, zuid 30°, geen extra → 8 panelen, 3.040 kWh, 3.480 Wp.
// Het aantal rekent met de ongeronde opbrengst per paneel. Geen API, geen persoonsgegevens.

import { useId, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { KwhVeld, Keuze } from "@/components/kennis/ZonnepanelenOpbrengstInteractief";
import {
  CALCULATOR_VERMOGENS, DAKRICHTINGEN, HELLINGEN, getal, opbrengstVoorDak, panelenVoorJaarverbruik,
  type Dakrichting, type Helling,
} from "@/lib/content/zonnepanelen-opbrengst";

const MAX_ICONEN = 40;

function Paneel() {
  return (
    <svg viewBox="0 0 14 20" className="h-6 w-[17px] shrink-0" aria-hidden>
      <rect x="0.5" y="0.5" width="13" height="19" rx="1.5" fill="#2b4256" />
      <path d="M7 1 V19 M1 7 H13 M1 13 H13" stroke="var(--accent-200)" strokeWidth="0.9" />
    </svg>
  );
}

export function ZonnepanelenAantalCalculator() {
  const [verbruik, setVerbruik] = useState(3000);
  const [extra, setExtra] = useState(0);
  const [wp, setWp] = useState<number>(435);
  const [richting, setRichting] = useState<Dakrichting>("Zuid");
  const [helling, setHelling] = useState<Helling>(30);
  const gemeten = useRef(false);
  const uitkomstId = useId();

  const meet = () => {
    if (gemeten.current) return;
    gemeten.current = true;
    track({ name: "zonnepanelen_rekenhulp_used", artikel: "maatregelpagina-zonnepanelen" });
  };
  const met = <T,>(zet: (v: T) => void) => (v: T) => { meet(); zet(v); };

  const totaalVerbruik = Math.max(0, verbruik) + Math.max(0, extra);
  const perPaneel = opbrengstVoorDak(wp, richting, helling);
  const aantal = totaalVerbruik > 0 ? panelenVoorJaarverbruik(totaalVerbruik, perPaneel) : 0;
  const jaaropbrengst = aantal * perPaneel;
  const totaalWp = aantal * wp;
  const iconen = Math.min(aantal, MAX_ICONEN);

  return (
    <section aria-labelledby="calculator-titel" className="rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-8">
      <h3 id="calculator-titel" className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[var(--gijs-donkergroen)]">
        Bereken hoeveel zonnepanelen je nodig hebt
      </h3>
      <p className="mt-1 mb-6 text-[15px] leading-relaxed text-zinc-600">
        Wattpiek (Wp) is het vermogen van een paneel onder standaard testomstandigheden. Kilowattuur (kWh) is de hoeveelheid
        stroom die je in een jaar verbruikt of opwekt.
      </p>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6">
        <fieldset className="m-0 min-w-0 space-y-4 rounded-md border-0 bg-white p-4 sm:p-5">
          <legend className="sr-only">Jouw gegevens</legend>
          <KwhVeld label="Jaarlijks stroomverbruik" waarde={verbruik} onWaarde={met(setVerbruik)} min={0} max={50000} />
          <Keuze label="Paneelvermogen" waarde={wp} opties={CALCULATOR_VERMOGENS} onWaarde={met(setWp)} tekst={n => `${n} Wp`} />
          <Keuze label="Dakrichting" waarde={richting} opties={DAKRICHTINGEN} onWaarde={met(setRichting)} />
          <Keuze label="Dakhelling" waarde={helling} opties={HELLINGEN} onWaarde={met(setHelling)} tekst={n => `${n} graden`} />
          <KwhVeld label="Extra toekomstig verbruik" waarde={extra} onWaarde={met(setExtra)} min={0} max={30000} leegTekst="0" />
          <p className="!m-0 text-[13px] leading-snug text-zinc-500">
            Bijvoorbeeld voor een warmtepomp of elektrische auto die je later wilt aanschaffen.
          </p>
        </fieldset>

        <div className="min-w-0 rounded-md bg-white p-4 sm:p-5" aria-live="polite" aria-atomic="true" id={uitkomstId}>
          {aantal === 0 ? (
            <p className="!m-0 text-[15px] text-zinc-600">Vul je jaarlijkse stroomverbruik in om het aantal panelen te berekenen.</p>
          ) : (
            <>
              <p className="!m-0 text-[13px] font-semibold uppercase tracking-[0.06em] text-zinc-500">Indicatief aantal</p>
              <p className="!m-0 mt-1 text-[clamp(1.75rem,1.3rem+1.5vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-[var(--gijs-donkergroen)]">
                {getal(aantal)} zonnepanelen
              </p>
              <div className="mt-3 flex flex-wrap gap-[3px]" aria-hidden>
                {Array.from({ length: iconen }, (_, i) => <Paneel key={i} />)}
                {aantal > MAX_ICONEN && <span className="ml-1 self-center text-[13px] text-zinc-500">+{getal(aantal - MAX_ICONEN)}</span>}
              </div>
              <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 min-[420px]:grid-cols-2">
                {[
                  ["Jaaropbrengst", `circa ${getal(Math.round(jaaropbrengst / 10) * 10)} kWh`],
                  ["Opbrengst per paneel", `circa ${getal(Math.round(perPaneel))} kWh`],
                  ["Totaal vermogen", `${getal(totaalWp)} Wp`],
                  ["Verbruik waarmee gerekend is", `${getal(totaalVerbruik)} kWh`],
                ].map(([dt, dd]) => (
                  <div key={dt}>
                    <dt className="text-[13px] text-zinc-500">{dt}</dt>
                    <dd className="text-[16px] font-semibold tabular-nums text-[var(--gijs-donkergroen)]">{dd}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          <p className="!m-0 mt-5 border-t border-[var(--border-default)] pt-4 text-[13px] leading-relaxed text-zinc-500">
            Dit is een jaarlijkse energiebalans: zoveel panelen wekken op jaarbasis ongeveer evenveel op als je verbruikt. Het
            is geen financieel optimaal aantal en geen garantie op opbrengst. Schaduw is niet meegerekend.
          </p>
        </div>
      </div>
    </section>
  );
}
