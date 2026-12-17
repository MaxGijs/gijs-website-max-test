import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import {
  ACM_TARIEVEN_URL, ACM_VOORBEELD_GJ, VOORBEELD_GJ, WarmtenetBesparing, WarmtenetKosten, afsluitTarief, euro, tariefPerGj, totaal, vasteKosten,
} from "@/components/kennis/WarmtenetVisuals";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";

// Opbouw zoals de andere kennisartikelen (bijvoorbeeld WarmtepompOpZonnepanelen): kort antwoord bovenaan, vragen als
// tussenkoppen, per sectie een visual met korte bron, interne links in de tekst, afronding, energiescan en FAQ.
// Inhoud uit de versie van Max (4 december 2026). Feiten gecontroleerd op 4 december 2026:
// - ACM: Tarievenbesluit warmte 2027 (4 december 2026), maximumtarieven 2026 en 2027, definitief afsluiten.
// - Milieu Centraal: gemiddeld zo'n 20 GJ per jaar bij een warmtenet, vaak in appartementen en nieuwere woningen;
//   goed geïsoleerde hoekwoning gemiddeld 800 m3 gas per jaar voor verwarming, slecht geïsoleerd ongeveer 1.900 m3.
// - RVO: jaarrendement warmtepomp meestal 300 tot 500%, dus ongeveer 3 tot 5 kWh warmte per kWh elektriciteit.
// - ACM ConsuWijzer: contract opzeggen kan; voor definitief verwijderen gelden voorwaarden.
// - NOS (4 december 2026): de prijsvorming van warmte verandert nog zeker niet vóór 2030.
// Met 20 GJ stijgt het maximum met € 442,44 (niet € 443: dat is het verschil van de afgeronde bedragen).
const ACM_BESLUIT_2027_URL = "https://www.acm.nl/nl/publicaties/tarievenbesluit-warmte-2027";
const ACM_TARIEVEN_2026_URL = "https://www.acm.nl/nl/publicaties/acm-stelt-maximale-warmtetarieven-2026-vast";
const MC_GEMIDDELD_URL = "https://www.milieucentraal.nl/energie-besparen/inzicht-in-je-energierekening/gemiddeld-energieverbruik/";
const MC_ISOLEREN_URL = "https://www.milieucentraal.nl/energie-besparen/isoleren-en-besparen/alles-over-isoleren/";
const RVO_WARMTEPOMP_URL = "https://www.rvo.nl/onderwerpen/duurzaam-verwarmen-koelen/warmtepomp";
const CONSUWIJZER_URL = "https://consument.acm.nl/stadsverwarming-en-blokverwarming/uw-rechten-bij-stadsverwarming-en-blokverwarming";
const NOS_URL = "https://nos.nl/artikel/2642196-gebruikers-warmtenet-betalen-in-2027-tot-530-euro-meer";

const STIJGING = totaal(2027) - totaal(2026);
const STIJGING_ACM_VOORBEELD = totaal(2027, ACM_VOORBEELD_GJ) - totaal(2026, ACM_VOORBEELD_GJ);

const FAQ: FAQItem[] = [
  { question: "Kan ik besparen als ik aangesloten blijf op stadsverwarming?", answer: "Ja. Met isolatie verbruik je minder warmte en betaal je minder voor je verbruik. De vaste kosten van je aansluiting blijven wel bestaan." },
  { question: "Kan ik zomaar van het warmtenet af?", answer: "Je contract opzeggen kan. Voor het definitief verwijderen van je aansluiting gelden voorwaarden. Vraag daarom eerst aan je warmteleverancier wat in jouw woning mogelijk is." },
  { question: "Wordt stadsverwarming binnenkort weer goedkoper?", answer: "Dat is onzeker. Volgens de NOS verandert de prijsvorming van warmte nog zeker niet vóór 2030." },
];

export function WarmtenetDuurderInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Heb je stadsverwarming? Dan mag je warmteleverancier in 2027 flink meer rekenen voor het verwarmen van je woning.
      Overstappen naar een goedkopere leverancier kan niet, want op een warmtenet kies je je leverancier niet zelf. Moet
      je die hogere rekening dan maar accepteren, of kun je zelf iets doen?
    </p>
  );
}

