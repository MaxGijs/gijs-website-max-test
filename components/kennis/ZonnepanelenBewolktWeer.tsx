import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { DirectIndirectZonlicht, OpbrengstPerMaand, WarmteEnOpbrengst } from "@/components/kennis/ZonnepanelenWeerVisuals";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import { MC_OPBRENGST_URL } from "@/lib/content/zonnepanelen-opbrengst";

// Bronnen (gecontroleerd 3 december 2026):
// - Milieu Centraal, "Hoe werken zonnepanelen?": geen direct of fel zonlicht nodig, ook op een
//   bewolkte dag stroom; maandverdeling (Siderea, 1991-2020); ongeveer 3,5 procent minder per 10 graden.
// - Milieu Centraal, "Kosten en opbrengst zonnepanelen": 6, 8 en 10 panelen van 435 Wp leveren
//   2.300, 3.000 en 3.800 kWh per jaar.
// Bewust geen vast percentage voor bewolkte dagen: de bronnen geven dat niet.
const MC_WERKING_URL = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/hoe-werken-zonnepanelen/";
const OPBRENGST_ARTIKEL = "/kennis/hoeveel-stroom-leveren-zonnepanelen-op";

const FAQ: FAQItem[] = [
  { question: "Werken zonnepanelen ook als het regent?", answer: "Ja, zolang er voldoende daglicht op de panelen valt." },
  {
    question: "Leveren zonnepanelen in de winter ook elektriciteit op?",
    answer: "Ja, maar doorgaans minder dan in het voorjaar en de zomer.",
    links: [{ tekst: "Hoeveel stroom leveren zonnepanelen per jaar op?", href: OPBRENGST_ARTIKEL }],
  },
  { question: "Werken zonnepanelen ook in het donker?", answer: "Nee, zonnepanelen hebben licht nodig om elektriciteit op te wekken." },
];

export function BewolktWeerInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Je denkt erover na om zonnepanelen op je dak te laten plaatsen, maar als je naar buiten kijkt, vraag je je misschien
      af hoeveel zin dat in Nederland heeft. De zon zit regelmatig achter de wolken en in de winter zijn de dagen korter.
      Wekken zonnepanelen op deze momenten wel voldoende elektriciteit op?
    </p>
  );
}

