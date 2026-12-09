// Afstand en een voorzichtige schatting van de reistijd, zonder externe dienst.
// Wordt gebruikt zolang er geen GOOGLE_MAPS_API_KEY is, en als terugval als de Routes API niet antwoordt.

export type Punt = { lat: number; lon: number };

export function afstandKm(a: Punt, b: Punt): number {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Schatting: hemelsbreed x 1,3 over de weg, gemiddeld 80 km/u, plus 5 minuten in- en uitstappen. */
export function geschatteReistijd(a: Punt, b: Punt): number {
  const km = afstandKm(a, b);
  if (km < 0.05) return 0;
  return Math.round((km * 1.3) / 80 * 60 + 5);
}
