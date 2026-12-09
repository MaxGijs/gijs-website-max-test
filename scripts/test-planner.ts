// Test van de rekenkern van GIJS (lib/planner): npx tsx scripts/test-planner.ts
import assert from "node:assert/strict";
import { vrijeMomenten, momentPastNog, zoekKoppeling, past, type Adviseur, type DagAfspraak } from "../lib/planner/plannen";
import { geschatteReistijd } from "../lib/planner/geo";
import { kwalificeer } from "../lib/planner/kwalificatie";
import { naarMoment, lokaal, weekdagVan } from "../lib/planner/tijd";

const P = { hengelo: { lat: 52.2658, lon: 6.7931 }, borne: { lat: 52.3009, lon: 6.7522 }, enschede: { lat: 52.2215, lon: 6.8937 },
  zwolle: { lat: 52.5168, lon: 6.0830 }, raalte: { lat: 52.3866, lon: 6.2756 }, deventer: { lat: 52.2550, lon: 6.1639 }, apeldoorn: { lat: 52.2112, lon: 5.9699 }, zeewolde: { lat: 52.3300, lon: 5.5400 } };
const rt = geschatteReistijd;
const adv: Adviseur = { id: "a1", naam: "Test", vertrek: P.hengelo, werkdagen: [1, 2, 3, 4, 5], dagStart: 450, dagEind: 1110, maxScans: 3 };
const vandaag = "2026-12-09"; // woensdag

// Tijd: Nederlandse kloktijd heen en terug.
assert.equal(lokaal(naarMoment("2026-12-15", 600)).minuten, 600);
assert.equal(lokaal(naarMoment("2027-07-15", 600)).minuten, 600);
assert.equal(weekdagVan("2026-12-14"), 1);

// Dichtbij (Borne): momenten, niet eerder dan over 2 dagen.
const m1 = vrijeMomenten([adv], [], P.borne, vandaag, rt);
assert.ok(m1.length > 0 && m1[0].dag >= "2026-12-11", "Borne krijgt momenten vanaf over 2 dagen");

// Ver weg zonder route (Raalte, geen afspraken): geen momenten.
assert.equal(vrijeMomenten([adv], [], P.raalte, vandaag, rt).length, 0);

// Ver weg met route: afspraak in Zwolle op wo 16 dec 10:00 -> Raalte past daarna, binnen 45 min.
const zw: DagAfspraak = { id: "z", adviseurId: "a1", dag: "2026-12-16", start: 600, eind: 705, punt: P.zwolle };
const m2 = vrijeMomenten([adv], [zw], P.raalte, vandaag, rt);
assert.ok(m2.length > 0 && m2.every(m => m.dag === "2026-12-16"), "Raalte alleen op de Zwolle-dag");
assert.ok(rt(P.zwolle, P.raalte) <= 45);

// Overlap en hercontrole: een moment dat intussen bezet is, past niet meer.
const bezet: DagAfspraak = { id: "b", adviseurId: "a1", dag: m1[0].dag, start: m1[0].start, eind: m1[0].start + 105, punt: P.enschede };
assert.equal(momentPastNog(adv, [bezet], m1[0], P.borne, rt), false);

// Maximaal 3 scans per dag.
const vol = [480, 660, 840].map((s) => ({ start: s, eind: s + 105, punt: P.borne, ver: false }));
assert.equal(past(adv, vol, { start: 1000, punt: P.borne, ver: false }, rt), false);
void vol;

// Koppelen: Deventer + Apeldoorn op dezelfde dag, binnen beschikbaarheid.
const k = zoekKoppeling({ id: "d", punt: P.deventer, dagen: [2], dagdelen: ["ochtend", "middag"] }, { id: "a", punt: P.apeldoorn, dagen: [2, 3], dagdelen: ["middag"] }, [adv], [], vandaag, rt);
assert.ok(k && weekdagVan(k.dag) === 2, "Deventer en Apeldoorn gekoppeld op een dinsdag");
// Geen gezamenlijke dag -> geen koppeling.
assert.equal(zoekKoppeling({ id: "d", punt: P.deventer, dagen: [1], dagdelen: ["ochtend"] }, { id: "a", punt: P.apeldoorn, dagen: [5], dagdelen: ["ochtend"] }, [adv], [], vandaag, rt), null);
// Te ver uit elkaar (Zeewolde - Deventer) -> geen koppeling.
assert.equal(zoekKoppeling({ id: "z", punt: P.zeewolde, dagen: [2], dagdelen: ["ochtend", "middag"] }, { id: "d", punt: P.deventer, dagen: [2], dagdelen: ["ochtend", "middag"] }, [adv], [], vandaag, rt), null);

// Kwalificatie.
const basis = { gekozenMaatregelen: ["dakisolatie"], bestaandeMaatregelen: [], wensen: [], wensenOnbekend: false };
assert.equal(kwalificeer({ ...basis, bouwjaar: "1970" }).uitkomst, "passend");
assert.equal(kwalificeer({ ...basis, bouwjaar: "2005" }).uitkomst, "twijfel");
assert.equal(kwalificeer({ ...basis, bouwjaar: "1970", bestaandeMaatregelen: ["dakisolatie", "gevelisolatie", "vloerisolatie", "zonnepanelen", "warmtepomp"] }).uitkomst, "niet");
assert.equal(kwalificeer({ ...basis, bouwjaar: "1970", gekozenMaatregelen: [] }).uitkomst, "niet");

console.log("planner: alle tests geslaagd", { borne: m1.length, raalte: m2.length, koppeling: k });
