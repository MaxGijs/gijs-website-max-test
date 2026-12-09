// De rekenkern van GIJS: welke momenten passen, en welke twee wachtende aanvragen samen een
// verre dag kunnen vormen. Puur rekenwerk zonder database of netwerk, zodat het te testen is
// (zie scripts/test-planner.ts). De reistijden komen van buiten binnen via `reistijd`.

import { REGELS, BEZET_MINUTEN, DAGDELEN, FEESTDAGEN, type Dagdeel } from "./regels";
import { plusDagen, weekdagVan } from "./tijd";
import type { Punt } from "./geo";

export type Adviseur = {
  id: string;
  naam: string;
  vertrek: Punt;
  werkdagen: number[];
  dagStart: number; // minuten na middernacht
  dagEind: number;
  maxScans: number;
};

/** Een bestaande afspraak op een dag, in Nederlandse kloktijd. */
export type DagAfspraak = { id: string; adviseurId: string; dag: string; start: number; eind: number; punt: Punt };

export type Moment = { adviseurId: string; dag: string; start: number };

/** Reistijd in minuten tussen twee punten (de aanroeper zorgt voor een snelle opzoeking). */
export type Reistijd = (a: Punt, b: Punt) => number;

type Plek = { start: number; eind: number; punt: Punt; ver: boolean };

/** Is de woning "dichtbij" (binnen de 30-minutenregel vanaf de vertrekplaats)? */
export function isDichtbij(adviseur: Adviseur, punt: Punt, reistijd: Reistijd): boolean {
  return reistijd(adviseur.vertrek, punt) <= REGELS.dichtbijMinuten;
}

/**
 * Past een nieuwe scan op `start` in de dag van deze adviseur, gegeven wat er al staat?
 * Controleert: werktijd inclusief heen- en terugreis, geen overlap, reistijd naar de vorige en
 * volgende afspraak, het maximum aantal scans, en voor verre adressen de 45-minutenregel met de
 * afspraken ernaast. `bestaand` bevat alleen afspraken van deze adviseur op deze dag.
 */
export function past(
  adviseur: Adviseur, bestaand: Plek[], nieuw: { start: number; punt: Punt; ver: boolean }, reistijd: Reistijd,
): boolean {
  if (bestaand.length >= adviseur.maxScans) return false;
  const eind = nieuw.start + BEZET_MINUTEN;
  const dag = [...bestaand].sort((a, b) => a.start - b.start);
  const vorige = [...dag].reverse().find(a => a.start < nieuw.start);
  const volgende = dag.find(a => a.start >= nieuw.start);
  if (dag.some(a => a.start < eind && nieuw.start < a.eind)) return false;

  const vanaf = vorige ? vorige.eind + reistijd(vorige.punt, nieuw.punt) : adviseur.dagStart + reistijd(adviseur.vertrek, nieuw.punt);
  if (nieuw.start < vanaf) return false;
  const terugOfDoor = volgende ? eind + reistijd(nieuw.punt, volgende.punt) <= volgende.start : eind + reistijd(nieuw.punt, adviseur.vertrek) <= adviseur.dagEind;
  if (!terugOfDoor) return false;

  // De 45-minutenregel: een verre scan ligt nooit verder dan 45 minuten van de afspraak ervoor of
  // erna (behalve de rit van en naar huis). Geldt ook als de buur zelf een verre scan is.
  if (nieuw.ver || vorige?.ver || volgende?.ver) {
    if (vorige && reistijd(vorige.punt, nieuw.punt) > REGELS.verMaxTussenMinuten && (nieuw.ver || vorige.ver)) return false;
    if (volgende && reistijd(nieuw.punt, volgende.punt) > REGELS.verMaxTussenMinuten && (nieuw.ver || volgende.ver)) return false;
  }
  return true;
}

/** Werkdagen binnen de boekingstermijn, vanaf `vandaag`. */
export function boekbareDagen(vandaag: string, van = REGELS.boekVanafDagen, tot = REGELS.boekTotDagen): string[] {
  const dagen: string[] = [];
  for (let i = van; i <= tot; i++) {
    const dag = plusDagen(vandaag, i);
    if (!FEESTDAGEN.has(dag)) dagen.push(dag);
  }
  return dagen;
}

function plekkenVan(afspraken: DagAfspraak[], adviseur: Adviseur, dag: string, reistijd: Reistijd): Plek[] {
  return afspraken
    .filter(a => a.adviseurId === adviseur.id && a.dag === dag)
    .map(a => ({ start: a.start, eind: a.eind, punt: a.punt, ver: !isDichtbij(adviseur, a.punt, reistijd) }));
}

/**
 * Vrije momenten voor een woning. Dichtbij: elk passend moment. Verder weg: alleen op een dag
 * waarop dezelfde adviseur al een afspraak heeft binnen 45 minuten.
 */
