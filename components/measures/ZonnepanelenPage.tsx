import Image from "next/image";
import Link from "next/link";
import { titelOvergang } from "@/lib/overgang";
import { FotoOvergang } from "@/components/FotoOvergang";
import { JsonLd } from "@/components/SeoSchema";
import { SITE_URL } from "@/lib/seo";
import { CONTACT } from "@/lib/content/contact";
import { ZONNEPANEEL_PRODUCTEN, ZONNEPANEEL_MERKEN } from "@/lib/content/zonnepanelen-producten";
import {
  CALCULATOR_VERMOGENS, MC_DAK_URL, MC_OPBRENGST_URL, VERBRUIK_TABEL, getal, opbrengstVoorDak, panelenVoorJaarverbruik,
} from "@/lib/content/zonnepanelen-opbrengst";
import { Icon } from "@/components/ds/core/Icon";
import { RegioBreadcrumb, RegioMain, H2 } from "@/components/regio/RegioBlokken";
import { AdviseurFoto, ADVISEUR_FOTO } from "@/components/regio/VerhaalSecties";
import {
  EYEBROW, SECTIE_BASE, LEAD, TEKST, WIT_BLOK, GRIJS_BLOK, HERO_H1, HERO_INTRO, BRON, BRONLINK,
  RASTER, RASTER_CEL, TEKSTLINK, H3_GROOT, KAARTKOP, KAARTTEKST, UITKLAP, Kop,
} from "@/components/regio/regio-template-styles";
import regioStyles from "@/components/regio/regio.module.css";
import { ArtikelKaarten } from "@/components/kennis/ArtikelKaarten";
import { Tabel } from "@/components/kennis/ArtikelOpmaak";
import { MeasureSectionNav } from "@/components/measures/MeasureSectionNav";
import { MeasureRegioLink } from "@/components/measures/MeasureRegioLink";
import { ZonnepanelenInstallatieAnimatie } from "@/components/measures/ZonnepanelenInstallatieAnimatie";
import { ZonnepanelenAantalCalculator } from "@/components/measures/ZonnepanelenAantalCalculator";
import { DakrichtingGrafiek, ToekomstVerbruikGrafiek } from "@/components/measures/ZonnepanelenAantalVisuals";
import { FAQAccordion, type FAQItem } from "@/components/measures/FAQAccordion";
import { TechnicalDetails } from "@/components/measures/TechnicalDetails";
import { GoogleScore } from "@/components/reviews/GoogleScore";
import { GoogleReviewsSectie } from "@/components/reviews/GoogleReviewsSectie";
import type { MEASURE_PAGES } from "@/lib/content/measure-pages";
import { MeasureAfsluitStrook, VRAAG_TEKST, VerduurzaamKnop, VraagKnop, WhatsAppKnop } from "@/components/measures/MeasureContact";

type MeasurePageItem = (typeof MEASURE_PAGES)[number];

// Zonnepanelenpagina in de stijl van de warmtepomp- en thuisbatterijpagina (december 2026).
// De eerdere opzet (MeasureHero, verfijningsrondes, herkomst van hero- en uitlegbeelden) staat in de
// git-geschiedenis van dit bestand.
//
// BRONNEN:
// - "alle_brochures_in_1.pdf" (p. 4): voorwaarden voor, tijdens en na de installatie.
// - Datasheets van de panelen: lib/content/zonnepanelen-producten.ts (vermogen 420-465 Wp, garanties).
// - "Gijs_zonnepanelen_pagina_update.pdf" (redactieconcept december 2026): sectie "Hoeveel zonnepanelen
//   heb je nodig?", calculator, tabellen en grafieken. Rekenregels in lib/content/zonnepanelen-opbrengst.ts.
// - Milieu Centraal, "Prijs en opbrengst zonnepanelen" (laatst gewijzigd 5-11-2026): 435 Wp gangbaar,
//   10 × 435 Wp ≈ 3.800 kWh bij zuid/36°.
// - Milieu Centraal, "Hoe geschikt is je dak": dakfactoren per richting en helling.
//
// INHOUDELIJKE AFSPRAKEN:
// - Geen prijzen, besparingen of terugverdientijden van derden.
// - Calculator en grafieken tonen een jaarlijkse energiebalans, geen financieel optimaal aantal.
// - Omvormer of micro-omvormers: staat in het kennisartikel /kennis/verschil-omvormer-en-micro-omvormers, niet op deze pagina.

const SECTIE = `${SECTIE_BASE} ${regioStyles.opkomen}`;
// Kaart per klantvraag in "Hoeveel zonnepanelen heb je nodig?": kop, één zin, tabel of grafiek, bron.
const KAART_VRAAG = "flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-5 sm:p-6 [&>div.-mx-1]:my-2";
const KAART_VRAAG_KOP = "text-[clamp(1.125rem,1.05rem+0.4vw,1.3rem)] font-bold leading-snug tracking-[-0.015em] text-[var(--gijs-donkergroen)] [text-wrap:balance]";

