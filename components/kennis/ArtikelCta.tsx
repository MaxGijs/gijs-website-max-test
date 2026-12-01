import Image from "next/image";
import { ENERGIESCAN_HREF } from "@/lib/seo";
import { CONTACT } from "@/lib/content/contact";
import { ArtikelCtaKnop } from "@/components/kennis/ArtikelCtaKnop";

/**
 * Afsluitende CTA van elk kennisartikel: donkergroen Gijs-blok met het witte logo, knop naar de
 * energiescan en het telefoonnummer. Eén component voor alle artikelen: de klik meet via
 * ArtikelCtaKnop als `kennis_artikel_cta_clicked` met de slug van het artikel.
 */
export function ArtikelCta({ slug, titel, regel, knopTekst = "Vraag een gratis energiescan aan" }: { slug: string; titel: string; regel?: string; knopTekst?: string }) {
  return (
    <aside aria-label="Contact met Gijs" className="mt-12 rounded-[var(--radius-xl)] bg-[var(--gijs-donkergroen)] px-6 py-9 sm:px-10 sm:py-11 text-white">
      <Image src="/images/shared/logo/logo-white.png" alt="Gijs" width={912} height={520} className="h-auto w-[84px] sm:w-[96px]" />
      <p className="!mt-6 !mb-0 font-bold tracking-[-0.02em] text-white text-[clamp(1.25rem,1.05rem+0.6vw,1.625rem)] leading-[1.3] [text-wrap:balance]">
        {titel}
      </p>
      {regel && <p className="!mt-3 !mb-0 text-[17px] text-white/85">{regel}</p>}
      <div className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
        <ArtikelCtaKnop artikel={slug} href={ENERGIESCAN_HREF} variant="inverse" size="lg" iconRight="arrow-right" className="w-full sm:w-auto justify-center !whitespace-normal !h-auto min-h-[52px] py-3 text-center">
          {knopTekst}
        </ArtikelCtaKnop>
        <p className="!m-0 text-[16px] text-white/85">
          of bel{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-white underline underline-offset-[3px] decoration-white/40 hover:decoration-white">{CONTACT.phone}</a>
        </p>
      </div>
      <p className="!mt-4 !mb-0 text-[15px] text-white/75">De energiescan aan huis is gratis en vrijblijvend, ter waarde van €349.</p>
    </aside>
  );
}

/**
 * Tussentijdse CTA midden in een kennisartikel: lichter en compacter dan de afsluitende kaart,
 * zodat lezers die niet tot onderaan scrollen ook een energiescan kunnen aanvragen zonder dat het
 * artikel opdringerig wordt. Meet als `kennis_artikel_cta_clicked` met positie "midden".
 */
export function ArtikelCtaTussen({ slug, titel, regel = "Tijdens een gratis energiescan aan huis kijken we samen naar de mogelijkheden voor jouw woning.", knopTekst = "Vraag een gratis energiescan aan" }: { slug: string; titel: string; regel?: string; knopTekst?: string }) {
  return (
    <aside aria-label="Gratis energiescan" className="my-8 rounded-[var(--radius-lg)] border border-[var(--accent-200)] bg-[var(--accent-050)] px-5 py-5 sm:px-7 sm:py-6">
      <p className="!m-0 font-bold leading-snug text-[var(--gijs-donkergroen)] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] [text-wrap:balance]">{titel}</p>
      {regel && <p className="!mt-1.5 !mb-0 text-[16px] leading-relaxed text-zinc-700">{regel}</p>}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <ArtikelCtaKnop artikel={slug} positie="midden" href={ENERGIESCAN_HREF} variant="primary" size="md" iconRight="arrow-right" className="w-full sm:w-auto justify-center !whitespace-normal !h-auto min-h-[44px] py-2.5 text-center">
          {knopTekst}
        </ArtikelCtaKnop>
        <p className="!m-0 text-[15px] text-zinc-600">
          of bel{" "}
          <a href={CONTACT.phoneHref} className="font-semibold text-[var(--gijs-donkergroen)] underline underline-offset-[3px] decoration-[var(--accent-200)] hover:decoration-[var(--accent-700)]">{CONTACT.phone}</a>
        </p>
      </div>
    </aside>
  );
}
