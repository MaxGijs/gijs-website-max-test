import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ApaBron, ArtikelH2, Bron, BronnenLijst, ExterneLink } from "@/components/kennis/ArtikelOpmaak";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import { BatterijRekensom, StroomRoutes } from "@/components/kennis/ThuisbatterijVisuals";

// Tekst van Max ("Betaal je vanaf 2027 dubbele energiebelasting met een thuisbatterij?", 8 december 2026).
// Zijn formulering is aangehouden. Aangepast op de huisregels (geen ", en", "€ 0,23", geen "aan huis", interne
// links, vaste CTA-knop) en op zijn verzoek verdiept: kernantwoord vet bovenaan, leeswijzer per doel, de tabel
// als visual, het rekenvoorbeeld met en zonder correctie, een koopadvies bij de hybride omvormer en een extra FAQ.
// Bronnen gecontroleerd op 8 december 2026:
// - Rijksoverheid-nieuwsbericht en Kamerbrief (7 december 2026): correctie via de leverancier, vrijwillig, slimme
//   meter leidend, laden en ontladen adequaat gemeten, interval van maximaal een kwartier, anomalie- en
//   fraudedetectie, mogelijk al per 1 januari 2027, Beleidsbesluit belastingen op milieugrondslag.
// - TNO-rapportage (13 november 2026): bij hybride omvormers met de voorgestelde meetpunten geen onderscheid tussen
//   ontladen naar het net en zonnestroom naar het net (Max schreef "niet altijd", TNO zegt "niet mogelijk");
//   geen correctie bij ontbrekende of foutieve kwartierdata; aanbeveling om rekenmethoden voor hybride omvormers
//   te ontwikkelen.
// - Het energiebelastingtarief 2027 was nog niet definitief; het rekenvoorbeeld gebruikt een fictief bedrag.
const WET_SALDEREN = "https://zoek.officielebekendmakingen.nl/stb-2025-17.html";
const CONSUWIJZER = "https://consument.acm.nl/elektriciteit-en-gas/duurzame-energie/wat-is-salderen";
const RIJKSOVERHEID = "https://www.rijksoverheid.nl/actueel/nieuws/2026/12/07/dubbele-belasting-thuisbatterijen-te-voorkomen-vanaf-2027";
const KAMERBRIEF = "https://www.tweedekamer.nl/kamerstukken/brieven_regering/detail?did=2026D63848&id=2026Z27556";
const BESLISNOTAS = "https://www.tweedekamer.nl/downloads/document?id=2026D63850";
const TNO = "https://www.tweedekamer.nl/downloads/document?id=2026D63849";
const KAMERVRAGEN = "https://zoek.officielebekendmakingen.nl/ah-tk-20262027-96.html";
const MC_THUISBATTERIJ = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/thuisbatterij-zonne-energie-opslaan/";
const BELASTINGDIENST_BTW = "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/hoe_werkt_de_btw/voor_wie_geldt_de_btw/thuisbatterij-en-btw/";

const FAQ: FAQItem[] = [
  {
    question: "Kan ik de energiebelasting zelf terugvragen?",
    answer: "De aangekondigde correctie loopt via je energieleverancier, want die brengt de energiebelasting bij je in rekening. Vraag welke voorwaarden voor jouw installatie en contract gelden en hoe de leverancier de correctie verwerkt.",
  },
  {
    question: "Is een slimme meter voldoende voor de correctie?",
    answer: "Nee, niet alleen. De slimme meter registreert afname en teruglevering op je aansluiting. Je leverancier heeft ook gegevens nodig waarmee hij het laden en ontladen van de batterij voldoende nauwkeurig kan vaststellen, per kwartier.",
  },
  {
    question: "Krijg ik de correctie ook met een hybride omvormer?",
    answer: "Dat is nog onzeker. Volgens TNO is met de onderzochte meetpunten bij een hybride omvormer niet te onderscheiden of teruggeleverde stroom uit je batterij of rechtstreeks van je zonnepanelen komt. TNO raadt de sector aan om daarvoor rekenmethoden te ontwikkelen.",
  },
  {
    question: "Moet ik een dynamisch contract hebben voor een thuisbatterij?",
    answer: "Voor het bewaren van eigen zonnestroom kun je een thuisbatterij ook zonder dynamisch contract gebruiken. Wil je handelen op wisselende prijzen, kijk dan welk contract die manier van laden en terugleveren ondersteunt.",
  },
  {
    question: "Krijg ik bij teruglevering van netstroom hetzelfde tarief als voor zonnestroom?",
    answer: "Vraag je leverancier welke voorwaarden en tarieven gelden voor stroom die je eerst hebt ingekocht en daarna uit je batterij teruglevert. Gebruik voor je berekening het tarief voor die route en trek de toepasselijke kosten eraf.",
  },
];

export function DubbeleEnergiebelastingInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Overdag leveren je zonnepanelen stroom terug. ’s Avonds, als je kookt of de was aanzet, koop je weer stroom van
      het net. Een thuisbatterij is een oplossing om je zonnestroom te bewaren voor die avond. Vanaf 1 januari 2027
      stopt het wettelijke salderen, waardoor het verschil tussen wat je betaalt voor stroom en wat je krijgt voor
      teruglevering belangrijker wordt.
    </p>
  );
}

export function DubbeleEnergiebelastingThuisbatterij({ slug }: { slug: string }) {
  return <>
    <p><strong>Gebruik je opgeslagen zonnestroom thuis, dan speelt dubbele energiebelasting geen rol.</strong> De vraag speelt wél als je batterij <strong>stroom uit het openbare net opslaat en daarna weer teruglevert</strong>. Vanaf 2027 kan je energieleverancier voor die stroom dubbele heffing voorkomen. Dat hangt af van de meetgegevens van jouw installatie en van de vraag of je leverancier de correctie toepast.</p>
    <p>Bewaar je vooral je eigen zonnestroom, lees dan eerst <a href="#doel" className={TEKSTLINK}>welke thuisbatterij past bij jouw doel</a>. Wil je goedkoop laden en later terugverkopen, dan is het hele artikel voor jou.</p>
    <Bron>Bronnen: <ExterneLink href={WET_SALDEREN}>Wet beëindiging salderingsregeling</ExterneLink>, <ExterneLink href={CONSUWIJZER}>ACM ConsuWijzer</ExterneLink> en <ExterneLink href={RIJKSOVERHEID}>Rijksoverheid</ExterneLink>.</Bron>

    <ArtikelH2 id="welke-stroom">Welke stroom kan dubbel worden belast?</ArtikelH2>
    <p>Bij salderen verrekent je leverancier teruggeleverde stroom met stroom die je op andere momenten afneemt. Vanaf 1 januari 2027 vervalt die wettelijke verrekening. Afname en teruglevering worden dan apart afgerekend. Voor je batterij maakt het daardoor uit <strong>waar de stroom vandaan komt en waar die uiteindelijk naartoe gaat</strong>.</p>
    <StroomRoutes />
    <Bron>Bronnen: <ExterneLink href={WET_SALDEREN}>Wet beëindiging salderingsregeling</ExterneLink> en <ExterneLink href={KAMERBRIEF}>Kamerbrief over dubbele energiebelasting</ExterneLink>.</Bron>
    <p>De dubbele heffing zit dus <strong>in de keten</strong>. Op het moment dat je teruglevert, ontstaat er geen tweede belastingpost op jouw rekening. De tweede heffing kan ontstaan als een leverancier die hoeveelheid stroom later weer aan een verbruiker levert. De aangekondigde correctie grijpt aan bij de eerste afname, bij jou thuis. Ze geldt voor het aantoonbaar teruggeleverde deel van de netstroom. Stroom die je woning heeft gebruikt of die bij laden en ontladen verloren gaat, is niet teruggeleverd.</p>
    <Bron>Bronnen: <ExterneLink href={KAMERVRAGEN}>Antwoorden op Kamervragen, september 2026</ExterneLink> en <ExterneLink href={BESLISNOTAS}>Beslisnota’s van Financiën</ExterneLink>.</Bron>

    <ArtikelCtaTussen
      slug={slug}
      titel="Bang voor dubbele energiebelasting op je thuisbatterij?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke installatie bij jouw stroomgebruik past."
      knopTekst="Ik wil mijn woning verduurzamen"
    />

    <ArtikelH2 id="leverancier-aantonen">Wat moet je energieleverancier aantonen?</ArtikelH2>
    <p>Volgens de Kamerbrief van 7 december 2026 moet je leverancier voldoende nauwkeurig vaststellen hoeveel geleverde netstroom uitsluitend in de batterij is opgeslagen en <strong>via dezelfde aansluiting</strong> weer naar het openbare net is gegaan. De slimme meter is daarbij leidend. Ook het laden en ontladen van de batterij moet goed worden gemeten. De leverancier bepaalt de correctie met intervallen van maximaal een kwartier en moet afwijkende meetgegevens en mogelijke fraude kunnen herkennen. Leveranciers mogen zelf een methode kiezen en kunnen die vrijwillig aan de Belastingdienst voorleggen.</p>
    <Bron>Bron: <ExterneLink href={KAMERBRIEF}>Kamerbrief van 7 december 2026</ExterneLink>.</Bron>
    <p>Je slimme meter ziet hoeveel stroom je huis van het net afneemt en hoeveel er teruggaat. Hij ziet niet welk apparaat die stroom gebruikt. Een batterijmeter meet hoeveel stroom de batterij in en uit gaat. Door die metingen op dezelfde tijden te vergelijken, kan een leverancier beoordelen welk deel van de netstroom is opgeslagen en later is teruggeleverd. Een jaarafrekening met alleen de totale afname en teruglevering geeft daarvoor te weinig informatie.</p>
    <Bron>Bronnen: <ExterneLink href={BESLISNOTAS}>Beslisnota’s van Financiën</ExterneLink> en <ExterneLink href={TNO}>TNO-rapportage</ExterneLink>.</Bron>
    <p>Bij een <strong>hybride omvormer</strong>, die zowel je zonnepanelen als je batterij bedient, kunnen beide bronnen stroom via hetzelfde meetpunt aan het huis of net leveren. Met de meetpunten die TNO onderzocht, was bij zo’n opstelling niet vast te stellen welk deel van de teruglevering uit de batterij kwam en welk deel rechtstreeks van de panelen. TNO raadt de sector aan om daarvoor rekenmethoden te ontwikkelen. In de door TNO onderzochte methode tellen ontbrekende of onjuiste kwartiergegevens niet mee voor de correctie.</p>
    <p><strong>Koop je nu een batterij en wil je later netstroom opslaan en terugverkopen, vraag dan vóór de aankoop of je leverancier jouw combinatie van batterij, omvormer en meters ondersteunt.</strong> Gaat het je alleen om je eigen zonnestroom, dan speelt dit niet.</p>
    <Bron>Bron: <ExterneLink href={TNO}>TNO-rapportage</ExterneLink>.</Bron>
    <p><strong>Stand op 8 december 2026.</strong> De Kamerbrief kondigt aan dat de uitwerking wordt opgenomen in het <em>Beleidsbesluit belastingen op milieugrondslag</em>. De wijziging was op die datum nog niet terug te vinden in de Staatscourant. Leveranciers met geschikte meters, gegevens en administratie kunnen volgens Financiën mogelijk op 1 januari beginnen. Andere leveranciers kunnen later in het jaar starten. Deelname is vrijwillig.</p>
    <Bron>Bron: <ExterneLink href={KAMERBRIEF}>Kamerbrief en bijlagen</ExterneLink>.</Bron>

    <ArtikelH2 id="doel">Welke thuisbatterij past bij jouw doel?</ArtikelH2>
    <p><strong>Je wilt ’s avonds je eigen zonnestroom gebruiken.</strong> Dan leggen we twee dingen naast elkaar: hoeveel zonnestroom je overdag overhoudt en hoeveel netstroom je later die dag nog nodig hebt. Met de afname en teruglevering per kwartier zie je of dat op veel dagen samenkomt. Bekijk daarvoor ook gewone dagen in het voor- en najaar en in de winter. Een batterij kiezen op basis van je hoogste zomerpiek kan ertoe leiden dat je een groot deel van het jaar opslagruimte overhoudt.</p>
    <Bron>Bron: <ExterneLink href={MC_THUISBATTERIJ}>Milieu Centraal</ExterneLink>.</Bron>
    <p><strong>Rekenvoorbeeld.</strong> Stel dat je op een dag 4 kWh zonnestroom overhoudt en ’s avonds 3 kWh van het net nodig hebt. Als van opgeslagen stroom na laden en ontladen 90 procent beschikbaar blijft, kan die 4 kWh in dit voorbeeld 3,6 kWh opleveren. Daarvan vervangt die avond maximaal 3 kWh je stroominkoop. Zie je dat patroon vaak, dan heeft extra opslag boven die dagelijkse behoefte voor dit doel minder waarde. Bij een vergelijking in euro’s telt ook mee welke terugleververgoeding je misloopt over de zonnestroom die je in de batterij stopt.</p>

    <p><strong>Je wilt goedkoop laden en later verkopen.</strong> Dan beoordelen we eerst je contract. Mag je ingekochte stroom uit de batterij terugleveren, welke vergoeding krijg je ervoor en welke kosten trekt je leverancier af? Reken met de stroomprijs die je werkelijk betaalt (inclusief belasting en btw) en met het bedrag dat je werkelijk voor batterijteruglevering ontvangt. Verwerk een correctie alleen voor het deel en vanaf de datum die je leverancier voor jouw installatie bevestigt. De vergoeding en kosten voor teruggeleverde zonnestroom kun je niet zonder meer overnemen voor deze berekening.</p>
    <Bron>Bronnen: <ExterneLink href={CONSUWIJZER}>ACM ConsuWijzer</ExterneLink> en <ExterneLink href={KAMERBRIEF}>Kamerbrief over dubbele energiebelasting</ExterneLink>.</Bron>
    <p><strong>Rekenvoorbeeld met fictieve tarieven.</strong> Je koopt 5 kWh voor € 0,23 per kWh, samen € 1,15. Bij 90 procent rendement kun je 4,5 kWh terugleveren. Tegen € 0,24 per kWh komt er € 1,08 binnen. Je legt dus € 0,07 toe, ook al ligt de vergoeding per kWh hoger dan de prijs die je per kWh betaalde.</p>
    <p>Een belastingcorrectie kan die uitkomst omdraaien. Stel dat in je inkoopprijs € 0,10 per kWh aan energiebelasting zit, ook een fictief bedrag. Past je leverancier de correctie toe op de 4,5 kWh die je teruglevert, dan betaal je € 0,45 minder. Je houdt in dit voorbeeld dan € 0,38 over in plaats van dat je € 0,07 toelegt. Over de 0,5 kWh die bij laden en ontladen verloren gaat, blijf je wel energiebelasting betalen.</p>
    <BatterijRekensom />
    <p>Voor een jaarberekening tellen ook het aantal geschikte momenten, eventuele extra contractkosten, batterijslijtage en de aanschaf mee.</p>

    <p>Bij beide doelen kijk je naar <strong>bruikbare opslag in kWh</strong> en <strong>vermogen in kW</strong>. De kWh vertellen je hoeveel energie je kunt bewaren. De kW vertellen je hoe snel je die kunt laden of leveren. Wil je 4 kWh binnen één uur terugleveren, dan is gemiddeld 4 kW aan de netzijde nodig. Een batterij die daar maximaal 2 kW kan leveren, heeft daar in theorie minstens twee uur voor nodig. Een extra batterijmodule geeft je meer opslagruimte, terwijl de omvormer of de aansluiting nog steeds kan bepalen hoe snel je die ruimte benut.</p>

    <ArtikelH2 id="leverancier-en-gijs">Wat vraag je aan je leverancier en wat bekijken we bij Gijs?</ArtikelH2>
    <p>Vraag je leverancier schriftelijk <strong>of en vanaf wanneer hij de correctie toepast</strong>, welke batterij en omvormer hij ondersteunt en welke meetgegevens hij nodig heeft. Vraag ook wat er gebeurt als meetgegevens ontbreken en hoe je de correctie op je afrekening herkent. Wil je handelen met netstroom, vraag dan het tarief en de kosten op die specifiek voor die teruglevering gelden. Zet die bedragen apart van de energiebelasting. Ook de btw op de aanschaf van je batterij heeft eigen voorwaarden.</p>
    <Bron>Bronnen: <ExterneLink href={KAMERBRIEF}>Kamerbrief over dubbele energiebelasting</ExterneLink> en <ExterneLink href={BELASTINGDIENST_BTW}>Belastingdienst over thuisbatterijen en btw</ExterneLink>.</Bron>
    <p>Een adviseur van Gijs kijkt hoe je stroom opwekt en gebruikt en welke installatie bij je woning past. Neem als je die hebt je verbruiksgegevens, de gegevens van je omvormer en je energiecontract mee. Daarmee kunnen we bespreken hoeveel opslag je regelmatig zou benutten, welk vermogen je nodig hebt en wat je meterkast en omvormer toelaten. Onze uitleg over de installatie staat op de <Link href="/maatregelen/thuisbatterij" className={TEKSTLINK}>maatregelpagina over thuisbatterijen</Link>. Overweeg je tegelijk andere maatregelen aan je woning? In de <Link href="/subsidiecheck" className={TEKSTLINK}>subsidiecheck</Link> zie je welke regelingen er op jouw adres kunnen gelden.</p>
    <p>Lees ook: <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>Salderen stopt in 2027, dus een thuisbatterij kopen? Of toch niet?</Link></p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />

    {/* APA-stijl, alfabetisch op auteur (Max, december 2026). Titels en data gecontroleerd op 8 december 2026. */}
    <BronnenLijst>
      <ApaBron auteur="ACM ConsuWijzer" datum="z.d." titel="Salderen en terugleveren" geraadpleegd="8 december 2026" href={CONSUWIJZER} />
      <ApaBron auteur="Belastingdienst" datum="z.d." titel="Thuisbatterij en btw" geraadpleegd="8 december 2026" href={BELASTINGDIENST_BTW} />
      <ApaBron auteur="Milieu Centraal" datum="z.d." titel="Thuisbatterij: zonne-energie opslaan" geraadpleegd="8 december 2026" href={MC_THUISBATTERIJ} />
      <ApaBron auteur="Ministerie van Financiën" datum="2026a, 7 december" titel="Beslisnota’s bij Kamerbrief over voorkomen dubbele energiebelasting bij thuisbatterijen" uitgever="Tweede Kamer der Staten-Generaal" href={BESLISNOTAS} />
      <ApaBron auteur="Ministerie van Financiën" datum="2026b, 7 december" titel="Voorkomen dubbele energiebelasting bij thuisbatterijen" toevoeging="[Kamerbrief]" uitgever="Tweede Kamer der Staten-Generaal" href={KAMERBRIEF} />
      <ApaBron auteur="Mooij, A., Ekkel, R., & van Dijk, T" datum="2026" titel="Rapportage workshops dubbele energiebelasting bij thuisbatterijen" toevoeging="(TNO-rapport TNO-2026-19025)" uitgever="TNO" href={TNO} />
      <ApaBron auteur="Rijksoverheid" datum="2026, 7 december" titel="Dubbele belasting thuisbatterijen te voorkomen vanaf 2027" toevoeging="[Nieuwsbericht]" href={RIJKSOVERHEID} />
      <ApaBron auteur="Tweede Kamer der Staten-Generaal" datum="2026, 24 september" titel="Antwoord op vragen van de leden Van Leijen, Klos en Zwinkels over het verzilveren van bidirectioneel laden voor het stroomnet en voor huishoudens" toevoeging="(Aanhangsel Handelingen II 2026/27, nr. 96)" href={KAMERVRAGEN} />
      <ApaBron auteur="Wet beëindiging salderingsregeling" datum="2025, 29 januari" titel="Staatsblad 2025, 17" href={WET_SALDEREN} />
    </BronnenLijst>

    <ArtikelCta
      slug={slug}
      titel="Vraag een gratis energiescan aan"
      regel="Bespreek met een adviseur van Gijs welke batterij en aansturing bij jouw woning en je stroomgebruik passen. Samen maken we je huis fijner."
      knopTekst="Plan je energiescan via WhatsApp"
    />
  </>;
}
