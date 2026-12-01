// Grafieken en blokken voor het kennisartikel thuisbatterij of stekkerbatterij. Zelfde huisstijl als
// EmsGrafieken: lichtgrijs vlak, titel als figcaption, balken van 28px op een witte baan, waarde rechts.

const FIGUUR = "my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7";
const TITEL = "mb-5 font-semibold text-[var(--gijs-donkergroen)]";
const LABEL = "text-sm font-medium text-zinc-700";
const WAARDE = "text-right text-sm font-semibold tabular-nums text-[var(--gijs-donkergroen)]";
const BAAN = "h-7 overflow-hidden rounded-md bg-white";
const ZONDER = "var(--grey-400)";
const MET = "var(--accent-700)";

type Paar = { titel: string; zonder: number; met: number; eenheid: "kWh" | "€" };

const fmt = (n: number, e: Paar["eenheid"]) => e === "€" ? `€ ${n.toLocaleString("nl-NL")}` : `${n.toLocaleString("nl-NL")} kWh`;

function Groep({ titel, zonder, met, eenheid }: Paar) {
  const schaal = Math.max(zonder, met);
  const rijen = [
    { label: "Zonder batterij", waarde: zonder, kleur: ZONDER },
    { label: "Met batterij", waarde: met, kleur: MET },
  ];
  return (
    <div>
      <p className="mb-2 mt-0 text-sm font-semibold text-[var(--gijs-donkergroen)]">{titel}</p>
      <div className="space-y-2">
        {rijen.map(r => (
          <div key={r.label} className="grid grid-cols-[1fr_80px] items-center gap-3 sm:grid-cols-[130px_1fr_80px]">
            <span className={LABEL + " col-span-2 sm:col-span-1"}>{r.label}</span>
            <div role="img" aria-label={`${titel}, ${r.label.toLowerCase()}: ${fmt(r.waarde, eenheid)} per jaar`} className={BAAN}>
              <div className="h-full" style={{ width: `${(r.waarde / schaal) * 100}%`, background: r.kleur }} />
            </div>
            <span className={WAARDE}>{fmt(r.waarde, eenheid)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Jaarlijkse energiestroom zonder en met batterij (rekenvoorbeeld 729 kWh batterij-input). */
export function EnergiestroomGrafiek() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Een jaar zonder en met batterij in dit rekenvoorbeeld</figcaption>
      <div className="space-y-5">
        <Groep titel="Teruglevering" zonder={1701} met={972} eenheid="kWh" />
        <Groep titel="Inkoop" zonder={1701} met={1081} eenheid="kWh" />
        <Groep titel="Variabele kosten minus vergoeding" zonder={376} met={244} eenheid="€" />
      </div>
      <p className="mb-0 mt-4 text-[13px] leading-relaxed text-zinc-600">
        In beide gevallen gebruik je 729 kWh zonnestroom direct. Met batterij komt daar 620 kWh bruikbare stroom uit de batterij bij.
      </p>
      <dl className="mb-0 mt-5 border-t border-black/[0.08] pt-5">
        <dt className="text-sm text-zinc-600">Indicatieve besparing</dt>
        <dd className="m-0 text-[22px] font-bold tabular-nums text-[var(--gijs-donkergroen)]">Ongeveer € 131 per jaar</dd>
      </dl>
    </figure>
  );
}

/** Drie keuzes met waarom wel en waarom niet, als gestapelde kaarten in plaats van een brede tabel. */
export function BatterijKeuzes() {
  const keuzes = [
    { titel: "Stekkerbatterij", wel: "Lagere aanschafprijs, compact, vaak zelf te plaatsen en geschikt om klein te beginnen.", niet: "Beperkt vermogen in standaardmodus; veiligheid en groepbelasting vragen aandacht; extra installatiekosten zijn soms nodig." },
    { titel: "Vaste thuisbatterij", wel: "Meer vermogen, professionele integratie en meer opties voor slimme sturing of noodstroom.", niet: "Hoge totaalprijs; financieel rendement blijft onzeker; installatie en contract kunnen afhankelijkheden toevoegen." },
    { titel: "Geen batterij", wel: "Geen aanschaf- of vervangingskosten; budget blijft beschikbaar voor isolatie, slim laden of andere maatregelen.", niet: "Je kunt minder zonnestroom naar een later moment verschuiven en hebt zonder aparte voorziening geen batterijback-up." },
  ];
  return (
    <div className={FIGUUR + " space-y-3"}>
      {keuzes.map(k => (
        <section key={k.titel} className="rounded-md bg-white px-4 py-4 sm:px-5" aria-label={k.titel}>
          <h4 className="m-0 font-semibold text-[var(--gijs-donkergroen)]">{k.titel}</h4>
          <dl className="mb-0 mt-3 grid gap-3 text-[15px] leading-relaxed sm:grid-cols-2 sm:gap-5">
            <div>
              <dt className="text-[13px] font-semibold uppercase tracking-wide text-[var(--accent-700)]">Waarom wel</dt>
              <dd className="m-0 mt-1 text-zinc-700">{k.wel}</dd>
            </div>
            <div>
              <dt className="text-[13px] font-semibold uppercase tracking-wide text-zinc-500">Waarom niet</dt>
              <dd className="m-0 mt-1 text-zinc-700">{k.niet}</dd>
            </div>
          </dl>
        </section>
      ))}
    </div>
  );
}
