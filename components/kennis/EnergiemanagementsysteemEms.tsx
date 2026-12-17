import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, ArtikelH3, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { EigenGebruikGrafiek, ExtraEigenGebruik, StroompiekGrafiek, ZonnestroomVerdeling } from "@/components/kennis/EmsGrafieken";
import { EmsRekentool } from "@/components/kennis/EmsRekentool";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";

const MC_ZON = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/verbruik-zelf-meer-zonnestroom/";
const CE_DELFT = "https://ce.nl/publicaties/dynamische-elektriciteitscontracten-en-netcongestie/";

const FAQ: FAQItem[] = [
  { question: "Heb je een dynamisch energiecontract nodig voor een EMS?", answer: "Nee, ook met een vast of variabel energiecontract kun je met een EMS meer van je eigen opgewekte zonnestroom gebruiken. Met een dynamisch energiecontract kan een geschikt EMS daarnaast rekening houden met wisselende elektriciteitsprijzen." },
  { question: "Heb je een thuisbatterij nodig voor een EMS?", answer: "Nee, een EMS kan ook zonder thuisbatterij verschillende installaties in je woning op elkaar afstemmen. Denk bijvoorbeeld aan het opladen van je elektrische auto of het verwarmen van je warmwatervoorraadvat op zonnige momenten." },
  { question: "Heb je zonnepanelen nodig voor een EMS?", answer: "Nee, ook zonder zonnepanelen kan een EMS interessant zijn. Wanneer je bijvoorbeeld een elektrische auto en warmtepomp hebt, kan een EMS ervoor zorgen dat deze installaties op verschillende momenten elektriciteit gebruiken of inspelen op gunstige energieprijzen." },
  { question: "Kun je een EMS achteraf toevoegen aan je installaties?", answer: "Dat kan, mits je huidige installaties geschikt zijn om met het energiemanagementsysteem te communiceren. Controleer daarom altijd welke merken, modellen en functies het EMS ondersteunt." },
  { question: "Ga je minder elektriciteit verbruiken met een EMS?", answer: "Niet per definitie. Een EMS helpt je voornamelijk om elektriciteit op gunstige momenten te gebruiken. Hierdoor kun je besparen op je energierekening, zonder dat je daadwerkelijk minder elektriciteit verbruikt." },
];

export function EmsInleiding({ className }: { className?: string }) {
  return <>
    <p className={className}>Misschien heb je al <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> op je dak, denk je na over een <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>warmtepomp</Link> of wil je met een thuisbatterij meer van je eigen opgewekte zonnestroom gebruiken. Stuk voor stuk kunnen deze installaties je helpen om te besparen op je energierekening, maar hoe zorg je ervoor dat ze slim met elkaar gaan samenwerken?</p>
    <p className={className}>Zeker nu de <Link href="/kennis/zonnepanelen-rendabel-zonder-salderen" className={TEKSTLINK}>salderingsregeling op 1 januari 2027 stopt</Link>, wordt het belangrijker om niet alleen te kijken naar hoeveel elektriciteit je verbruikt, maar ook wanneer je het verbruikt. Een energiemanagementsysteem, afgekort een EMS, kan je hierbij helpen.</p>
    <p className={className}>Betekent dit dat je straks naast je zonnepanelen, warmtepomp of thuisbatterij ook nog een EMS moet aanschaffen? Dat hoeft lang niet altijd.</p>
  </>;
}

