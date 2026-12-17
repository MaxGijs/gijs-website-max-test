import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { OpbrengstTabel, VerbruikHuishoudensGrafiek, WattpiekKwhVergelijking, ZuidOostWestGrafiek } from "@/components/kennis/ZonnepanelenOpbrengstVisuals";
import { DakHeatmap, SchaduwGrafiek, WeerGrafiek, ZonnepanelenRekenhulp } from "@/components/kennis/ZonnepanelenOpbrengstInteractief";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import {
  MC_DAK_URL, MC_OPBRENGST_URL, VEH_VERBRUIK_URL, VERBRUIK_HUISHOUDENS, getal, panelenVoorJaarverbruik, referentieOpbrengst,
} from "@/lib/content/zonnepanelen-opbrengst";

const FAQ: FAQItem[] = [
  { question: "Hoeveel kWh levert één zonnepaneel per jaar op?", answer: "Een zonnepaneel van 435 wattpiek levert op basis van het rekenvoorbeeld van Milieu Centraal ongeveer 380 kWh per jaar op. De daadwerkelijke opbrengst hangt onder andere af van de ligging van jouw dak, het weer en de hoeveelheid schaduw." },
  { question: "Kunnen zonnepanelen mijn volledige stroomverbruik opwekken?", answer: "Op jaarbasis is dat mogelijk, maar je wekt niet altijd elektriciteit op wanneer je deze nodig hebt. Ook wanneer je jaarlijks meer elektriciteit opwekt dan je verbruikt, zul je doorgaans nog elektriciteit moeten inkopen." },
  { question: "Zijn zonnepanelen op het oosten of westen interessant?", answer: "Ja. Hoewel de jaarlijkse opbrengst doorgaans lager is dan bij zonnepanelen op het zuiden, kan een oost-westopstelling de elektriciteitsproductie beter over de dag verspreiden. Hierdoor sluit de opwekking mogelijk beter aan op jouw stroomverbruik." },
];

// Opbrengst per paneel van 435 Wp onder referentieomstandigheden (≈ 380 kWh).
const PER_PANEEL_435 = referentieOpbrengst(1, 435);

export function ZonnepanelenOpbrengstInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Je denkt erover na om zonnepanelen te laten installeren, maar weet nog niet hoeveel je er nodig hebt. Misschien heb
      je al verschillende offertes aangevraagd en valt het je op dat de ene installateur meer zonnepanelen adviseert dan de
      andere. Ook zit er verschil in het vermogen van de zonnepanelen en de verwachte opbrengst. Je wilt natuurlijk zoveel
      mogelijk besparen op je energierekening, maar niet onnodig investeren in meer zonnepanelen dan je nodig hebt. Waar
      moet je dan op letten?
    </p>
  );
}

