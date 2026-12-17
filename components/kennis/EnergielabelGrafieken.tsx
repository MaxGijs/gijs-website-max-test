// Visuals voor het kennisartikel "Ik wil mijn energielabel verbeteren", in dezelfde stijl als de warmtenetgrafieken:
// liggende balken met het getal erboven en één groene conclusie onderaan. Elke visual staat bij zijn eigen sectie.
// Cijfers gecontroleerd op 4 december 2026:
// - Milieu Centraal (alles over isoleren): gemiddelde hoekwoning slecht geïsoleerd ongeveer 1.900 m³ gas per jaar voor
//   verwarming, goed geïsoleerd ongeveer 800 m³.
// - Milieu Centraal (spouwmuurisolatie): hoekwoning € 1.800 kosten, € 450 subsidie, € 1.350 netto, "zo'n € 550" besparing
//   per jaar bij € 1,37 per m³ gas. Bedragen op Max' uitdrukkelijke verzoek, als uitzondering op "geen prijzen in artikelen".
// - Brainbay (28 januari 2026): label A gemiddeld € 4.400 per m², dezelfde woning met label G rond € 3.750 (17%).

import { FIGUUR, TITEL } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";

// Zelfde kleuren als de warmtenetgrafieken: gedempt saliegroen voor de uitgangssituatie, accentgroen voor de betere.
const SALIE = "#9cb5a8";
const GROEN = "var(--accent-700)";
const ONDERTITEL = "!mt-0 !mb-5 text-[14px] text-zinc-500";
const VOETNOOT = "!m-0 mt-6 border-t border-black/10 pt-4 text-[16px] font-semibold text-[var(--accent-700)]";

const euro = (n: number) => "€\u00a0" + n.toLocaleString("nl-NL"); // vaste spatie: "€" en bedrag niet over twee regels

type Balk = { label: string; toelichting?: string; waarde: number; tekst: string; kleur: string };

function Balken({ titel, ondertitel, balken, conclusie }: { titel: string; ondertitel: string; balken: Balk[]; conclusie: string }) {
  const max = Math.max(...balken.map(b => b.waarde));
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL + " !mb-1"}>{titel}</figcaption>
      <p className={ONDERTITEL}>{ondertitel}</p>
      <dl className="m-0 space-y-5">
        {balken.map(b => (
          <div key={b.label}>
            <div className="flex items-baseline justify-between gap-3">
              <dt className="text-[15px] font-semibold text-zinc-800">
                {b.label}{b.toelichting && <span className="font-normal text-zinc-500"> {b.toelichting}</span>}
              </dt>
              <dd className="m-0 text-[17px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">{b.tekst}</dd>
            </div>
            <div className="mt-2 h-6 rounded-[5px]" aria-hidden style={{ width: `${(b.waarde / max) * 100}%`, background: b.kleur }} />
          </div>
        ))}
      </dl>
      <p className={VOETNOOT}>{conclusie}</p>
    </figure>
  );
}

const GAS = { slecht: 1900, goed: 800 };

export function IsolatieGasverbruik() {
  const minder = Math.round((1 - GAS.goed / GAS.slecht) * 100);
  return (
    <Balken
      titel="Gas voor verwarming per jaar"
      ondertitel="Gemiddelde hoekwoning, volgens Milieu Centraal"
      balken={[
        { label: "Slecht geïsoleerd", waarde: GAS.slecht, tekst: `${GAS.slecht.toLocaleString("nl-NL")} m³`, kleur: SALIE },
        { label: "Goed geïsoleerd", waarde: GAS.goed, tekst: `${GAS.goed.toLocaleString("nl-NL")} m³`, kleur: GROEN },
      ]}
      conclusie={`Goed geïsoleerd: ${minder}% minder gas voor verwarming`}
    />
  );
}

/** Spouwmuurvoorbeeld van Milieu Centraal. */
export const SPOUW = { kosten: 1800, subsidie: 450, perJaar: 550, gasprijs: "1,37" };
const NETTO = SPOUW.kosten - SPOUW.subsidie;
export const SPOUW_TERUGVERDIEND = (NETTO / SPOUW.perJaar).toLocaleString("nl-NL", { maximumFractionDigits: 1 });

export function SpouwmuurTerugverdientijd() {
  return (
    <Balken
      titel="Spouwmuurisolatie bij een hoekwoning"
      ondertitel={`Voorbeeld van Milieu Centraal: ${euro(SPOUW.kosten)} kosten min ${euro(SPOUW.subsidie)} subsidie. Besparing zo'n ${euro(SPOUW.perJaar)} per jaar bij €\u00a0${SPOUW.gasprijs} per m³ gas.`}
      balken={[
        { label: "Netto investering", waarde: NETTO, tekst: euro(NETTO), kleur: SALIE },
        ...[1, 2, 3].map(jaar => ({
          label: `Besparing na ${jaar} jaar`,
          waarde: jaar * SPOUW.perJaar,
          tekst: euro(jaar * SPOUW.perJaar),
          kleur: GROEN,
        })),
      ]}
      conclusie={`In dit voorbeeld terugverdiend in ongeveer ${SPOUW_TERUGVERDIEND} jaar`}
    />
  );
}

const WAARDE = { g: 3750, a: 4400 };

export function LabelWoningwaarde() {
  const verschil = WAARDE.a - WAARDE.g;
  const procent = Math.round((verschil / WAARDE.g) * 100);
  return (
    <Balken
      titel="Woningwaarde per m²"
      ondertitel="Vergelijkbare koopwoningen, volgens Brainbay (januari 2026)"
      balken={[
        { label: "Label G", waarde: WAARDE.g, tekst: euro(WAARDE.g), kleur: SALIE },
        { label: "Label A", waarde: WAARDE.a, tekst: euro(WAARDE.a), kleur: GROEN },
      ]}
      conclusie={`Met label A gemiddeld ${euro(verschil)} per m² meer (+${procent}%)`}
    />
  );
}
