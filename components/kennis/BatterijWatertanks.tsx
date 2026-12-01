// Watervoorbeeld voor het verschil tussen opslagcapaciteit (kWh) en vermogen (kW) bij een batterij.
// Zelfde huisstijl als de grafieken in de andere kennisartikelen (EmsGrafieken, IsdeSubsidie2027):
// lichtgrijs vlak, titel als figcaption, waarde rechts, balken van 28px op een witte baan.
// De tanks zijn SVG; teksten staan als HTML erboven zodat ze op mobiel leesbaar blijven.

const FIGUUR = "my-7 rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-5 sm:p-7";
const TITEL = "mb-5 font-semibold text-[var(--gijs-donkergroen)]";
const SCHEIDING = "mt-6 border-t border-black/[0.08] pt-6";

// Water is blauw zodat het voorbeeld direct herkenbaar is; geen huisstijltoken, alleen voor dit watervoorbeeld.
const WATER = "#bfe0f5";
const GOLF = "#4a9fd8";
const WAND = "var(--gijs-donkergroen)";
const LEIDING = "var(--grey-600)";
const NET = "var(--gijs-donkergroen)";

/** Eén tank met leiding. `dikte` is de binnenmaat van de leiding in viewBox-eenheden. */
function Tank({ dikte, x }: { dikte: number; x: number }) {
  const leiding = `M${x} 150 V${222 - dikte / 2} H240`;
  return (
    <svg viewBox="0 0 240 240" className="block h-auto w-full" aria-hidden focusable="false">
      {/* Leiding: buitenwand, daarna het water erin */}
      <path d={leiding} fill="none" stroke={LEIDING} strokeWidth={dikte + 8} strokeLinejoin="miter" />
      <path d={leiding} fill="none" stroke={WATER} strokeWidth={dikte} strokeLinejoin="miter" />
      {/* Water in de tank, golvend oppervlak */}
      <path d="M22 50 C 70 36, 140 64, 198 46 V150 Q198 166 182 166 H38 Q22 166 22 150 Z" fill={WATER} />
      <path d="M22 50 C 70 36, 140 64, 198 46" fill="none" stroke={GOLF} strokeWidth="6" strokeLinecap="round" />
      {/* Tankwand */}
      <rect x="20" y="10" width="180" height="158" rx="18" fill="none" stroke={WAND} strokeWidth="4" />
      {/* Opening naar de leiding: de bodem is daar open, zodat het water zichtbaar doorloopt */}
      <rect x={x - dikte / 2} y="163" width={dikte} height="12" fill={WATER} />
    </svg>
  );
}

// Titel en wattage staan boven en onder het midden van de tank (x 20–200 van 240), niet van tank plus leiding.
function TankKolom({ titel, dikte, x, watt, kw }: { titel: string; dikte: number; x: number; watt: string; kw: string }) {
  return (
    <div className="text-center">
      <p className="ml-[8.33%] w-[75%] mb-3 mt-0 text-sm font-semibold text-[var(--gijs-donkergroen)] sm:text-base">{titel}</p>
      <div className="relative">
        <Tank dikte={dikte} x={x} />
        {/* Tekst in de tank: precies boven de tank (x 20–200) en tussen wateroppervlak (y≈50) en bodem (y≈166) van de viewBox van 240 */}
        <div className="pointer-events-none absolute left-[8.33%] w-[75%] top-[20.8%] flex h-[48.4%] flex-col items-center justify-center text-[var(--gijs-donkergroen)]">
          <span className="text-[22px] font-bold leading-none tabular-nums sm:text-[32px]">5 kWh</span>
          <span className="mt-1 text-[11px] font-medium leading-tight text-[var(--gijs-donkergroen)]/80 sm:text-sm">opslag</span>
        </div>
      </div>
      <p className="ml-[8.33%] w-[75%] mb-0 mt-3 text-lg font-bold tabular-nums text-[var(--gijs-donkergroen)] sm:text-[22px]">{watt}</p>
      <p className="ml-[8.33%] w-[75%] m-0 text-[13px] text-zinc-600 sm:text-sm">{kw}</p>
    </div>
  );
}

