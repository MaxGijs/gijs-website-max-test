import type { ReactNode } from "react";
import Image from "next/image";
import { FotoOvergang } from "@/components/FotoOvergang";
import { Accordion } from "@/components/ds/navigation/Accordion";

// Foto binnen de artikeltekst: bestaande, goedgekeurde Gijs-beelden, vaste 3:2-uitsnede, afgeronde
// hoeken zoals op de maatregelpagina's. `priority` alleen voor de bovenste foto.
// `formaat`: toon het beeld in zijn eigen verhouding zonder uitsnede, bijvoorbeeld een infographic.
export function ArtikelFoto({ src, alt, priority = false, overgang, onderschrift, formaat }: { src: string; alt: string; priority?: boolean; overgang?: string; onderschrift?: string; formaat?: { breedte: number; hoogte: number } }) {
  const foto = formaat ? (
    <div className="overflow-hidden rounded-[var(--radius-xl)] bg-[var(--grey-050)]">
      <Image src={src} alt={alt} width={formaat.breedte} height={formaat.hoogte} priority={priority} sizes="(max-width: 768px) 100vw, 720px" className="block h-auto w-full" />
    </div>
  ) : (
    <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-xl)] bg-[var(--grey-050)]">
      <Image src={src} alt={alt} fill priority={priority} sizes="(max-width: 768px) 100vw, 720px" className="object-cover" />
    </div>
  );
  return (
    <figure className="mx-0 my-8">
      {overgang ? <FotoOvergang id={overgang}>{foto}</FotoOvergang> : foto}
      {onderschrift && <figcaption className="mt-2 text-[13px] leading-relaxed text-zinc-500">{onderschrift}</figcaption>}
    </figure>
  );
}

// Gedeelde opmaak voor kennisartikelen: leesbare kolombreedte, Gijs-typografie, ruimte tussen
// alinea's. Koppen krijgen een id zodat ze direct te linken zijn.
export const ARTIKEL_TEKST =
  "max-w-[68ch] text-[clamp(16px,0.95rem+0.2vw,18px)] leading-[1.7] text-zinc-700 [text-wrap:pretty] [&>p]:mb-2 [&>figure+.artikel-bron]:-mt-4 [&>div+.artikel-bron]:-mt-3";

export function ArtikelH2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-32 mt-12 mb-4 text-[clamp(1.5rem,1.15rem+1.2vw,2.125rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[var(--gijs-donkergroen)] [text-wrap:balance]">
      {children}
    </h2>
  );
}

export function ArtikelH3({ children }: { children: ReactNode }) {
  return <h3 className="mt-8 mb-2 text-[clamp(1.125rem,1.05rem+0.4vw,1.375rem)] font-bold leading-snug tracking-[-0.015em] text-[var(--gijs-donkergroen)]">{children}</h3>;
}

const LINK = "rounded-sm font-semibold text-[var(--accent-700)] underline underline-offset-[3px] decoration-[var(--accent-200)] transition-colors hover:text-[var(--gijs-donkergroen)] hover:decoration-[var(--accent-700)]";

/** Link naar een externe bron: opent in een nieuw tabblad. */
export function ExterneLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK}>
      {children}<span className="sr-only"> (opent in nieuw tabblad)</span>
    </a>
  );
}

/** Volledige bronnenlijst onderaan een artikel, ingeklapt onder "Bronnen" (Max, december 2026). Items in APA-stijl,
 *  alfabetisch, met hangende inspringing. Zelfde accordion als de veelgestelde vragen; de lijst staat altijd in de HTML. */
export function BronnenLijst({ children }: { children: ReactNode }) {
  return (
    <Accordion
      className="mt-10"
      items={[{
        id: "bronnen",
        question: "Bronnen",
        answer: <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[15px] leading-[1.6] text-zinc-700 [overflow-wrap:anywhere]">{children}</ul>,
      }]}
    />
  );
}

/** Eén bron in APA-stijl: auteur, (datum), titel cursief, toevoeging, uitgever en link. */
export function ApaBron({ auteur, datum, titel, toevoeging, uitgever, geraadpleegd, href }: { auteur: string; datum: string; titel: string; toevoeging?: string; uitgever?: string; geraadpleegd?: string; href: string }) {
  return (
    <li className="m-0 pl-8 -indent-8">
      {auteur}. ({datum}). <em>{titel}</em>{toevoeging && <> {toevoeging}</>}.{uitgever && <> {uitgever}.</>}{" "}
      {geraadpleegd && <>Geraadpleegd op {geraadpleegd}, van </>}
      <ExterneLink href={href}>{href}</ExterneLink>
    </li>
  );
}

