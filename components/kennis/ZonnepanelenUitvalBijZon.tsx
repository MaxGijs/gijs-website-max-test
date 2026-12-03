import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Bron, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { NetspanningIllustratie, OpbrengstUitvalGrafiek } from "@/components/kennis/ZonnepaneelUitvalVisuals";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";

const FAQ: FAQItem[] = [
  { question: "Gaan mijn zonnepanelen vanzelf weer aan?", answer: "Normaal gesproken start je omvormer automatisch opnieuw op zodra de netspanning voldoende is gedaald. Blijft je omvormer uitgeschakeld, neem dan contact op met je installateur." },
  { question: "Kan een andere omvormer voorkomen dat mijn zonnepanelen uitvallen?", answer: "Niet altijd. Ook een nieuwe omvormer beschikt over een verplichte spanningsbeveiliging. Laat daarom eerst onderzoeken waar het probleem ontstaat voordat je investeert in een nieuwe omvormer." },
  { question: "Werken mijn zonnepanelen tijdens een stroomstoring?", answer: "Bij een gewone zonnepaneleninstallatie schakelt de omvormer zichzelf uit wanneer de stroom op het openbare elektriciteitsnet wegvalt. Wil je tijdens een stroomstoring gebruik kunnen maken van je zonnepanelen, dan heb je een installatie nodig die specifiek geschikt is voor noodstroomvoorziening." },
];

export function ZonnepanelenUitvalInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Het is een zonnige dag en je zonnepanelen zouden volop elektriciteit moeten opwekken. Toch zie je in de app dat de
      opbrengst ineens is weggevallen. Je hebt zonnepanelen geïnstalleerd om op deze momenten zoveel mogelijk stroom op te
      wekken. Gelukkig betekent dit niet meteen dat je zonnepanelen kapot zijn. Maar waarom vallen ze juist uit wanneer de
      zon schijnt, hoeveel opbrengst loop je mis en wat kun je eraan doen?
    </p>
  );
}