export function vrijeMomenten(
  adviseurs: Adviseur[], afspraken: DagAfspraak[], punt: Punt, vandaag: string, reistijd: Reistijd,
): Moment[] {
  const momenten: Moment[] = [];
  for (const dag of boekbareDagen(vandaag)) {
    const weekdag = weekdagVan(dag);
    let opDezeDag = 0;
    for (const adviseur of adviseurs) {
      if (!adviseur.werkdagen.includes(weekdag)) continue;
      const ver = !isDichtbij(adviseur, punt, reistijd);
      const plekken = plekkenVan(afspraken, adviseur, dag, reistijd);
      if (ver && !plekken.some(p => reistijd(p.punt, punt) <= REGELS.verMaxTussenMinuten)) continue;
      for (let start = 8 * 60; start + REGELS.scanMinuten <= adviseur.dagEind; start += REGELS.stapMinuten) {
        if (opDezeDag >= REGELS.maxMomentenPerDag) break;
        if (momenten.some(m => m.dag === dag && m.start === start)) continue;
        if (past(adviseur, plekken, { start, punt, ver }, reistijd)) {
          momenten.push({ adviseurId: adviseur.id, dag, start });
          opDezeDag++;
          start += 60; // spreid de getoonde momenten over de dag
        }
      }
      if (opDezeDag >= REGELS.maxMomentenPerDag) break;
    }
    if (momenten.length >= REGELS.maxMomenten) break;
  }
  return momenten;
}

/** Controle vlak voor het boeken: past dit moment nog steeds? */
export function momentPastNog(
  adviseur: Adviseur, afspraken: DagAfspraak[], moment: Moment, punt: Punt, reistijd: Reistijd,
): boolean {
  if (!adviseur.werkdagen.includes(weekdagVan(moment.dag))) return false;
  const ver = !isDichtbij(adviseur, punt, reistijd);
  const plekken = plekkenVan(afspraken, adviseur, moment.dag, reistijd);
  if (ver && !plekken.some(p => reistijd(p.punt, punt) <= REGELS.verMaxTussenMinuten)) return false;
  return past(adviseur, plekken, { start: moment.start, punt, ver }, reistijd);
}

export type Wachtende = { id: string; punt: Punt; dagen: number[]; dagdelen: Dagdeel[] };
export type Koppeling = { adviseurId: string; dag: string; eerste: { id: string; start: number }; tweede: { id: string; start: number } };

function binnenDagdelen(start: number, dagdelen: Dagdeel[]): boolean {
  return dagdelen.some(d => start >= DAGDELEN[d].van && start + REGELS.scanMinuten <= DAGDELEN[d].tot);
}

/**
 * Zoek een dag waarop twee wachtende verre aanvragen samen passen: zelfde dag, zelfde adviseur,
 * maximaal 45 minuten uit elkaar, binnen de opgegeven beschikbaarheid van beide klanten en met een
 * haalbare volledige route. Geeft de eerste passende combinatie, of null.
 */
export function zoekKoppeling(
  a: Wachtende, b: Wachtende, adviseurs: Adviseur[], afspraken: DagAfspraak[], vandaag: string, reistijd: Reistijd,
): Koppeling | null {
  if (reistijd(a.punt, b.punt) > REGELS.verMaxTussenMinuten) return null;
  for (const dag of boekbareDagen(vandaag)) {
    const weekdag = weekdagVan(dag);
    if (!a.dagen.includes(weekdag) || !b.dagen.includes(weekdag)) continue;
    for (const adviseur of adviseurs) {
      if (!adviseur.werkdagen.includes(weekdag)) continue;
      const plekken = plekkenVan(afspraken, adviseur, dag, reistijd);
      for (const [x, y] of [[a, b], [b, a]] as const) {
        for (let s1 = 8 * 60; s1 + REGELS.scanMinuten <= adviseur.dagEind; s1 += REGELS.stapMinuten) {
          if (!binnenDagdelen(s1, x.dagdelen) || !past(adviseur, plekken, { start: s1, punt: x.punt, ver: true }, reistijd)) continue;
          const eerste: Plek = { start: s1, eind: s1 + BEZET_MINUTEN, punt: x.punt, ver: true };
          for (let s2 = s1 + BEZET_MINUTEN; s2 + REGELS.scanMinuten <= adviseur.dagEind; s2 += REGELS.stapMinuten) {
            if (!binnenDagdelen(s2, y.dagdelen)) continue;
            if (past(adviseur, [...plekken, eerste], { start: s2, punt: y.punt, ver: true }, reistijd)) {
              return { adviseurId: adviseur.id, dag, eerste: { id: x.id, start: s1 }, tweede: { id: y.id, start: s2 } };
            }
          }
        }
      }
    }
  }
  return null;
}