export function EnergiemanagementsysteemEms({ slug }: { slug: string }) {
  return <>
    <ArtikelH2 id="wat-doet-een-ems">Wat doet zo&apos;n EMS precies?</ArtikelH2>
    <p>Een Energy Management System (EMS) is een systeem dat het opwekken, verbruiken en opslaan van energie op elkaar afstemt. Voor woningen wordt ook de term Home Energy Management System (HEMS) gebruikt. Je kunt het zien als een verkeersregelaar van je energiehuishouding.</p>
    <p>Stel dat je zonnepanelen op een zonnige middag 4 kilowatt (kW) aan vermogen leveren. Je huishoudelijke apparaten gebruiken op dat moment 0,5 kW. Je hebt dan nog 3,5 kW aan vermogen beschikbaar. Zonder slimme aansturing lever je dit terug aan het elektriciteitsnet, terwijl je misschien diezelfde avond je elektrische auto gaat opladen met stroom die je moet inkopen.</p>
    <p>Een EMS kan ervoor zorgen dat jouw auto juist op die middag wordt opgeladen. Heb je ook een <Link href="/kennis/warmtepomp-op-zonnepanelen" className={TEKSTLINK}>volledig elektrische warmtepomp</Link> met een voorraadvat? Dan kan het systeem, als de installaties geschikt zijn, bepalen hoe je het beschikbare vermogen over die apparaten verdeelt.</p>
    <ZonnestroomVerdeling />
    <Bron>Illustratief rekenvoorbeeld waarbij de installaties geschikt zijn voor de genoemde vermogens en op dat moment elektriciteit kunnen gebruiken.</Bron>
    <p>Een EMS kan daarnaast rekening houden met je energiecontract, weersverwachtingen en persoonlijke voorkeuren. Je wilt bijvoorbeeld dat je auto de volgende ochtend voldoende is opgeladen, zodat je zonder stress weg kunt rijden, ongeacht hoeveel de zon die dag heeft geschenen.</p>

    <ArtikelH2 id="meer-uit-zonnepanelen">Hoeveel meer haal je uit je eigen zonnepanelen?</ArtikelH2>
    <p>Huishoudens gebruiken gemiddeld 30% van hun opgewekte zonnestroom rechtstreeks. Een groot gedeelte van de stroom wordt overdag opgewekt (logisch), terwijl veel huishoudens juist in de ochtend en avond elektriciteit nodig hebben (ook logisch). Door het moment waarop je stroom verbruikt aan te passen, kun je dit percentage verhogen.</p>
    <EigenGebruikGrafiek />
    <Bron>Bron: <ExterneLink href={MC_ZON}>Milieu Centraal</ExterneLink>. De percentages zijn indicatief, gelden voor verschillende situaties en kunnen niet zomaar bij elkaar worden opgeteld. Ze zijn geen gegarandeerde prestaties van een EMS en zeggen niets over wat een maatregel financieel oplevert.</Bron>
    <p>Wat betekent dit eigenlijk concreet voor je energierekening? Stel dat je zonnepanelen jaarlijks 3.500 kWh aan elektriciteit opwekken. Wanneer je 30% hiervan zelf verbruikt, hoef je 1.050 kWh niet in te kopen bij je energieleverancier. Lukt het om je eigen verbruik te verhogen naar 50%, dan wordt dit 1.750 kWh. Je gebruikt daarmee jaarlijks 700 kWh extra van je eigen zonnestroom.</p>
    <p>Bij een stroomprijs van € 0,25 per kWh en een netto terugleververgoeding van € 0,05 per kWh levert iedere extra kilowattuur die je zelf gebruikt € 0,20 op. In dit voorbeeld betekent dat een extra financieel voordeel van € 140 per jaar.</p>
    <ExtraEigenGebruik />
    <Bron>Rekenvoorbeeld, geen gegarandeerde besparing door een EMS: 700 kWh × (€ 0,25 inkoopprijs − € 0,05 netto terugleververgoeding). Aanschafkosten, abonnementskosten en eventuele opslagverliezen zijn niet meegenomen.</Bron>
    <p>Daarvoor hoef je niet eens altijd een EMS aan te schaffen. Je wasmachine of vaatwasser heeft misschien al een <Link href="/kennis/slimme-apparaten-na-salderen" className={TEKSTLINK}>timer</Link> en veel moderne laadpalen beschikken over een functie waarmee je op zonnestroom kunt laden. Een EMS wordt vooral interessant als je meerdere installaties automatisch op elkaar wilt afstemmen.</p>

    <ArtikelH2 id="thuisbatterij-nodig">Heb je een thuisbatterij nodig om slimmer met energie om te gaan?</ArtikelH2>
    <p>Nu de salderingsregeling stopt, denk je misschien na over de aanschaf van een <Link href="/maatregelen/thuisbatterij" className={TEKSTLINK}>thuisbatterij</Link>. Je wilt natuurlijk zoveel mogelijk profiteren van je eigen opgewekte zonnestroom, maar is het opslaan van elektriciteit daarvoor wel de beste oplossing?</p>
    <p>Stel dat je zonnepanelen op een zonnige middag meer elektriciteit opwekken dan je op dat moment nodig hebt. Je kunt deze elektriciteit opslaan in een thuisbatterij, maar misschien moet je elektrische auto ook nog worden opgeladen of kan je warmtepomp alvast het voorraadvat met warm water verwarmen. Waarom zou je duizenden euro&apos;s investeren in het opslaan van elektriciteit als je deze ook direct kunt gebruiken?</p>
    <p>Een EMS kan ervoor zorgen dat geschikte installaties automatisch op elkaar worden afgestemd. Je hoeft dan niet iedere middag zelf in de gaten te houden hoeveel elektriciteit je zonnepanelen opwekken en welke apparaten je het beste kunt inschakelen. Daarnaast voorkom je bij direct gebruik de energieverliezen die ontstaan bij het opladen en ontladen van een thuisbatterij.</p>
    <p>Bij Gijs adviseren we daarom om eerst te kijken naar de mogelijkheden om je eigen opgewekte zonnestroom direct te gebruiken, voordat je gaat investeren in energieopslag. Misschien kun je met je huidige installaties al veel meer bereiken dan je denkt.</p>
    <p>Wil je ondanks slimme aansturing toch elektriciteit opslaan voor een later moment? Kijk dan eerst eens naar de mogelijkheden van een <Link href="/kennis/thuisbatterij-of-stekkerbatterij" className={TEKSTLINK}>stekkerbatterij</Link> voordat je duizenden euro&apos;s investeert in een vaste thuisbatterij. Een stekkerbatterij heeft doorgaans een kleinere opslagcapaciteit, maar is ook goedkoper in aanschaf. Of deze investering interessant is, hangt af van hoeveel elektriciteit je daadwerkelijk overhoudt en op een later moment kunt gebruiken. Let daarbij ook op een veilige elektrische aansluiting.</p>
    <p>Lees ook: <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>Salderen stopt in 2027, dus een thuisbatterij kopen?</Link></p>

    <ArtikelCtaTussen slug={slug} titel="Wil jij dat je zonnepanelen, warmtepomp en batterij samenwerken?" />

    <ArtikelH2 id="stroomnet">Een EMS is slim voor jou, maar ook voor het stroomnet</ArtikelH2>
    <p>We zijn met elkaar steeds meer elektriciteit gaan gebruiken. Waar we vroeger voornamelijk gas gebruikten om onze woningen te verwarmen en benzine of diesel nodig hadden om te rijden, doen we dit steeds vaker elektrisch. Tegelijkertijd wekken we met onze zonnepanelen op zonnige momenten grote hoeveelheden elektriciteit op. Het probleem is alleen dat het moment waarop we elektriciteit opwekken niet altijd overeenkomt met het moment waarop we het nodig hebben.</p>
    <p>Stel dat je om zes uur &apos;s avonds thuiskomt van je werk. Je sluit je elektrische auto aan op de laadpaal, begint met koken en je warmtepomp is ondertussen ook bezig om je woning te verwarmen. Als jij dit doet, betekent dat niet direct dat het stroomnet overbelast raakt. Maar wat als de hele straat dit tegelijkertijd doet?</p>
    <p>Wanneer er op bepaalde momenten onvoldoende ruimte beschikbaar is op het elektriciteitsnet, spreken we van netcongestie. Door ons elektriciteitsverbruik beter te verspreiden, kunnen we bijdragen aan het verminderen van de druk op het stroomnet.</p>
    <StroompiekGrafiek />
    <Bron>Illustratief rekenvoorbeeld, geen gemeten EMS-prestatie. Het werkelijke vermogen verschilt per installatie en woning.</Bron>
    <p>In bovenstaand voorbeeld wordt het vermogen waarmee je auto wordt opgeladen tijdelijk verlaagd. Hierdoor daalt het totale vermogen dat je woning op dat moment vraagt met ruim 42%. Je auto heeft uiteindelijk nog steeds dezelfde hoeveelheid elektriciteit nodig, maar door het opladen over een langere periode te verspreiden, belast je het elektriciteitsnet op dat moment minder zwaar.</p>

    <ArtikelH3>Slim betekent niet automatisch netbewust</ArtikelH3>
    <p>Betekent dit dat ieder slim systeem automatisch goed is voor het stroomnet? Helaas niet. Uit onderzoek van CE Delft uit 2025 blijkt dat het tegelijkertijd reageren van grote aantallen elektrische apparaten op lage elektriciteitsprijzen juist nieuwe pieken kan veroorzaken. Wanneer iedereen met een dynamisch energiecontract zijn thuisbatterij of elektrische auto op hetzelfde goedkope moment gaat opladen, verplaatsen we het probleem mogelijk alleen maar.</p>
    <p>Daarom wordt het steeds belangrijker dat systemen niet alleen slim, maar ook netbewust worden aangestuurd. Een goedkoop moment om elektriciteit te gebruiken is namelijk niet automatisch een moment waarop er voldoende ruimte beschikbaar is op het plaatselijke elektriciteitsnet.</p>
    <p>Met de ontwikkelingen rondom <Link href="/kennis/dynamische-nettarieven-2029" className={TEKSTLINK}>dynamische nettarieven</Link> kan het moment waarop je elektriciteit verbruikt in de toekomst ook om deze reden meer invloed krijgen op je energierekening.</p>
    <Bron>Bron: <ExterneLink href={CE_DELFT}>CE Delft, Dynamische elektriciteitscontracten en netcongestie (2025)</ExterneLink>.</Bron>

    <ArtikelH2 id="geld-waard">Wanneer is een EMS het geld waard?</ArtikelH2>
    <p>Slimmer omgaan met je elektriciteit klinkt natuurlijk aantrekkelijk, maar als je moet investeren in een energiemanagementsysteem wil je ook weten wat het je uiteindelijk oplevert. De kosten van een EMS kunnen behoorlijk uiteenlopen. Sommige energieleveranciers bieden slimme aansturing aan als onderdeel van je energiecontract, terwijl je voor andere systemen een maandelijks abonnement nodig hebt of een eenmalige investering moet doen.</p>
    <Tabel
      bijschrift="Indicatieve kosten per soort energiemanagementsysteem"
      kop={["Soort energiemanagementsysteem", "Indicatieve kosten"]}
      rechts={[1]}
      rijen={[
        ["Software via energieleverancier", "Soms zonder extra kosten"],
        ["Draadloos systeem met abonnement", "Circa € 10 per maand"],
        ["Bedraad energiemanagementsysteem", "Enkele honderden tot € 1.000"],
      ]}
    />
    <Bron>Bron: Vereniging Eigen Huis. Eventuele installatiekosten kunnen per systeem verschillen.</Bron>
    <p>Wanneer je € 10 per maand betaalt voor een EMS, kost dit je jaarlijks € 120 en over een periode van vijf jaar € 600. Je moet dus wel voldoende extra voordeel behalen met de slimme aansturing om deze kosten te compenseren.</p>
    <p>Hoeveel extra zonnestroom moet je dan eigenlijk zelf gebruiken voordat een EMS financieel interessant wordt? Met onderstaande rekentool kun je dit voor jouw situatie berekenen.</p>
    <EmsRekentool artikel={slug} />
    <p>Zoals je in bovenstaande tabel kunt zien, hoeft de aanschaf van een energiemanagementsysteem niet direct te betekenen dat je geld gaat besparen. Betaal je bijvoorbeeld € 10 per maand voor een EMS en bedraagt het verschil tussen je stroomprijs en terugleververgoeding € 0,20 per kWh? Dan moet je jaarlijks minimaal 600 kWh extra van je eigen opgewekte zonnestroom gebruiken om alleen al de abonnementskosten te compenseren.</p>
    <p>Daarbij is het belangrijk om te kijken naar wat je huidige installaties zelfstandig al kunnen. Wanneer je laadpaal bijvoorbeeld al automatisch op zonnestroom kan laden, hoef je daar niet nog eens een apart systeem voor aan te schaffen. Juist de extra mogelijkheden die een EMS biedt ten opzichte van je huidige installaties moeten ervoor zorgen dat de investering interessant wordt.</p>

    <ArtikelH2 id="samenwerken">Kunnen alle slimme apparaten met elkaar samenwerken?</ArtikelH2>
    <p>Misschien heb je voor je zonnepanelen een app op je telefoon, voor je warmtepomp een andere app en kun je ook je laadpaal via je telefoon bedienen. Hoewel je al deze installaties afzonderlijk kunt aansturen, betekent dit nog niet dat ze ook slim met elkaar kunnen samenwerken.</p>
    <p>Om verschillende installaties met elkaar te laten communiceren, zijn er onder andere communicatiestandaarden zoals EEBUS, S2 en Matter. Je kunt deze zien als talen waarmee apparaten informatie met elkaar kunnen uitwisselen. Ondersteuning van dezelfde standaard betekent overigens niet automatisch dat alle functies van je apparaten met elkaar samenwerken.</p>
    <p>Ben je van plan om je woning de komende jaren verder te verduurzamen? Kijk dan niet alleen naar wat een installatie je op dit moment oplevert, maar ook naar de mogelijkheden om deze later te combineren met andere installaties. Zo voorkom je dat je straks verschillende slimme apparaten in huis hebt die elkaar helemaal niet begrijpen.</p>

    <ArtikelH2 id="slimste-investering">Wat is de slimste investering voor jouw woning?</ArtikelH2>
    <p>Een woning verduurzamen betekent niet dat je zoveel mogelijk slimme apparaten moet aanschaffen. Het gaat er juist om dat de investeringen die je doet daadwerkelijk iets opleveren. Misschien kun je met je huidige installaties al veel meer van je eigen opgewekte zonnestroom gebruiken, terwijl je ondertussen onnodig veel warmte verliest via je dak, vloer of buitenmuren.</p>
    <p>Bij Gijs kijken we daarom verder dan alleen de mogelijkheden voor een thuisbatterij of slimme energieaansturing. We kijken naar de complete woning, hoeveel energie je nodig hebt, waar je energie kunt besparen en hoe verschillende verduurzamingsmaatregelen elkaar kunnen versterken. Zo weet je niet alleen welke investering op dit moment interessant is, maar ook hoe je jouw woning in de toekomst verder kunt verduurzamen.</p>
    <p>Wil je weten welke verduurzamingsmaatregelen het meeste opleveren voor jouw woning? Vraag een gratis en vrijblijvende energiescan aan. Samen kijken we naar de mogelijkheden voor jouw woning, nu én in de toekomst.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen over energiemanagementsystemen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Ontdek welke verduurzamingsmaatregelen het meeste opleveren voor jouw woning"
      regel="We kijken naar de complete woning, nu én in de toekomst."
      knopTekst="Ik wil mijn woning verduurzamen"
    />
  </>;
}
