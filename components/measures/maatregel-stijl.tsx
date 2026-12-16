import type { ReactNode } from "react";
import { H2 } from "@/components/regio/RegioBlokken";
import { LEAD } from "@/components/regio/regio-template-styles";

// Stijlen die alle maatregelpagina's delen (polish 04-12-2026, Max). Ze leunen op
// regio-template-styles, maar zonder de beweging en spatiëring die daar voor de regiopagina's
// blijven staan. De regiopagina's gebruiken dit bestand niet.
//
// Bewust ongewijzigd: het lettertype van de titels (gewicht, grootte en spatiëring van H1, H2 en
// H3), en de lichte hover-zoom op de hero-titel (Max, 04-12-2026).

/** Hero-titel: gelijk aan HERO_H1 in regio-template-styles, inclusief de lichte hover-zoom. */
export { HERO_H1 } from "@/components/regio/regio-template-styles";

/** Eyebrow boven een sectietitel, zonder negatieve spatiëring. */
export const EYEBROW = "text-[17px] font-semibold text-[var(--accent-700)]";

/** Witte kaart met hairline. Niet klikbaar, dus zonder hover-lift. */
export const KAART = "rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white";

/** Witte kaart in een grijs blok (voorheen WIT_BLOK), zonder hover-lift. */
export const WIT_BLOK = "rounded-[var(--radius-lg)] bg-white p-6 sm:p-8";

/** Label boven een tabel. */
export const TABELLABEL = "text-[15px] font-semibold text-[var(--accent-700)] mb-3";

/** Sectiekop: de eyebrow is optioneel en staat er alleen als die iets toevoegt aan de H2. */
export function Kop({ eyebrow, titel, lead }: { eyebrow?: string; titel: string; lead?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 mb-10 md:mb-12 max-w-3xl">
      {eyebrow && <p className={EYEBROW}>{eyebrow}</p>}
      <h2 className={H2}>{titel}</h2>
      {lead && <p className={LEAD}>{lead}</p>}
    </div>
  );
}
