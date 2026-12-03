"use client";

import { InstallatieAnimatie } from "./animatie/InstallatieAnimatie";
import * as scene from "./zonnepanelen-animatie/scene";

// Geanimeerde versie van de Gijs-infographic "Zonnepanelen plaatsen in één
// dag". Scène en regie: ./zonnepanelen-animatie/scene.ts (gedeeld met de video).

const STAPPEN = [
  { titel: "Aankomst", tekst: "De installateurs komen tussen 08.00 en 09.00 uur aan." },
  { titel: "Valbeveiliging", tekst: "De installateurs zetten een valbeveiliging op en bereiden alles voor." },
  { titel: "Constructie", tekst: "De constructie voor de zonnepanelen wordt op het dak gemonteerd." },
  { titel: "Panelen", tekst: "De zonnepanelen worden op de constructie gelegd." },
  { titel: "Opleveren", tekst: "De installateurs sluiten de zonnepanelen binnen aan op de meterkast, leveren alles op en leggen alles uit." },
  { titel: "Genieten", tekst: "Geniet van je zonnepanelen en een lage energierekening." },
];

export function ZonnepanelenInstallatieAnimatie() {
  return <InstallatieAnimatie scene={scene} stappen={STAPPEN} label="Animatie: zo worden zonnepanelen in één dag geplaatst, in zes stappen." />;
}
