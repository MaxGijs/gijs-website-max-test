"use client";

// GIJS: na de energiescan-aanvraag direct een moment kiezen, of (verre regio) beschikbaarheid
// doorgeven. Alleen zichtbaar als NEXT_PUBLIC_PLANNER_AAN=1. Teksten zijn neutraal: de klant ziet
// nooit of hij intern wel, niet of twijfelachtig gekwalificeerd is.

import { useEffect, useState } from "react";
import { planOpties, boekMoment, geenMomentPast, geefBeschikbaarheid } from "@/lib/planner/acties";
import type { PlanAntwoord } from "@/lib/planner/typen";
import { Button } from "@/components/ds/core/Button";
import { Checkbox } from "@/components/ds/forms/Checkbox";
import { logError } from "@/lib/analytics";

const DAGEN = [[1, "Maandag"], [2, "Dinsdag"], [3, "Woensdag"], [4, "Donderdag"], [5, "Vrijdag"]] as const;
const NEUTRAAL = "Bedankt voor je aanvraag. Op dit moment hebben we geen passend afspraakmoment voor je. Gijs neemt zo snel mogelijk contact met je op.";
const kaart = "rounded-[16px] border-2 border-[var(--border-default)] bg-white p-5";
const keuzeKnop = "flex min-h-12 cursor-pointer items-center justify-center rounded-[12px] border-2 border-[var(--border-default)] bg-white px-3 text-center text-[15px] font-semibold text-[var(--gijs-donkergroen)] hover:border-[var(--gijs-donkergroen)] has-[:checked]:border-[var(--gijs-donkergroen)] has-[:checked]:bg-[var(--gijs-donkergroen)] has-[:checked]:text-white";

export function EnergiescanPlanner({ sessieJson, terugval }: { sessieJson: () => string; terugval: React.ReactNode }) {
  const [antwoord, setAntwoord] = useState<PlanAntwoord | null>(null);
  const [bezig, setBezig] = useState(false);
  const [gekozen, setGekozen] = useState<number | null>(null);
  const [dagen, setDagen] = useState<number[]>([]);
  const [delen, setDelen] = useState<("ochtend" | "middag")[]>(["ochtend", "middag"]);
  const [akkoord, setAkkoord] = useState(false);

  useEffect(() => {
    let weg = false;
    planOpties(sessieJson()).then(a => { if (!weg) setAntwoord(a); }).catch(e => { logError("planner", String(e)); if (!weg) setAntwoord({ soort: "uit" }); });
    return () => { weg = true; };
    // Eén keer na het versturen van de aanvraag.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function doe(actie: () => Promise<PlanAntwoord>) {
    setBezig(true);
    try { setAntwoord(await actie()); setGekozen(null); }
    catch (e) { logError("planner", String(e)); setAntwoord({ soort: "verwerking" }); }
    finally { setBezig(false); }
  }

  if (!antwoord) return <div className={kaart} role="status"><p>Even kijken wanneer een adviseur bij je langs kan komen…</p></div>;
  if (antwoord.soort === "uit") return <>{terugval}</>;

  if (antwoord.soort === "momenten") {
    const keuze = gekozen === null ? null : antwoord.momenten[gekozen];
    return (
      <div className={kaart}>
        <h4 className="text-[19px] font-bold text-[var(--gijs-donkergroen)]">{antwoord.opnieuw ? "Dat moment is net bezet. Kies een ander moment" : "Kies een moment voor je energiescan"}</h4>
        <p className="mt-1 text-[15px] text-[var(--text-subtle)]">De energiescan duurt ongeveer anderhalf uur en is gratis.</p>
        <fieldset className="mt-4 grid grid-cols-1 gap-2 border-0 p-0 sm:grid-cols-2">
          <legend className="sr-only">Beschikbare momenten</legend>
          {antwoord.momenten.map((m, i) => (
            <label key={`${m.adviseurId}-${m.dag}-${m.start}`} className={keuzeKnop}>
              <input type="radio" name="gijs-moment" className="sr-only" checked={gekozen === i} onChange={() => setGekozen(i)} />
              <span className="first-letter:uppercase">{m.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="primary" size="lg" disabled={!keuze || bezig} loading={bezig}
            onClick={() => keuze && doe(() => boekMoment(sessieJson(), { adviseurId: keuze.adviseurId, dag: keuze.dag, start: keuze.start }))}>
            Afspraak bevestigen
          </Button>
          <Button variant="ghost" disabled={bezig} onClick={() => doe(() => geenMomentPast(sessieJson()))}>Geen van deze momenten past</Button>
        </div>
      </div>
    );
  }

  if (antwoord.soort === "beschikbaarheid") {
    const kan = dagen.length > 0 && delen.length > 0 && akkoord && !bezig;
    return (
      <div className={kaart}>
        <h4 className="text-[19px] font-bold text-[var(--gijs-donkergroen)]">Wanneer kun je?</h4>
        <p className="mt-1">Op dit moment hebben we geen passend afspraakmoment in jouw regio. Geef door wanneer je kunt; zodra een adviseur bij je in de buurt is, plannen we je energiescan.</p>
        <fieldset className="mt-4 border-0 p-0">
          <legend className="text-[15px] font-semibold">Dagen</legend>
          <div className="mt-2 grid grid-cols-5 gap-2">
            {DAGEN.map(([d, naam]) => (
              <label key={d} className={keuzeKnop}>
                <input type="checkbox" className="sr-only" checked={dagen.includes(d)} onChange={() => setDagen(x => x.includes(d) ? x.filter(y => y !== d) : [...x, d])} />
                <span aria-hidden="true" className="sm:hidden">{naam.slice(0, 2)}</span><span className="max-sm:sr-only">{naam}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-4 border-0 p-0">
          <legend className="text-[15px] font-semibold">Dagdelen</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(["ochtend", "middag"] as const).map(d => (
              <label key={d} className={keuzeKnop}>
                <input type="checkbox" className="sr-only" checked={delen.includes(d)} onChange={() => setDelen(x => x.includes(d) ? x.filter(y => y !== d) : [...x, d])} />
                {d === "ochtend" ? "Ochtend (8–12 uur)" : "Middag (12–17 uur)"}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-4">
          <Checkbox card label="Ik ga akkoord dat Gijs automatisch een afspraak inplant binnen deze dagen en dagdelen"
            description="Je hoort het moment zodra het vaststaat. Je beschikbaarheid bewaren we maximaal 3 maanden."
            checked={akkoord} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAkkoord(e.target.checked)} />
        </div>
        <div className="mt-4">
          <Button variant="primary" size="lg" disabled={!kan} loading={bezig} onClick={() => doe(() => geefBeschikbaarheid(sessieJson(), dagen, delen, akkoord))}>Beschikbaarheid doorgeven</Button>
        </div>
      </div>
    );
  }

  const tekst =
    antwoord.soort === "bevestigd" ? <>Je energiescan staat gepland op <strong className="first-letter:uppercase">{antwoord.label}</strong>. Een adviseur van Gijs komt bij je langs; de scan duurt ongeveer anderhalf uur.</>
    : antwoord.soort === "wacht" ? "Je beschikbaarheid is ontvangen. Zodra er een passend moment is, plannen we je energiescan binnen de dagen die je hebt opgegeven."
    : antwoord.soort === "verwerking" ? "We verwerken je aanvraag. Je hoort van ons zodra je afspraak definitief is."
    : NEUTRAAL;
  return <div className="rounded-[16px] bg-[var(--gijs-mint,#dceee7)] p-5" role="status"><p>{tekst}</p></div>;
}