const ONDERDELEN = [
  { icon: "sun", title: "Zonnecellen", text: "Zetten het zonlicht om in elektriciteit." },
  { icon: "shield", title: "Beschermglas", text: "Gehard glas met anti-reflectiecoating beschermt de cellen." },
  { icon: "frame", title: "Aluminium frame", text: "Houdt het paneel stevig bij elkaar." },
  { icon: "cable", title: "Aansluitkast", text: "Hier komen de kabels samen richting de omvormer." },
];

const PAST_HET = [
  "Het dak en de constructie voor de zonnepanelen",
  "De bekabeling door het dak en naar de meterkast",
  "De elektrische aansluiting en werkruimte voor de omvormer",
  "Je huidige en toekomstige stroomverbruik",
];

const VOORWAARDEN = [
  "Zorg voor voldoende parkeergelegenheid dicht bij je woning.",
  "Er wordt een omvormer geplaatst; zorg voor voldoende werkruimte.",
  "Het installatieteam moet vaak door het huis naar boven; zorg dat dit toegankelijk is.",
  "Er sneuvelen weleens dakpannen; zorg voor extra reservepannen.",
  "Zorg dat er een toilet beschikbaar is voor het installatieteam.",
  "Thuis werken kan; het monteren geeft wel wat lawaai.",
  "Er worden gaten geboord door het dak voor de kabels.",
  "Kabels lopen naar de meterkast, zoveel mogelijk uit het zicht (niet altijd te garanderen).",
  "Het systeem wordt werkend opgeleverd; wees aanwezig voor de app-uitleg.",
];

const NA_INSTALLATIE = [
  { title: "Zelf aanmelden", text: "Meld de zonnepanelen zelf aan via www.energieleveren.nl. Vanwege de privacywetgeving mag Gijs dit niet voor je doen." },
  { title: "Schoonhouden", text: "Een regenbui houdt de panelen al aardig schoon; laat hardnekkig vuil professioneel reinigen." },
  { title: "Omvormer registreren", text: "De omvormer moet mogelijk geregistreerd worden om te kunnen monitoren; let op je mail na oplevering." },
];

const VOORDELEN = [
  { icon: "zap", title: "Eigen elektriciteit opwekken", text: "Zet zonlicht om in elektriciteit die je zelf in huis gebruikt." },
  { icon: "shield-check", title: "Bestand tegen weersinvloeden", text: "Getest op mechanische belasting door wind, sneeuw en hagelinslag." },
  { icon: "award", title: "Lange garantietermijn", text: "25 jaar productgarantie en 30 jaar vermogensgarantie op alle panelen." },
];

const ANDERE_STAPPEN = [
  { titel: "Thuisbatterij", tekst: "Met een thuisbatterij bewaar je zonnestroom die je niet direct gebruikt voor later.", href: "/maatregelen/thuisbatterij",
    foto: "/images/maatregelen/thuisbatterij/thuisbatterij-hero-v2.png", alt: "Een Gijs-installateur sluit een thuisbatterij aan" },
  { titel: "Warmtepomp", tekst: "Een warmtepomp verbruikt zelf stroom. Daarmee kun je meer van je eigen zonnestroom benutten.", href: "/maatregelen/warmtepomp",
    foto: "/images/maatregelen/warmtepomp/warmtepomp-hero.png", alt: "Een installateur van Gijs plaatst een warmtepomp tegen de gevel van een woning" },
  { titel: "Dakisolatie", tekst: "Ligt er binnenkort werk aan je dak? Dan is het slim om isoleren en zonnepanelen samen te plannen.", href: "/maatregelen/dakisolatie",
    foto: "/images/maatregelen/dakisolatie/57bfad47-7c34-4f85-80dd-7b3f2f1bf8a4.png", alt: "Dakisolatie wordt tussen de dakconstructie aangebracht" },
  { titel: "Isolatieglas", tekst: "Isolatieglas vermindert warmteverlies en verhoogt het comfort bij het raam.", href: "/maatregelen/isolatieglas",
    foto: "/images/maatregelen/glas/isolatieglas.png", alt: "Monteur van Gijs plaatst isolatieglas in een raam" },
];

const SITUATIES: [string, string][] = [
  ["Overdag thuis", "Direct eigen stroomverbruik"],
  ["Vooral 's avonds thuis", "Gespreide opwekking en verbruik verschuiven"],
  ["Warmtepomp gepland", "Toekomstig verbruik en seizoensverschillen"],
  ["Elektrische auto gepland", "Thuis en overdag kunnen laden"],
  ["Veel dakruimte", "Financieel voordeel van extra panelen"],
];