/** Bronregel onder een sectie, zoals in de PDF: cursief, kleiner. */
export function Bron({ children }: { children: ReactNode }) {
  return <p className="artikel-bron text-[15px] leading-[1.6] text-zinc-600">{children}</p>;
}

/**
 * Tabel in dezelfde opmaak als de overige kennisartikelen, met kolomkoppen voor schermlezers.
 * Op de telefoon hoeft niemand opzij te schuiven: een tabel met twee kolommen past gewoon in de breedte
 * (de minimale breedte geldt pas vanaf `sm`) en een tabel met drie of meer kolommen wordt een stapel kaartjes,
 * één per rij, met de kolomkop als label boven elke waarde. Bedragen (`rechts`) staan dan naast hun label.
 */
export function Tabel({ bijschrift, kop, rijen, rechts = [], minBreedte = 360, breedtes }: { bijschrift?: string; kop: ReactNode[]; rijen: ReactNode[][]; rechts?: number[]; minBreedte?: number; /** Optionele kolombreedtes, bijvoorbeeld ["34%", "30%", "36%"]. */ breedtes?: string[] }) {
  const stapel = kop.length > 2;
  const uitlijning = (i: number) => rechts.includes(i) ? "text-right tabular-nums" : "text-left";
  const label = (i: number) => typeof kop[i] === "string" ? kop[i] as string : undefined;
  const mobielKaart = stapel ? "max-sm:block max-sm:space-y-3" : "";
  const mobielCel = (i: number) => !stapel ? "" : i === 0
    ? "max-sm:block max-sm:border-t-0 max-sm:bg-[var(--gijs-lichtgroen,#f0f5f0)] max-sm:font-semibold max-sm:text-left"
    : rechts.includes(i)
      ? "max-sm:flex max-sm:items-baseline max-sm:justify-between max-sm:gap-4 max-sm:before:text-left max-sm:before:font-normal max-sm:before:text-zinc-600 max-sm:before:content-[attr(data-label)]"
      : "max-sm:block max-sm:text-left max-sm:before:mb-0.5 max-sm:before:block max-sm:before:text-[13px] max-sm:before:font-medium max-sm:before:text-zinc-500 max-sm:before:content-[attr(data-label)]";
  return (
    <div className={`-mx-1 my-6 overflow-x-auto rounded-lg border border-black/[0.06] ${stapel ? "max-sm:mx-0 max-sm:overflow-visible max-sm:rounded-none max-sm:border-0" : ""}`}>
      <table className={`w-full border-collapse text-[15px] leading-[1.55] max-sm:hyphens-auto sm:min-w-[var(--tabel-min)] ${stapel ? "max-sm:block" : ""}`} style={{ ["--tabel-min" as string]: `${minBreedte}px` }}>
        {bijschrift && <caption className="sr-only">{bijschrift}</caption>}
        {breedtes && <colgroup>{breedtes.map((b, i) => <col key={i} style={{ width: b }} />)}</colgroup>}
        <thead className={stapel ? "max-sm:sr-only" : ""}><tr className="bg-[var(--gijs-donkergroen)] text-white">{kop.map((k, i) => <th key={i} scope="col" className={`px-4 py-3 font-semibold [text-wrap:balance] ${uitlijning(i)}`}>{k}</th>)}</tr></thead>
        <tbody className={mobielKaart}>{rijen.map((rij, r) => <tr key={r} className={`${r % 2 === 0 ? "bg-[var(--gijs-lichtgroen,#f0f5f0)]" : "bg-white"} ${stapel ? "max-sm:block max-sm:overflow-hidden max-sm:rounded-lg max-sm:border max-sm:border-black/[0.06] max-sm:bg-white" : ""}`}>{rij.map((cel, i) => i === 0
          ? <th key={i} scope="row" className={`border-t border-black/[0.06] px-4 py-3 align-top font-normal ${uitlijning(i)} ${mobielCel(i)}`}>{cel}</th>
          : <td key={i} data-label={label(i)} className={`border-t border-black/[0.06] px-4 py-3 align-top ${uitlijning(i)} ${mobielCel(i)}`}>{cel}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
