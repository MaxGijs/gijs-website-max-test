import Link from "next/link";
import type { ReactNode } from "react";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, ArtikelH3, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { BatterijWatertanks } from "@/components/kennis/BatterijWatertanks";
import { BatterijKeuzes, EnergiestroomGrafiek } from "@/components/kennis/BatterijGrafieken";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";

// Bronnen zoals opgegeven in de publicatieklare versie (gecontroleerd op 1 december 2026).
const B = {
  salderen: "https://www.rijksoverheid.nl/themas/klimaat-milieu-en-natuur/energie-thuis/salderingsregeling",
  mcVerbruik: "https://www.milieucentraal.nl/energie-besparen/inzicht-in-je-energierekening/gemiddeld-energieverbruik/",
  cbs: "https://www.cbs.nl/nl-nl/cijfers/detail/85592NED",
  mcThuisbatterij: "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/thuisbatterij-zonne-energie-opslaan/",
  brandweer: "https://www.brandweer.nl/onderwerpen/plug-and-play-thuisbatterij/",
  veh: "https://www.eigenhuis.nl/verduurzamen/energie-opslaan/thuisbatterij-met-stekker",
  rvo: "https://www.rvo.nl/onderwerpen/netcongestie/registreer-uw-batterijsysteem",
  dsmr: "https://www.netbeheernederland.nl/sites/default/files/2024-02/dsmr_v4.2.3_final_main.pdf",
  ceDelft: "https://cedelft.eu/wp-content/uploads/sites/2/2026/02/CE_Delft_240329_Proefopstellingen_thuisbatterijen_Vereniging_Eigen_Huis_Def.pdf",
  belastingdienst: "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/thuisbatterij-btw",
  homewizard: "https://www.homewizard.com/nl/shop/plug-in-battery/",
  marstek: "https://www.marstek.nl/product/marstek-venus-e-3-0-plug-charge-thuisbatterij-5-12-kwh-incl-p1-meter/",
  sessy: "https://www.sessy.nl/prijsinformatie/",
  zonneplan: "https://www.zonneplan.nl/thuisbatterij/prijs",
};

const FAQ: FAQItem[] = [
  { question: "Heb ik zonnepanelen nodig?", answer: "Nee. Met geschikte apparatuur en een dynamisch contract kun je ook goedkope netstroom opslaan. Rendement is niet gegarandeerd." },
  { question: "Mag ik meerdere stekkerbatterijen aansluiten?", answer: "De Brandweer adviseert maximaal één per groep. Laat meerdere batterijen of hogere vermogens professioneel beoordelen." },
  { question: "Kan mijn warmtepomp op een stekkerbatterij draaien?", answer: "De batterij kan bij een werkend net bijdragen aan de stroomvraag. Volledige voeding hangt af van het actuele vermogen; bij uitval is geschikte back-up nodig." },
  { question: "Hoe lang gaat een batterij mee?", answer: "Dat verschilt per model, temperatuur en gebruik. Vergelijk garantie, cycli, resterende capaciteit en omvormergarantie." },
];

function Lijst({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-4 mt-0 list-disc space-y-2 pl-5 marker:text-[var(--accent-700)]">
      {items.map((item, i) => <li key={i} className="pl-1">{item}</li>)}
    </ul>
  );
}

export function ThuisbatterijOfStekkerbatterijInleiding({ className }: { className?: string }) {
  return <>
    <p className={className}>
      Een batterij kan meer van je eigen zonnestroom naar de avond verschuiven. Maar een lagere energierekening betekent nog niet automatisch dat de investering financieel verstandig is. Daarom vergelijken we drie serieuze opties: een stekkerbatterij, een vaste thuisbatterij en geen batterij.
    </p>
  </>;
}

