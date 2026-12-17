import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { PanelenVoorWarmtepomp, SeizoensGrafiek, ZelfGebruikenOfTerugleveren } from "@/components/kennis/WarmtepompZonnepanelenVisuals";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import { MC_OPBRENGST_URL } from "@/lib/content/zonnepanelen-opbrengst";

const MC_WARMTEPOMP_URL = "https://www.milieucentraal.nl/energie-besparen/duurzaam-verwarmen-en-koelen/warmtepomp-duurzaam-elektrisch-verwarmen/";
const MC_ZELF_VERBRUIKEN_URL = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/verbruik-zelf-meer-zonnestroom/";

const FAQ: FAQItem[] = [
  { question: "Werkt een hybride warmtepomp ook op zonnepanelen?", answer: "Ja, zowel een hybride als een volledig elektrische warmtepomp kan gebruikmaken van zonnestroom." },
  { question: "Heb ik een thuisbatterij nodig?", answer: "Nee. Beschikbare zonnestroom kan direct worden gebruikt." },
  { question: "Kan mijn warmtepomp ook draaien als de zon niet schijnt?", answer: "Ja. Bij onvoldoende zonnestroom gebruikt de warmtepomp elektriciteit van het net." },
];

export function WarmtepompZonnepanelenInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Misschien heb je al zonnepanelen en denk je erover na om minder gas te gebruiken met een warmtepomp. Je wekt immers
      zelf elektriciteit op, dus waarom zou je deze niet gebruiken om je woning te verwarmen? Andersom vraag je je misschien
      af hoeveel zonnepanelen je nodig hebt wanneer je een warmtepomp laat installeren.
    </p>
  );
}

