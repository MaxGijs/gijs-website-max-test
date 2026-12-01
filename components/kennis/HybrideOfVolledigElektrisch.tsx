import Link from "next/link";
import { TEKSTLINK } from "@/components/regio/regio-template-styles";
import { ArtikelCta } from "@/components/kennis/ArtikelCta";
import { ArtikelH2, Tabel } from "@/components/kennis/ArtikelOpmaak";
import { AdviseurBlok, ADVISEUR_FOTO } from "@/components/regio/VerhaalSecties";

/** Inleiding boven de hero-foto. */
export function HybrideOfVolledigElektrischInleiding({ className }: { className?: string }) {
  return (
    <p className={className}>
      Je wilt graag minder gas gebruiken, maar vindt het zonde om een goed werkende cv-ketel weg te doen. Tegelijkertijd
      wil je niet nu een hybride warmtepomp kopen om er over een paar jaar achter te komen dat je beter direct volledig
      elektrisch had kunnen gaan. Andersom wil je ook niet onnodig veel investeren om helemaal van het gas af te gaan,
      terwijl je woning daar misschien nog niet geschikt voor is. Wanneer maak je dan de juiste keuze?
    </p>
  );
}

export function HybrideOfVolledigElektrisch({ slug }: { slug: string }) {
  return (
    <>
      <ArtikelH2 id="verschil">Wat is het verschil tussen hybride en volledig elektrisch?</ArtikelH2>
      <p>
        Een hybride warmtepomp werkt samen met je cv-ketel. De warmtepomp verwarmt je woning, terwijl je cv-ketel
        bijspringt wanneer dat nodig is en doorgaans zorgt voor warm douche- en kraanwater. Een volledig elektrische
        warmtepomp neemt al deze taken over, waardoor je geen cv-ketel meer nodig hebt. Daarnaast heb je nog een derde
        optie, namelijk de all-electric-ready warmtepomp. Hiermee kun je nu hybride verwarmen en later, wanneer je woning
        daarvoor geschikt is, volledig elektrisch gaan. Dat heeft aan het eind van de streep niet alleen gevolgen voor je
        energieverbruik, maar ook voor de investering, de nodige aanpassingen aan je woning en de kosten die je in de
        toekomst maakt.
      </p>
      <Tabel
        bijschrift="Verschillen tussen een hybride, een all-electric-ready en een volledig elektrische warmtepomp"
        kop={["", "Hybride", "All-electric-ready", "Volledig elektrisch"]}
        minBreedte={620}
        rijen={[
          [<strong>Investering</strong>, "Doorgaans lager", "Vaak hoger dan hybride", "Doorgaans hoger"],
          [<strong>Cv-ketel</strong>, "Blijft nodig", "Tijdelijk nodig", "Niet nodig"],
          [<strong>Gasverbruik</strong>, "Daalt aanzienlijk", "Daalt en kan later verdwijnen", "Geen gas voor verwarming en warm water"],
          [<strong>Elektriciteitsverbruik</strong>, "Neemt toe", "Neemt verder toe bij overstap", "Neemt doorgaans sterker toe"],
          [<strong>Isolatie</strong>, "Ook mogelijk bij matige isolatie", "Stapsgewijs verbeteren indien nodig", "Voldoende isolatie belangrijk"],
          [<strong>Radiatoren</strong>, "Vaak te behouden", "Eventueel later aanpassen", "Mogelijk direct aanpassen"],
          [<strong>Warmwatervat</strong>, "Meestal niet nodig", "Meestal nodig bij overstap", "Meestal nodig"],
          [<strong>Vaste gaskosten</strong>, "Blijven bestaan", "Kunnen later vervallen", "Vervallen bij verwijdering gasaansluiting"],
          [<strong>Onderhoud</strong>, "Warmtepomp en cv-ketel", "Tot de overstap beide", "Geen cv-ketel meer"],
          [<strong>Subsidie</strong>, "Mogelijk", "Mogelijk", "Mogelijk"],
          [<strong>Later van het gas af</strong>, "Mogelijk nieuwe warmtepomp nodig", "Mogelijk met dezelfde warmtepomp", "Al elektrisch verwarmen"],
        ]}
      />

      <div className="my-8">
        <AdviseurBlok compact foto={ADVISEUR_FOTO.thom} titel="Wil je nu al een warmtepomp laten plaatsen?" plaats="kennis_adviseurblok">{null}
        </AdviseurBlok>
      </div>

      <ArtikelH2 id="hybride">Wanneer kies je voor een hybride warmtepomp?</ArtikelH2>
      <p>
        Heb je nog een relatief nieuwe cv-ketel en is je woning niet overal goed geïsoleerd? Dan kan een{" "}
        <Link href="/maatregelen/warmtepomp" className={TEKSTLINK}>hybride warmtepomp</Link> zeker een interessante optie
        zijn. Je maakt gebruik van je bestaande installatie, hoeft doorgaans minder aanpassingen aan je woning te doen en
        kunt ondertussen al besparen op je gasverbruik. Daar staat tegenover dat je, ongeacht hoeveel gas je straks nog
        gebruikt, blijft betalen voor je gasaansluiting. Daarnaast moet je rekening houden met het onderhoud en de
        uiteindelijke vervanging van je cv-ketel. Wil je binnen enkele jaren helemaal van het gas af? Dan kan een gewone
        hybride warmtepomp achteraf een dure tussenstap blijken.
      </p>

      <ArtikelH2 id="all-electric-ready">Nu hybride en straks volledig elektrisch? Kijk dan naar all-electric-ready</ArtikelH2>
      <p>
        Misschien wil je dus uiteindelijk helemaal van het gas af, maar ben je nog niet klaar met het verduurzamen van je
        woning. In dat geval kan een all-electric-ready warmtepomp interessant zijn. Deze werkt eerst samen met je
        cv-ketel, maar kan onder de juiste voorwaarden later zelfstandig je woning verwarmen. Stel dat je de komende jaren
        nog je <Link href="/maatregelen/dakisolatie" className={TEKSTLINK}>dak wilt isoleren</Link>, je oude{" "}
        <Link href="/maatregelen/isolatieglas" className={TEKSTLINK}>beglazing</Link> wilt vervangen of vloerverwarming
        wilt aanleggen, dan kun je ondertussen al besparen op je gasverbruik. Zodra je woning geschikt is om volledig
        elektrisch te verwarmen, hoef je niet noodzakelijkerwijs opnieuw een warmtepomp aan te schaffen.
      </p>
      <p>
        Waarom zou je dan niet altijd voor een all-electric-ready warmtepomp kiezen? Je investeert doorgaans meer dan bij
        een gewone hybride warmtepomp, terwijl je misschien helemaal geen gebruik gaat maken van die mogelijkheid.
        Daarnaast betekent all-electric-ready niet dat je zonder verdere investeringen van het gas af kunt. Zo heb je
        meestal nog een warmwatervat nodig en moet de warmtepomp voldoende vermogen hebben om je woning ook op koude dagen
        zelfstandig warm te houden. Het is dus belangrijk om nu al te weten hoeveel warmte je woning straks, na het
        isoleren, nodig heeft.
      </p>

      <ArtikelH2 id="volledig-elektrisch">Wanneer kies je voor een volledig elektrische warmtepomp?</ArtikelH2>
      <p>
        Heb je de afgelopen jaren al geïnvesteerd in het isoleren van je woning en is je cv-ketel binnenkort aan
        vervanging toe? Waarom zou je dan nog investeren in een nieuwe cv-ketel als je deze misschien helemaal niet meer
        nodig hebt? Door direct volledig elektrisch te gaan, voorkom je deze investering en hoef je ook geen gas meer te
        gebruiken voor je verwarming en warm water. Kook je daarnaast elektrisch en gebruik je verder geen gas? Dan kun je
        ook je gasaansluiting laten verwijderen, waardoor je niet langer de vaste kosten daarvan betaalt.
      </p>
      <p>
        Toch betekent een goed geïsoleerde woning niet meteen dat je volledig elektrisch kunt verwarmen. Zo kan het zijn
        dat je huidige radiatoren onvoldoende warmte afgeven wanneer het water minder heet is dan bij je cv-ketel.
        Hierdoor moet je mogelijk op een hogere temperatuur verwarmen, waardoor je meer elektriciteit verbruikt dan nodig
        is. Ook moet je ruimte hebben voor een warmwatervat en kan het zijn dat je elektrische aansluiting aangepast moet
        worden. Het is daarom belangrijk om niet alleen te kijken naar wat je bespaart door van het gas af te gaan, maar
        ook naar wat je daarvoor nog aan je woning moet doen.
      </p>

      <ArtikelH2 id="welke-past">Welke warmtepomp past bij jouw woning?</ArtikelH2>
      <p>
        Misschien is een hybride warmtepomp op dit moment financieel het meest interessant, maar hoe zit dat over vijf of
        tien jaar? Wanneer je in de tussentijd nog gaat isoleren of je cv-ketel moet vervangen, kan die keuze er ineens
        heel anders uitzien. Andersom heeft het weinig zin om nu extra te investeren in een all-electric-ready warmtepomp
        als je helemaal niet van plan bent om van het gas af te gaan.
      </p>
      <p>
        Tijdens een gratis en vrijblijvende energiescan kijken we bij Gijs daarom niet alleen naar welke warmtepomp op dit
        moment bij jouw woning past, maar ook naar wat je de komende jaren nog wilt verduurzamen. Zo weet je waarin je het
        beste kunt investeren, in welke volgorde je dat het beste kunt doen, hoeveel je kunt besparen en welke subsidies je
        daarvoor kunt krijgen. Vervolgens kunnen we ook de uitvoering voor je verzorgen.
      </p>

      <ArtikelCta
        slug={slug}
        titel="Benieuwd welke warmtepomp bij jouw woning past?"
        knopTekst="Vraag een gratis en vrijblijvende energiescan aan"
      />
    </>
  );
}
