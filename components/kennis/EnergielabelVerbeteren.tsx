import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import { IsolatieGasverbruik, LabelWoningwaarde, SpouwmuurTerugverdientijd } from "@/components/kennis/EnergielabelGrafieken";

// Tekst van Max ("Hoe verbeter je het energielabel van je woning?", aangeleverd 17 december 2026). Zijn formulering
// is aangehouden. Alleen huisregels toegepast: bedragen als "€ 1.800", geen "aan huis", bronnen als bronregel,
// interne links als Link, energiescan hoog in het artikel en de vaste CTA-kaart (met telefoonnummer en vaste
// WhatsApp-link). Op zijn verzoek behouden: de twee tabellen en de drie grafieken uit de vorige versie.
const ENERGIELABEL_NL = "https://www.energielabel.nl/woningen/zoek-je-energielabel/";
const RIJKSOVERHEID = "https://www.rijksoverheid.nl/home/vraag-en-antwoord/energielabel-woningen-en-gebouwen/hoe-kom-ik-aan-een-energielabel-voor-mijn-woning";
const RVO = "https://www.rvo.nl/onderwerpen/wetten-en-regels-gebouwen/energielabel-woningen";
const MC_STAPPENPLAN = "https://www.milieucentraal.nl/energie-besparen/energiezuinig-wonen/stappenplan-voor-een-energiezuinig-huis/";
const MC_ISOLEREN = "https://www.milieucentraal.nl/energie-besparen/isoleren-en-besparen/alles-over-isoleren/";
const MC_SPOUW = "https://www.milieucentraal.nl/energie-besparen/isoleren-en-besparen/spouwmuurisolatie/";
const BRAINBAY = "https://brainbay.nl/nieuwsbericht/waardestijging-koopwoningen-zwakt-af-verschil-tussen-energielabels-groot/";

const FAQ_1 = "Je geregistreerde label verandert pas na een nieuwe opname en registratie door een vakbekwame energieadviseur. Bewaar daarom tijdens de werkzaamheden ook foto’s van isolatie die straks achter een muur, vloer of dakafwerking verdwijnt.";

const FAQ: FAQItem[] = [
  {
    question: "Verandert mijn energielabel vanzelf na een verbetering?",
    answer: FAQ_1,
    antwoord: <><p>{FAQ_1}</p><Bron>Bron: <ExterneLink href={RVO}>RVO</ExterneLink>.</Bron></>,
  },
  {
    question: "Kan Gijs vooraf zeggen of mijn woning van label D naar A gaat?",
    answer: "Een adviseur van Gijs kan beoordelen welke verbeteringen bij je huis passen. Welk officieel label je woning daarmee haalt, stelt een vakbekwame energieadviseur vast.",
  },
  {
    question: "Hoe weet ik of ik een verbetering terugverdien?",
    answer: "Vergelijk wat je na eventuele subsidie betaalt met wat je naar verwachting per jaar bespaart. Gebruik daarbij je eigen woning, energieverbruik en tarieven als uitgangspunt. Bespreek ook wat een maatregel voor je wooncomfort betekent, bijvoorbeeld als een kamer nu moeilijk warm wordt.",
    antwoord: <p>Vergelijk wat je na eventuele <Link href="/subsidiecheck" className={TEKSTLINK}>subsidie</Link> betaalt met wat je naar verwachting per jaar bespaart. Gebruik daarbij je eigen woning, energieverbruik en tarieven als uitgangspunt. Bespreek ook wat een maatregel voor je wooncomfort betekent, bijvoorbeeld als een kamer nu moeilijk warm wordt.</p>,
  },
];

export function EnergielabelVerbeterenInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Je woning heeft energielabel D. Misschien wil je minder stoken, voelt je huis vaak koud aan of denk je aan
      verkopen. Waar begin je dan? Kijk eerst wat er op je huidige label staat, wat er sinds die opname is verbeterd en
      waar je woning nog warmte verliest. Zo kun je bepalen welke stap voor jouw huis zinvol is.
    </p>
  );
}

