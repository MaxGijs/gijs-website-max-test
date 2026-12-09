import "server-only";

// Reistijden via de Google Maps Routes API (Compute Route Matrix). Zonder GOOGLE_MAPS_API_KEY, of als
// de API niet antwoordt, valt GIJS terug op een voorzichtige schatting (lib/planner/geo.ts). Er gaan
// alleen coördinaten naar Google, geen naam, adres of andere persoonsgegevens.

import { geschatteReistijd, type Punt } from "./geo";
import type { Reistijd } from "./plannen";

const sleutel = (a: Punt, b: Punt) => `${a.lat.toFixed(4)},${a.lon.toFixed(4)}|${b.lat.toFixed(4)},${b.lon.toFixed(4)}`;

/**
 * Haalt reistijden op van elk punt in `van` naar elk punt in `naar` (en neemt aan dat de weg terug
 * even lang is) en geeft een snelle opzoekfunctie terug. Paren die niet zijn opgehaald, worden geschat.
 */
export async function reistijden(van: Punt[], naar: Punt[]): Promise<{ reistijd: Reistijd; bron: "routes-api" | "schatting" }> {
  const cache = new Map<string, number>();
  const zet = (a: Punt, b: Punt, min: number) => { cache.set(sleutel(a, b), min); cache.set(sleutel(b, a), min); };
  let bron: "routes-api" | "schatting" = "schatting";
  const key = process.env.GOOGLE_MAPS_API_KEY;
  const punt = (p: Punt) => `${p.lat.toFixed(4)},${p.lon.toFixed(4)}`;
  const doelen = naar.filter((p, i) => naar.findIndex(q => punt(q) === punt(p)) === i);

  if (key && van.length && doelen.length && van.length * doelen.length <= 625) {
    try {
      const wp = (p: Punt) => ({ waypoint: { location: { latLng: { latitude: p.lat, longitude: p.lon } } } });
      const res = await fetch("https://routes.googleapis.com/distanceMatrix/v2:computeRouteMatrix", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "originIndex,destinationIndex,duration,condition" },
        body: JSON.stringify({ origins: van.map(wp), destinations: doelen.map(wp), travelMode: "DRIVE" }),
        cache: "no-store",
      });
      if (res.ok) {
        const rijen = (await res.json()) as { originIndex?: number; destinationIndex?: number; duration?: string; condition?: string }[];
        for (const r of rijen) {
          if (r.condition !== "ROUTE_EXISTS" || !r.duration) continue;
          const sec = Number.parseInt(r.duration, 10);
          if (Number.isFinite(sec)) zet(van[r.originIndex ?? 0], doelen[r.destinationIndex ?? 0], Math.round(sec / 60) + 5);
        }
        bron = "routes-api";
      } else {
        console.warn("[planner] Routes API gaf status", res.status, "; terugval op schatting.");
      }
    } catch {
      console.warn("[planner] Routes API niet bereikbaar; terugval op schatting.");
    }
  }

  return {
    bron,
    reistijd: (a, b) => cache.get(sleutel(a, b)) ?? geschatteReistijd(a, b),
  };
}