export function WarmtepompOpZonnepanelen({ slug }: { slug: string }) {
  return <>
    <p>Ja, je kunt je warmtepomp laten draaien op zonnestroom. Wanneer je zonnepanelen elektriciteit opwekken op het moment dat je warmtepomp draait, kan deze daarvan gebruikmaken. Toch betekent dit niet dat je het hele jaar door je woning kunt verwarmen met de elektriciteit die je zelf opwekt.</p>

    <ArtikelH2 id="hoe-werkt-het">Hoe werkt een warmtepomp op zonnepanelen?</ArtikelH2>
    <p>Waar je cv-ketel aardgas nodig heeft om je woning te verwarmen, gebruikt een <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>warmtepomp</Link> elektriciteit. Met 1 kWh elektriciteit kan een warmtepomp ongeveer 3 tot 5 kWh warmte leveren. De warmtepomp haalt namelijk ook warmte uit bijvoorbeeld de buitenlucht. Je hoeft je zonnepanelen niet rechtstreeks aan te sluiten op je warmtepomp. Beide zijn aangesloten op de elektrische installatie van jouw woning. Wekken je zonnepanelen onvoldoende op, dan haal je de overige elektriciteit uit het openbare net.</p>
    <Bron>Rendement van 3 tot 5 kWh warmte per kWh elektriciteit: <ExterneLink href={MC_WARMTEPOMP_URL}>Milieu Centraal</ExterneLink>.</Bron>

    <ArtikelCtaTussen
      slug={slug}
      titel="Wil jij je warmtepomp zoveel mogelijk op eigen zonnestroom laten draaien?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke combinatie bij jouw woning past."
      knopTekst="Ik wil zonnepanelen en/of een warmtepomp"
    />

    <ArtikelH2 id="winter">Kun je in de winter ook verwarmen met zonnestroom?</ArtikelH2>
    <SeizoensGrafiek />
    <Bron>Schematisch relatief seizoensverloop, geen gemeten gegevens. Warmte en elektriciteit zijn verschillende grootheden. Bron: <ExterneLink href={MC_ZELF_VERBRUIKEN_URL}>Milieu Centraal</ExterneLink>.</Bron>
    <p>In de zomer wekken je zonnepanelen veel elektriciteit op, terwijl je woning nauwelijks verwarmd hoeft te worden. In de winter is dit juist andersom. Vooral in het voorjaar en najaar kunnen beide installaties elkaar goed aanvullen. Ook in de winter kun je zonnestroom gebruiken, maar zul je doorgaans meer elektriciteit moeten inkopen.</p>

    <ArtikelH2 id="extra-zonnepanelen">Heb je extra zonnepanelen nodig voor een warmtepomp?</ArtikelH2>
    <PanelenVoorWarmtepomp />
    <Bron>Eigen berekening: 380 kWh per paneel van 435 Wp per jaar, afgeleid van <ExterneLink href={MC_OPBRENGST_URL}>Milieu Centraal</ExterneLink>. Aantallen naar boven afgerond. Dit zegt niets over hoeveel zonnestroom je warmtepomp direct zelf gebruikt en is geen aankoopadvies.</Bron>
    <p>Stel dat jouw warmtepomp jaarlijks 3.000 kWh aan elektriciteit verbruikt. Met acht zonnepanelen zou je op jaarbasis ongeveer evenveel elektriciteit kunnen opwekken. Toch betekent dit niet dat je acht extra zonnepanelen nodig hebt. Misschien lever je met jouw huidige zonnepanelen al een groot deel van je opgewekte elektriciteit terug. Hoeveel een paneel precies oplevert, lees je in ons artikel <Link href="/kennis/hoeveel-stroom-leveren-zonnepanelen-op" className={TEKSTLINK}>Hoeveel stroom leveren zonnepanelen per jaar op?</Link></p>
    <p>Daarnaast heeft de isolatie van jouw woning invloed op hoeveel elektriciteit je warmtepomp nodig heeft. Misschien kun je door eerst je <Link href="/maatregelen" className={TEKSTLINK}>woning beter te isoleren</Link> de warmtevraag verminderen, waardoor je minder elektriciteit nodig hebt in plaats van meer moet opwekken. Bij Gijs kijken we daarom ook naar hoeveel elektriciteit jouw woning nu en in de toekomst nodig heeft.</p>

    <ArtikelH2 id="besparen">Hoeveel bespaar je met je eigen zonnestroom?</ArtikelH2>
    <ZelfGebruikenOfTerugleveren />
    <Bron>Voorbeeld vanaf 2027: 1.000 kWh, inkoop € 0,30/kWh en netto terugleververgoeding € 0,05/kWh. Aangenomen tarieven, geen gegarandeerde besparing of terugverdientijd. Investering en overige kosten zijn niet meegenomen.</Bron>
    <p>Vanaf 1 januari 2027 kun je teruggeleverde elektriciteit niet meer <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>salderen</Link> met elektriciteit die je inkoopt. Zelf gebruiken kan daardoor voordeliger zijn. Toch verwarm je niet gratis: je hebt ook geïnvesteerd in de installaties. Het werkelijke voordeel hangt af van de investering, gasbesparing, je contract en hoeveel zonnestroom je daadwerkelijk gebruikt.</p>

    <ArtikelH2 id="slim-samenwerken">Hoe laat je zonnepanelen en een warmtepomp slim samenwerken?</ArtikelH2>
    <Tabel
      bijschrift="Drie manieren om je warmtepomp af te stemmen op je zonnestroom"
      kop={["Manier van aansturen", "Hoe werkt het?"]}
      breedtes={["38%", "62%"]}
      minBreedte={300}
      rijen={[
        [<strong key="a">Zonder slimme aansturing</strong>, "Je warmtepomp gebruikt beschikbare zonnestroom wanneer beide installaties tegelijkertijd actief zijn."],
        [<strong key="b">Met een tijdschema</strong>, "Je laat bijvoorbeeld je douchewater overdag verwarmen."],
        [<strong key="c">Met slimme aansturing</strong>, "Geschikte installaties stemmen hun verbruik af op de beschikbare zonnestroom."],
      ]}
    />
    <p>Misschien ga je iedere avond onder de douche, terwijl je zonnepanelen overdag volop elektriciteit opwekken. Heb je een <Link href="/kennis/hybride-of-volledig-elektrische-warmtepomp" className={TEKSTLINK}>volledig elektrische warmtepomp</Link> met een geschikt voorraadvat? Dan kun je het water overdag verwarmen met zonnestroom en er &apos;s avonds mee douchen. Hiermee kan het aandeel eigen gebruikte zonnestroom stijgen van ongeveer 30 naar 40 à 50 procent, afhankelijk van jouw situatie.</p>
    <Bron>Eigen verbruik van ongeveer 30 naar 40 à 50 procent: <ExterneLink href={MC_ZELF_VERBRUIKEN_URL}>Milieu Centraal</ExterneLink>.</Bron>
    <p>Je hoeft dus niet direct een <Link href="/kennis/thuisbatterij-of-stekkerbatterij" className={TEKSTLINK}>thuisbatterij</Link> aan te schaffen. Bij Gijs kunnen we ook kijken naar de mogelijkheden om beide installaties slim met elkaar te laten samenwerken, bijvoorbeeld met een <Link href="/kennis/energiemanagementsysteem-ems" className={TEKSTLINK}>energiemanagementsysteem</Link>.</p>

    <ArtikelH2 id="verwarmen-met-eigen-zonnestroom">Kun je jouw woning verwarmen met je eigen zonnestroom?</ArtikelH2>
    <p>Ja, zonnepanelen en een warmtepomp kunnen elkaar goed aanvullen, maar je kunt niet het hele jaar door uitsluitend met je eigen zonnestroom verwarmen. Vooral in het voorjaar en najaar kun je profiteren van deze combinatie. Door beide installaties slim op elkaar af te stemmen, kun je meer van je eigen opgewekte elektriciteit gebruiken en hoef je minder stroom in te kopen. Extra zonnepanelen of een thuisbatterij zijn daarbij niet vanzelfsprekend nodig. Hoeveel voordeel je uiteindelijk behaalt, hangt af van de isolatie van jouw woning, het verbruik van je warmtepomp en de hoeveelheid zonnestroom die je daadwerkelijk zelf gebruikt.</p>

    <ArtikelH2 id="past-het-bij-jouw-woning">Passen zonnepanelen en een warmtepomp bij jouw woning?</ArtikelH2>
    <p>Een warmtepomp is een behoorlijke investering. Wil je besparen op je energierekening, minder gas gebruiken of helemaal van het gas af? Tijdens een energiescan kijken we bij Gijs naar jouw woning als geheel, waaronder isolatie, energieverbruik, beschikbare ruimte en bestaande installaties. Misschien zijn <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> en een warmtepomp een interessante combinatie, maar misschien kun je op dit moment beter ergens anders in investeren.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Welke combinatie past bij jouw woning?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke maatregelen bij jouw woning passen. Van persoonlijk advies tot de uiteindelijke installatie."
      knopTekst="Ik wil mijn woning verduurzamen"
    />
  </>;
}
