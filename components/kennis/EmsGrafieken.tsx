// Grafieken voor het kennisartikel over energiemanagementsystemen (EMS). Zelfde huisstijl als de
// balkgrafieken in de andere kennisartikelen (IsdeSubsidie2027, SlimmeApparatenNaSalderen):
// lichtgrijs vlak, titel als figcaption, balken van 28px op een witte baan, waarde rechts.
// Bron- en toelichtingsregels staan als <Bron> direct onder de figuur in de artikeltekst.
// Elke balk heeft een aria-label met de volledige gegevens.

const KLEUR = {
  donker: "var(--gijs-donkergroen)",
  accent: "var(--accent-700)",
  licht: "var(--accent-300,#78c7ab)",
  grijs: "var(--grey-400)",
  // Teruglevering aan het net: effen donkergroen met witte tekst, net als het net in de batterij-watertanks.
  net: "var(--gijs-donkergroen)",
};
const STREEP = "repeating-linear-gradient(135deg, var(--accent-700) 0 4px, var(--accent-300,#78c7ab) 4px 8px)";

// Tekstkleur per segment: wit op donker, donkergroen op licht.
const OP_LICHT = new Set<string>([KLEUR.licht]);

const FIGUUR = "my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7";
const TITEL = "mb-5 font-semibold text-[var(--gijs-donkergroen)]";
const LABEL = "text-sm font-medium text-zinc-700";
const WAARDE = "text-right text-sm font-semibold tabular-nums text-[var(--gijs-donkergroen)]";
const BAAN = "h-7 overflow-hidden rounded-md bg-white";

const kw = (n: number) => n.toLocaleString("nl-NL", { maximumFractionDigits: 1 });