export function ThuisbatterijOfStekkerbatterij({ slug }: { slug: string }) {
  return <>
    <ArtikelH2 id="waarom-stroom-bewaren">Waarom zou je stroom bewaren?</ArtikelH2>
    <p>Stel dat de zon schijnt terwijl jij thuis aan het werk bent. Je <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> maken elektriciteit. Je laptop en koelkast gebruiken een deel meteen. Maken de panelen meer stroom dan je op dat moment nodig hebt? Dan gaat het overschot naar het openbare elektriciteitsnet. Dat noemen we terugleveren. Zodra de zon ondergaat, koop je weer stroom bij je energieleverancier. Een batterij bewaart een deel van het overschot voor later.</p>
    <p>Tot en met 31 december 2026 kun je teruggeleverde stroom jaarlijks wegstrepen tegen ingekochte stroom. Vanaf 1 januari 2027 stopt deze <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>salderingsregeling</Link>. Je ontvangt dan nog wel een terugleververgoeding, maar betaalt apart voor stroom die je afneemt. Tot 2030 moet de vergoeding minimaal 50% van het kale leveringstarief zijn. Terugleverkosten kunnen de netto waarde verlagen. Dat maakt direct verbruik en soms opslag interessanter, maar het garandeert geen aantrekkelijke terugverdientijd.</p>
    <Bron>Bron: <ExterneLink href={B.salderen}>Rijksoverheid, salderingsregeling stopt in 2027</ExterneLink>.</Bron>

    <ArtikelH3>Wat betekenen kWh en kW?</ArtikelH3>
    <p>Kilowattuur (kWh) is de hoeveelheid energie: de inhoud van de batterij. Watt (W) of kilowatt (kW) is het vermogen: hoe snel de batterij laadt of stroom levert. Een batterij van 5 kWh met 800 W levert dus minder tegelijk dan dezelfde batterij met 2.500 W.</p>

    <ArtikelH2 id="wat-krijg-je-voor-je-geld">1. Wat krijg je voor jouw geld?</ArtikelH2>
    <p>Een stekkerbatterij is technisch ook een thuisbatterij. Bij standaardgebruik sluit je hem rechtstreeks aan op een geschikt, geaard stopcontact. Een ingebouwde omvormer maakt de opgeslagen energie geschikt voor gebruik in huis. Een P1-meter leest gegevens van je slimme elektriciteitsmeter uit, zodat een passend systeem kan herkennen wanneer je stroom over hebt en wanneer je inkoopt. Een vaste <Link href="/maatregelen/thuisbatterij" className={TEKSTLINK}>thuisbatterij</Link> wordt professioneel in de elektrische installatie opgenomen. Dat biedt doorgaans meer vermogen, integratie en mogelijkheden voor back-up, maar kost ook meer.</p>
    <Tabel
      bijschrift="Verschillen tussen een stekkerbatterij en een vaste thuisbatterij"
      kop={["Eigenschap", "Stekkerbatterij", "Vaste thuisbatterij"]}
      minBreedte={520}
      rijen={[
        ["Capaciteit", "Vaak ongeveer 2–5 kWh; soms uitbreidbaar", "Vaak 5–15 kWh of meer"],
        ["Vermogen", "Veelal 800 W in standaard plug-inmodus", "Vaak meerdere kW"],
        ["Aansluiting", "Geschikt stopcontact; aparte groep kan nodig zijn", "Professionele installatie"],
        ["Noodstroom", "Soms een aparte uitgang voor losse apparaten", "Geselecteerde groepen of woningback-up mogelijk met extra voorzieningen"],
        ["Slimme sturing", "Product- en platformafhankelijk", "Product-, omvormer- en contractafhankelijk"],
      ]}
    />
    <p>Je betaalt bij een uitgebreid vast systeem niet alleen voor batterijcellen, maar ook voor een krachtigere omvormer, aansluiting, beveiliging, software en eventueel back-upapparatuur. Heb je die functies niet nodig, dan hoeft de hogere investering geen voordeel te bieden.</p>

    <ArtikelH3>Waarom wel, waarom niet?</ArtikelH3>
    <BatterijKeuzes />
    <p><strong>Ook niets kopen is dus een volwaardige keuze.</strong> De goedkoopste kWh is vaak de stroom die je direct gebruikt of helemaal niet nodig hebt.</p>

    <ArtikelH3>Wat kosten de verschillende systemen?</ArtikelH3>
    <p>Een eerlijke vergelijking begint bij de totaalprijs die je als consument betaalt. Daarom staan hieronder btw, installatiebasis, benodigde accessoires en de peildatum expliciet vermeld. Aanbiedingen veranderen snel en een productprijs is geen offerte voor jouw woning.</p>
    <Tabel
      bijschrift="Voorbeeldprijzen van batterijen op 1 december 2026, inclusief btw"
      kop={["Voorbeeld", "Capaciteit / vermogen", "Totaalprijs incl. btw", "Wat is inbegrepen?"]}
      minBreedte={640}
      rijen={[
        [<ExterneLink key="hw" href={B.homewizard}>HomeWizard Plug-In</ExterneLink>, "2,688 kWh / 800 W", "€ 1.195 + P1-meter indien nodig", "Zelf plaatsen; geen installatiekosten in de productprijs"],
        [<ExterneLink key="ms" href={B.marstek}>Marstek Venus E 3.0</ExterneLink>, "5,12 kWh / tot 2,5 kW", "€ 1.199", "P1-meter en verzending; eventuele eigen groep of installatiewerk niet inbegrepen"],
        [<ExterneLink key="se" href={B.sessy}>Sessy vast</ExterneLink>, "5 kWh / 2,2 kW laden; 1,7 kW ontladen", "€ 3.550 + installatieofferte", "Batterij incl. btw; installatie en mogelijk meerwerk niet inbegrepen"],
        [<ExterneLink key="zp" href={B.zonneplan}>Zonneplan Nexus vast</ExterneLink>, "10 kWh", "€ 5.674,90 bruto indicatie", "Installatie inbegrepen. Afgeleid van € 4.690 na mogelijke btw-teruggave; recht op btw-teruggaaf is persoonlijk"],
      ]}
    />
    <Bron>Peildatum 1 december 2026; bedragen zijn consumentprijzen inclusief btw, tenzij anders vermeld. De Zonneplan-brutoprijs is rekenkundig bepaald als € 4.690 × 1,21. Vraag altijd een offerte met batterij, omvormer, installatie, meterkastwerk, accessoires, abonnementen en back-upvoorzieningen op één regel.</Bron>
    <ArtikelH3>Waar let je naast de prijs op?</ArtikelH3>
    <Lijst items={[
      <><strong>Bruikbare capaciteit en rendement:</strong> niet alle nominale capaciteit komt na laden en ontladen weer beschikbaar.</>,
      <><strong>Garantie en degradatie:</strong> vergelijk jaren, cycli, gegarandeerde restcapaciteit en omvormergarantie.</>,
      <><strong>Batterijchemie:</strong> LFP is doorgaans thermisch stabieler, maar geen garantie tegen brand of defecten.</>,
      <><strong>Software en abonnement:</strong> cloudafhankelijkheid, contractvoorwaarden en maandkosten kunnen de opbrengst beïnvloeden.</>,
      <><strong>EMS en uitbreiding:</strong> controleer compatibiliteit met zonnepanelen, slimme meter, laadpaal en toekomstige uitbreiding.</>,
      <><strong>Noodstroom:</strong> vraag welk deel van de woning werkt, met welk vermogen en welke extra installatie nodig is.</>,
    ]} />
    <p>Vergelijk dus niet alleen euro&apos;s per kWh. Een goedkope batterij die onvoldoende vermogen levert of afhankelijk is van een betaald platform kan minder passend zijn dan een duurder, eenvoudiger systeem.</p>

    <ArtikelH2 id="wat-kun-je-besparen">2. Wat kun je daadwerkelijk besparen?</ArtikelH2>
    <p>Stel dat je voor stroom € 0,271 per kWh betaalt en voor dezelfde hoeveelheid overtollige zonnestroom netto € 0,05 ontvangt. Dan ontstaat waarde als je die stroom bewaart. Je moet wel rekening houden met energieverlies: van 100 eenheden die je in de batterij stopt, krijg je bij 85% rendement 85 eenheden terug. Ook loop je de vergoeding mis die je zonder batterij had ontvangen.</p>
    <p>Milieu Centraal noemt 2.430 kWh als gemiddeld jaarlijks huishoudelijk elektriciteitsverbruik. Het CBS rapporteert voor oktober 2026 een gemiddeld variabel leveringstarief van € 0,1601 plus € 0,11085 energiebelasting per kWh, inclusief btw. Samen is dat afgerond € 0,271 per kWh. Dit is een historische referentie, geen voorspelling voor 2027.</p>
    <Tabel
      bijschrift="Uitgangspunten van het rekenvoorbeeld"
      kop={["Uitgangspunt", "Waarde", "Status"]}
      minBreedte={480}
      rijen={[
        ["Jaarverbruik", "2.430 kWh", "Gemiddelde Milieu Centraal"],
        ["Zonne-opwek", "2.430 kWh", "Gekozen voorbeeld"],
        ["Direct eigen gebruik", "30% = 729 kWh", "Indicatie Milieu Centraal"],
        ["Jaarlijks naar batterij", "729 kWh", "Scenario; niet gemeten"],
        ["Rendement", "85%", "Modelaanname"],
        ["Inkoopprijs", "€ 0,271/kWh", "CBS oktober 2026; voorlopig"],
        ["Netto terugleverwaarde", "€ 0,05/kWh", "Illustratieve contractaanname"],
      ]}
    />
    <Bron>Bronnen: <ExterneLink href={B.mcVerbruik}>Milieu Centraal, gemiddeld energieverbruik</ExterneLink>, <ExterneLink href={B.cbs}>CBS, gemiddelde energietarieven (85592NED)</ExterneLink> en <ExterneLink href={B.mcThuisbatterij}>Milieu Centraal, thuisbatterij en eigen zonnestroom</ExterneLink>.</Bron>
    <p>In dit voorbeeld gebruik je zonder batterij 729 kWh zonnestroom direct. Van het overige deel gaat 729 kWh naar de batterij. Door omzettingsverlies houd je daarvan ongeveer 620 kWh over. Je vermijdt daarmee 620 kWh inkoop, maar mist ook de vergoeding voor de 729 kWh die je niet teruglevert.</p>
    <EnergiestroomGrafiek />
    <p><strong>Indicatieve besparing: ongeveer € 131 per jaar.</strong> We rekenen met 729 kWh opgeslagen zonnestroom per jaar, 85% batterijrendement, een stroomprijs van € 0,271 per kWh en een gemiste terugleververgoeding van € 0,05 per kWh.</p>
    <p><strong>Berekening:</strong> 729 kWh × (85% × € 0,271 − € 0,05) = € 131.</p>
    <p className="text-zinc-600">Dit is een rekenvoorbeeld, geen gegarandeerde besparing. Vaste kosten zijn niet meegerekend.</p>

    <ArtikelH3>Hoe gevoelig is de terugverdientijd?</ArtikelH3>
    <p className="text-zinc-600"><strong>Let op: dit is een rekenvoorbeeld, geen voorspelling.</strong> De werkelijke terugverdientijd hangt af van je energieverbruik, stroomtarieven en totale investering.</p>
    <Tabel
      bijschrift="Besparing en terugverdientijd in drie tariefscenario's"
      kop={["Aanname", "Ongunstig", "Referentie", "Gunstig"]}
      rechts={[1, 2, 3]}
      minBreedte={480}
      rijen={[
        ["Inkoop per kWh", "€ 0,25", "€ 0,271", "€ 0,35"],
        ["Netto teruglevering", "€ 0,10", "€ 0,05", "€ 0,03"],
        ["Rendement", "80%", "85%", "90%"],
        ["Besparing per jaar", "€ 73", "€ 131", "€ 208"],
        ["Terugverdientijd € 1.200", "16,5 jaar", "9,1 jaar", "5,8 jaar"],
        ["Terugverdientijd € 6.000", "82,3 jaar", "45,6 jaar", "28,9 jaar"],
      ]}
    />
    <Bron>Dit zijn eenvoudige, theoretische terugverdientijden op basis van gekozen aannames. Er is geen rekening gehouden met slijtage, onderhoud, abonnementen, vervanging of toekomstige prijsveranderingen.</Bron>
    <p>Voor € 1.200 is bij een gewenste terugverdientijd van tien jaar jaarlijks € 120 nodig. Voor € 6.000 is dat € 600. Bij het referentiescenario vraagt € 600 besparing ongeveer 3.327 kWh jaarlijkse batterij-input. Dat is meer dan de totale zonne-opwek in dit voorbeeld.</p>
    <p>Praktijkonderzoek van CE Delft en Vereniging Eigen Huis laat zien waarom voorzichtigheid nodig is: bij twee proefopstellingen lagen geschatte terugverdientijden, afhankelijk van systeemprijs, woning, contract en toekomstscenario, tussen ongeveer 6,5 en 22 jaar. Dat zijn uitkomsten uit specifieke proefwoningen, geen belofte voor jouw huishouden.</p>
    <Bron>Bron: <ExterneLink href={B.ceDelft}>CE Delft, Proefopstellingen thuisbatterijen Vereniging Eigen Huis (januari 2026)</ExterneLink>.</Bron>

    <ArtikelH3>En met een dynamisch energiecontract?</ArtikelH3>
    <p>Met een geschikt systeem kun je ook goedkoop inkopen en later duurdere afname vermijden. Koop je bijvoorbeeld voor € 0,18 per kWh en vermijd je later € 0,34 per kWh, dan is de theoretische waarde bij 85% rendement € 0,109 per geladen kWh. Het prijsverschil moet voldoende zijn om opslagverlies, belastingen, servicekosten en eventuele abonnementen te compenseren. Handels- en onbalansvergoedingen zijn onzeker en mogen niet zonder meer boven op de besparing uit zonnestroom worden gezet.</p>
    <p>De Belastingdienst staat btw-teruggaaf alleen onder voorwaarden toe, onder meer bij handelen via een EMS en een dynamisch contract. Ook moet je rekening houden met btw-aangifte en privégebruik. Vergelijk daarom altijd de bruto consumentenprijs; een prijs &lsquo;na btw-teruggave&rsquo; geldt niet automatisch voor iedereen.</p>
    <Bron>Bron: <ExterneLink href={B.belastingdienst}>Belastingdienst, thuisbatterij en btw</ExterneLink>.</Bron>

    <ArtikelCtaTussen slug={slug} titel="Thuisbatterij of stekkerbatterij: wat past bij jouw stroomgebruik?" />

    <ArtikelH2 id="hoeveel-batterij">3. Hoeveel batterij heb je nodig?</ArtikelH2>
    <ArtikelH3>Het verschil tussen kWh en kW uitgelegd met water</ArtikelH3>
    <p>Stel je twee even grote watertanks voor die allebei even vol zijn. De linker tank heeft een dunne leiding, de rechter een dikke. In beide tanks zit evenveel water, maar uit de rechter tank kan per seconde meer stromen. Zo werkt het verschil tussen opslagcapaciteit en vermogen: de inhoud van de tank staat voor de hoeveelheid energie in kWh; de doorstroming staat voor het vermogen in W of kW.</p>
    <p>Beide voorbeeldbatterijen kunnen 5 kWh bewaren. De eerste levert maximaal 800 W; de tweede 2.500 W. De eerste doet bij maximaal vermogen circa 6 uur en 15 minuten over 5 kWh; de tweede circa 2 uur. De tweede kan dus meer apparaten tegelijk ondersteunen, maar is bij maximaal vermogen ook sneller leeg. Meer vermogen is alleen nuttig als je het daadwerkelijk nodig hebt.</p>
    <BatterijWatertanks />

    <ArtikelH3>Waarom kan een te grote batterij financieel nadelig zijn?</ArtikelH3>
    <p>Stel dat je dagelijks 3 kWh aan opslag kunt benutten. Dan biedt 10 kWh opslag niet automatisch meer besparing dan 3 kWh. Bij één volledige dagelijkse behoefte benut je van 3 kWh alle capaciteit, van 5 kWh 60%, van 10 kWh 30% en van 15 kWh 20%. Dat is een vereenvoudiging, maar het laat zien dat je voor ongebruikte capaciteit kunt betalen. Ook een weinig gebruikte batterij veroudert.</p>
    <p>Bovendien produceren zonnepanelen in de winter minder, terwijl een <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>warmtepomp</Link> juist dan veel energie nodig heeft. Een thuisbatterij verschuift stroom vooral over uren of dagen, niet van zomer naar winter. Het jaarprofiel van jouw woning is daarom belangrijker dan één gemiddelde dag.</p>

    <ArtikelH3>Waarom is meer vermogen soms wel nuttig?</ArtikelH3>
    <p>Als je zonnepanelen 3.500 W meer leveren dan je woning nodig heeft, kan een batterij met 800 W maximaal 800 W opnemen; 2.700 W gaat dan nog naar het net. Een batterij met 2.500 W kan 2.500 W opnemen. Met 5.000 W kan het volledige overschot worden opgenomen, zolang er voldoende vrije opslagcapaciteit is.</p>
    <Tabel
      bijschrift="Theoretische laadtijd per capaciteit en laadvermogen"
      kop={["Capaciteit", "800 W", "2.500 W", "5.000 W"]}
      rechts={[1, 2, 3]}
      minBreedte={420}
      rijen={[
        ["3 kWh", "3 u 45 min", "1 u 12 min", "36 min"],
        ["5 kWh", "6 u 15 min", "2 uur", "1 uur"],
        ["10 kWh", "12 u 30 min", "4 uur", "2 uur"],
        ["15 kWh", "18 u 45 min", "6 uur", "3 uur"],
      ]}
    />
    <Bron>Theoretische laadtijd bij constant vermogen, zonder verliezen. Werkelijke prestaties hangen af van product, temperatuur, laadstatus en aansturing.</Bron>
    <p>Andersom geldt hetzelfde: bij een waterkoker van 2.000 W kan een batterij van 800 W maximaal 800 W bijdragen, terwijl het net de overige 1.200 W levert. Voor een korte piek is een duurdere installatie niet automatisch de moeite waard. Kijk vooral naar de duur en frequentie van je stroomvraag.</p>

    <ArtikelH3>Heb je een 1-fase- of 3-fasebatterij nodig?</ArtikelH3>
    <p>Een 1-fasebatterij levert op één fase; een 3-fasesysteem kan vermogen verdelen. Nederlandse meerfasige slimme meters volgens de DSMR tellen de energierichtingen van de drie fasen op korte intervallen bij elkaar op. Daardoor kan levering op de ene fase en gelijktijdige afname op een andere fase voor de meter per saldo tegen elkaar wegvallen; de stroom wordt fysiek niet tussen fasen verplaatst. Een 3-faseaansluiting vraagt dus niet automatisch om een 3-fasebatterij. Hoger vermogen, fasebelasting en back-up op meerdere fasen kunnen dat wel rechtvaardigen.</p>
    <Bron>Bron: <ExterneLink href={B.dsmr}>Netbeheer Nederland, Dutch Smart Meter Requirements v4.2.3</ExterneLink>.</Bron>

    <ArtikelH3>Waarom is een aparte groep soms nodig?</ArtikelH3>
    <p>Een stekkerbatterij is een tweede stroombron op de groep. Daardoor kan bedrading zwaarder worden belast zonder dat de groepsbeveiliging dit volledig ziet. Vereniging Eigen Huis adviseert een aparte groep en stelt dat die boven 800 W altijd nodig is; ook de Brandweer geeft de voorkeur aan een eigen groep. Volg de productvoorwaarden en laat twijfel door een deskundige beoordelen.</p>
    <Lijst items={[
      "Sluit rechtstreeks aan op een geschikt geaard stopcontact zonder verlengsnoer. Gebruik maximaal één stekkerbatterij per groep.",
      "Kies een droge, geventileerde plek buiten de vluchtroute, plaats een rookmelder en registreer vanaf 0,8 kW via Energieleveren.nl.",
    ]} />
    <Bron>Bronnen: <ExterneLink href={B.veh}>Vereniging Eigen Huis, thuisbatterij met stekker</ExterneLink>, <ExterneLink href={B.brandweer}>Brandweer, plug and play thuisbatterij</ExterneLink> en <ExterneLink href={B.rvo}>RVO, registreer uw batterijsysteem</ExterneLink>.</Bron>

    <ArtikelH2 id="hoe-onafhankelijk">4. Hoe onafhankelijk wil je zijn?</ArtikelH2>
    <p>Een gewone netgekoppelde batterij levert tijdens stroomuitval niet automatisch stroom aan de woning. Daarvoor is een geschikte noodstroomfunctie nodig. Sommige systemen hebben een aparte uitgang voor losse apparaten; andere kunnen geselecteerde groepen of een volledige woning voeden als de installatie veilig van het net kan worden losgekoppeld.</p>
    <Lijst items={[
      <><strong>Aparte uitgang:</strong> losse geschikte apparaten rechtstreeks op de batterij aansluiten.</>,
      <><strong>Geselecteerde groepen:</strong> professioneel ingerichte essentiële groepen blijven beschikbaar.</>,
      <><strong>Huisbrede back-up:</strong> geschikte omvormer, veilige netontkoppeling en extra installatie; begrensd door vermogen en capaciteit.</>,
    ]} />
    <p>Wil je ook zonnepanelen blijven gebruiken tijdens een storing, dan moeten omvormer, batterij en regeling specifiek geschikt zijn voor eilandbedrijf. Vraag naar de totale prijs van die configuratie; een universele meerprijs is niet onderbouwd.</p>

    <ArtikelH3>Kan een stekkerbatterij ook je hele woning van noodstroom voorzien?</ArtikelH3>
    <p>Sommige moderne stekkerbatterijen bieden meer mogelijkheden dan alleen een noodstroomstopcontact voor losse apparaten. Met een geschikte omvormer, een aparte aansluiting en aanvullende back-upapparatuur kunnen bepaalde systemen ook meerdere groepen of zelfs de volledige huisinstallatie van stroom voorzien tijdens een stroomstoring. Dat werkt alleen wanneer de woning veilig wordt losgekoppeld van het elektriciteitsnet en de batterij voldoende vermogen en opslagcapaciteit heeft. Hiervoor is professionele installatie nodig en kunnen de extra kosten behoorlijk oplopen. Daardoor wordt het prijsverschil met een vaste thuisbatterij kleiner. Een stekkerbatterij op een eigen stroomgroep biedt dus niet automatisch noodstroom voor je hele woning.</p>

    <ArtikelH3>Hoelang heb je nog stroom bij uitval?</ArtikelH3>
    <Tabel
      bijschrift="Looptijd bij stroomuitval per batterijcapaciteit en verbruik"
      kop={["Batterij", "200 W basis", "500 W comfort", "1.500 W hoger"]}
      rechts={[1, 2, 3]}
      minBreedte={440}
      rijen={[
        ["3 kWh", "12,8 uur", "5,1 uur", "1,7 uur"],
        ["5 kWh", "21,3 uur", "8,5 uur", "2,8 uur"],
        ["10 kWh", "42,5 uur", "17 uur", "5,7 uur"],
        ["15 kWh", "63,8 uur", "25,5 uur", "8,5 uur"],
      ]}
    />
    <Bron>Rekenvoorbeeld: volledig geladen, 85% van nominale energie beschikbaar, constant verbruik en geen nieuwe opwek. Alleen haalbaar bij voldoende back-upvermogen; startpieken en eigen verbruik kunnen de looptijd verkorten.</Bron>
    <p>Wil je alleen een koelkast, router en verlichting gebruiken, dan kan een kleine noodstroomvoorziening voldoende zijn. Wil je ook koken en elektrisch verwarmen, dan raakt zelfs een grote batterij snel leeg. Reserveer je structureel 30% voor noodstroom, dan is die capaciteit niet beschikbaar voor dagelijkse financiële optimalisatie. Je kiest dus tussen zekerheid en maximale besparing.</p>

    <ArtikelH2 id="meeste-besparen">5. Waar kun jij het meeste besparen?</ArtikelH2>
    <p>Een batterij is één manier om zonnestroom later te gebruiken. Rechtstreeks gebruiken is efficiënter: bij 85% opslagrendement blijft van 1 kWh opgeslagen zonnestroom ongeveer 0,85 kWh beschikbaar. Een <Link href="/kennis/energiemanagementsysteem-ems" className={TEKSTLINK}>energiemanagementsysteem (EMS)</Link> kan geschikte apparaten op gunstige momenten laten werken. Denk aan een laadpaal die de auto vooral oplaadt wanneer de zon schijnt.</p>
    <p>Benieuwd wat je zonnepanelen na 2027 nog opleveren? Lees ook: <Link href="/kennis/zonnepanelen-rendabel-zonder-salderen" className={TEKSTLINK}>Is zonnepanelen kopen nog wel rendabel zonder salderingsregeling?</Link></p>

    <ArtikelH2 id="advies-van-gijs">Het advies van Gijs</ArtikelH2>
    <p>Bij Gijs kijken we naar jouw woning als geheel. We verkopen en installeren vaste thuisbatterijen, maar adviseren ze financieel meestal niet als eerste maatregel. Als uit jouw verbruik, doelen en budget blijkt dat de investering onvoldoende waarde toevoegt, zeggen we dat ook. Wil je bewust een vaste batterij voor meer eigen gebruik, techniek of noodstroom, dan beoordelen we welke configuratie daarbij past.</p>
    <p>Tijdens een brede energiescan bepalen we waar jouw verduurzamingsbudget het meeste effect heeft; dat kan ook betekenen dat een andere maatregel of geen batterij verstandiger is.</p>
    <ArtikelH3>Onze korte keuzehulp</ArtikelH3>
    <Tabel
      bijschrift="Keuzehulp: wat je eerst onderzoekt per doel"
      kop={["Als dit jouw belangrijkste doel is", "Onderzoek dan eerst"]}
      minBreedte={480}
      rijen={[
        ["Mijn energierekening verlagen", "Direct eigen verbruik, energiebesparing en een persoonlijke terugverdientijdberekening."],
        ["Minder zonnestroom terugleveren", "Slimme aansturing of een klein opslagsysteem op basis van gemeten overschot."],
        ["Meer onafhankelijk zijn", "Hoeveel onafhankelijkheid je werkelijk bereikt, inclusief winter en back-up."],
        ["Stroom bij een storing", "Een echte noodstroomconfiguratie, niet alleen een gewone netgekoppelde batterij."],
        ["Mijn elektrische auto opladen", "Eerst slim laden op eigen zonnestroom."],
        ["Ik wil gewoon graag een batterij", "Welke vaste oplossing veilig past bij woning, wensen en budget, zonder rendement te beloven."],
      ]}
    />

    <p>Snap je het toch niet helemaal, of wil je meer weten? Dat is niet vreemd. Opslagcapaciteit, vermogen, terugleververgoeding en noodstroom zijn veel begrippen tegelijk. Het antwoord hangt af van jouw woning, je verbruik en wat je met een batterij wilt bereiken. <Link href="/contact" className={TEKSTLINK}>Neem dan gerust contact met ons op</Link>. We denken graag met je mee over de vraag of een batterij bij jouw situatie past, of dat je geld beter naar een andere maatregel kan gaan.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Vraag een gratis en vrijblijvende energiescan aan"
      regel="Samen bekijken we welke maatregelen bij jouw woning en wensen passen. Zo weet je waar je jouw geld het beste aan kunt besteden, ook als de beste uitkomst is om voorlopig geen batterij te kopen."
    />
  </>;
}