export function EnergielabelVerbeteren({ slug }: { slug: string }) {
  return <>
    <ArtikelH2 id="van-d-naar-a">Kun je van energielabel D naar A?</ArtikelH2>
    <p>Dat kan, als de woning na de verbeteringen aan de eisen voor label A voldoet. Aan de letter D alleen kun je niet zien welke maatregelen daarvoor nodig zijn. Bij de ene woning zit de grootste kans in een <Link href="/maatregelen/dakisolatie" className={TEKSTLINK}>ongeïsoleerd dak</Link> of <Link href="/maatregelen/isolatieglas" className={TEKSTLINK}>oud glas</Link>. Bij een andere woning is de isolatie al op orde en is het logisch om naar de verwarming of warmwatervoorziening te kijken. Een vakbekwame energieadviseur beoordeelt de hele woning en stelt het officiële label vast.</p>
    <Bron>Bron: <ExterneLink href={RVO}>RVO</ExterneLink>.</Bron>

    <ArtikelCtaTussen
      slug={slug}
      titel="Wil jij je huis naar energielabel A?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke verbeteringen daarvoor bij jouw woning passen."
      knopTekst="Ik wil mijn woning verduurzamen"
    />

    <ArtikelH2 id="huidige-energielabel">Wat staat er op je huidige energielabel?</ArtikelH2>
    <p>Op Energielabel.nl zoek je op welk label bij je woning hoort. Het volledige document vind je in MijnOverheid onder <strong>Wonen</strong>. Kijk naar de opnamedatum en naar wat er toen is vastgelegd over isolatie en installaties. Heb je daarna bijvoorbeeld het dak laten isoleren of nieuw glas geplaatst? Bewaar de facturen, foto’s en productgegevens voor een volgende opname.</p>
    <Bron>Bronnen: <ExterneLink href={ENERGIELABEL_NL}>Zoek je energielabel op</ExterneLink> en <ExterneLink href={RIJKSOVERHEID}>Rijksoverheid</ExterneLink>.</Bron>
    <Tabel
      bijschrift="Wat je kunt controleren en wat je daarmee weet"
      kop={["Wat je controleert", "Wat je daarmee weet"]}
      breedtes={["42%", "58%"]}
      minBreedte={320}
      rijen={[
        ["De labelletter en opnamedatum", "Welk label je woning heeft en wanneer de woning is bekeken"],
        ["Het volledige label", "Welke isolatie en installaties toen zijn vastgelegd"],
        ["Facturen van later werk", "Welke verbeteringen je kunt laten zien"],
        ["De situatie in huis", "Wat er nu echt aanwezig is"],
      ]}
    />
    <p>Uit je energierekening kun je je labelletter niet afleiden. Bij het label kijkt de energieadviseur naar je woning en rekent die met standaardgebruik. Je eigen verbruik hangt ook af van het weer, hoeveel je thuis bent en hoe warm je het binnen houdt.</p>
    <Bron>Bron: <ExterneLink href={RVO}>RVO</ExterneLink>.</Bron>

    <ArtikelH2 id="welke-maatregel">Welke verbetering pak je als eerste aan?</ArtikelH2>
    <p>Kijk eerst waar je huis warmte verliest en hoe het met de ventilatie zit. Zijn je <Link href="/maatregelen/kozijnen" className={TEKSTLINK}>kozijnen</Link> binnenkort aan vervanging toe? Dan is dat een logisch moment om naar beter glas te kijken. Wil je de muren isoleren, laat dan eerst beoordelen of de ruimte tussen de binnen- en buitenmuur, <Link href="/maatregelen/spouwmuurisolatie" className={TEKSTLINK}>de spouw</Link>, daarvoor geschikt is. Denk je aan een <Link href="/kennis/hybride-of-volledig-elektrische-warmtepomp" className={TEKSTLINK}>warmtepomp</Link>? Dan telt ook mee hoeveel warmte je woning nodig heeft en of je radiatoren of <Link href="/maatregelen/vloerverwarming" className={TEKSTLINK}>vloerverwarming</Link> bij die installatie passen.</p>
    <Bron>Bron: <ExterneLink href={MC_STAPPENPLAN}>Milieu Centraal</ExterneLink>.</Bron>
    <Tabel
      bijschrift="Waar we bij Gijs per onderdeel naar kijken"
      kop={["Onderdeel", "Waar we naar kijken"]}
      breedtes={["30%", "70%"]}
      minBreedte={320}
      rijen={[
        [<Link key="dak" href="/maatregelen/dakisolatie" className={TEKSTLINK}>Dak</Link>, "De dakconstructie en de staat van het dak"],
        [<Link key="spouw" href="/maatregelen/spouwmuurisolatie" className={TEKSTLINK}>Spouwmuur</Link>, "Of de spouw en de gevel geschikt zijn voor isolatie"],
        [<Link key="vloer" href="/maatregelen/vloerisolatie" className={TEKSTLINK}>Vloer</Link>, "De vloer, de kruipruimte en de ventilatie"],
        [<Link key="ramen" href="/maatregelen/isolatieglas" className={TEKSTLINK}>Ramen</Link>, "Het huidige glas en de kozijnen"],
        [<Link key="verwarming" href="/maatregelen/warmtepomp" className={TEKSTLINK}>Verwarming</Link>, "De isolatie en je huidige verwarming"],
      ]}
    />
    <p>Lees ook: <Link href="/kennis/waarom-blijft-mijn-huis-koud" className={TEKSTLINK}>Waarom blijft je huis koud en wat kun je eraan doen?</Link></p>

    <ArtikelH2 id="kosten-en-besparing">Wat kan isoleren opleveren?</ArtikelH2>
    <p>Volgens Milieu Centraal gebruikt een slecht geïsoleerde hoekwoning gemiddeld ongeveer <strong>1.900 m³ gas per jaar voor verwarming</strong>. Een vergelijkbare, goed geïsoleerde hoekwoning gebruikt daarvoor gemiddeld <strong>800 m³</strong>. Dat geeft een beeld van het verschil tussen twee woningen. Hoeveel je in jouw huis kunt besparen, hangt onder meer af van wat er al geïsoleerd is.</p>
    <IsolatieGasverbruik />
    <Bron>Bron: <ExterneLink href={MC_ISOLEREN}>Milieu Centraal over isoleren en besparen</ExterneLink>.</Bron>
    <p><strong>Rekenvoorbeeld voor spouwmuurisolatie.</strong> Neem een hoekwoning met € 1.800 aan kosten en € 450 <Link href="/kennis/isde-subsidie-2027-wijzigingen" className={TEKSTLINK}>subsidie</Link>. Dan blijft € 1.350 over. Bij een besparing van 400 m³ gas per jaar en een gasprijs van € 1,37 per m³ kom je uit op circa € 550 per jaar. In dit voorbeeld is de eenvoudige terugverdientijd ongeveer tweeënhalf jaar. Dit is een eigen berekening met voorbeeldcijfers van Milieu Centraal.</p>
    <SpouwmuurTerugverdientijd />
    <Bron>Bron: <ExterneLink href={MC_SPOUW}>Milieu Centraal over spouwmuurisolatie</ExterneLink>.</Bron>

    <ArtikelH2 id="label-en-woningwaarde">Heeft een beter energielabel invloed op je woningwaarde?</ArtikelH2>
    <p>Brainbay rapporteerde in januari 2026 dat vergelijkbare koopwoningen met label A gemiddeld ongeveer <strong>17 procent meer waard</strong> waren dan woningen met label G. Die vergelijking gaat over <strong>A en G</strong>. Wil je weten wat een stap van D naar A voor jouw woningwaarde kan betekenen, dan is een beoordeling van jouw woning nodig.</p>
    <LabelWoningwaarde />
    <Bron>Bron: <ExterneLink href={BRAINBAY}>Brainbay</ExterneLink>.</Bron>

    <ArtikelH2 id="nieuw-energielabel">Hoe krijg je na de werkzaamheden een nieuw label?</ArtikelH2>
    <p>Maak na de verbeteringen een afspraak met een vakbekwame energieadviseur. Leg bouwtekeningen, facturen en foto’s klaar en zorg dat de adviseur de relevante delen van je woning kan bekijken. Na de opname berekent de adviseur de energieprestatie, registreert het label en stuurt je een afschrift. De prijs verschilt per woning en adviseur.</p>
    <Bron>Bronnen: <ExterneLink href={RIJKSOVERHEID}>Rijksoverheid</ExterneLink> en <ExterneLink href={RVO}>RVO</ExterneLink>.</Bron>

    <ArtikelCta
      slug={slug}
      titel="Vraag een gratis energiescan aan"
      regel="Een adviseur van Gijs bekijkt waar je woning warmte verliest, welke maatregelen technisch passen en in welke volgorde je ze kunt aanpakken. Kies je daarna voor verbeteringen? Dan kunnen we ook de uitvoering regelen. Voor het officiële energielabel maak je apart een afspraak met een vakbekwame energieadviseur. Samen maken we je huis fijner."
      knopTekst="Plan je energiescan via WhatsApp"
    />

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
  </>;
}