/** Balk met wat de batterij en wat het net levert bij een vraag van 2.000 watt. */
function Levering({ label, batterij }: { label: string; batterij: number }) {
  const vraag = 2000;
  const net = vraag - batterij;
  const w = (n: number) => n.toLocaleString("nl-NL") + " W";
  const omschrijving = `${label}: batterij levert ${w(batterij)}` + (net > 0 ? `, het net levert ${w(net)}.` : ", het net levert niets.");
  return (
    <div className="grid gap-1.5 sm:grid-cols-[150px_1fr] sm:items-center">
      <span className="text-sm font-medium text-zinc-700">{label}</span>
      <div role="img" aria-label={omschrijving} className="flex h-7 overflow-hidden rounded-md bg-white text-[12px] font-semibold tabular-nums">
        <div className="flex h-full items-center justify-center text-[var(--gijs-donkergroen)]" style={{ width: `${(batterij / vraag) * 100}%`, background: WATER }}>
          {w(batterij)}
        </div>
        {net > 0 && (
          <div className="flex h-full items-center justify-center text-white" style={{ width: `${(net / vraag) * 100}%`, background: NET }}>
            {w(net)}
          </div>
        )}
      </div>
    </div>
  );
}

export function BatterijWatertanks() {
  return (
    <figure className={FIGUUR}>
      <figcaption className={TITEL}>Opslagcapaciteit en vermogen, uitgelegd met water</figcaption>

      <div
        role="img"
        aria-label="Twee even grote, even volle watertanks van elk 5 kWh. De linker heeft een dunne leiding en levert 800 watt, de rechter een dikke leiding en levert 2.500 watt."
        className="grid grid-cols-2 gap-4 sm:gap-8"
      >
        <TankKolom titel="Dunne leiding" dikte={8} x={110} watt="800 watt" kw="0,8 kW" />
        <TankKolom titel="Dikke leiding" dikte={28} x={110} watt="2.500 watt" kw="2,5 kW" />
      </div>

      <dl className={SCHEIDING + " mb-0 grid gap-4 sm:grid-cols-2 sm:gap-8"}>
        <div>
          <dt className="font-semibold text-[var(--gijs-donkergroen)]">kWh: de grootte van de tank</dt>
          <dd className="m-0 mt-1 text-sm leading-relaxed text-zinc-700">Hoeveel energie je kunt bewaren.</dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--gijs-donkergroen)]">kW: de dikte van de leiding</dt>
          <dd className="m-0 mt-1 text-sm leading-relaxed text-zinc-700">Hoe snel je die energie kunt gebruiken.</dd>
        </div>
      </dl>
      <p className="mb-0 mt-4 text-sm leading-relaxed text-zinc-700">
        Beide batterijen kunnen evenveel energie opslaan, maar de rechter batterij kan die sneller leveren.
      </p>

      <div className={SCHEIDING}>
        <p className="mb-4 mt-0 font-semibold text-[var(--gijs-donkergroen)]">Je zet een waterkoker van 2.000 watt aan</p>
        <div className="space-y-4">
          <Levering label="Batterij van 800 W" batterij={800} />
          <Levering label="Batterij van 2.500 W" batterij={2000} />
        </div>
        <ul className="mb-0 mt-4 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-[13px] text-zinc-600" aria-hidden>
          <li className="m-0 flex items-center gap-2">
            <span className="inline-block h-3 w-3 shrink-0 rounded-[3px] ring-1 ring-inset ring-black/10" style={{ background: WATER }} />
            Uit de batterij
          </li>
          <li className="m-0 flex items-center gap-2">
            <span className="inline-block h-3 w-3 shrink-0 rounded-[3px] ring-1 ring-inset ring-black/10" style={{ background: NET }} />
            Uit het elektriciteitsnet
          </li>
        </ul>
        <p className="mb-0 mt-4 text-sm leading-relaxed text-zinc-700">
          De linker batterij levert maximaal 800 watt; de overige 1.200 watt komt uit het net. De rechter batterij kan bij voldoende lading het volledige vermogen leveren.
        </p>
      </div>

      <div className={SCHEIDING}>
        <p className="m-0 text-[20px] font-bold leading-snug text-[var(--gijs-donkergroen)] sm:text-[22px]">
          Hoe vaak heb je zoveel vermogen tegelijk nodig?
        </p>
        <p className="mb-0 mt-2 text-sm leading-relaxed text-zinc-700">
          Een waterkoker staat meestal maar een paar minuten aan. Meer vermogen rechtvaardigt daarom niet automatisch een hogere investering.
        </p>
      </div>
    </figure>
  );
}