function Legenda({ items }: { items: { label: string; kleur: string }[] }) {
  return (
    <ul className="mt-5 mb-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[13px] text-zinc-600" aria-hidden>
      {items.map(i => (
        <li key={i.label} className="m-0 flex items-center gap-2">
          <span className="inline-block h-3 w-3 shrink-0 rounded-[3px] ring-1 ring-inset ring-black/10" style={{ background: i.kleur }} />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

type Segment = { label: string; waarde: number; kleur: string };

/** Gestapelde balk in kW. Labels alleen in segmenten die breed genoeg zijn; de legenda en het aria-label geven alles. */
function Stapel({ titel, segmenten, schaal, totaal }: { titel: string; segmenten: Segment[]; schaal: number; totaal: string }) {
  const omschrijving = `${titel}: ` + segmenten.map(s => `${s.label} ${kw(s.waarde)} kW`).join(", ") + `. Totaal ${totaal}.`;
  return (
    <div className="grid gap-1.5 sm:grid-cols-[190px_1fr_72px] sm:items-center">
      <span className={LABEL}>{titel}</span>
      <div role="img" aria-label={omschrijving} className={BAAN + " flex"}>
        {segmenten.filter(s => s.waarde > 0).map(s => {
          const aandeel = s.waarde / schaal;
          return (
            <div
              key={s.label}
              className="flex h-full items-center justify-center text-[12px] font-semibold tabular-nums"
              style={{ width: `${aandeel * 100}%`, background: s.kleur, color: OP_LICHT.has(s.kleur) ? "var(--gijs-donkergroen)" : "#fff" }}
            >
              {aandeel >= 0.09 && (
                <span>
                  {aandeel >= 0.2 ? <><span className="sm:hidden">{kw(s.waarde)}</span><span className="hidden sm:inline">{kw(s.waarde)} kW</span></> : kw(s.waarde)}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <span className={WAARDE}>{totaal}</span>
    </div>
  );
}

/** 1. Waar gaat de zonnestroom naartoe: zonder en met slimme aansturing, beide 4 kW. */
export function ZonnestroomVerdeling() {
  const reeks = (auto: number, wp: number, terug: number): Segment[] => [
    { label: "Huishoudelijke apparaten", waarde: 0.5, kleur: KLEUR.grijs },
    { label: "Elektrische auto", waarde: auto, kleur: KLEUR.accent },
    { label: "Warmtepomp", waarde: wp, kleur: KLEUR.licht },
    { label: "Teruglevering", waarde: terug, kleur: KLEUR.net },
  ];
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Waar gaat je opgewekte zonnestroom naartoe? (4 kW op een zonnige middag)</figcaption>
      <div className="space-y-4">
        <Stapel titel="Zonder slimme aansturing" schaal={4} segmenten={reeks(0, 0, 3.5)} totaal="4 kW" />
        <Stapel titel="Met slimme aansturing" schaal={4} segmenten={reeks(1.5, 2, 0)} totaal="4 kW" />
      </div>
      <Legenda items={[
        { label: "Huishoudelijke apparaten", kleur: KLEUR.grijs },
        { label: "Elektrische auto", kleur: KLEUR.accent },
        { label: "Warmtepomp (voorraadvat)", kleur: KLEUR.licht },
        { label: "Teruglevering aan het net", kleur: KLEUR.net },
      ]} />
    </figure>
  );
}

/** 2. Indicatief eigen gebruik van zonnestroom per situatie (Milieu Centraal). */
export function EigenGebruikGrafiek() {
  const rijen: { label: string; van: number; tot: number; tekst: string }[] = [
    { label: "Zonder actieve verbruikssturing", van: 30, tot: 30, tekst: "30%" },
    { label: "Wassen en afwassen op zonnestroom", van: 35, tot: 35, tekst: "35%" },
    { label: "Voorraadvat volledig elektrische warmtepomp", van: 40, tot: 50, tekst: "40–50%" },
    { label: "Elektrische auto opladen op zonnestroom", van: 50, tot: 50, tekst: "50%" },
    { label: "Zonnestroom opslaan in een thuisbatterij", van: 60, tot: 60, tekst: "Circa 60%" },
  ];
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Hoeveel van je zonnestroom gebruik je zelf?</figcaption>
      <div className="space-y-4">
        {rijen.map(r => (
          <div key={r.label} className="grid gap-1.5 sm:grid-cols-[210px_1fr_80px] sm:items-center">
            <span className={LABEL}>{r.label}</span>
            <div role="img" aria-label={`${r.label}: indicatief ${r.tekst} eigen gebruik van de opgewekte zonnestroom`} className={BAAN + " flex"}>
              <div className="h-full" style={{ width: `${r.van}%`, background: KLEUR.accent }} />
              {r.tot > r.van && <div className="h-full" style={{ width: `${r.tot - r.van}%`, background: STREEP }} />}
            </div>
            <span className={WAARDE}>{r.tekst}</span>
          </div>
        ))}
      </div>
      <Legenda items={[
        { label: "Zelf gebruikte zonnestroom", kleur: KLEUR.accent },
        { label: "Bandbreedte", kleur: STREEP },
        { label: "Overige zonnestroom", kleur: "#fff" },
      ]} />
    </figure>
  );
}

/** 3. Van 30% naar 50% eigen gebruik bij 3.500 kWh opwek. */
export function ExtraEigenGebruik() {
  const rijen = [
    { label: "30% eigen gebruik", kwh: 1050, kleur: KLEUR.licht },
    { label: "50% eigen gebruik", kwh: 1750, kleur: KLEUR.accent },
  ];
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Van 30% naar 50% eigen zonnestroomgebruik bij 3.500 kWh opwek per jaar</figcaption>
      <div className="space-y-4">
        {rijen.map(r => (
          <div key={r.label} className="grid gap-1.5 sm:grid-cols-[190px_1fr_90px] sm:items-center">
            <span className={LABEL}>{r.label}</span>
            <div role="img" aria-label={`${r.label}: ${r.kwh.toLocaleString("nl-NL")} van de 3.500 kWh zelf gebruikt`} className={BAAN}>
              <div className="h-full" style={{ width: `${(r.kwh / 3500) * 100}%`, background: r.kleur }} />
            </div>
            <span className={WAARDE}>{r.kwh.toLocaleString("nl-NL")} kWh</span>
          </div>
        ))}
      </div>
      <dl className="mt-5 mb-0 grid grid-cols-2 gap-4 border-t border-black/[0.08] pt-5">
        <div>
          <dt className="text-sm text-zinc-600">Extra eigen zonnestroom</dt>
          <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">700 kWh per jaar</dd>
        </div>
        <div>
          <dt className="text-sm text-zinc-600">Extra financieel voordeel</dt>
          <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">€ 140 per jaar</dd>
        </div>
      </dl>
    </figure>
  );
}

/** 4. Gelijktijdig gevraagd vermogen zonder en met afstemming, zelfde schaal. */
export function StroompiekGrafiek() {
  const reeks = (auto: number): Segment[] => [
    { label: "Elektrische auto", waarde: auto, kleur: KLEUR.accent },
    { label: "Inductiekookplaat", waarde: 3, kleur: KLEUR.donker },
    { label: "Warmtepomp", waarde: 2, kleur: KLEUR.licht },
    { label: "Overige apparaten", waarde: 0.5, kleur: KLEUR.grijs },
  ];
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Gelijktijdig gevraagd vermogen op een drukke avond</figcaption>
      <div className="space-y-4">
        <Stapel titel="Zonder afstemming" schaal={16.5} segmenten={reeks(11)} totaal="16,5 kW" />
        <Stapel titel="Met afstemming" schaal={16.5} segmenten={reeks(4)} totaal="9,5 kW" />
      </div>
      <Legenda items={[
        { label: "Elektrische auto", kleur: KLEUR.accent },
        { label: "Inductiekookplaat", kleur: KLEUR.donker },
        { label: "Warmtepomp", kleur: KLEUR.licht },
        { label: "Overige apparaten", kleur: KLEUR.grijs },
      ]} />
      <div className="mt-5 border-t border-black/[0.08] pt-5">
        <p className="m-0 text-[22px] font-bold text-[var(--gijs-donkergroen)]">42,4% lager gevraagd vermogen</p>
        <p className="mb-0 mt-1 text-sm leading-relaxed text-zinc-600">
          Op dit specifieke moment. De woning verbruikt daardoor niet 42,4% minder elektriciteit per dag: de auto krijgt dezelfde hoeveelheid stroom, verspreid over een langere periode.
        </p>
      </div>
    </figure>
  );
}
