import type { ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ds/core/Button";
import { WhatsAppTrackedButton } from "@/components/regio/WhatsAppTrackedButton";
import { WhatsAppIcon } from "@/components/WhatsAppButton";
import { ENERGIESCAN_HREF } from "@/lib/seo";
import regioStyles from "@/components/regio/regio.module.css";

// Contactroute op alle maatregelpagina's (Max, 03-12-2026), drie knoppen:
// - "Ik wil mijn woning verduurzamen" naar de woningscan (/woning?maatregel=...).
// - "Ik heb een vraag" naar de contactpagina, sectie #bereiken (bellen, WhatsApp, mail),
//   zonder woningtool of energiescan vooraf.
// - De directe WhatsApp-knop "Ik wil een energiescan plannen", met het WhatsApp-logo zodat duidelijk
//   is dat die WhatsApp opent. ENERGIESCAN_HREF start de Huisscan-flow van Thom: link niet aanpassen.
export const VRAAG_HREF = "/contact#bereiken";
export const VRAAG_LABEL = "Ik heb een vraag";
export const WONINGSCAN_LABEL = "Ik wil mijn woning verduurzamen";
export const WHATSAPP_LABEL = "Ik wil een energiescan plannen";

type Opmaak = Pick<ButtonProps, "size" | "variant" | "className">;

export function VerduurzaamKnop({ href, size, variant = "accent", className }: Opmaak & { href: string }) {
  return (
    <Button href={href} variant={variant} size={size} iconRight="arrow-right" className={className}>
      {WONINGSCAN_LABEL}
    </Button>
  );
}

export function VraagKnop({ size, variant = "secondary", className }: Opmaak) {
  return (
    <Button href={VRAAG_HREF} variant={variant} size={size} className={className}>
      {VRAAG_LABEL}
    </Button>
  );
}

export function WhatsAppKnop({ plaats, children, size, variant = "secondary", className }: Opmaak & { plaats: string; children?: ReactNode }) {
  return (
    <WhatsAppTrackedButton plaats={plaats} href={ENERGIESCAN_HREF} size={size} variant={variant} className={className} title="Opent WhatsApp">
      {/* Op de lichte knop het logo in WhatsApp-groen (donkere tint, genoeg contrast op wit). */}
      <span className={"inline-flex shrink-0 " + (variant === "secondary" ? "text-[#128C7E]" : "")}>
        <WhatsAppIcon size={18} />
      </span>
      {children ?? WHATSAPP_LABEL}
      <span className="sr-only"> (opent WhatsApp)</span>
    </WhatsAppTrackedButton>
  );
}

/** De drie knoppen naast elkaar, zoals in de hero van elke maatregelpagina. */
export function MeasureContactKnoppen({
  woningscanHref,
  plaats = "maatregelpagina_hero",
  size = "lg",
  className = "",
}: {
  /** "/woning?maatregel=" + id van de maatregel. */
  woningscanHref: string;
  plaats?: string;
  size?: ButtonProps["size"];
  className?: string;
}) {
  return (
    <div className={"flex flex-wrap items-center gap-3 " + className}>
      <VerduurzaamKnop href={woningscanHref} size={size} />
      <VraagKnop size={size} />
      <WhatsAppKnop plaats={plaats} size={size} />
    </div>
  );
}

/**
 * Afsluitende strook onderaan de maatregelpagina's met een eigen opbouw (glas, ketel, spouwmuur,
 * thuisbatterij, warmtepomp, zonnepanelen). Zelfde opmaak als voorheen; alleen tekst en knoppen
 * komen nu op één plek vandaan.
 */
export function MeasureAfsluitStrook({ titel, tekst, woningscanHref }: { titel?: string; tekst: ReactNode; woningscanHref: string }) {
  return (
    <section className={`scroll-mt-52 ${regioStyles.opkomen}`}>
      <div className="flex flex-col gap-5 2xl:flex-row 2xl:items-center 2xl:justify-between rounded-[var(--radius-xl)] bg-[var(--surface-tint)] px-6 py-7 sm:px-10 sm:py-8 transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.08)]">
        <div className="max-w-xl">
          {titel && <p className="text-[19px] font-semibold text-[var(--gijs-donkergroen)]">{titel}</p>}
          <p className={(titel ? "mt-1 " : "") + "text-[clamp(16px,0.95rem+0.2vw,18px)] leading-[1.6] text-zinc-700 [text-wrap:pretty]"}>
            {tekst}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 self-start shrink-0">
          <VerduurzaamKnop href={woningscanHref} size="md" />
          <VraagKnop size="md" />
          <WhatsAppKnop plaats="maatregelpagina_afsluiting" size="md" />
        </div>
      </div>
    </section>
  );
}

/** Korte tekst per maatregel in de afsluitende oproep. */
export const VRAAG_TEKST: Record<string, string> = {
  dakisolatie: "Dakisolatie tijdens je verbouwing? We denken graag mee over de mogelijkheden en planning.",
  spouwmuurisolatie: "Twijfel je of je spouwmuur geschikt is? We kijken graag met je mee naar je gevel en de mogelijkheden.",
  vloerisolatie: "Weet je niet zeker of je kruipruimte hoog genoeg is? We denken graag mee over wat er onder jouw vloer kan.",
  isolatieglas: "Last van kou of condens bij je ramen? We denken graag mee over het glas dat in jouw kozijnen past.",
  kozijnen: "Toe aan nieuwe kozijnen of een nieuwe deur? We denken graag mee over materiaal, uitstraling en planning.",
  zonnepanelen: "Benieuwd hoeveel panelen er op jouw dak passen? We denken graag mee over de mogelijkheden voor jouw woning.",
  warmtepomp: "Twijfel je tussen een hybride of volledig elektrische warmtepomp? We denken graag mee over wat bij jouw woning past.",
  thuisbatterij: "Overweeg je een thuisbatterij bij je zonnepanelen? We denken graag mee over wat die in jouw situatie oplevert.",
  vloerverwarming: "Vloerverwarming in je bestaande woning? We denken graag mee over de vloer, de verwarmingsbron en de planning.",
  ketel: "Is je cv-ketel aan vervanging toe? We denken graag mee over de beste optie voor jouw woning.",
};