export function ZonnepanelenBewolktWeer({ slug }: { slug: string }) {
  return <>
    <p>Ook bij bewolkt weer wekken zonnepanelen elektriciteit op. Ze hebben licht nodig, niet per se direct zonlicht. Op een bewolkte dag is de opbrengst doorgaans lager, maar dat betekent niet dat zonnepanelen alleen op zonnige dagen interessant zijn.</p>

    <ArtikelH2 id="zon-schijnt-niet">Hoe werken zonnepanelen als de zon niet schijnt?</ArtikelH2>
    <DirectIndirectZonlicht />
    <Bron>Vereenvoudigde illustratie van direct en indirect zonlicht. Geen weergave van gemeten opbrengsten.</Bron>
    <p>Vergelijk het met daglicht in jouw woonkamer. Ook als de zon achter de wolken zit, hoef je overdag niet meteen de lampen aan te zetten. Er komt nog steeds licht door de ramen naar binnen. Bij zonnepanelen werkt dat vergelijkbaar: ook verspreid zonlicht kan worden omgezet in elektriciteit.</p>
    <Bron>Bron: <ExterneLink href={MC_WERKING_URL}>Milieu Centraal</ExterneLink>.</Bron>

    <ArtikelCtaTussen
      slug={slug}
      titel="Wil jij weten wat jouw dak opwekt, zon of geen zon?"
      regel="Tijdens een gratis en vrijblijvende energiescan brengen we samen de verwachte opbrengst en jouw energieverbruik in kaart."
      knopTekst="Ik wil zonnepanelen"
    />

    <ArtikelH2 id="bewolkt-weer">Hoeveel leveren zonnepanelen op bij bewolkt weer?</ArtikelH2>
    <p>Een lichte, bewolkte dag is anders dan een donkere regenachtige middag. Er is daarom geen vast opbrengstpercentage voor bewolking. Om een goed beeld te krijgen van wat zonnepanelen voor jouw woning betekenen, kijken we naar de verwachte opbrengst over een heel jaar.</p>

    <ArtikelH2 id="jaaropbrengst">Wat leveren zonnepanelen in een jaar op?</ArtikelH2>
    <p>Milieu Centraal geeft onderstaande voorbeelden voor panelen van 435 Wp. Wattpiek (Wp) is het vermogen van een zonnepaneel onder standaard testomstandigheden. Kilowattuur (kWh) geeft aan hoeveel elektriciteit er wordt opgewekt.</p>
    <Tabel
      bijschrift="Jaaropbrengst van 6, 8 en 10 zonnepanelen van 435 Wp volgens Milieu Centraal"
      kop={["Aantal zonnepanelen", "Jaaropbrengst"]}
      rechts={[1]}
      minBreedte={280}
      rijen={[
        ["6", "2.300 kWh"],
        ["8", "3.000 kWh"],
        ["10", "3.800 kWh"],
      ]}
    />
    <Bron>Bron: <ExterneLink href={MC_OPBRENGST_URL}>Milieu Centraal, Kosten en opbrengst zonnepanelen</ExterneLink>. Geraadpleegd 3 december 2026.</Bron>
    <p>Deze jaarvoorbeelden zijn geen garantie voor jouw dak. Een bewolkte dag is bovendien geen reden om nog eens een willekeurig percentage van de geschatte jaaropbrengst af te trekken. Hoe vermogen, dakrichting en schaduw de opbrengst beïnvloeden, lees je in ons artikel <Link href={OPBRENGST_ARTIKEL} className={TEKSTLINK}>Hoeveel stroom leveren zonnepanelen per jaar op?</Link></p>

    <ArtikelH2 id="zomer-en-winter">Wat leveren zonnepanelen in de zomer en winter op?</ArtikelH2>
    <OpbrengstPerMaand />
    <Bron>Bron: Siderea via <ExterneLink href={MC_WERKING_URL}>Milieu Centraal</ExterneLink>, historische referentieperiode 1991-2020. Aandeel in de jaaropbrengst, afgerond per maand. De werkelijke verdeling verschilt per jaar en installatie.</Bron>
    <p>In het voorjaar en de zomer zijn de dagen langer en is er meer zonnestraling. Van april tot en met september valt ongeveer 71 procent van de jaaropbrengst. De overige maanden zijn samen goed voor ongeveer 29 procent. Een lagere opbrengst in december hoort dus bij het seizoenspatroon.</p>

    <ArtikelH2 id="warm-weer">Werken zonnepanelen beter als het warm is?</ArtikelH2>
    <p>Zonnepanelen hebben vooral licht nodig. Bij dezelfde hoeveelheid licht kan een warmer paneel juist minder vermogen leveren. Milieu Centraal noemt een afname van ongeveer 3,5 procent bij tien graden temperatuurstijging. Een frisse, zonnige voorjaarsdag kan dus gunstig zijn.</p>
    <WarmteEnOpbrengst />
    <Bron>Illustratieve vergelijking op basis van <ExterneLink href={MC_WERKING_URL}>Milieu Centraal</ExterneLink>. Het werkelijke temperatuurverlies verschilt per zonnepaneel.</Bron>

    <ArtikelH2 id="interessant-voor-jouw-woning">Zijn zonnepanelen interessant voor jouw woning?</ArtikelH2>
    <p>Ook in Nederland kunnen <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> een interessante investering zijn. Je hoeft niet iedere dag volop zon te hebben om elektriciteit op te wekken. Toch verschilt de opbrengst per woning. De ligging van jouw dak, eventuele <Link href="/kennis/verschil-omvormer-en-micro-omvormers" className={TEKSTLINK}>schaduw</Link> en de beschikbare ruimte spelen een rol.</p>
    <p>Bij Gijs kijken we niet alleen naar hoeveel elektriciteit je kunt opwekken, maar ook naar hoeveel je daarvan zelf kunt gebruiken. Misschien denk je erover na om in de toekomst een <Link href="/kennis/warmtepomp-op-zonnepanelen" className={TEKSTLINK}>warmtepomp</Link> te nemen of wil je meer besparen met de installaties die je al hebt. Ook dat nemen we mee in ons advies.</p>

    <ArtikelH2 id="wat-levert-jouw-dak-op">Benieuwd wat zonnepanelen op jouw dak opleveren?</ArtikelH2>
    <p>Tijdens een gratis en vrijblijvende energiescan kijken we samen naar de mogelijkheden van jouw woning. We brengen de verwachte opbrengst, jouw energieverbruik en de investering in kaart. Zo weet je vooraf wat je van zonnepanelen kunt verwachten.</p>
    <p>Blijken zonnepanelen een passende oplossing voor jouw woning? Dan regelen we ook de installatie. Zo heb je van advies tot uitvoering één aanspreekpunt.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Wat leveren zonnepanelen op jouw dak op?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen naar de mogelijkheden van jouw woning. Van persoonlijk advies tot de uiteindelijke installatie."
      knopTekst="Vraag een gratis energiescan aan"
    />
  </>;
}
