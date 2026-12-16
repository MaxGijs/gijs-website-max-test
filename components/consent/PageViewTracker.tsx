"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "./ConsentProvider";
import { leesOpgeslagenConsent } from "@/lib/consent/storage";
import { pushToDataLayer } from "@/lib/consent/dataLayer";
import { saneerPad, saneerUrl } from "@/lib/consent/urlSaneren";

// Next.js (App Router) ververst de pagina niet bij client-side navigatie, dus GTM's eigen
// "Initialisatie"/"Geschiedeniswijziging"-triggers missen de meeste paginaweergaven. Dit stuurt
// daarom zelf één "page_view"-dataLayer-event per bekeken pagina. In GTM staat de GA4-configuratietag
// met "Send a page view event when this configuration loads" UIT; een apart GA4-event-tag vuurt op dit
// dataLayer-event.
//
// Eén page_view per pad, ook voor de pagina waarop iemand pas toestemming geeft: het effect hangt aan
// de statistieken-toestemming uit ConsentProvider, dus "Alles accepteren" telt de landingspagina alsnog.
// Zonder toestemming wordt niets gepusht (zelfde grens als lib/analytics.ts).
//
// Alleen een ander pad telt als nieuwe weergave. Queryparameters die een pagina zelf bijwerkt (bv.
// ?woningtype= in de woningscan via history.replaceState) leveren geen extra page_view op.
//
// Paginatitels worden bij generateMetadata gestreamd en staan bij client-side navigatie soms pas na
// dit effect in document.title. Daarom wacht de push kort tot de titel van de vorige pagina is
// vervangen (maximaal TITEL_WACHTTIJD_MS), zodat page_title bij de juiste pagina hoort.
//
// page_path/page_location gaan altijd door saneerPad/saneerUrl (lib/consent/urlSaneren.ts).
const TITEL_WACHTTIJD_MS = 1500;

export function PageViewTracker() {
  const pathname = usePathname();
  const { statistics } = useConsent();
  const laatstGemetenPad = useRef<string | null>(null);
  const vorigeLocatie = useRef<string | null>(null);
  const vorigeTitel = useRef("");

  useEffect(() => {
    // Opgeslagen toestemming direct lezen: ConsentProvider zet "statistics" pas een render later, en
    // tegen die tijd kan een pagina haar URL al hebben herschreven (WoningFlow) en utm/gclid kwijt zijn.
    const toestemming = statistics || leesOpgeslagenConsent()?.statistics === true;
    if (!toestemming || laatstGemetenPad.current === pathname) return;
    laatstGemetenPad.current = pathname;

    // Adres vastleggen bij aankomst: bij het versturen kan de bezoeker al verder genavigeerd zijn, of
    // kan de pagina zelf haar query hebben aangepast. utm-/gclid-parameters van de landing blijven zo staan.
    const locatie = saneerUrl(window.location.href);
    const pad = saneerPad(pathname, new URLSearchParams(window.location.search));
    const referrer = vorigeLocatie.current;
    const titelVanVorigePagina = vorigeTitel.current;
    vorigeLocatie.current = locatie;
    const start = performance.now();
    let verstuurd = false;
    let timer: number | undefined;

    const verstuur = () => {
      if (verstuurd) return;
      verstuurd = true;
      window.clearTimeout(timer);
      vorigeTitel.current = document.title;
      pushToDataLayer({
        event: "page_view",
        page_path: pad,
        page_location: locatie,
        page_title: document.title,
        ...(referrer ? { page_referrer: referrer } : {}),
      });
    };

    const wachtOpTitel = () => {
      const titel = document.title;
      if ((titel && titel !== titelVanVorigePagina) || performance.now() - start > TITEL_WACHTTIJD_MS) verstuur();
      else timer = window.setTimeout(wachtOpTitel, 50);
    };
    wachtOpTitel();

    // Navigeert de bezoeker weg vóórdat de titel binnen is, dan gaat de weergave alsnog mee.
    return verstuur;
  }, [pathname, statistics]);

  return null;
}
