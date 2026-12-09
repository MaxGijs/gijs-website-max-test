import Image from "next/image";
import { Planner } from "@/components/Planner";
import { BRONNEN, leesBron } from "@/lib/maatregelen";

// De pagina waar de knoppen op de sites naartoe leiden, bijvoorbeeld:
//   /?bron=groeninjestraat        "Ik wil mijn woning verduurzamen"
//   /?bron=jouw-energieloket      "Energiescan aanvragen"
//   /?bron=energieloket-twente    "Gratis advies"

export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const ruw = (await searchParams).bron;
  const bron = leesBron(Array.isArray(ruw) ? ruw[0] : ruw);
  const testmodus = process.env.PLANNER_TESTMODUS === "1";
  return (
    <>
      {testmodus && <div className="testbalk" role="note">Testomgeving: er worden geen echte afspraken gemaakt en er gaan geen berichten naar klanten.</div>}
      <header className="kop">
        <div className="kop-binnen">
          <Image src="/logo.png" alt="Gijs, groen in je straat" width={912} height={520} priority />
          {bron !== "direct" && <span className="kop-bron">Via {BRONNEN[bron]}</span>}
        </div>
      </header>
      <main className="pagina">
        <div className="intro">
          <h1>Plan je gratis energiescan</h1>
          <p>Een adviseur van Gijs komt bij je thuis en bekijkt welke maatregelen bij jouw woning passen. Het bezoek duurt ongeveer anderhalf uur en kost je niets.</p>
        </div>
        <Planner bron={bron} />
      </main>
      <footer className="voet">Vragen? Bel Gijs op 074 - 234 0 777 (werkdagen 08:30–17:30) of mail info@groeninjestraat.nl.</footer>
    </>
  );
}
