import "server-only";

// Adres, plaats, coördinaten en bouwjaar bij postcode + huisnummer. Twee openbare diensten van
// PDOK (Kadaster/BAG), geen sleutel nodig. Er gaat alleen postcode + huisnummer heen.

const LOCATIESERVER = "https://api.pdok.nl/bzk/locatieserver/search/v3_1/free";
const BAG_WFS = "https://service.pdok.nl/lv/bag/wfs/v2_0";

export type Adres = {
  /** BAG-verblijfsobject-id: alleen technisch, wordt niet getoond. */
  id: string;
  straat: string;
  /** Huisnummer met letter/toevoeging, zoals PDOK het schrijft (bv. "39-II"). */
  huisnummer: string;
  postcode: string;
  plaats: string;
  lat: number;
  lon: number;
};

export type AdresDetails = Adres & { bouwjaar: number | null; woonfunctie: boolean | null };

export const normaliseerPostcode = (p: string) => p.replace(/\s+/g, "").toUpperCase();
export const geldigePostcode = (p: string) => /^[1-9][0-9]{3}[A-Z]{2}$/.test(normaliseerPostcode(p));

/** Alle adressen op postcode + huisnummer (meerdere bij toevoegingen zoals 39-I, 39-II). */
export async function zoekAdressen(postcodeRuw: string, huisnummerRuw: string): Promise<Adres[] | null> {
  const postcode = normaliseerPostcode(postcodeRuw);
  const huisnummer = Number.parseInt(huisnummerRuw, 10);
  if (!geldigePostcode(postcode) || !Number.isInteger(huisnummer) || huisnummer < 1 || huisnummer > 99999) return [];
  const p = new URLSearchParams({ q: "*:*", rows: "20", fl: "adresseerbaarobject_id,straatnaam,huis_nlt,postcode,woonplaatsnaam,centroide_ll" });
  p.append("fq", "type:adres"); p.append("fq", `postcode:${postcode}`); p.append("fq", `huisnummer:${huisnummer}`);
  try {
    const res = await fetch(`${LOCATIESERVER}?${p}`, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!res.ok) return null;
    const docs = ((await res.json()) as { response?: { docs?: Record<string, string>[] } }).response?.docs ?? [];
    return docs.flatMap(d => {
      const m = /POINT\(([-\d.]+) ([-\d.]+)\)/.exec(d.centroide_ll ?? "");
      if (!m || !d.straatnaam || !d.woonplaatsnaam) return [];
      return [{ id: d.adresseerbaarobject_id ?? "", straat: d.straatnaam, huisnummer: String(d.huis_nlt ?? huisnummer), postcode: d.postcode ?? postcode, plaats: d.woonplaatsnaam, lon: Number(m[1]), lat: Number(m[2]) }];
    }).sort((a, b) => a.huisnummer.localeCompare(b.huisnummer, "nl", { numeric: true }));
  } catch {
    return null;
  }
}

/** Bouwjaar en gebruiksdoel uit de BAG. Faalt stil (null): het bouwjaar is een hulpmiddel, geen eis. */
export async function bagGegevens(verblijfsobjectId: string): Promise<{ bouwjaar: number | null; woonfunctie: boolean | null }> {
  if (!/^\d{16}$/.test(verblijfsobjectId)) return { bouwjaar: null, woonfunctie: null };
  const p = new URLSearchParams({
    service: "WFS", version: "2.0.0", request: "GetFeature", typeName: "bag:verblijfsobject", outputFormat: "application/json",
    filter: `<Filter><PropertyIsEqualTo><PropertyName>identificatie</PropertyName><Literal>${verblijfsobjectId}</Literal></PropertyIsEqualTo></Filter>`,
  });
  try {
    const res = await fetch(`${BAG_WFS}?${p}`, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!res.ok) return { bouwjaar: null, woonfunctie: null };
    const props = ((await res.json()) as { features?: { properties?: Record<string, unknown> }[] }).features?.[0]?.properties;
    const jaar = Number(props?.bouwjaar);
    return {
      bouwjaar: Number.isInteger(jaar) && jaar > 1000 && jaar < 2100 ? jaar : null,
      woonfunctie: typeof props?.gebruiksdoel === "string" ? props.gebruiksdoel.includes("woonfunctie") : null,
    };
  } catch {
    return { bouwjaar: null, woonfunctie: null };
  }
}
