"use client";

import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ds/core/Button";
import { Kaart, zichtbareArtikelen } from "@/components/kennis/ArtikelKaarten";
import { KENNIS_ONDERWERPEN, type KennisArtikel, type KennisOnderwerp } from "@/lib/content/kennis-artikelen";
import { RASTER, RASTER_CEL } from "@/components/regio/regio-template-styles";

const ARTIKELEN = zichtbareArtikelen();

// Per onderwerp maximaal 8 artikelen in beeld (twee volle rijen van vier); de rest komt tevoorschijn via
// "Meer artikelen" (Max, december 2026). Bij zoeken, bij een gekozen onderwerp en bij sorteren op datum tonen we alles.
const MAX_PER_ONDERWERP = 8;

// Keuzelijst naast de zoekbalk (Max, december 2026): alleen onderwerpen waar artikelen onder staan.
type OnderwerpKeuze = KennisOnderwerp | "alle";
const ONDERWERPEN = KENNIS_ONDERWERPEN.filter(o => ARTIKELEN.some(a => a.onderwerp === o.id));
const VELD = "h-12 w-full rounded-full border bg-white text-[16px] outline-none transition-colors focus:border-[var(--accent-700)] focus:ring-2 focus:ring-[var(--accent-200)]";

// Vanaf lg rijen van vier. Blijven er onderaan 1, 2 of 3 over, dan vullen die samen de volle
// breedte. Staan er 1 of 2 in een rij, dan worden het horizontale kaarten (foto links) in plaats van
// grote staande kaarten, zodat er geen halve rij of reuzenkaart ontstaat. Daaronder geldt het gewone RASTER_CEL (6 kolommen).
const RASTER_4 = RASTER + " lg:grid-cols-12";
const SPAN_LG: Record<number, string> = { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4", 4: "lg:col-span-3" };
function rijLengte(n: number, i: number) {
  const vol = n - (n % 4);
  return i < vol ? 4 : n % 4;
}
function rasterCel4(n: number, i: number): string {
  return RASTER_CEL(n, i) + " " + SPAN_LG[rijLengte(n, i)];
}

// Hoofdletters en accenten negeren: "isolatie" vindt ook "Isolatie", "geïsoleerd" ook "geisoleerd".
// Artikelen per onderwerp, in de vaste volgorde van KENNIS_ONDERWERPEN; lege groepen (bij zoeken) vallen weg.
function groepen(artikelen: KennisArtikel[]) {
  const lijst = KENNIS_ONDERWERPEN.map(o => ({ ...o, artikelen: artikelen.filter(a => a.onderwerp === o.id) as KennisArtikel[] }));
  const zonder = artikelen.filter(a => !a.onderwerp);
  if (zonder.length) lijst.push({ id: "overig" as never, label: "Overig", artikelen: zonder });
  return lijst.filter(g => g.artikelen.length > 0);
}

function ArtikelRaster({ artikelen, compact, id }: { artikelen: KennisArtikel[]; compact?: boolean; id?: string }) {
  const n = artikelen.length;
  return (
    <ul id={id} className={RASTER_4 + " gap-4 lg:gap-5 list-none p-0 m-0"}>
      {artikelen.map((a, i) => (
        <li key={a.slug} className={rasterCel4(n, i)}>
          <Kaart a={a} breed={n === 1} breedLg={n > 1 && rijLengte(n, i) <= 2} compact={compact} />
        </li>
      ))}
    </ul>
  );
}

const normaliseer = (s: string) => s.toLocaleLowerCase("nl").normalize("NFD").replace(/[̀-ͯ]/g, "");

const INDEX = ARTIKELEN.map(a => ({ a, tekst: normaliseer([a.titel, a.intro, a.beschrijving].join(" ")) }));

export function ArtikelZoeker({ compact = false }: { compact?: boolean }) {
  const [zoek, setZoek] = useState("");
  const [onderwerp, setOnderwerp] = useState<OnderwerpKeuze>("alle");
  const [sortering, setSortering] = useState<"onderwerp" | "datum">("onderwerp");
  const [uitgeklapt, setUitgeklapt] = useState<string[]>([]);
  const [focusOp, setFocusOp] = useState<string | null>(null);
  const id = useId();
  // Na "Meer artikelen" gaat de focus naar het eerste artikel dat erbij kwam.
  useEffect(() => {
    if (!focusOp) return;
    document.getElementById(`${id}-${focusOp}-lijst`)?.querySelectorAll("li")[MAX_PER_ONDERWERP]?.querySelector("a")?.focus();
    setFocusOp(null);
  }, [focusOp, id]);
  const termen = normaliseer(zoek).split(/\s+/).filter(Boolean);
  const opTekst = termen.length ? INDEX.filter(x => termen.every(t => x.tekst.includes(t))).map(x => x.a) : ARTIKELEN;
  const gevonden = onderwerp === "alle" ? opTekst : opTekst.filter(a => a.onderwerp === onderwerp);
  const n = gevonden.length;
  const gefilterd = termen.length > 0 || onderwerp !== "alle";
  const onderwerpLabel = ONDERWERPEN.find(o => o.id === onderwerp)?.label;
  const allesTonen = () => { setZoek(""); setOnderwerp("alle"); };

  return (
    <>
      <div className="mb-6 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex w-full flex-col gap-3 md:flex-row xl:max-w-[60rem]">
      <div className="relative w-full md:flex-1">
        <label htmlFor={id} className="sr-only">Zoek in artikelen</label>
        <svg className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-zinc-400" viewBox="0 0 20 20" fill="none" aria-hidden>
          <circle cx="8.5" cy="8.5" r="5.75" stroke="currentColor" strokeWidth="1.75" />
          <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
        <input
          id={id}
          type="search"
          value={zoek}
          onChange={e => setZoek(e.target.value)}
          onKeyDown={e => { if (e.key === "Escape") setZoek(""); }}
          placeholder="Zoek in artikelen, bijvoorbeeld warmtepomp of isolatie"
          autoComplete="off"
          className={VELD + " border-black/[0.12] pl-12 pr-11 text-zinc-800 placeholder:text-zinc-400 [&::-webkit-search-cancel-button]:hidden"}
        />
        {zoek && (
          <button
            type="button"
            onClick={() => setZoek("")}
            className="absolute right-3 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 hover:bg-black/[0.06] hover:text-zinc-800"
            aria-label="Zoekopdracht wissen"
          >
            <svg viewBox="0 0 16 16" className="size-4" aria-hidden><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
          </button>
        )}
      </div>
      <div className="relative w-full md:w-[22.5rem] md:shrink-0">
        <label htmlFor={`${id}-onderwerp`} className="sr-only">Kies een onderwerp</label>
        <select
          id={`${id}-onderwerp`}
          value={onderwerp}
          onChange={e => setOnderwerp(e.target.value as OnderwerpKeuze)}
          className={VELD + " cursor-pointer appearance-none truncate pl-5 pr-11 " + (onderwerp === "alle" ? "border-black/[0.12] text-zinc-800" : "border-[var(--accent-700)] font-semibold text-[var(--gijs-donkergroen)]")}
        >
          <option value="alle">Alle onderwerpen</option>
          {ONDERWERPEN.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
        <svg className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-zinc-500" viewBox="0 0 20 20" fill="none" aria-hidden>
          <path d="m5.5 8 4.5 4.5L14.5 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      </div>
      <div role="group" aria-label="Sorteer artikelen" className="flex shrink-0 items-center gap-1 self-start rounded-full bg-[var(--grey-050)] p-1 xl:self-auto">
        <span className="pl-3 pr-1 text-[14px] text-zinc-600" aria-hidden>Sorteer op</span>
        {([["onderwerp", "Onderwerp"], ["datum", "Datum"]] as const).map(([waarde, label]) => (
          <button
            key={waarde}
            type="button"
            aria-pressed={sortering === waarde}
            onClick={() => setSortering(waarde)}
            className={"h-9 rounded-full px-4 text-[14px] font-semibold transition-colors " + (sortering === waarde ? "bg-white text-[var(--gijs-donkergroen)] shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "text-zinc-600 hover:text-[var(--gijs-donkergroen)]")}
          >
            {label}
          </button>
        ))}
      </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {gefilterd ? `${n} ${n === 1 ? "artikel" : "artikelen"} gevonden` : ""}
      </p>

      {n > 0 && sortering === "datum" ? (
        <ArtikelRaster artikelen={gevonden} compact={compact} />
      ) : n > 0 ? (
        <div className="space-y-10">
          {groepen(gevonden).map(g => {
            const ingeklapt = !gefilterd && !uitgeklapt.includes(g.id) && g.artikelen.length > MAX_PER_ONDERWERP;
            return (
              <section key={g.id} aria-labelledby={`${id}-${g.id}`}>
                <h3 id={`${id}-${g.id}`} className="mb-3 mt-0 text-[13px] font-bold uppercase tracking-[0.06em] text-[var(--text-muted)]">{g.label}</h3>
                <ArtikelRaster id={`${id}-${g.id}-lijst`} artikelen={ingeklapt ? g.artikelen.slice(0, MAX_PER_ONDERWERP) : g.artikelen} compact={compact} />
                {ingeklapt && (
                  <div className="mt-5 flex justify-center">
                    <Button
                      type="button"
                      variant="secondary"
                      iconRight="chevron-down"
                      aria-controls={`${id}-${g.id}-lijst`}
                      onClick={() => { setUitgeklapt(u => [...u, g.id]); setFocusOp(g.id); }}
                    >
                      Meer artikelen<span className="sr-only"> over {g.label.toLocaleLowerCase("nl")}</span>
                    </Button>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="rounded-[var(--radius-lg)] bg-[var(--grey-050)] p-8 text-center">
          <p className="m-0 text-[17px] font-semibold text-[var(--gijs-donkergroen)]">
            Geen artikelen gevonden voor &ldquo;{zoek.trim()}&rdquo;{onderwerpLabel && <> bij {onderwerpLabel.toLocaleLowerCase("nl")}</>}
          </p>
          <p className="mt-2 mb-4 text-[15px] text-zinc-600">
            {onderwerpLabel ? "Probeer een ander woord of kies alle onderwerpen." : "Probeer een ander woord, zoals warmtepomp, isolatie of zonnepanelen."}
          </p>
          <button type="button" onClick={allesTonen} className="text-[15px] font-semibold text-[var(--accent-700)] underline underline-offset-[3px]">
            Toon alle artikelen
          </button>
        </div>
      )}
    </>
  );
}
