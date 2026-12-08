// Visuals voor het kennisartikel "Betaal je vanaf 2027 dubbele energiebelasting met een thuisbatterij?".
// StroomRoutes toont de drie situaties uit Max' tabel in eenvoudige taal. BatterijRekensom
// rekent zijn voorbeeld met fictieve tarieven door, met en zonder correctie van de energiebelasting. Het echte
// tarief voor 2027 was op 8 december 2026 nog niet definitief (Belastingplan 2027 lag bij de Eerste Kamer), dus
// ook het belastingdeel is fictief en zo benoemd.

import { FIGUUR, TITEL } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";

const GROEN = "var(--accent-700)";
const TERRA = "#C47B58";
const ONDERTITEL = "!mt-0 !mb-5 text-[14px] text-zinc-500";
const VOETNOOT = "!m-0 mt-6 border-t border-black/10 pt-4 text-[16px] font-semibold text-[var(--accent-700)]";

// Iconen voor de drie situaties: eenvoudige lijntekeningen in de stijl van de site.
type Plek = "zon" | "net" | "batterij" | "huis";
const PLEK_LABEL: Record<Plek, string> = { zon: "Zonnepanelen", net: "Stroomnet", batterij: "Batterij", huis: "Huis" };

function PlekIcoon({ plek }: { plek: Plek }) {
  const lijn = { stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
      {plek === "zon" && <>
        <circle cx="12" cy="12" r="4" {...lijn} />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" {...lijn} />
      </>}
      {plek === "net" && <path d="M12 3 7 21M12 3l5 18M6 7h12M8.6 12h6.8M7.6 16h8.8" {...lijn} />}
      {plek === "batterij" && <>
        <rect x="3" y="7" width="15" height="10" rx="2" {...lijn} />
        <path d="M21 10.5v3M11.5 9 9 12.5h3.5L10 15" {...lijn} />
      </>}
      {plek === "huis" && <path d="M4 11 12 4l8 7v9H4v-9ZM10 20v-5h4v5" {...lijn} />}
    </svg>
  );
}

