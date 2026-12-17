import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta, ArtikelCtaTussen } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, ArtikelH3, Bron, ExterneLink, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { OmvormerSchema, SchaduwOpDak } from "@/components/kennis/OmvormerVisuals";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import { MC_DAK_URL } from "@/lib/content/zonnepanelen-opbrengst";

// Bronnen (gecontroleerd december 2026). Milieu Centraal: omvormer zet gelijkstroom om naar
// wisselstroom, panelen in serie, micro-omvormers per paneel tegen schaduwverlies, optimizer als
// klein kastje per paneel. Vereniging Eigen Huis: bij een strengomvormer beïnvloedt schaduw op één
// paneel de andere panelen, optimizers werken samen met een centrale omvormer.
// De tabelregels "Inzicht in opbrengst" en "Uitbreiden" komen uit de redactietekst van Gijs en
// staan niet bij deze bronnen; daarom het voorbehoud onder de tabel.
const MC_WERKING_URL = "https://www.milieucentraal.nl/energie-besparen/zonnepanelen/hoe-werken-zonnepanelen/";
const VEH_WERKING_URL = "https://www.eigenhuis.nl/verduurzamen/zonnepanelen/hoe-werken-zonnepanelen";

const FAQ: FAQItem[] = [
  {
    question: "Zijn micro-omvormers altijd beter dan een centrale omvormer?",
    answer: "Nee. Wanneer jouw zonnepanelen onder vergelijkbare omstandigheden zonlicht ontvangen, kan een centrale omvormer ook een goede opbrengst leveren tegen lagere aanschafkosten.",
  },
  {
    question: "Kan ik zonnepanelen nemen als er een boom naast mijn huis staat?",
    answer: "Ja, afhankelijk van hoeveel schaduw er op jouw dak valt. Micro-omvormers en optimizers kunnen helpen om de invloed van gedeeltelijke schaduw op de overige zonnepanelen te beperken.",
    links: [{ tekst: "Hoeveel stroom leveren zonnepanelen per jaar op?", href: "/kennis/hoeveel-stroom-leveren-zonnepanelen-op" }],
  },
  {
    question: "Wat is het verschil tussen micro-omvormers en optimizers?",
    answer: "Een micro-omvormer zet de opgewekte elektriciteit direct bij het zonnepaneel om naar wisselstroom, die je in huis kunt gebruiken. Een optimizer regelt de prestaties per zonnepaneel, maar werkt samen met een centrale omvormer.",
  },
];

export function OmvormerInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Je denkt erover na om zonnepanelen te laten plaatsen en komt tijdens je zoektocht verschillende soorten omvormers
      tegen. Misschien adviseert de ene installateur een centrale omvormer, terwijl de andere micro-omvormers aanraadt.
      Maar waarom zou je voor het ene systeem kiezen en niet voor het andere?
    </p>
  );
}

