// Kwalificatie volgens bijlage C.2 van het plan van aanpak. Een vaste regel, geen AI.
// Thom en Naud beslissen samen over deze regel. De klant ziet de uitkomst nooit: bij "niet" of
// "twijfel" krijgt hij een neutrale melding en komt er een interne opvolgtaak.
//
// Let op: de vragen uit de WhatsApp-flow (Communicate) komen hier later bij. Tot die tijd gebruikt
// de regel wat de woningscan al weet: bouwjaar (BAG), gekozen maatregelen en wat er al aanwezig is.

export type Uitkomst = "passend" | "twijfel" | "niet";

export type KwalificatieInvoer = {
  bouwjaar: string;
  /** Maatregelen die de bewoner wil (isolatie, warmtepomp, installaties). */
  gekozenMaatregelen: string[];
  /** Maatregelen die er al zijn. */
  bestaandeMaatregelen: string[];
  /** Motieven zoals "Lagere energiekosten" (tellen niet als concrete wens). */
  wensen: string[];
  wensenOnbekend: boolean;
};

const VOLLEDIG = ["dakisolatie", "gevelisolatie", "vloerisolatie", "zonnepanelen", "warmtepomp"];

export function kwalificeer(i: KwalificatieInvoer): { uitkomst: Uitkomst; reden: string } {
  if (VOLLEDIG.every(m => i.bestaandeMaatregelen.includes(m))) {
    return { uitkomst: "niet", reden: "Woning is al volledig geïsoleerd en heeft zonnepanelen en een warmtepomp." };
  }
  const jaar = Number.parseInt(i.bouwjaar, 10);
  if (!Number.isFinite(jaar)) return { uitkomst: "twijfel", reden: "Bouwjaar onbekend." };
  if (jaar >= 1998) return { uitkomst: "twijfel", reden: `Bouwjaar ${jaar} (1998 of later).` };
  if (i.gekozenMaatregelen.length > 0) return { uitkomst: "passend", reden: `Bouwjaar ${jaar}, wens: ${i.gekozenMaatregelen.join(", ")}.` };
  if (i.wensen.length > 0 || i.wensenOnbekend) return { uitkomst: "twijfel", reden: "Geen concrete maatregel gekozen." };
  return { uitkomst: "niet", reden: "Geen wens of maatregel opgegeven." };
}