export function WarmtenetDuurder2027({ slug }: { slug: string }) {
  return <>
    <p>Je kunt zelf wel degelijk iets doen. Met betere isolatie heeft je woning minder warmte nodig, waardoor je minder betaalt voor je verbruik. Wil je helemaal niet meer afhankelijk zijn van het warmtenet? Dan kan een volledig elektrische warmtepomp interessant zijn. Welke keuze het meeste oplevert, hangt af van je woning.</p>

    <ArtikelH2 id="hoeveel-duurder">Hoeveel duurder wordt stadsverwarming in 2027?</ArtikelH2>
    <WarmtenetKosten />
    <Bron>Maximumtarieven inclusief btw en vaste kosten, bij {VOORBEELD_GJ} GJ per jaar. Bronnen: <ExterneLink href={ACM_TARIEVEN_2026_URL}>ACM, tarieven 2026</ExterneLink>, <ExterneLink href={ACM_BESLUIT_2027_URL}>ACM, Tarievenbesluit warmte 2027</ExterneLink> en <ExterneLink href={MC_GEMIDDELD_URL}>Milieu Centraal, gemiddeld warmteverbruik</ExterneLink>.</Bron>
    <p>Op 4 december 2026 heeft de Autoriteit Consument & Markt (ACM) de maximumtarieven voor 2027 vastgesteld. Een huishouden met stadsverwarming gebruikt gemiddeld zo&apos;n {VOORBEELD_GJ} gigajoule (GJ) warmte per jaar. Bij de maximale tarieven stijgen de jaarlijkse kosten dan van {euro(totaal(2026))} naar {euro(totaal(2027))}. Dat is ruim {euro(Math.floor(STIJGING / 10) * 10)} extra, voor dezelfde hoeveelheid warmte. Vooral het tarief per GJ gaat omhoog: van {euro(tariefPerGj(2026), true)} naar {euro(tariefPerGj(2027), true)}. Gebruik je meer warmte, dan stijgt je rekening harder. Bij {ACM_VOORBEELD_GJ} GJ is het {euro(STIJGING_ACM_VOORBEELD)} extra.</p>
    <p>Je leverancier hoeft het maximum niet te rekenen. Kijk daarom in het tarievenoverzicht van je eigen warmteleverancier wat jij in 2027 betaalt.</p>

    <ArtikelCtaTussen
      slug={slug}
      titel="Wil jij minder warmte nodig hebben als het warmtenet duurder wordt?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke maatregelen bij jouw woning passen."
      knopTekst="Ik wil mijn woning verduurzamen"
    />

    <ArtikelH2 id="minder-warmte">Hoeveel bespaar je als je minder warmte verbruikt?</ArtikelH2>
    <WarmtenetBesparing />
    <Bron>Rekenvoorbeeld bij {VOORBEELD_GJ} GJ per jaar en het maximumtarief van {euro(tariefPerGj(2027), true)} per GJ in 2027 (<ExterneLink href={ACM_TARIEVEN_URL}>ACM</ExterneLink>). Voorbeeldscenario&apos;s, geen gegarandeerde besparing door isolatie.</Bron>
    <p>Op de prijs van warmte heb je weinig invloed, op je verbruik wel. Gaat er warmte verloren via slecht geïsoleerde muren, vloeren, ramen of het dak? Dan koop je steeds opnieuw warmte in om je huis warm te houden. Met betere isolatie blijft die warmte langer binnen. Iedere GJ die je minder verbruikt, scheelt in 2027 tot {euro(tariefPerGj(2027), true)}. De vaste kosten van je aansluiting blijven wel bestaan. Waarom je huis koud kan blijven terwijl de verwarming aanstaat, lees je in ons artikel <Link href="/kennis/waarom-blijft-mijn-huis-koud" className={TEKSTLINK}>Waarom blijft je huis koud en wat kun je eraan doen?</Link></p>
    <p>Bespaar je met spouwmuurisolatie dan automatisch 20 procent? Nee. Hoeveel je bespaart, hangt af van je woning en van wat er al geïsoleerd is.</p>

    <ArtikelH2 id="welke-isolatie">Welke isolatie past bij jouw woning?</ArtikelH2>
    <Tabel
      bijschrift="Wat je merkt in huis en welke isolatie kan helpen"
      kop={["Wat merk je?", "Wat kan helpen?"]}
      breedtes={["58%", "42%"]}
      minBreedte={300}
      rijen={[
        ["Je buitenmuren voelen koud aan", <Link key="spouw" href="/maatregelen/spouwmuurisolatie" className={TEKSTLINK}>Spouwmuurisolatie</Link>],
        ["Je hebt vaak koude voeten", <Link key="vloer" href="/maatregelen/vloerisolatie" className={TEKSTLINK}>Vloerisolatie</Link>],
        ["De bovenverdieping koelt snel af", <Link key="dak" href="/maatregelen/dakisolatie" className={TEKSTLINK}>Dakisolatie</Link>],
        ["Het voelt koud bij de ramen", <Link key="glas" href="/maatregelen/isolatieglas" className={TEKSTLINK}>HR++- of triple glas</Link>],
      ]}
    />
    <p>Dat isolatie veel verschil maakt, laten cijfers van Milieu Centraal zien. Een slecht geïsoleerde hoekwoning heeft gemiddeld ongeveer 1.900 m³ gas per jaar nodig voor verwarming. Een vergelijkbare, goed geïsoleerde woning heeft ongeveer 800 m³ nodig. Die cijfers gaan over woningen met gas, maar ze laten zien hoeveel minder warmte een goed geïsoleerd huis nodig heeft. Bovendien wordt je woning comfortabeler.</p>
    <Bron>Bron: <ExterneLink href={MC_ISOLEREN_URL}>Milieu Centraal</ExterneLink>.</Bron>
    <p>Woon je in een appartement? Dan beslis je over de gevel, het dak en de vloer vaak samen met de VvE. Bij Gijs kijken we welke onderdelen van jouw woning het meeste opleveren.</p>

    <ArtikelH2 id="warmtepomp">Kun je stadsverwarming vervangen door een warmtepomp?</ArtikelH2>
    <p>Soms wel. Met een volledig elektrische <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>warmtepomp</Link> verwarm je je woning zelf met elektriciteit, in plaats van warmte af te nemen van het warmtenet. Een warmtepomp haalt een groot deel van de warmte uit de omgeving, zoals de buitenlucht. Met 1 kWh elektriciteit levert hij ongeveer 3 tot 5 kWh warmte.</p>
    <Bron>Rendement van 3 tot 5 kWh warmte per kWh elektriciteit: <ExterneLink href={RVO_WARMTEPOMP_URL}>RVO</ExterneLink>.</Bron>
    <p>Zeg je je warmtecontract op, dan vervallen ook de vaste kosten: bij het maximumtarief ruim {euro(Math.floor(vasteKosten(2027) / 100) * 100)} per jaar. Daar staan de investering en een hoger stroomverbruik tegenover. Of overstappen voordelig is, hangt daarom af van je woning, de isolatie en de totale kosten. Een hybride warmtepomp werkt samen met een cv-ketel en is daarom meestal geen vervanging voor stadsverwarming. Lees meer in <Link href="/kennis/hybride-of-volledig-elektrische-warmtepomp" className={TEKSTLINK}>Hybride of volledig elektrische warmtepomp?</Link></p>
    <p>Belangrijk is wel dat je je aansluiting op het warmtenet kunt beëindigen. Je contract opzeggen kan, maar voor het verwijderen van de aansluiting gelden voorwaarden. Het moet bijvoorbeeld technisch mogelijk zijn. Definitief afsluiten kost in 2027 maximaal {euro(afsluitTarief(2027))}. Vraag daarom eerst aan je warmteleverancier wat in jouw woning kan.</p>
    <Bron>Bronnen: <ExterneLink href={CONSUWIJZER_URL}>ACM ConsuWijzer</ExterneLink> en <ExterneLink href={ACM_TARIEVEN_URL}>ACM, maximumtarieven</ExterneLink>.</Bron>

    <ArtikelH2 id="eerst-isoleren">Wat is verstandiger: eerst isoleren of een warmtepomp?</ArtikelH2>
    <p>Is je woning slecht geïsoleerd? Pak dan eerst de grootste warmteverliezen aan. Je verbruikt minder warmte terwijl je gewoon aangesloten blijft. Een goed geïsoleerde woning is bovendien gunstig als je later overstapt op een warmtepomp. Is je woning al goed geïsoleerd en kun je van het warmtenet af? Dan is het de moeite waard om de totale kosten van een warmtepomp te vergelijken met die van stadsverwarming.</p>

    <ArtikelH2 id="accepteren">Moet je de hogere warmtekosten accepteren?</ArtikelH2>
    <p>Niet helemaal. De tarieven bepaal je niet zelf, maar je verbruik wel. Met isolatie betaal je minder voor je warmte, ook als je aangesloten blijft. Kun je van het warmtenet af, dan kan een volledig elektrische warmtepomp op termijn voordeliger zijn. Wachten tot warmte vanzelf goedkoper wordt, is geen oplossing: volgens de NOS verandert de prijsvorming van warmte nog zeker niet vóór 2030.</p>
    <Bron>Bron: <ExterneLink href={NOS_URL}>NOS, 4 december 2026</ExterneLink>.</Bron>

    <ArtikelH2 id="past-het-bij-jouw-woning">Past isolatie of een warmtepomp bij jouw woning?</ArtikelH2>
    <p>Tijdens een gratis en vrijblijvende energiescan kijken we bij Gijs naar jouw woning als geheel: waar je warmte verliest, welke isolatie zinvol is en of je woning geschikt is voor een warmtepomp. Daarbij houden we rekening met je huidige verwarmingskosten. Kies je daarna voor isolatie of een warmtepomp? Dan regelen we ook de uitvoering, met één aanspreekpunt van advies tot oplevering.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Hoge warmtekosten? Ontdek wat jij kunt besparen."
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke maatregelen bij jouw woning passen. Van persoonlijk advies tot de uitvoering."
      knopTekst="Ik wil mijn woning verduurzamen"
    />
  </>;
}