export function ZonnepanelenOpbrengstPerJaar({ slug }: { slug: string }) {
  return <>
    <ArtikelH2 id="opbrengst-per-paneel">Hoeveel elektriciteit wekt een zonnepaneel per jaar op?</ArtikelH2>
    <p>Volgens <ExterneLink href={MC_OPBRENGST_URL}>Milieu Centraal</ExterneLink> wekken tien zonnepanelen met een vermogen van 435 wattpiek per paneel ongeveer 3.800 kilowattuur (kWh) aan elektriciteit per jaar op. Omgerekend is dat ongeveer 380 kWh per zonnepaneel. Wanneer je verschillende zonnepanelen met elkaar vergelijkt, kom je waarschijnlijk de termen wattpiek (Wp) en kilowattuur (kWh) tegen. Maar wat is eigenlijk het verschil?</p>
    <p>Je kunt dit vergelijken met een auto die een topsnelheid van 240 kilometer per uur heeft. Hoewel de auto deze snelheid onder bepaalde omstandigheden kan bereiken, betekent dit natuurlijk niet dat je voortdurend zo hard rijdt. Rijd je twee uur lang 100 kilometer per uur, dan heb je in totaal 200 kilometer afgelegd.</p>
    <p>Bij zonnepanelen werkt dit vergelijkbaar. Wattpiek geeft aan welk vermogen een zonnepaneel onder standaard testomstandigheden kan leveren, terwijl kilowattuur aangeeft hoeveel elektriciteit je gedurende een bepaalde tijd daadwerkelijk hebt opgewekt. Leveren jouw zonnepanelen twee uur lang een vermogen van 3.000 watt (3 kilowatt), dan heb je in totaal 6 kilowattuur aan elektriciteit opgewekt. Dit is dezelfde eenheid waarin je energieleverancier jouw stroomverbruik berekent.</p>
    <WattpiekKwhVergelijking />
    <Bron>Rekenvoorbeeld: tien panelen van 435 Wp samen 4.350 Wp. Wattpiek is het vermogen onder standaard testomstandigheden. Dat is niet per definitie het hoogste vermogen dat panelen ooit leveren.</Bron>

    <ArtikelH2 id="verbruik-huishouden">Hoeveel elektriciteit verbruikt jouw huishouden?</ArtikelH2>
    <p>Een opbrengst van 3.800 kWh per jaar zegt je misschien nog niet zoveel. Om dit in perspectief te plaatsen, verbruikt een Nederlands huishouden volgens het Nibud gemiddeld ongeveer 2.500 kWh aan elektriciteit per jaar. Hoeveel elektriciteit jij nodig hebt, hangt natuurlijk onder andere af van het aantal personen waarmee je in een woning woont en welke elektrische apparaten je gebruikt.</p>
    <VerbruikHuishoudensGrafiek />
    <Bron>Bron: Nibud (2025), via <ExterneLink href={VEH_VERBRUIK_URL}>Vereniging Eigen Huis</ExterneLink>. Referentieopbrengst: <ExterneLink href={MC_OPBRENGST_URL}>Milieu Centraal</ExterneLink>. De lijn plaatst de hoeveelheid elektriciteit in perspectief en is geen advies over het aantal panelen.</Bron>
    <p>Wanneer je bijvoorbeeld tien zonnepanelen van 435 wattpiek laat installeren, wek je op jaarbasis ongeveer evenveel elektriciteit op als een gemiddeld gezin van vier personen verbruikt. Woon je daarentegen met twee personen in een woning, dan heb je mogelijk minder zonnepanelen nodig.</p>
    <p>Toch kan jouw stroomverbruik behoorlijk afwijken van deze gemiddelden. Misschien verwarm je jouw woning met een <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>warmtepomp</Link> of laad je regelmatig een elektrische auto op. Kijk daarom vooral naar je eigen jaarlijkse stroomverbruik en houd rekening met eventuele plannen om je woning verder te verduurzamen.</p>

    <ArtikelH2 id="welke-zonnepanelen">Welke zonnepanelen leveren de meeste elektriciteit op?</ArtikelH2>
    <p>Niet ieder zonnepaneel heeft hetzelfde vermogen. Misschien krijg je van de ene installateur een offerte voor zonnepanelen van 420 wattpiek, terwijl een andere installateur zonnepanelen van 465 wattpiek aanbiedt. Hoewel beide installateurs hetzelfde aantal zonnepanelen adviseren, zit er onder dezelfde omstandigheden wel degelijk verschil in hoeveel elektriciteit je hiermee kunt opwekken.</p>
    <p>Bij Gijs plaatsen we verschillende soorten zonnepanelen. Om je een idee te geven van wat het verschil in vermogen betekent voor de jaarlijkse opbrengst, hebben we hieronder verschillende situaties naast elkaar gezet.</p>
    <OpbrengstTabel />
    <Bron>Jaaropbrengst in kWh. Eigen berekening op basis van de referentieopbrengst van <ExterneLink href={MC_OPBRENGST_URL}>Milieu Centraal</ExterneLink>: aantal panelen × vermogen per paneel × (3.800 / 4.350), afgerond op tientallen. Voor alle installaties zijn dezelfde omstandigheden aangehouden. De daadwerkelijke opbrengst kan hiervan afwijken.</Bron>
    <p>Wanneer je weinig ruimte op je dak hebt, kan een zonnepaneel met een hoger vermogen interessant zijn. Je kunt dan mogelijk meer elektriciteit opwekken zonder extra zonnepanelen te plaatsen. Heb je daarentegen voldoende ruimte op je dak, dan kan een groter aantal zonnepanelen met een lager vermogen financieel interessanter zijn.</p>
    <p>Het is daarom belangrijk om bij het vergelijken van offertes niet alleen naar het aantal zonnepanelen of het vermogen per paneel te kijken, maar ook naar de totale aanschafkosten, het geïnstalleerde vermogen en de verwachte opbrengst.</p>

    <ArtikelH2 id="ligging-dak">Hoeveel invloed heeft de ligging van jouw dak?</ArtikelH2>
    <p>Misschien heb je een rijtjeshuis waarvan de voorkant op het oosten ligt en de achterkant op het westen. Hoewel je waarschijnlijk hebt gehoord dat zonnepanelen op het zuiden de meeste elektriciteit opwekken, betekent dit niet meteen dat jouw dak minder interessant is. Naast hoeveel elektriciteit je gedurende het jaar opwekt, wordt het namelijk steeds belangrijker op welke momenten je deze elektriciteit kunt gebruiken.</p>
    <p>Volgens Milieu Centraal hebben zowel de richting als de hellingshoek van je dak invloed op de opbrengst van zonnepanelen. In onderstaande tabel zie je hoeveel elektriciteit zonnepanelen naar verhouding kunnen opwekken bij verschillende dakrichtingen en hellingshoeken.</p>
    <DakHeatmap />
    <Bron>Bron: <ExterneLink href={MC_DAK_URL}>Milieu Centraal, Hoe geschikt is jouw dak?</ExterneLink> Een opbrengst van 100 procent staat voor de gunstigste ligging binnen deze vergelijking. De opbrengst in kWh is een eigen berekening.</Bron>
    <p>Stel dat zonnepanelen op een dak op het zuiden met een hellingshoek van 30 graden jaarlijks 3.800 kWh zouden opwekken. Op een vergelijkbaar dak op het oosten of westen zou dezelfde installatie volgens deze verhouding ongeveer 3.040 kWh opwekken. Hoewel je in dat geval minder elektriciteit opwekt, hoeft dit financieel niet automatisch een minder interessante keuze te zijn.</p>
    <p>Wanneer je een deel van je zonnepanelen op het oosten en een deel op het westen laat plaatsen, wordt de opwekking namelijk beter over de dag verspreid. De zonnepanelen op het oosten wekken in de ochtend relatief veel elektriciteit op, terwijl de zonnepanelen op het westen dit later op de dag doen. Misschien sluit deze verdeling wel beter aan op de momenten waarop jij thuis bent en elektriciteit gebruikt.</p>
    <ZuidOostWestGrafiek />
    <Bron>Schematische weergave, geen gemeten productiegegevens. Beide installaties hebben hetzelfde totale wattpiekvermogen. De dagopbrengst van oost-west is op 80% van zuid gezet, in lijn met de verhouding van Milieu Centraal bij 30°.</Bron>

    <ArtikelH2 id="schaduw">Wat als er schaduw op je zonnepanelen valt?</ArtikelH2>
    <p>Misschien ligt jouw dak gunstig op het zuiden, maar staat er een grote boom naast je woning of heb je een dakkapel die gedurende een deel van de dag schaduw veroorzaakt. Hoewel de ligging van je dak dan in eerste instantie gunstig lijkt, kunnen je zonnepanelen uiteindelijk minder elektriciteit opwekken dan verwacht.</p>
    <p>Hoeveel elektriciteit je hierdoor misloopt, hangt onder andere af van hoelang de schaduw op je zonnepanelen valt, hoeveel panelen er in de schaduw liggen en hoe de installatie is opgebouwd. Bij bepaalde systemen kan schaduw op één zonnepaneel namelijk ook invloed hebben op de opbrengst van andere zonnepanelen.</p>
    <p>Stel dat jouw installatie zonder schaduw jaarlijks 3.800 kWh zou opwekken. Dan ziet het verschil bij verschillende percentages opbrengstverlies er als volgt uit.</p>
    <SchaduwGrafiek />
    <Bron>Illustratieve rekenscenario&apos;s: resterende opbrengst = opbrengst zonder schaduw × (1 − verliespercentage). Het daadwerkelijke opbrengstverlies moet per dak worden beoordeeld.</Bron>
    <p>Gelukkig betekent dit niet meteen dat jouw dak ongeschikt is voor zonnepanelen. Misschien kunnen de zonnepanelen iets verder van de dakkapel worden geplaatst of is een installatie met <Link href="/kennis/verschil-omvormer-en-micro-omvormers" className={TEKSTLINK}>micro-omvormers of power optimizers</Link> interessant. Hiermee kan de invloed van een beschaduwd paneel op andere zonnepanelen worden beperkt. De schaduw zelf verdwijnt natuurlijk niet.</p>
    <p>Bij Gijs kijken we daarom ook naar de indeling van je dak. Het kan bijvoorbeeld financieel verstandiger zijn om minder zonnepanelen op een gunstig gedeelte van jouw dak te plaatsen dan zoveel mogelijk zonnepanelen te installeren op plekken waar ze weinig elektriciteit opwekken.</p>

    <ArtikelH2 id="winter">Leveren zonnepanelen in de winter ook elektriciteit op?</ArtikelH2>
    <p>Hoewel zonnepanelen in de zomer doorgaans meer elektriciteit opwekken, betekent dit niet dat ze in de winter niets doen. Zonnepanelen hebben namelijk licht nodig om elektriciteit op te wekken en kunnen dit ook op <Link href="/kennis/zonnepanelen-bij-bewolkt-weer" className={TEKSTLINK}>bewolkte dagen</Link>. Wel zijn de dagen in de winter korter en staat de zon lager, waardoor de opbrengst doorgaans lager ligt.</p>
    <p>Daarnaast is natuurlijk niet ieder jaar hetzelfde. Misschien heb je het ene jaar een zonnig voorjaar, terwijl je het andere jaar juist veel bewolking hebt. Hoewel er niets aan jouw zonnepanelen is veranderd, kan de jaarlijkse opbrengst hierdoor verschillen.</p>
    <WeerGrafiek />
    <Bron>Illustratieve afwijkingen om te laten zien wat een hogere of lagere opbrengst betekent. Dit zijn geen historische weerdata en geen voorspelde bandbreedte.</Bron>
    <p>Wanneer je verschillende offertes met elkaar vergelijkt, is het daarom belangrijk om te weten dat de verwachte jaaropbrengst een berekening is en geen gegarandeerde hoeveelheid elektriciteit. Hoeveel je daadwerkelijk opwekt, weet je pas achteraf.</p>
    <p>Lees ook: <Link href="/kennis/zonnepanelen-vallen-uit-als-de-zon-schijnt" className={TEKSTLINK}>Waarom vallen zonnepanelen uit als de zon schijnt?</Link></p>

    <ArtikelH2 id="hoeveel-nodig">Hoeveel zonnepanelen heb je eigenlijk nodig?</ArtikelH2>
    <p>Wanneer je puur kijkt naar hoeveel elektriciteit jouw huishouden jaarlijks verbruikt en hoeveel elektriciteit een zonnepaneel opwekt, kun je een eerste inschatting maken van hoeveel zonnepanelen je nodig hebt. Uitgaande van een gemiddelde opbrengst van 380 kWh per paneel van 435 wattpiek, ziet dit er als volgt uit.</p>
    <Tabel
      bijschrift="Aantal panelen van 435 Wp om het gemiddelde jaarverbruik per huishouden op te wekken"
      kop={["Huishouden", "Gemiddeld jaarverbruik", "Aantal panelen om jaarverbruik op te wekken"]}
      rechts={[1, 2]}
      minBreedte={520}
      breedtes={["34%", "28%", "38%"]}
      rijen={VERBRUIK_HUISHOUDENS.map(h => [h.label, `${getal(h.kwh)} kWh`, String(panelenVoorJaarverbruik(h.kwh, PER_PANEEL_435))])}
    />
    <Bron>Eigen berekening op basis van Milieu Centraal en Nibud (2025), waarbij het aantal zonnepanelen naar boven is afgerond. Dit is een rekenvoorbeeld, geen advies.</Bron>
    <p><strong>Toch zouden we bij Gijs niet uitsluitend op basis van deze tabel adviseren hoeveel zonnepanelen je nodig hebt.</strong>Misschien verbruik je jaarlijks 3.600 kWh aan elektriciteit, maar ben je overdag nauwelijks thuis. Wanneer jouw zonnepanelen volop elektriciteit opwekken, lever je dan een groot deel terug aan het openbare elektriciteitsnet. Zodra je &apos;s avonds thuiskomt en gaat koken, moet je weer elektriciteit inkopen.</p>
    <p>Vanaf 1 januari 2027, wanneer de <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>salderingsregeling stopt</Link>, kun je deze teruggeleverde en ingekochte elektriciteit niet meer tegen elkaar wegstrepen. Het wordt daarom steeds belangrijker om het aantal zonnepanelen af te stemmen op de <Link href="/kennis/slimme-apparaten-na-salderen" className={TEKSTLINK}>momenten waarop je elektriciteit gebruikt</Link>, in plaats van alleen op hoeveel elektriciteit je jaarlijks verbruikt.</p>
    <ZonnepanelenRekenhulp artikel={slug} />
    <Bron>Indicatieve berekening, geen persoonlijk advies. Opbrengst = aantal panelen × vermogen per paneel × (3.800 / 4.350) × dakfactor × schaduwfactor × weerfactor. Dakfactoren: Milieu Centraal. Het percentage direct eigen verbruik is een aanname.</Bron>
    <ArtikelCtaTussen
      slug={slug}
      titel="Wil jij weten wat jouw eigen dak per jaar oplevert?"
      regel="Deze berekening geeft je een eerste indicatie. Tijdens een gratis en vrijblijvende energiescan kijkt Gijs ook naar jouw dak, elektrische aansluiting, energieverbruik en toekomstplannen. Zo weet je welke investering daadwerkelijk bij jouw situatie past."
      knopTekst="Ik wil mijn woning verduurzamen"
    />

    <ArtikelH2 id="financieel-voordeel">Leveren meer zonnepanelen ook meer financieel voordeel op?</ArtikelH2>
    <p>Stel dat je jaarlijks 3.600 kWh aan elektriciteit verbruikt. Je twijfelt tussen zes, acht of tien zonnepanelen. Hoewel je met tien zonnepanelen natuurlijk meer elektriciteit opwekt, betekent dit niet dat je met tien zonnepanelen naar verhouding ook meer bespaart op je energierekening.</p>
    <p>Hoeveel je daadwerkelijk bespaart, hangt vooral af van hoeveel van deze elektriciteit je zelf gebruikt, wat je betaalt voor elektriciteit en welke vergoeding je krijgt voor teruglevering. Misschien kun je met acht zonnepanelen een relatief groot deel van de opgewekte elektriciteit direct gebruiken, terwijl de extra elektriciteit van een negende of tiende zonnepaneel voornamelijk wordt teruggeleverd.</p>
    <p>Andersom kan het interessant zijn om bij de aanschaf alvast rekening te houden met toekomstige verduurzaming. Wil je over een aantal jaar overstappen op een <Link href="/kennis/hybride-of-volledig-elektrische-warmtepomp" className={TEKSTLINK}>warmtepomp</Link> of elektrisch gaan rijden? Dan neemt jouw elektriciteitsverbruik mogelijk toe en kan een grotere installatie beter aansluiten op jouw toekomstige situatie.</p>
    <p>Meer weten over de financiële voordelen? Lees dan ook ons artikel over <Link href="/kennis/zonnepanelen-rendabel-zonder-salderen" className={TEKSTLINK}>het rendement van zonnepanelen zonder salderingsregeling</Link>.</p>

    <ArtikelH2 id="offertes-vergelijken">Waar moet je op letten bij het vergelijken van offertes?</ArtikelH2>
    <p>Wanneer je verschillende offertes hebt aangevraagd, kan het lastig zijn om te beoordelen waarom de ene installatie duurder is dan de andere. Misschien adviseert de ene installateur acht zonnepanelen met een hoger vermogen, terwijl de andere installateur tien zonnepanelen met een lager vermogen adviseert. Ook kunnen de omvormer, de manier waarop de zonnepanelen worden aangesloten en de werkzaamheden die bij de installatie zijn inbegrepen verschillen.</p>
    <Tabel
      bijschrift="Waar je op let bij het vergelijken van offertes voor zonnepanelen"
      kop={["Waar kijk je naar?", "Waarom is dit belangrijk?"]}
      minBreedte={480}
      rijen={[
        [<strong key="a">Aantal zonnepanelen</strong>, "Past het aantal bij je huidige en toekomstige stroomverbruik?"],
        [<strong key="b">Vermogen per paneel</strong>, "Hoeveel vermogen kun je op de beschikbare dakruimte installeren?"],
        [<strong key="c">Verwachte jaaropbrengst</strong>, "Is er rekening gehouden met dakrichting, helling en schaduw?"],
        [<strong key="d">Type omvormer</strong>, "Past deze bij de indeling en omstandigheden van jouw dak?"],
        [<strong key="e">Totale aanschafkosten</strong>, "Zijn alle benodigde werkzaamheden inbegrepen?"],
        [<strong key="f">Garanties</strong>, "Wat valt onder de garantie en wie helpt je bij problemen?"],
        [<strong key="g">Toekomstige verduurzaming</strong>, "Is er rekening gehouden met bijvoorbeeld een warmtepomp?"],
      ]}
    />
    <p>De goedkoopste offerte hoeft dus niet automatisch de beste keuze te zijn. Andersom hoef je ook niet altijd te kiezen voor de duurste zonnepanelen of het hoogste vermogen. Het gaat er vooral om dat je begrijpt waarom een bepaalde installatie voor jouw woning wordt geadviseerd en wat deze jou uiteindelijk oplevert.</p>

    <ArtikelH2 id="hoe-helpt-gijs">Hoe helpt Gijs jou bij het kiezen van zonnepanelen?</ArtikelH2>
    <p>Misschien weet je inmiddels hoeveel elektriciteit zonnepanelen kunnen opwekken, maar twijfel je nog steeds over welke installatie bij jouw woning past. Je hoeft natuurlijk niet zelf uit te zoeken welke omvormer je nodig hebt, hoeveel invloed de schaduw van je dakkapel heeft of <Link href="/kennis/warmtepomp-op-zonnepanelen" className={TEKSTLINK}>hoeveel zonnepanelen verstandig zijn wanneer je later een warmtepomp wilt laten installeren</Link>.</p>
    <p>Tijdens een gratis en vrijblijvende energiescan komt een adviseur van Gijs bij je thuis. Samen kijken we naar jouw huidige energieverbruik, de mogelijkheden van je dak en je wensen om de woning verder te verduurzamen. Daarbij kijken we ook naar de dakconstructie, de meterkast, de bekabeling en de mogelijkheden voor het plaatsen van een omvormer.</p>
    <p>Op basis van jouw situatie adviseren we welke installatie bij je past. Misschien zijn zonnepanelen op beide kanten van je dak interessant of kun je met minder zonnepanelen al een groot deel van je jaarlijkse stroomverbruik opwekken. Misschien zijn er op dit moment juist andere <Link href="/maatregelen" className={TEKSTLINK}>verduurzamingsmaatregelen</Link> waarmee je meer kunt besparen.</p>
    <p>Bij Gijs stopt het bovendien niet bij het geven van advies. Wanneer je besluit om je woning te verduurzamen, verzorgen we ook de uitvoering. Zo hoef je niet zelf op zoek naar verschillende partijen voor het verduurzamen van jouw woning.</p>
    <p>Benieuwd met welke zonnepanelen Gijs werkt? Bekijk dan onze pagina over <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link>.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Welke zonnepanelen passen bij jouw woning?"
      regel="Wil je zonnepanelen laten installeren, maar weet je nog niet hoeveel je er nodig hebt of welke installatie jou het meeste voordeel oplevert? Tijdens een gratis en vrijblijvende energiescan kijken we samen naar jouw dak, energieverbruik en toekomstplannen. Zo weet je niet alleen hoeveel elektriciteit je kunt opwekken, maar ook welke investering bij jouw woning past. Van persoonlijk advies tot de uiteindelijke installatie."
      knopTekst="Ik wil mijn woning verduurzamen"
    />
  </>;
}
