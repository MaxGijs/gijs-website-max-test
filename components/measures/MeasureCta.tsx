import { H2 } from "@/components/regio/RegioBlokken";
import { VerduurzaamKnop, VraagKnop, WhatsAppKnop } from "@/components/measures/MeasureContact";

// Zelfde opmaak als de slot-CTA op regiopagina's (RegioCta in
// components/regio/RegioBlokken.tsx): identieke padding, kop- en
// knopstijl, zodat de afsluitende sectie van een maatregelpagina er
// hetzelfde uitziet als die van een regiopagina. Tekst komt van de pagina
// die deze component aanroept. Knoppen: woningscan, "Ik heb een vraag" en de
// directe WhatsApp-knop (zie components/measures/MeasureContact.tsx).
export function MeasureCta({
  titel,
  tekst,
  woningscanHref,
}: {
  titel: string;
  tekst: string;
  /** "/woning?maatregel=" + id van de maatregel. */
  woningscanHref: string;
}) {
  return (
    <section className="rounded-[var(--radius-xl)] bg-[var(--surface-tint)] px-6 py-10 sm:px-10 md:px-14 md:py-14 flex flex-col 2xl:flex-row 2xl:items-center 2xl:justify-between gap-8">
      <div className="max-w-xl min-w-0 [&_h2]:[hyphens:auto]">
        <h2 className={H2 + " mb-3"}>{titel}</h2>
        <p className="text-[17px] leading-relaxed text-zinc-700 [text-wrap:pretty]">{tekst}</p>
      </div>
      <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 shrink-0">
        <VerduurzaamKnop href={woningscanHref} size="lg" className="w-full sm:w-auto" />
        <VraagKnop size="lg" className="w-full sm:w-auto" />
        <WhatsAppKnop plaats="maatregelpagina_afsluiting" size="lg" className="w-full sm:w-auto" />
      </div>
    </section>
  );
}
