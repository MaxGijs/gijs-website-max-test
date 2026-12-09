import { NextResponse } from "next/server";
import { db, log } from "@/lib/planner/opslag";
import { verwerk } from "@/lib/planner/vastleggen";
import { koppelAlles, verwerkVerlopen } from "@/lib/planner/koppelen";

// Periodiek onderhoud van GIJS (aan te roepen door Vercel Cron, zie vercel.json):
// - afspraken die niet volledig verwerkt zijn, opnieuw proberen (herstel);
// - wachtende verre aanvragen koppelen;
// - aanvragen die 3 maanden wachten, doorzetten naar een medewerker.
// Beveiligd met CRON_SECRET (Vercel stuurt die mee als Bearer-token).

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const geheim = process.env.CRON_SECRET;
  if (!geheim || request.headers.get("authorization") !== `Bearer ${geheim}`) {
    return new NextResponse("Niet toegestaan", { status: 401 });
  }
  if (process.env.NEXT_PUBLIC_PLANNER_AAN !== "1") return NextResponse.json({ uit: true });

  const { data: mislukt } = await db().from("planner_afspraak").select("id, woningdossier_id").eq("status", "mislukt");
  let hersteld = 0;
  for (const a of mislukt ?? []) {
    if (await verwerk(a.id)) {
      hersteld++;
      await db().from("planner_taak").update({ afgehandeld_op: new Date().toISOString() })
        .eq("soort", "herstel").is("afgehandeld_op", null).eq("woningdossier_id", a.woningdossier_id);
    }
  }
  const gekoppeld = await koppelAlles();
  const verlopen = await verwerkVerlopen();
  await log("onderhoud", null, { hersteld, gekoppeld: gekoppeld.length, verlopen });
  return NextResponse.json({ hersteld, gekoppeld: gekoppeld.length, verlopen });
}