export function ZonnepanelenUitvalBijZon({ slug }: { slug: string }) {
  return <>
    <ArtikelH2 id="omvormer-schakelt-uit">Waarom schakelt je omvormer zichzelf uit?</ArtikelH2>
    <p>Wanneer je panelen elektriciteit opwekken, zorgt een omvormer ervoor dat je deze stroom in huis kunt gebruiken. Wekken de zonnepanelen meer op dan je op dat moment nodig hebt? Dan lever je het overschot terug aan het openbare elektriciteitsnet, tenzij je dit bijvoorbeeld kunt opslaan in een <Link href="/maatregelen/thuisbatterij" className={TEKSTLINK}>thuisbatterij</Link>. Op een zonnige dag gebeurt dit niet alleen bij jou, maar ook bij andere woningen in jouw straat. Wanneer veel huishoudens tegelijkertijd elektriciteit terugleveren en relatief weinig gebruiken, kan de spanning op het lokale elektriciteitsnet oplopen.</p>
    <p>Je kunt dit vergelijken met de druk in een waterleiding. Wanneer de druk te hoog wordt, kunnen er problemen ontstaan. Hoewel elektriciteit technisch natuurlijk anders werkt, moet ook de netspanning binnen bepaalde grenzen blijven. In Nederland is de nominale netspanning 230 volt, waarbij 253 volt de bovengrens is. Om schade aan elektrische apparatuur en onveilige situaties te voorkomen, beschikt je omvormer daarom over een spanningsbeveiliging. Wordt de spanning te hoog, dan onderbreekt de omvormer de productie. Zodra de spanning voldoende is gedaald, start de omvormer doorgaans automatisch opnieuw op.</p>
    <p>Het vervelende is dat je hierdoor tijdelijk geen gebruik kunt maken van je eigen zonnestroom. Je koopt mogelijk zelfs elektriciteit in bij je energieleverancier, terwijl de zon volop schijnt.</p>
    <NetspanningIllustratie />
    <Bron>Conceptillustratie: meerdere woningen leveren tegelijk stroom terug aan hetzelfde lokale elektriciteitsnet.</Bron>

    <ArtikelH2 id="waarom-jij-en-niet-de-buren">Waarom jouw zonnepanelen en niet die van de buren?</ArtikelH2>
    <p>Misschien valt het je op dat jouw zonnepanelen regelmatig uitvallen, terwijl de buurman nergens last van heeft. Dat betekent niet automatisch dat jouw zonnepanelen minder goed zijn. De spanning die je omvormer meet, wordt namelijk niet alleen beïnvloed door het elektriciteitsnet in de straat, maar ook door de elektrische installatie in je eigen woning.</p>
    <p>Wanneer je omvormer elektriciteit teruglevert, kan de spanning bij de omvormer hoger zijn dan bij de aansluiting in je meterkast. Onder andere de lengte en dikte van de kabel tussen deze twee punten spelen hierbij een rol. Daarnaast kunnen woningen en omvormers op verschillende fasen van het elektriciteitsnet zijn aangesloten. Je kunt deze fasen zien als afzonderlijke aansluitroutes voor elektriciteit. Wanneer op de ene fase meer elektriciteit wordt teruggeleverd dan op de andere, kunnen er verschillen in spanning ontstaan.</p>
    <p>Het is daarom belangrijk om eerst te onderzoeken waar het probleem ontstaat. Misschien kan een installateur het binnen je eigen woning oplossen en hoef je helemaal niet te wachten totdat de netbeheerder het elektriciteitsnet in jouw straat heeft aangepast.</p>

    <ArtikelH2 id="hoe-weet-je-waarom">Hoe weet je waarom je zonnepanelen uitvallen?</ArtikelH2>
    <p>Via de monitoringapp van je zonnepanelen kun je vaak zien hoeveel elektriciteit je gedurende de dag opwekt. Op een onbewolkte dag zal deze opbrengst doorgaans in de ochtend geleidelijk toenemen, rond het midden van de dag een hoogtepunt bereiken en richting de avond weer afnemen. Dit hangt natuurlijk ook af van de ligging van je zonnepanelen. Zie je dat de opbrengst plotseling naar nul zakt en vervolgens weer stijgt? Dan kan een te hoge netspanning de oorzaak zijn.</p>
    <OpbrengstUitvalGrafiek />
    <Bron>Illustratief voorbeeld, geen daadwerkelijk gemeten opbrengstgegevens.</Bron>
    <p>Toch betekent een onderbreking in de grafiek niet altijd dat de zonnepanelen zijn uitgevallen. Wanneer de verbinding tussen je omvormer en de app wegvalt, kan je installatie bijvoorbeeld nog steeds elektriciteit produceren. Ook kunnen sommige omvormers bewust stoppen met terugleveren als de stroomprijs negatief is en je dit zo hebt ingesteld.</p>
    <Tabel
      bijschrift="Wat je merkt, de mogelijke oorzaak en wat je kunt doen"
      kop={["Wat merk je?", "Mogelijke oorzaak", "Wat kun je doen?"]}
      minBreedte={560}
      rijen={[
        ["Opbrengst valt regelmatig weg op zonnige middagen", "Te hoge netspanning", "Controleer de foutmelding"],
        ["Er verschijnen geen nieuwe gegevens in de app", "Verbindingsprobleem", "Controleer de communicatiestatus"],
        ["Productie stopt bij negatieve stroomprijzen", "Ingestelde terugleverbeperking", "Controleer de instellingen van je energiebeheer"],
        ["Omvormer blijft een foutmelding geven", "Technische storing", "Neem contact op met je installateur"],
        ["Opbrengst wisselt gedurende de dag", "Bewolking of schaduw", "Vergelijk de opbrengst met de weersomstandigheden"],
      ]}
    />
    <p>Voordat je ervan uitgaat dat de netspanning te hoog is, is het dus verstandig om te kijken welke melding je omvormer geeft. Maak eventueel een screenshot van de grafiek en de foutmelding, zodat een installateur makkelijker kan achterhalen waar het probleem vandaan komt.</p>

    <ArtikelH2 id="hoeveel-loop-je-mis">Hoeveel elektriciteit loop je mis als je zonnepanelen uitvallen?</ArtikelH2>
    <p>Het maakt nogal een verschil of je zonnepanelen vroeg in de ochtend een kwartier uitvallen of midden op een zonnige middag twee uur lang geen elektriciteit opwekken. Juist op de momenten waarop je zonnepanelen veel kunnen opwekken, loop je bij uitval de meeste elektriciteit mis.</p>
    <p>Stel dat jouw zonnepanelen op een zonnige middag een vermogen van 3.000 watt leveren. Valt je omvormer op dat moment een half uur uit, dan loop je in dit voorbeeld 1,5 kilowattuur (kWh) aan elektriciteit mis. Dit is dezelfde eenheid waarin je energieleverancier jouw stroomverbruik berekent.</p>
    <Tabel
      bijschrift="Gemiste elektriciteit bij uitval, rekenvoorbeeld met een constant vermogen van 3.000 watt"
      kop={["Hoelang vallen je zonnepanelen uit?", "Hoeveel elektriciteit loop je mis?"]}
      rechts={[1]}
      rijen={[
        ["15 minuten", "0,75 kWh"],
        ["30 minuten", "1,5 kWh"],
        ["1 uur", "3 kWh"],
        ["2 uur", "6 kWh"],
        ["3 uur", "9 kWh"],
      ]}
    />
    <Bron>Rekenvoorbeeld op basis van een constant vermogen van 3.000 watt. De daadwerkelijke gemiste opbrengst hangt af van je installatie en de hoeveelheid zonlicht.</Bron>
    <p>Hoeveel geld je hierdoor misloopt, hangt af van wat je anders met deze elektriciteit had gedaan. Had je de stroom direct kunnen gebruiken om bijvoorbeeld je wasmachine te laten draaien? Dan moet je deze elektriciteit mogelijk alsnog inkopen. Had je de stroom anders teruggeleverd, dan loop je de eventuele terugleververgoeding mis. Zeker nu de <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>salderingsregeling op 1 januari 2027 stopt</Link>, wordt het verschil tussen zelf gebruiken en terugleveren financieel belangrijker.</p>

    <ArtikelH2 id="zelf-voorkomen">Kun je zelf voorkomen dat je zonnepanelen uitvallen?</ArtikelH2>
    <p>Hoewel je zelf weinig invloed hebt op de spanning van het elektriciteitsnet in jouw straat, heb je wel invloed op hoeveel elektriciteit je teruglevert. Stel dat jouw zonnepanelen op een zonnige middag volop elektriciteit opwekken, terwijl jij pas &apos;s avonds de vaatwasser en wasmachine aanzet. Overdag lever je dan elektriciteit terug, terwijl je &apos;s avonds weer elektriciteit moet inkopen. Door deze <Link href="/kennis/slimme-apparaten-na-salderen" className={TEKSTLINK}>apparaten overdag te gebruiken</Link>, hoeft er minder elektriciteit terug naar het openbare net. Hiermee kun je de kans op uitval soms verkleinen en tegelijkertijd besparen op je energierekening.</p>
    <p>Heb je naast zonnepanelen ook een warmtepomp of een laadpaal? Dan wil je natuurlijk niet de hele dag in de gaten houden wanneer je zonnepanelen veel elektriciteit opwekken. Een energiemanagementsysteem (EMS) kan je hierbij helpen door verschillende installaties in huis slim met elkaar te laten samenwerken. Meer hierover lees je in ons artikel <Link href="/kennis/energiemanagementsysteem-ems" className={TEKSTLINK}>Wat is een EMS en wanneer heb je het thuis nodig?</Link></p>
    <p>Misschien denk je er ook aan om een <Link href="/kennis/thuisbatterij-of-stekkerbatterij" className={TEKSTLINK}>thuisbatterij</Link> aan te schaffen, zodat je het overschot kunt opslaan in plaats van terugleveren. Hoewel dit in sommige situaties kan helpen, kan een volle thuisbatterij natuurlijk geen extra elektriciteit meer opslaan. Daarnaast moet de batterij technisch geschikt zijn voor jouw installatie en op het juiste moment kunnen laden. Zowel een EMS als een thuisbatterij biedt dus geen garantie dat je zonnepanelen niet meer uitvallen. Het zou zonde zijn om hierin te investeren en er vervolgens achter te komen dat het probleem ergens anders ligt.</p>

    <ArtikelH2 id="installateur-of-netbeheerder">Wanneer moet je een installateur of netbeheerder inschakelen?</ArtikelH2>
    <p>Blijven je zonnepanelen regelmatig uitvallen? Dan is het verstandig om eerst een installateur te laten kijken naar de aansluiting van je zonnepanelen. Zoals eerder benoemd, kan het probleem namelijk ook binnen je eigen woning ontstaan. Misschien is de kabel tussen je omvormer en meterkast niet geschikt of is de omvormer aangesloten op een fase waarop de spanning regelmatig te hoog wordt. Een technische aanpassing binnen je woning kan in dat geval mogelijk al voldoende zijn.</p>
    <p>Blijkt dat jouw installatie goed is aangesloten, maar de spanning op het openbare elektriciteitsnet te hoog wordt? Dan is het aan de netbeheerder om dit verder te onderzoeken. Pas in ieder geval nooit zelf de spanningsbeveiliging van je omvormer aan. Hoewel je zonnepanelen hierdoor mogelijk langer zouden blijven produceren, zit deze beveiliging er natuurlijk niet voor niets.</p>

    <ArtikelCtaTussen slug={slug} titel="Wil je weten hoe je meer uit je zonnepanelen haalt?" />

    <ArtikelH2 id="meer-uit-bestaande-zonnepanelen">Hoe kun je meer uit je bestaande zonnepanelen halen?</ArtikelH2>
    <p>Misschien heb je een aantal jaar geleden zonnepanelen laten installeren, maar verwarm je jouw woning nog volledig met gas. Overdag lever je regelmatig elektriciteit terug, terwijl je tegelijkertijd gas verbruikt om je woning te verwarmen of warm water te maken. Door verder te kijken dan alleen je zonnepanelen, kun je mogelijk meer voordeel halen uit de elektriciteit die je al opwekt.</p>
    <p>Bij Gijs kijken we daarom naar jouw woning als geheel. Tijdens een energiescan kijken we welke verduurzamingsmaatregelen interessant zijn voor jouw woning en hoe deze kunnen aansluiten op de installaties die je al hebt. Misschien is een <Link href="/kennis/warmtepomp-op-zonnepanelen" className={TEKSTLINK}>warmtepomp op je eigen zonnestroom</Link> interessant, kun je met slimme aansturing meer van je eigen elektriciteit gebruiken of valt er juist meer te besparen door eerst je <Link href="/maatregelen" className={TEKSTLINK}>woning te isoleren</Link>.</p>
    <p>Dat betekent natuurlijk niet dat je direct een nieuwe installatie nodig hebt. Ligt de oorzaak van de uitval bij het openbare elektriciteitsnet, dan moet je netbeheerder dit onderzoeken. We kijken vooral naar waar jij als woningeigenaar zelf invloed op hebt en welke investeringen daadwerkelijk iets opleveren.</p>

    <ArtikelH2 id="nog-verstandig">Is het nog wel verstandig om zonnepanelen te kopen?</ArtikelH2>
    <p>Dat zonnepanelen op zonnige dagen kunnen uitvallen, betekent niet meteen dat ze geen interessante investering meer zijn. Er zit namelijk een groot verschil tussen zonnepanelen die af en toe een kwartier uitvallen en zonnepanelen die iedere zonnige middag een aantal uur geen elektriciteit opwekken.</p>
    <p>Wanneer je <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> overweegt, is het daarom belangrijk om niet alleen te kijken naar hoeveel panelen er op je dak passen, maar vooral naar <Link href="/kennis/hoeveel-stroom-leveren-zonnepanelen-op" className={TEKSTLINK}>hoeveel elektriciteit je nodig hebt</Link> en wanneer je deze gebruikt. Misschien wil je over een aantal jaar overstappen op een <Link href="/kennis/hybride-of-volledig-elektrische-warmtepomp" className={TEKSTLINK}>warmtepomp</Link> of elektrisch gaan rijden. Dan verandert je elektriciteitsverbruik en kan het verstandig zijn om hier bij de aanschaf van zonnepanelen al rekening mee te houden.</p>
    <p>Bij Gijs kijken we daarom niet alleen naar de mogelijkheden van jouw dak, maar ook naar je huidige en toekomstige energieverbruik en de elektrische aansluiting van je woning. Hoewel we niet kunnen garanderen dat er in jouw straat nooit spanningsproblemen ontstaan, kunnen we bij de aanleg wel rekening houden met de technische situatie van jouw woning.</p>
    <p>Wil je weten of zonnepanelen financieel nog wel interessant zijn? Lees dan ook ons artikel over <Link href="/kennis/zonnepanelen-rendabel-zonder-salderen" className={TEKSTLINK}>het rendement van zonnepanelen zonder salderingsregeling</Link>.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Meer uit jouw zonnepanelen halen?"
      regel="Heb je al zonnepanelen of denk je erover na om deze te laten installeren? Tijdens een gratis en vrijblijvende energiescan kijken we samen naar de mogelijkheden van jouw woning. Zo weet je welke verduurzamingsmaatregelen bij elkaar passen en hoe je zoveel mogelijk voordeel kunt halen uit je eigen opgewekte elektriciteit. Van persoonlijk advies tot de uiteindelijke installatie."
      knopTekst="Ik wil mijn woning verduurzamen"
    />
  </>;
}