export function OmvormerOfMicroOmvormers({ slug }: { slug: string }) {
  return <>
    <p>Het grootste verschil is dat een centrale omvormer de elektriciteit van meerdere zonnepanelen omzet, terwijl micro-omvormers dit doorgaans per zonnepaneel doen. Vooral wanneer een deel van jouw dak in de schaduw ligt, kan dit verschil maken voor de opbrengst van je zonnepanelen.</p>

    <ArtikelH2 id="hoe-werkt-het">Hoe werken een centrale omvormer en micro-omvormers?</ArtikelH2>
    <OmvormerSchema />
    <Bron>Vereenvoudigd werkingsschema. Geel: gelijkstroom. Groen: wisselstroom.</Bron>
    <p>Een omvormer zorgt ervoor dat je de elektriciteit die jouw <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> opwekken ook daadwerkelijk in huis kunt gebruiken. Bij een centrale omvormer gebeurt dit op één centrale plek, bijvoorbeeld op zolder. Bij micro-omvormers gebeurt dit direct bij de zonnepanelen.</p>
    <p>Doordat micro-omvormers de elektriciteit per zonnepaneel omzetten, kunnen de panelen onafhankelijker van elkaar werken. Dit kan vooral interessant zijn wanneer niet alle zonnepanelen evenveel zonlicht ontvangen.</p>
    <Bron>Bron: <ExterneLink href={MC_WERKING_URL}>Milieu Centraal</ExterneLink>.</Bron>

    <ArtikelCtaTussen
      slug={slug}
      titel="Wil jij het meeste uit elk paneel op jouw dak halen?"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke oplossing bij jouw dak, wensen en budget past."
      knopTekst="Ik wil zonnepanelen"
    />

    <ArtikelH2 id="schaduw">Wanneer kies je voor een centrale omvormer of micro-omvormers?</ArtikelH2>
    <SchaduwOpDak />
    <p>Stel dat je tien zonnepanelen op je dak hebt liggen en er gedurende de dag schaduw van een boom op twee zonnepanelen valt. Bij een centrale omvormer kan dit ook invloed hebben op de <Link href="/kennis/hoeveel-stroom-leveren-zonnepanelen-op" className={TEKSTLINK}>opbrengst</Link> van de andere zonnepanelen. Met micro-omvormers kunnen de overige acht zonnepanelen onafhankelijker blijven presteren.</p>
    <p>Heb je daarentegen een dak waarop alle zonnepanelen ongeveer evenveel zonlicht ontvangen? Dan kan een centrale omvormer al een goede en voordelige oplossing zijn. Je hoeft dus niet automatisch te investeren in micro-omvormers om een goede opbrengst te behalen.</p>
    <p>Een boom, schoorsteen of dakkapel hoeft dan ook geen reden te zijn om geen zonnepanelen te nemen. Door de installatie goed af te stemmen op jouw dak, kun je de invloed van gedeeltelijke schaduw beperken.</p>
    <Bron>Bronnen: <ExterneLink href={MC_DAK_URL}>Milieu Centraal</ExterneLink> en <ExterneLink href={VEH_WERKING_URL}>Vereniging Eigen Huis</ExterneLink>.</Bron>

    <ArtikelH2 id="optimizers">Zijn optimizers ook een mogelijkheid?</ArtikelH2>
    <p>Naast een centrale omvormer en micro-omvormers kun je ook kiezen voor een centrale omvormer met optimizers. Dit kan interessant zijn wanneer een deel van jouw zonnepanelen regelmatig in de schaduw ligt, maar je wel gebruik wilt maken van een centrale omvormer.</p>
    <ArtikelH3>Wat is een optimizer?</ArtikelH3>
    <p>Een optimizer is een klein kastje dat bij een zonnepaneel wordt geplaatst. Het helpt om zoveel mogelijk elektriciteit uit ieder afzonderlijk zonnepaneel te halen. Net als bij micro-omvormers kunnen de zonnepanelen hierdoor onafhankelijker van elkaar presteren. Het verschil is dat je nog steeds een centrale omvormer nodig hebt om de opgewekte elektriciteit in huis te kunnen gebruiken.</p>
    <Bron>Bronnen: <ExterneLink href={MC_WERKING_URL}>Milieu Centraal</ExterneLink> en <ExterneLink href={VEH_WERKING_URL}>Vereniging Eigen Huis</ExterneLink>.</Bron>

    <ArtikelH2 id="verschillen">Wat zijn de verschillen tussen de drie systemen?</ArtikelH2>
    <p>Naast de hoeveelheid schaduw op jouw dak spelen ook je persoonlijke wensen een rol. Misschien vind je het interessant om de opbrengst van ieder zonnepaneel afzonderlijk te bekijken of wil je in de toekomst nog zonnepanelen toevoegen.</p>
    <Tabel
      bijschrift="Vergelijking van een centrale omvormer, micro-omvormers en een omvormer met optimizers"
      kop={["Eigenschap", "Centrale omvormer", "Micro-omvormers", "Omvormer met optimizers"]}
      breedtes={["22%", "26%", "26%", "26%"]}
      minBreedte={640}
      rijen={[
        [<strong key="a">Weinig schaduw</strong>, "Goede opbrengst mogelijk", "Goede opbrengst mogelijk", "Goede opbrengst mogelijk"],
        [<strong key="b">Gedeeltelijke schaduw</strong>, "Panelen kunnen elkaar beïnvloeden", "Panelen werken onafhankelijker", "Prestaties per paneel geregeld"],
        [<strong key="c">Investering</strong>, "Doorgaans lager", "Doorgaans hoger", "Extra investering in optimizers"],
        [<strong key="d">Inzicht in opbrengst</strong>, "Meestal per installatie", "Vaak per paneel", "Vaak per paneel"],
        [<strong key="e">Ruimte in huis</strong>, "Centrale omvormer nodig", "Geen grote centrale omvormer nodig", "Centrale omvormer nodig"],
        [<strong key="f">Uitbreiden</strong>, "Afhankelijk van capaciteit", "Vaak flexibeler", "Afhankelijk van systeem"],
        [<strong key="g">Onderhoud</strong>, "Omvormer centraal", "Omvormers bij panelen", "Omvormer centraal, optimizers bij panelen"],
        [<strong key="h">Defecte omvormer</strong>, "Aangesloten panelen kunnen uitvallen", "Overige panelen kunnen doorgaans blijven werken", "Bij centraal defect kunnen aangesloten panelen uitvallen"],
      ]}
    />
    <Bron>Vergelijking van gangbare systemen. De mogelijkheden verschillen per merk en uitvoering.</Bron>

    <ArtikelH2 id="extra-voordeel">Wanneer bieden micro-omvormers extra voordeel?</ArtikelH2>
    <p>Heb je nauwelijks last van schaduw, dan hoeft een investering in micro-omvormers niet automatisch meer elektriciteit op te leveren. Toch kan het interessant zijn wanneer je bijvoorbeeld graag in een app wilt zien hoeveel elektriciteit ieder afzonderlijk zonnepaneel opwekt.</p>
    <p>Misschien vind je het juist belangrijker om de aanschafkosten te beperken. In dat geval kan een centrale omvormer beter aansluiten bij jouw wensen. Het gaat dus niet alleen om wat technisch mogelijk is, maar ook om wat jij belangrijk vindt.</p>

    <ArtikelH2 id="welke-omvormer-past">Welke omvormer past bij jouw woning?</ArtikelH2>
    <p>Een centrale omvormer kan een goede en voordelige oplossing zijn wanneer jouw zonnepanelen ongeveer evenveel zonlicht ontvangen. Valt er regelmatig schaduw op een deel van jouw zonnepanelen, bijvoorbeeld door een boom of dakkapel? Dan kunnen micro-omvormers of optimizers helpen om de opbrengst van de overige panelen beter te benutten. Daarnaast spelen jouw wensen rondom inzicht in de opbrengst, uitbreidbaarheid en de investering een rol. Welke oplossing het beste bij jou past, verschilt daarom per woning.</p>
    <p>Je hoeft gelukkig niet zelf te bepalen welke omvormer je nodig hebt. Bij Gijs bieden we alle drie de oplossingen aan en kijken we tijdens een energiescan welke oplossing bij jouw dak, wensen en budget past. Zo weet je niet alleen welke <Link href="/maatregelen/zonnepanelen" className={TEKSTLINK}>zonnepanelen</Link> interessant zijn voor jouw woning, maar ook hoe je er zoveel mogelijk uit kunt halen.</p>

    <ArtikelH2 id="veelgestelde-vragen">Veelgestelde vragen</ArtikelH2>
    <FAQAccordion items={FAQ} className="mt-5" />
    <ArtikelCta
      slug={slug}
      titel="Haal zoveel mogelijk uit je zonnepanelen"
      regel="Tijdens een gratis en vrijblijvende energiescan kijken we samen welke zonnepanelen en welke omvormer bij jouw dak, wensen en budget passen."
      knopTekst="Ik wil zonnepanelen"
    />
  </>;
}