export function ZonnepanelenPage({ item }: { item: MeasurePageItem }) {
  const startScanHref = "/woning?maatregel=" + item.id;
  const perPaneel435 = opbrengstVoorDak(435, "Zuid", 30);

  const faqItems: FAQItem[] = [
    { question: "Hoeveel zonnepanelen heb ik nodig voor 3.000 kWh?", answer: "Bij 380 kWh per paneel zijn dat acht panelen op jaarbasis. De werkelijke opbrengst hangt af van je dak en de installatie." },
    { question: "Kun je te veel zonnepanelen hebben?", answer: "Ja, financieel kan een uitbreiding minder interessant zijn als je veel extra stroom teruglevert." },
    { question: "Moet ik extra zonnepanelen plaatsen voor een warmtepomp?", answer: "Niet noodzakelijk. Kijk eerst naar je huidige opwekking, warmtevraag en het verwachte extra verbruik.", links: [{ tekst: "Kun je met zonnepanelen je warmtepomp laten draaien?", href: "/kennis/warmtepomp-op-zonnepanelen" }] },
    { question: "Hoe lang duurt de installatie van zonnepanelen?", answer: "De zonnepanelen worden in één dag geplaatst, van de aankomst van de installateurs tot de oplevering van een werkend systeem. Gijs regelt de plaatsing voor je." },
    { question: "Moet ik extra dakpannen klaarleggen?", answer: "Ja. Er sneuvelen altijd wat dakpannen bij het plaatsen van zonnepanelen, dus zorg dat er extra dakpannen aanwezig zijn." },
    { question: "Waar komt de omvormer?", answer: "Bij het plaatsen van zonnepanelen wordt ook een omvormer geïnstalleerd, waarvoor voldoende werkruimte nodig is.", links: [{ tekst: "Wat is het verschil tussen een omvormer en micro-omvormers?", href: "/kennis/verschil-omvormer-en-micro-omvormers" }] },
    { question: "Hoe lopen de kabels naar de meterkast?", answer: "Er worden gaten geboord door het dak voor de kabel. Vanaf daar worden kabels naar de meterkast getrokken; Gijs probeert deze zoveel mogelijk in het huis te verwerken (uit het zicht), al kan dit niet altijd worden gegarandeerd." },
    { question: "Moet ik mijn zonnepanelen zelf aanmelden?", answer: "Ja. Vanwege de privacywetgeving mogen Gijs en de installateur dit niet voor je doen. Je meldt de zonnepanelen zelf aan via www.energieleveren.nl." },
    { question: "Hoe werkt de monitoring?", answer: "Het kan zijn dat de omvormer na oplevering nog geregistreerd moet worden om te kunnen monitoren; houd hiervoor je mail in de gaten." },
    { question: "Welke zonnepanelen gebruikt Gijs?", answer: "Gijs werkt met verschillende soorten zonnepanelen, waaronder dubbelglas panelen en volledig zwarte panelen." },
    { question: "Wat betekent Wp?", answer: "Wp staat voor wattpiek: het vermogen dat een zonnepaneel onder standaard testomstandigheden kan leveren." },
    { question: item.question, answer: item.answer },
    { question: "Wat moet ik regelen voordat de panelen worden gelegd?", answer: "Gijs bespreekt dit vooraf met je, zodat je weet waar je aan toe bent. Een paar praktische punten:", punten: VOORWAARDEN.slice(0, 5) },
    { question: "Wat gebeurt er tijdens de installatie?", answer: "Goed om te weten voor de dag zelf:", punten: VOORWAARDEN.slice(5) },
    { question: "Moet ik na de installatie nog iets doen?", answer: "Nog een paar laatste puntjes als alles klaar is:", punten: NA_INSTALLATIE.map(p => `${p.title}: ${p.text}`) },
  ];

  return (
    <RegioMain>
      <RegioBreadcrumb crumbs={[
        { naam: "Home", url: "/" },
        { naam: "Maatregelen", url: "/maatregelen" },
        { naam: "Zonnepanelen", url: "/maatregelen/" + item.slug },
      ]} />

      {/* Het FAQPage-schema komt uit FAQAccordion zelf, dus niet hier nogmaals. */}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Zonnepanelen plaatsen",
        serviceType: "Plaatsen van zonnepanelen",
        description: "Gijs kijkt onafhankelijk hoeveel zonnepanelen bij je woning passen en regelt ook de plaatsing: één aanspreekpunt van advies tot oplevering.",
        url: SITE_URL + "/maatregelen/" + item.slug,
        provider: { "@id": SITE_URL + "/#organization" },
        areaServed: { "@type": "Country", name: "Nederland" },
      }} />

      <header className="pt-2 lg:pt-6 mb-14 md:mb-20">
        <p className={EYEBROW + " mb-4"}>Zonnepanelen</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 lg:items-stretch">
          <div className="flex flex-col gap-5">
            <h1 className={HERO_H1} style={titelOvergang("maatregel-" + item.slug)}>Zonnepanelen voor jouw woning</h1>
            <p className={HERO_INTRO}>
              Zonnepanelen zetten zonlicht om in elektriciteit die je in huis kunt gebruiken. Gijs kijkt eerst hoeveel
              panelen bij jouw dak en stroomverbruik passen, ook met het oog op later. Daarna regelen we de plaatsing in één dag.
            </p>
            <GoogleScore />
            <div className="flex flex-wrap items-center gap-3">
              <VerduurzaamKnop href={startScanHref} size="lg" />
              <VraagKnop size="lg" />
              <WhatsAppKnop plaats="maatregelpagina_hero" size="lg" />
            </div>
            <p className="text-[15px] leading-relaxed text-[var(--text-muted)]">
              Gratis en vrijblijvend. <a href="#aantal" className={TEKSTLINK}>Bereken hoeveel panelen je nodig hebt</a>, of bel{" "}
              <a href={CONTACT.phoneHref} className={TEKSTLINK}>{CONTACT.phone}</a>.
            </p>
          </div>
          <figure className="m-0 group/hero">
            <FotoOvergang id={"maatregel-" + item.slug}>
              <div className="relative aspect-[3/2] lg:aspect-auto lg:h-full overflow-hidden rounded-[var(--radius-xl)] bg-[var(--grey-050)]">
                <Image src="/images/maatregelen/zonnepanelen/zonnepanelen-hero-dak.jpg"
                  alt="Zonnepanelen op een schuin pannendak tegen een blauwe lucht" fill priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-[65%_85%] transition-transform duration-700 ease-out will-change-transform group-hover/hero:scale-[1.03]" />
              </div>
            </FotoOvergang>
          </figure>
        </div>
      </header>

      <MeasureSectionNav tweeRegelsMobiel sections={[
        { id: "waarom-gijs", label: "Waarom Gijs" },
        { id: "wat-is-het", label: "Wat is het?" },
        { id: "plaatsen", label: "Plaatsen" },
        { id: "aantal", label: "Hoeveel panelen?" },
        { id: "voorbeelden", label: "Voorbeelden" },
        { id: "veelgestelde-vragen", label: "Vragen" },
      ]} />

      <section id="waarom-gijs" className={SECTIE + " mt-8 lg:mt-12"}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] gap-8 lg:gap-14 items-stretch">
          <div className="flex flex-col gap-4 max-w-3xl">
            <p className={EYEBROW}>Waarom Gijs?</p>
            <h2 className={H2}>Waarom zonnepanelen via Gijs?</h2>
            <p className={TEKST}>
              Hoeveel zonnepanelen bij je passen, hangt af van je dak, je stroomverbruik en je plannen voor later. Daar hoef
              je zelf niet technisch uit te komen. Tijdens een energiescan bekijkt een adviseur van Gijs je dak en de beschikbare
              ruimte, en bespreekt welke oplossing past. Soms levert een andere maatregel eerst meer op, en dat hoor je dan ook.
            </p>
            <p className={TEKST}>
              Kies je voor zonnepanelen? Dan regelen we ook de plaatsing. Je hebt één aanspreekpunt, van het advies tot de
              oplevering.
            </p>
          </div>

          <aside aria-labelledby="naud-titel" className="flex flex-col gap-5 rounded-[var(--radius-lg)] bg-[var(--accent-100)] p-6 sm:p-8">
            <div className="flex items-center gap-4">
              <AdviseurFoto src={ADVISEUR_FOTO.naud.src} alt={ADVISEUR_FOTO.naud.alt} className="size-20 sm:size-24" />
              <h3 id="naud-titel" className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[var(--gijs-donkergroen)]">Naud helpt je graag!</h3>
            </div>
            <p className="text-[15px] leading-relaxed text-zinc-700 [text-wrap:pretty]">
              Hij kijkt samen met je naar je woning en vertelt je eerlijk wat er mogelijk is, ook als een andere stap eerst
              slimmer is.
            </p>
            <p className="text-[15px] leading-relaxed text-zinc-700 [text-wrap:pretty]">
              Hij kijkt onafhankelijk naar jouw woning, is je aanspreekpunt en geeft je advies. Hierbij regelt hij ook de
              uitvoering.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2">
              <WhatsAppKnop plaats="maatregelpagina_waarom_gijs" size="md" variant="primary" />
              <p className="text-[15px] text-zinc-700">
                of <Link href="/contact" className={TEKSTLINK}>neem contact op</Link>
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-14 lg:mt-16">
          <h3 className={H3_GROOT}>Soms is een andere stap slimmer</h3>
          <p className={LEAD + " mt-3 mb-8"}>We kijken wat jouw woning nodig heeft en regelen ook de uitvoering van die maatregelen.</p>
          <ul className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3 min-[480px]:gap-4 lg:gap-5">
            {ANDERE_STAPPEN.map(stap => (
              <li key={stap.titel} className="flex flex-row min-[480px]:flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white">
                <div className="relative w-28 shrink-0 min-[480px]:w-auto min-[480px]:aspect-[4/3] bg-[var(--grey-050)]">
                  <Image src={stap.foto} alt={stap.alt} fill sizes="(max-width: 480px) 112px, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 min-[480px]:gap-2 p-4 min-[480px]:p-5">
                  <h4 className={KAARTKOP}>{stap.titel}</h4>
                  <p className={KAARTTEKST}>{stap.tekst}</p>
                  <Link href={stap.href} className="mt-auto inline-flex items-center gap-1 pt-1 text-[15px] font-semibold text-[var(--accent-700)] no-underline hover:text-[var(--gijs-donkergroen)]">
                    Lees meer<span className="sr-only"> over {stap.titel.toLowerCase()}</span> <Icon name="arrow-right" size="sm" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <GoogleReviewsSectie className={SECTIE} titel="Ervaringen met Gijs"
        intro="Lees hoe andere woningeigenaren de begeleiding, het advies en de uitvoering via Gijs hebben ervaren." />

      <section id="wat-is-het" className={SECTIE}>
        <div className={GRIJS_BLOK}>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch mb-10">
            <div className="flex flex-col gap-4">
              <p className={EYEBROW}>Uitleg</p>
              <h2 className={H2}>Wat zijn zonnepanelen?</h2>
              <p className={LEAD}>Zie zonnepanelen als je eigen stroomfabriek op het dak.</p>
              <p className={TEKST}>
                De zonnepanelen wekken stroom op. De omvormer maakt deze stroom bruikbaar voor de woning, waarna de meterkast
                de stroom verdeelt zodat apparaten in huis deze kunnen gebruiken. Heb je ook een{" "}
                <Link href="/maatregelen/thuisbatterij" className={TEKSTLINK}>thuisbatterij</Link>? Dan kan overtollige stroom
                worden opgeslagen voor later gebruik. Met een <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>warmtepomp</Link>{" "}
                gebruik je ook een deel van je zonnestroom om je huis te verwarmen. Lees meer in{" "}
                <Link href="/kennis/warmtepomp-op-zonnepanelen" className={TEKSTLINK}>Kun je met zonnepanelen je warmtepomp laten draaien?</Link>
              </p>
            </div>

            {/* De kaarten vullen de hoogte van de tekstkolom: geen lege ruimte eronder. */}
            <ul className="grid grid-cols-2 auto-rows-fr gap-3 sm:gap-4">
              {ONDERDELEN.map(deel => (
                <li key={deel.title} className={WIT_BLOK + " flex flex-col gap-2 !p-5"}>
                  <Icon name={deel.icon} size="md" className="text-[var(--accent-700)]" />
                  <p className={KAARTKOP}>{deel.title}</p>
                  <p className="text-[14px] leading-relaxed text-[var(--text-muted)]">{deel.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <details className="group">
            <summary className={UITKLAP + " mx-auto w-fit"}>
              <span className="group-open:hidden">Bekijk hoe een zonnepanelensysteem werkt</span>
              <span className="hidden group-open:inline">Verberg de uitleg</span>
              <Icon name="chevron-down" size="sm" className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="mt-8 max-w-[1000px] mx-auto">
              <Image
                src="/images/maatregelen/zonnepanelen/zonnepanelen-uitlegvisual-v2.png"
                alt="Schema van een zonnepanelensysteem: 1 zonnepanelen wekken stroom op, 2 regelaar verdeelt de stroom, 3 thuisbatterij slaat stroom op voor later gebruik, 4 omvormer maakt stroom bruikbaar, 5 meterkast verdeelt stroom, 6 apparaten in huis gebruiken de stroom"
                width={2758}
                height={1216}
                quality={100}
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="w-full h-auto"
              />
            </div>
          </details>

          <div className="mt-10 flex flex-col gap-6 rounded-[var(--radius-lg)] bg-white p-6 sm:p-8 md:flex-row md:items-center md:gap-10">
            <div className="flex flex-col gap-2 md:flex-1">
              <h3 className={KAARTKOP}>Passen zonnepanelen bij mijn woning?</h3>
              <p className={KAARTTEKST}>Tijdens de energiescan beoordeelt Gijs samen met jou onder meer het volgende:</p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:flex-[1.6]">
              {PAST_HET.map(punt => (
                <li key={punt} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
                  <Icon name="check" size="sm" className="mt-1 shrink-0 text-[var(--accent-600)]" />
                  <span>{punt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="plaatsen" className={SECTIE}>
        <Kop eyebrow="Zonnepanelen laten plaatsen" titel="Zonnepanelen laten plaatsen: hoe werkt dat?"
          lead="Gijs regelt de plaatsing van je zonnepanelen. De installateurs plaatsen ze in één dag, volgens een vaste aanpak. Zo weet je precies wat je kunt verwachten." />
        <ZonnepanelenInstallatieAnimatie />
      </section>

      {/* Redactieconcept december 2026: hoeveel zonnepanelen heb je nodig? Per vraag één kaart:
          kop, één zin uitleg, tabel of grafiek, bron. */}
      <section id="aantal" className={SECTIE}>
        <Kop eyebrow="Rekenhulp" titel="Hoeveel zonnepanelen heb je nodig?" lead={<>
          Dat hangt af van je stroomverbruik, het vermogen van de panelen en de ligging van je dak. Zeker nu de{" "}
          <Link href="/kennis/salderen-stopt-2027-thuisbatterij" className={TEKSTLINK}>salderingsregeling stopt</Link>, is
          zoveel mogelijk opwekken niet altijd de voordeligste keuze.
        </>} />

        <ZonnepanelenAantalCalculator />
        <p className={BRON + " mt-3 max-w-3xl"}>
          Indicatief: 380 kWh per paneel van 435 Wp per jaar, afgeleid van{" "}
          <a href={MC_OPBRENGST_URL} target="_blank" rel="noopener noreferrer" className={BRONLINK}>Milieu Centraal</a>. Dakfactoren:{" "}
          <a href={MC_DAK_URL} target="_blank" rel="noopener noreferrer" className={BRONLINK}>Milieu Centraal</a>.
        </p>

        <div className="mt-8 flex flex-col gap-5 rounded-[var(--radius-lg)] bg-[var(--accent-100)] p-6 sm:p-7 md:flex-row md:items-center md:justify-between md:gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h3 className={KAARTKOP}>Hoeveel zonnepanelen passen bij jouw woning?</h3>
            <p className={KAARTTEKST + " !text-zinc-700"}>
              Tijdens een gratis en vrijblijvende energiescan kijken we samen naar jouw dak, energieverbruik en toekomstplannen.
            </p>
          </div>
          <div className="shrink-0">
            <WhatsAppKnop plaats="maatregelpagina_calculator" size="md" variant="primary" />
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          <li className={KAART_VRAAG}>
            <h3 className={KAART_VRAAG_KOP}>Hoeveel panelen bij jouw verbruik?</h3>
            <p className={KAARTTEKST}>Je jaarverbruik vind je op je jaarlijkse energierekening.</p>
            <Tabel
              bijschrift="Aantal zonnepanelen per jaarverbruik bij 380 kWh per paneel"
              kop={["Jaarverbruik", "Aantal panelen"]}
              rechts={[1]}
              minBreedte={240}
              rijen={VERBRUIK_TABEL.map(v => [`${getal(v)} kWh`, String(panelenVoorJaarverbruik(v, perPaneel435))])}
            />
            <p className={BRON + " mt-auto"}>380 kWh per paneel per jaar, naar boven afgerond.</p>
          </li>
          <li className={KAART_VRAAG}>
            <h3 className={KAART_VRAAG_KOP}>Kun je met krachtigere panelen minder plaatsen?</h3>
            <p className={KAARTTEKST}>
              Soms één paneel minder. Handig bij weinig dakruimte, maar het krachtigste paneel is niet automatisch de beste keuze.
            </p>
            <Tabel
              bijschrift="Opbrengst per paneel en aantal panelen bij 4.000 kWh per paneelvermogen"
              kop={["Vermogen", "Per paneel", "Bij 4.000 kWh"]}
              rechts={[1, 2]}
              minBreedte={260}
              rijen={CALCULATOR_VERMOGENS.map(wp => {
                const p = opbrengstVoorDak(wp, "Zuid", 30);
                return [`${wp} Wp`, `${getal(Math.round(p))} kWh`, `${panelenVoorJaarverbruik(4000, p)} panelen`];
              })}
            />
            <p className={BRON + " mt-auto"}>Wattpiek is het vermogen onder testomstandigheden, niet de jaaropbrengst. Gelijke omstandigheden: zuid, 30 graden.</p>
          </li>
          <li className={KAART_VRAAG}>
            <h3 className={KAART_VRAAG_KOP}>Welke invloed heeft jouw dak?</h3>
            <p className={KAARTTEKST}>Acht panelen van 435 Wp, 30 graden helling. Oost en west leveren minder, maar meer verspreid over de dag.</p>
            <div className="my-2"><DakrichtingGrafiek /></div>
            <p className={BRON + " mt-auto"}>
              Factoren: <a href={MC_DAK_URL} target="_blank" rel="noopener noreferrer" className={BRONLINK}>Milieu Centraal</a>. Schaduw niet meegerekend.
            </p>
          </li>
          <li className={KAART_VRAAG}>
            <h3 className={KAART_VRAAG_KOP}>En als je later een warmtepomp of elektrische auto neemt?</h3>
            <p className={KAARTTEKST}>
              Een warmtepomp vraagt vooral stroom in de winter, als panelen het minst opwekken.{" "}
              <Link href="/kennis/warmtepomp-op-zonnepanelen" className={TEKSTLINK}>Lees meer</Link>
            </p>
            <div className="my-2"><ToekomstVerbruikGrafiek /></div>
            <p className={BRON + " mt-auto"}>Fictieve scenario&apos;s, geen praktijkcijfers. 380 kWh per paneel.</p>
          </li>
        </ul>
      </section>

      <section id="dak-vol" className={SECTIE}>
        <div className={GRIJS_BLOK}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 lg:items-center">
            <div className="flex flex-col gap-4">
              <p className={EYEBROW}>Van berekening naar keuze</p>
              <h2 className={H2}>Is het verstandig om je hele dak vol te leggen?</h2>
              <p className={TEKST}>
                Vanaf 1 januari 2027 stopt de salderingsregeling. Wek je evenveel op als je verbruikt, dan lever je overdag vaak
                stroom terug en koop je &apos;s avonds weer in. Extra panelen zijn dus alleen interessant als de extra opbrengst
                opweegt tegen de extra investering.
              </p>
              <p className={TEKST}>
                Meer van je eigen stroom gebruiken? Lees over{" "}
                <Link href="/kennis/slimme-apparaten-na-salderen" className={TEKSTLINK}>slimme apparaten</Link> en een{" "}
                <Link href="/kennis/energiemanagementsysteem-ems" className={TEKSTLINK}>energiemanagementsysteem</Link>.
              </p>
            </div>
            <Tabel
              bijschrift="Waar je op let per situatie"
              kop={["Jouw situatie", "Waar let je op?"]}
              minBreedte={280}
              breedtes={["44%", "56%"]}
              rijen={SITUATIES.map(([a, b]) => [<strong key={a}>{a}</strong>, b])}
            />
          </div>

          <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[var(--radius-lg)] bg-white md:grid-cols-2">
            <div className="flex flex-col justify-center gap-3 p-6 sm:p-8">
              <h3 className={H3_GROOT}>Hoeveel zonnepanelen heb je uiteindelijk nodig?</h3>
              <p className={TEKST}>
                Bij 3.000 kWh per jaar zijn dat ongeveer acht panelen. Dat is niet automatisch het voordeligste aantal. Stem het
                af op je dak, je huidige en toekomstige verbruik en hoeveel zonnestroom je zelf gebruikt.
              </p>
            </div>
            <div className="relative aspect-[3/2] md:aspect-auto md:min-h-[280px] bg-[var(--grey-050)]">
              <Image src="/images/maatregelen/zonnepanelen/zonnepanelen-schuin-dak.jpg"
                alt="Zonnepanelen op het schuine pannendak van een woning"
                fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section id="voordelen" className={SECTIE}>
        <Kop eyebrow="Voordelen" titel="Wat leveren zonnepanelen van Gijs je op?" />
        <ul className={RASTER + " gap-4 lg:gap-5"}>
          {VOORDELEN.map((v, i) => (
            <li key={v.title} className={"flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-6 sm:p-8 " + RASTER_CEL(VOORDELEN.length, i)}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-tint)] text-[var(--accent-700)]">
                <Icon name={v.icon} size="md" />
              </span>
              <h3 className={KAARTKOP}>{v.title}</h3>
              <p className={KAARTTEKST}>{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="voorbeelden" className={SECTIE}>
        <Kop eyebrow="Voorbeelden" titel="Voorbeelden van zonnepanelen"
          lead="Gijs werkt met verschillende zonnepanelen. Hieronder zie je een aantal voorbeelden, elk met eigen technische eigenschappen. Welk paneel bij jouw woning past, bekijken we samen met jou." />
        <ul className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-3 sm:gap-4 mb-8">
          {ZONNEPANEEL_MERKEN.map(merk => (
            <li key={merk.merk + merk.naam} className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-4 sm:p-5">
              <div className="rounded-[var(--radius-md)] overflow-hidden bg-[var(--grey-050)] aspect-[4/3] flex items-center justify-center">
                <Image src={merk.image} alt={merk.imageAlt} width={600} height={600} className="max-w-[80%] max-h-[85%] object-contain" />
              </div>
              <div>
                <h3 className={KAARTKOP}>{merk.merk}</h3>
                <p className="text-sm text-zinc-500">{merk.naam}</p>
              </div>
              <ul className="mt-auto flex flex-col gap-2 border-t border-[var(--border-default)] pt-4 text-sm text-zinc-700">
                {[merk.vermogen, merk.garantieProduct, merk.garantieVermogen].map(regel => (
                  <li key={regel} className="flex items-start gap-2">
                    <Icon name="check" size="sm" className="mt-0.5 text-[var(--accent-600)] shrink-0" />
                    <span>{regel}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <TechnicalDetails id="technische-gegevens">
          <div className="flex flex-col gap-10">
            <div>
              <div className="tabel-mobiel tabel-mobiel--naast overflow-x-auto rounded-[var(--radius-card)] border border-[var(--border-default)] mb-3">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-[var(--surface-muted)]">
                      {["Paneel", "Vermogen", "Module-efficiëntie", "Afmetingen", "Gewicht"].map(k => (
                        <th key={k} scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">{k}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-default)]">
                    {ZONNEPANEEL_MERKEN.map(merk => (
                      <tr key={merk.merk + merk.naam}>
                        <td className="px-5 py-4 whitespace-nowrap">
                          <div className="font-bold text-[var(--gijs-donkergroen)]">{merk.merk}</div>
                          <div className="text-sm text-zinc-500">{merk.naam}</div>
                        </td>
                        <td data-label="Vermogen" className="px-5 py-4 text-zinc-700 whitespace-nowrap">{merk.vermogen}</td>
                        <td data-label="Module-efficiëntie" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{merk.rendement}</td>
                        <td data-label="Afmetingen" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{merk.afmetingen}</td>
                        <td data-label="Gewicht" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{merk.gewicht}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-zinc-500">
                Het all-black zonnepaneel is er in twee uitvoeringen. Die zijn hierboven samengevat tot één rij; de volledige,
                losse gegevens per uitvoering staan hieronder.
              </p>
            </div>
            {ZONNEPANEEL_PRODUCTEN.map(product => (
              <div key={product.naam}>
                <h3 className="font-bold text-lg text-[var(--gijs-donkergroen)] mb-1">{product.naam}</h3>
                <p className="text-sm text-zinc-500 mb-4">
                  {product.celtype} · {product.aantalCellen} cellen · {product.junctionBox}
                  {product.connector ? ` · Connector: ${product.connector}` : ""} · Max. systeemspanning:{" "}
                  {product.maxSysteemspanning} · Mechanische belasting: {product.mechanischeBelasting}
                </p>
                <div className="tabel-mobiel tabel-mobiel--naast overflow-x-auto rounded-[var(--radius-card)] border border-[var(--border-default)]">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="bg-[var(--surface-muted)]">
                        {["Uitvoering", "Pmax (STC)", "Pmax (NOCT)", "Voc", "Vmp", "Isc", "Imp", "Rendement"].map(k => (
                          <th key={k} scope="col" className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-zinc-500">{k}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {product.varianten.map((variant, i) => (
                        <tr key={variant.type} className={i % 2 === 1 ? "bg-[var(--surface-muted)]/40" : undefined}>
                          <td className="px-5 py-4 font-bold text-[var(--gijs-donkergroen)] whitespace-nowrap">{variant.type}</td>
                          <td data-label="Pmax (STC)" className="px-5 py-4 text-zinc-700 whitespace-nowrap">{variant.pmaxStc}</td>
                          <td data-label="Pmax (NOCT)" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{variant.pmaxNoct}</td>
                          <td data-label="Voc" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{variant.vocStc}</td>
                          <td data-label="Vmp" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{variant.vmpStc}</td>
                          <td data-label="Isc" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{variant.iscStc}</td>
                          <td data-label="Imp" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{variant.impStc}</td>
                          <td data-label="Rendement" className="px-5 py-4 text-zinc-600 whitespace-nowrap">{variant.efficientie}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-zinc-500 mt-2">
                  STC: 1000 W/m², 25°C celtemperatuur, AM1.5. NOCT: 800 W/m², 20°C omgevingstemperatuur, 1 m/s wind.
                </p>
              </div>
            ))}
          </div>
        </TechnicalDetails>
      </section>

      <section id="kennis" className={SECTIE}>
        <Kop eyebrow="Kennis" titel="Meer weten over zonnepanelen?" />
        <ArtikelKaarten rustig slugs={["hoeveel-stroom-leveren-zonnepanelen-op", "zonnepanelen-vallen-uit-als-de-zon-schijnt", "zonnepanelen-rendabel-zonder-salderen", "salderen-stopt-2027-thuisbatterij"]} rij />
      </section>

      <section id="veelgestelde-vragen" className={SECTIE}>
        <h2 className={H2 + " mb-8 max-w-3xl"}>Veelgestelde vragen over zonnepanelen</h2>
        <div className="max-w-3xl">
          <FAQAccordion items={faqItems} className="[&_.gijs-accordion__trigger]:py-6 [&_.gijs-accordion__trigger]:text-base md:[&_.gijs-accordion__trigger]:text-lg" />
          <Link href="/kennis#veelgestelde-vragen" className="mt-6 text-[15px] font-semibold text-[var(--accent-700)] hover:text-[var(--gijs-donkergroen)] inline-flex items-center gap-1 no-underline">
            Bekijk alle veelgestelde vragen <Icon name="arrow-right" size="sm" />
          </Link>
        </div>
      </section>

      <MeasureAfsluitStrook titel="Ontdek hoeveel zonnepanelen jij nodig hebt" tekst={VRAAG_TEKST.zonnepanelen} woningscanHref={startScanHref} />

      <MeasureRegioLink voorbeeld={[
        "Zonnepanelen in je eigen gemeente? Lees bijvoorbeeld over ",
        { tekst: "zonnepanelen in Holten", href: "/regio/overijssel/rijssen-holten/holten" },
        ", waar veel woningen op ruime percelen aan de bosrand staan, of over ",
        { tekst: "zonnepanelen in Borne", href: "/regio/overijssel/borne" },
        ".",
      ]} />
    </RegioMain>
  );
}