function Pijl() {
  return (
    <svg viewBox="0 0 16 16" className="mt-3 size-4 shrink-0 text-zinc-400" fill="none" aria-hidden>
      <path d="M3 8h9m-3.5-3.5L12 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Op verzoek van Max (8 december 2026) vereenvoudigd: zijn tabel was te abstract. Per situatie nu één vraag uit
// het dagelijks leven, de route in iconen, één antwoord en één zin uitleg. Inhoud volgens de Kamerbrief en het
// Rijksoverheid-bericht van 7 december 2026: eigen zonnestroom wordt niet belast, netstroom bij afname wel, en bij
// netstroom die je weer teruglevert kan de leverancier dubbele belasting voorkomen, maar dat is vrijwillig.
type Situatie = { vraag: string; route: Plek[]; antwoord: string; kleur: string; tint: string; uitleg: string };

const SITUATIES: Situatie[] = [
  {
    vraag: "Je bewaart zonnestroom voor de avond",
    route: ["zon", "batterij", "huis"],
    antwoord: "Geen energiebelasting",
    kleur: "#1f6b4f",
    tint: "#e3f1ea",
    uitleg: "Je gebruikt je eigen stroom. Daar betaal je geen energiebelasting over.",
  },
  {
    vraag: "Je laadt goedkope netstroom voor jezelf",
    route: ["net", "batterij", "huis"],
    antwoord: "Eén keer energiebelasting",
    kleur: "#3f5f52",
    tint: "#e9efec",
    uitleg: "Je betaalt energiebelasting als je de stroom inkoopt, net als bij gewone stroom.",
  },
  {
    vraag: "Je laadt netstroom en verkoopt die later terug",
    route: ["net", "batterij", "net"],
    antwoord: "Kans op dubbele energiebelasting",
    kleur: "#9a5536",
    tint: "#f6e9e2",
    uitleg: "Je betaalt energiebelasting bij het inkopen. Daarna wordt dezelfde stroom opnieuw belast. Je leverancier kan dat voorkomen, maar is daar niet toe verplicht.",
  },
];

export function StroomRoutes() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Wanneer betaal je energiebelasting op stroom uit je batterij?</figcaption>
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {SITUATIES.map(s => (
          <li key={s.vraag} className="m-0 rounded-[var(--radius-md)] bg-white p-4 sm:p-5">
            <p className="!m-0 text-[16px] font-semibold leading-snug text-[var(--gijs-donkergroen)]">{s.vraag}</p>
            <div className="mt-4 grid items-center gap-4 sm:grid-cols-[15.5rem_minmax(0,1fr)] sm:gap-6">
              <div className="flex items-start gap-1" aria-label={"Route: " + s.route.map(r => PLEK_LABEL[r]).join(", dan ")} role="img">
                {s.route.map((r, j) => (
                  <span key={j} className="contents">
                    {j > 0 && <Pijl />}
                    <span className="flex w-[4.5rem] flex-col items-center gap-1.5" aria-hidden>
                      <span className="flex size-10 items-center justify-center rounded-full bg-[var(--grey-050)] text-[var(--gijs-donkergroen)]">
                        <PlekIcoon plek={r} />
                      </span>
                      <span className="text-center text-[12px] leading-tight text-zinc-600">{PLEK_LABEL[r]}</span>
                    </span>
                  </span>
                ))}
              </div>
              <div>
                <p className="!m-0 inline-block rounded-full px-3 py-1 text-[14px] font-semibold" style={{ color: s.kleur, background: s.tint }}>{s.antwoord}</p>
                <p className="!mb-0 !mt-2 text-[15px] leading-relaxed text-zinc-700">{s.uitleg}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Max' fictieve voorbeeld: 5 kWh inkopen, 90 procent rendement, terugleveren. Energiebelasting ook fictief. */
export const REKENVOORBEELD = { inkoopKwh: 5, inkoopPrijs: 0.23, rendement: 0.9, vergoeding: 0.24, energiebelasting: 0.1 };

const bedrag = (n: number, teken = false) =>
  (teken ? (n < 0 ? "− " : "+ ") : "") + "€ " + Math.abs(n).toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const kwh = (n: number) => n.toLocaleString("nl-NL") + " kWh";

export function BatterijRekensom() {
  const v = REKENVOORBEELD;
  const terug = v.inkoopKwh * v.rendement;
  const inkoop = v.inkoopKwh * v.inkoopPrijs;
  const opbrengst = terug * v.vergoeding;
  const zonder = opbrengst - inkoop;
  const correctie = terug * v.energiebelasting;
  const met = zonder + correctie;
  const rij = "flex items-baseline justify-between gap-4 py-2.5";
  const label = "text-[15px] text-zinc-700";
  const waarde = "m-0 whitespace-nowrap text-[16px] font-semibold tabular-nums text-[var(--gijs-donkergroen)]";
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL + " !mb-1"}>Stroom kopen en terugverkopen via je batterij</figcaption>
      <p className={ONDERTITEL}>Rekenvoorbeeld met fictieve tarieven en {Math.round(v.rendement * 100)} procent rendement</p>
      <dl className="m-0">
        <div className={rij}>
          <dt className={label}>Inkoop: {kwh(v.inkoopKwh)} × {bedrag(v.inkoopPrijs)}</dt>
          <dd className={waarde}>{bedrag(-inkoop, true)}</dd>
        </div>
        <div className={rij}>
          <dt className={label}>Teruglevering: {kwh(terug)} × {bedrag(v.vergoeding)}</dt>
          <dd className={waarde}>{bedrag(opbrengst, true)}</dd>
        </div>
        <div className={rij + " border-t border-black/10"}>
          <dt className="text-[15px] font-semibold text-zinc-800">Zonder correctie</dt>
          <dd className="m-0 whitespace-nowrap text-[17px] font-bold tabular-nums" style={{ color: TERRA }}>{bedrag(zonder, true)}</dd>
        </div>
        <div className={rij}>
          <dt className={label}>Correctie energiebelasting: {kwh(terug)} × {bedrag(v.energiebelasting)}</dt>
          <dd className={waarde}>{bedrag(correctie, true)}</dd>
        </div>
        <div className={rij + " border-t border-black/10"}>
          <dt className="text-[15px] font-semibold text-zinc-800">Met correctie</dt>
          <dd className="m-0 whitespace-nowrap text-[17px] font-bold tabular-nums" style={{ color: GROEN }}>{bedrag(met, true)}</dd>
        </div>
      </dl>
      <p className={VOETNOOT}>De correctie geldt alleen als je leverancier die voor jouw installatie toepast</p>
    </figure>
  );
}
