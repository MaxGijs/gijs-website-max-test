"use client";

// De klantroute: adres -> woning en wensen -> contactgegevens -> moment kiezen (of beschikbaarheid).
// Teksten zijn neutraal: de klant ziet nooit of hij intern wel, niet of twijfelachtig gekwalificeerd is.

import { useRef, useState } from "react";
import { zoekAdres, verstuurAanvraag, boekMoment, geenMomentPast, geefBeschikbaarheid } from "@/lib/planner/acties";
import type { AdresOptie, PlanAntwoord, Toegang } from "@/lib/planner/typen";
import { MAATREGELEN, type Bron } from "@/lib/maatregelen";

type Stap = "adres" | "woning" | "contact" | "plannen";
const STAPPEN: Stap[] = ["adres", "woning", "contact", "plannen"];
const STAPNAAM: Record<Stap, string> = { adres: "Je adres", woning: "Je woning", contact: "Je gegevens", plannen: "Moment kiezen" };
const DAGEN = [[1, "Maandag"], [2, "Dinsdag"], [3, "Woensdag"], [4, "Donderdag"], [5, "Vrijdag"]] as const;

function Keuze({ type = "checkbox", naam, aan, onWissel, children, midden }: { type?: "checkbox" | "radio"; naam?: string; aan: boolean; onWissel: () => void; children: React.ReactNode; midden?: boolean }) {
  return (
    <label className={`keuze${midden ? " midden" : ""}`}>
      <input type={type} name={naam} checked={aan} onChange={onWissel} />
      {type === "checkbox" && !midden && <span className="vink" aria-hidden="true" />}
      <span>{children}</span>
    </label>
  );
}

const wissel = <T,>(lijst: T[], x: T) => (lijst.includes(x) ? lijst.filter(y => y !== x) : [...lijst, x]);

export function Planner({ bron }: { bron: Bron }) {
  const [stap, setStap] = useState<Stap>("adres");
  const [bezig, setBezig] = useState(false);
  const [fout, setFout] = useState("");
  const kaartRef = useRef<HTMLDivElement>(null);

  // Stap 1
  const [postcode, setPostcode] = useState("");
  const [huisnummer, setHuisnummer] = useState("");
  const [opties, setOpties] = useState<AdresOptie[] | null>(null);
  const [adresId, setAdresId] = useState("");
  // Stap 2
  const [bestaand, setBestaand] = useState<string[]>([]);
  const [gewenst, setGewenst] = useState<string[]>([]);
  const [weetNiet, setWeetNiet] = useState(false);
  // Stap 3
  const [voornaam, setVoornaam] = useState("");
  const [achternaam, setAchternaam] = useState("");
  const [email, setEmail] = useState("");
  const [telefoon, setTelefoon] = useState("");
  const [opmerking, setOpmerking] = useState("");
  const [privacy, setPrivacy] = useState(false);
  // Stap 4
  const [toegang, setToegang] = useState<Toegang | null>(null);
  const [antwoord, setAntwoord] = useState<PlanAntwoord | null>(null);
  const [gekozen, setGekozen] = useState<number | null>(null);
  const [dagen, setDagen] = useState<number[]>([]);
  const [delen, setDelen] = useState<("ochtend" | "middag")[]>(["ochtend", "middag"]);
  const [akkoord, setAkkoord] = useState(false);

  const naar = (s: Stap) => { setFout(""); setStap(s); requestAnimationFrame(() => kaartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })); };
  const adres = opties?.find(o => o.id === adresId) ?? null;

  async function zoek(e: React.FormEvent) {
    e.preventDefault();
    setFout(""); setOpties(null); setAdresId(""); setBezig(true);
    try {
      const r = await zoekAdres(postcode, huisnummer);
      if (r.status === "gevonden") { setOpties(r.opties); if (r.opties.length === 1) setAdresId(r.opties[0].id); }
      else setFout(r.status === "niet-gevonden" ? "We vinden geen adres bij deze postcode en dit huisnummer. Klopt het?" : r.status === "te-vaak" ? "Te veel pogingen. Probeer het over een paar minuten opnieuw." : "Het adres kon even niet worden opgezocht. Probeer het opnieuw.");
    } catch { setFout("Het adres kon even niet worden opgezocht. Probeer het opnieuw."); }
    finally { setBezig(false); }
  }

  async function verstuur(e: React.FormEvent) {
    e.preventDefault();
    if (!adres) return naar("adres");
    setFout(""); setBezig(true);
    try {
      const r = await verstuurAanvraag({ bron, postcode: adres.postcode, huisnummer: adres.huisnummer, adresId: adres.id, bestaand, gewenst, wensenOnbekend: weetNiet, voornaam, achternaam, email, telefoon, opmerking, akkoordPrivacy: privacy });
      if (r.antwoord.soort === "fout" && !r.toegang) { setFout(r.antwoord.melding); return; }
      setToegang(r.toegang); setAntwoord(r.antwoord); naar("plannen");
    } catch { setFout("Versturen lukte niet. Probeer het opnieuw."); }
    finally { setBezig(false); }
  }

  async function doe(actie: () => Promise<PlanAntwoord>) {
    setBezig(true);
    try { setAntwoord(await actie()); setGekozen(null); }
    catch { setAntwoord({ soort: "verwerking" }); }
    finally { setBezig(false); }
  }

  const voortgang = (
    <>
      <ol className="voortgang" aria-hidden="true">{STAPPEN.map((s, i) => <li key={s} className={i <= STAPPEN.indexOf(stap) ? "klaar" : ""} />)}</ol>
      <p className="stapnaam">Stap {STAPPEN.indexOf(stap) + 1} van 4 · {STAPNAAM[stap]}</p>
    </>
  );
  const foutBlok = fout ? <p className="foutmelding" role="alert">{fout}</p> : null;

  // ── Stap 1: adres ─────────────────────────────────────────────────────────────────────────────
  if (stap === "adres") return (
    <div ref={kaartRef}>{voortgang}
      <form className="kaart" onSubmit={adres ? e => { e.preventDefault(); naar("woning"); } : zoek}>
        <h2>Waar woon je?</h2>
        <div className="velden">
          <div className="veld"><label htmlFor="postcode">Postcode</label>
            <input id="postcode" type="text" autoComplete="postal-code" inputMode="text" placeholder="1234 AB" value={postcode} required
              onChange={e => { setPostcode(e.target.value); setOpties(null); setAdresId(""); }} /></div>
          <div className="veld"><label htmlFor="huisnummer">Huisnummer</label>
            <input id="huisnummer" type="text" inputMode="numeric" placeholder="12" value={huisnummer} required
              onChange={e => { setHuisnummer(e.target.value); setOpties(null); setAdresId(""); }} /></div>
        </div>
        {opties && opties.length > 1 && (
          <div className="veld"><label htmlFor="toevoeging">Welk adres is het?</label>
            <select id="toevoeging" value={adresId} onChange={e => setAdresId(e.target.value)} required>
              <option value="">Kies je adres</option>
              {opties.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select></div>
        )}
        {adres && <p className="adres-gevonden" role="status">Gevonden: <strong>{adres.label}</strong></p>}
        {foutBlok}
        <div className="knoppen"><button className="knop" type="submit" disabled={bezig || (opties !== null && opties.length > 1 && !adres)}>{bezig ? "Zoeken…" : adres ? "Volgende" : "Adres zoeken"}</button></div>
      </form>
    </div>
  );

  // ── Stap 2: woning en wensen ──────────────────────────────────────────────────────────────────
  if (stap === "woning") return (
    <div ref={kaartRef}>{voortgang}
      <form className="kaart" onSubmit={e => { e.preventDefault(); naar("contact"); }}>
        <h2>Over je woning</h2>
        <fieldset>
          <legend>Wat heeft je woning al?</legend>
          <p className="legend-hulp">Kies wat er al is. Niets? Sla dit dan over.</p>
          <div className="keuzes">{MAATREGELEN.map(m => <Keuze key={m.id} aan={bestaand.includes(m.id)} onWissel={() => { setBestaand(x => wissel(x, m.id)); setGewenst(x => x.filter(y => y !== m.id)); }}>{m.label}</Keuze>)}</div>
        </fieldset>
        <fieldset>
          <legend>Waar wil je advies over?</legend>
          <p className="legend-hulp">Kies een of meer maatregelen.</p>
          <div className="keuzes">{MAATREGELEN.filter(m => !bestaand.includes(m.id)).map(m => <Keuze key={m.id} aan={gewenst.includes(m.id)} onWissel={() => { setGewenst(x => wissel(x, m.id)); setWeetNiet(false); }}>{m.label}</Keuze>)}</div>
          <div className="keuzes" style={{ marginTop: 10 }}><Keuze aan={weetNiet} onWissel={() => { setWeetNiet(x => !x); setGewenst([]); }}>Ik weet het nog niet</Keuze></div>
        </fieldset>
        {foutBlok}
        <div className="knoppen">
          <button className="knop" type="submit" disabled={!gewenst.length && !weetNiet}>Volgende</button>
          <button className="knop licht" type="button" onClick={() => naar("adres")}>Terug</button>
        </div>
      </form>
    </div>
  );

  // ── Stap 3: contactgegevens ───────────────────────────────────────────────────────────────────
  if (stap === "contact") return (
    <div ref={kaartRef}>{voortgang}
      <form className="kaart" onSubmit={verstuur}>
        <h2>Je gegevens</h2>
        <div className="velden">
          <div className="veld"><label htmlFor="voornaam">Voornaam</label><input id="voornaam" type="text" autoComplete="given-name" value={voornaam} onChange={e => setVoornaam(e.target.value)} required maxLength={80} /></div>
          <div className="veld"><label htmlFor="achternaam">Achternaam</label><input id="achternaam" type="text" autoComplete="family-name" value={achternaam} onChange={e => setAchternaam(e.target.value)} required maxLength={120} /></div>
          <div className="veld"><label htmlFor="email">E-mailadres</label><input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={200} /></div>
          <div className="veld"><label htmlFor="telefoon">Telefoonnummer</label><input id="telefoon" type="tel" autoComplete="tel" value={telefoon} onChange={e => setTelefoon(e.target.value)} required maxLength={40} /><p className="hulp">Voor als de adviseur je moet bereiken.</p></div>
          <div className="veld breed"><label htmlFor="opmerking">Opmerking (niet verplicht)</label><textarea id="opmerking" value={opmerking} onChange={e => setOpmerking(e.target.value)} maxLength={1000} /></div>
        </div>
        <label className="akkoord">
          <input type="checkbox" checked={privacy} onChange={e => setPrivacy(e.target.checked)} required />
          <span>Gijs mag mijn gegevens gebruiken om de energiescan te plannen en uit te voeren.
            <span className="hulp">We delen je gegevens niet met anderen voor andere doelen.</span></span>
        </label>
        {foutBlok}
        <div className="knoppen">
          <button className="knop" type="submit" disabled={bezig || !privacy}>{bezig ? "Even kijken…" : "Verder naar een moment"}</button>
          <button className="knop licht" type="button" onClick={() => naar("woning")}>Terug</button>
        </div>
      </form>
    </div>
  );

  // ── Stap 4: plannen ───────────────────────────────────────────────────────────────────────────
  if (!antwoord || !toegang && antwoord.soort !== "neutraal") return null;

  if (antwoord.soort === "momenten" && toegang) {
    const keuze = gekozen === null ? null : antwoord.momenten[gekozen];
    return (
      <div ref={kaartRef}>{voortgang}
        <div className="kaart">
          <h2>{antwoord.opnieuw ? "Dat moment is net bezet. Kies een ander moment" : "Kies een moment"}</h2>
          <fieldset>
            <legend className="sr-only">Beschikbare momenten</legend>
            <div className="keuzes">{antwoord.momenten.map((m, i) => (
              <Keuze key={`${m.adviseurId}-${m.dag}-${m.start}`} type="radio" naam="moment" midden aan={gekozen === i} onWissel={() => setGekozen(i)}>{m.label}</Keuze>
            ))}</div>
          </fieldset>
          <div className="knoppen">
            <button className="knop" type="button" disabled={!keuze || bezig} onClick={() => keuze && doe(() => boekMoment(toegang, { adviseurId: keuze.adviseurId, dag: keuze.dag, start: keuze.start }))}>{bezig ? "Bezig met vastleggen…" : "Afspraak bevestigen"}</button>
            <button className="knop licht" type="button" disabled={bezig} onClick={() => doe(() => geenMomentPast(toegang))}>Geen van deze momenten past</button>
          </div>
        </div>
      </div>
    );
  }

  if (antwoord.soort === "beschikbaarheid" && toegang) {
    const kan = dagen.length > 0 && delen.length > 0 && akkoord && !bezig;
    return (
      <div ref={kaartRef}>{voortgang}
        <div className="kaart">
          <h2>Wanneer kun je?</h2>
          <p>Op dit moment hebben we nog geen adviseur in jouw buurt ingepland. Geef door wanneer je kunt. Zodra een adviseur in de buurt is, plannen we je energiescan.</p>
          <fieldset>
            <legend>Dagen</legend>
            <div className="keuzes vijf">{DAGEN.map(([d, naam]) => (
              <Keuze key={d} midden aan={dagen.includes(d)} onWissel={() => setDagen(x => wissel(x, d))}><span aria-hidden="true">{naam.slice(0, 2)}</span><span className="sr-only">{naam}</span></Keuze>
            ))}</div>
          </fieldset>
          <fieldset>
            <legend>Dagdelen</legend>
            <div className="keuzes twee">{(["ochtend", "middag"] as const).map(d => (
              <Keuze key={d} midden aan={delen.includes(d)} onWissel={() => setDelen(x => wissel(x, d))}>{d === "ochtend" ? "Ochtend (8–12 uur)" : "Middag (12–17 uur)"}</Keuze>
            ))}</div>
          </fieldset>
          <label className="akkoord">
            <input type="checkbox" checked={akkoord} onChange={e => setAkkoord(e.target.checked)} />
            <span>Gijs mag automatisch een afspraak inplannen binnen deze dagen en dagdelen.
              <span className="hulp">Je hoort het moment zodra het vaststaat. Je beschikbaarheid bewaren we maximaal 3 maanden.</span></span>
          </label>
          <div className="knoppen"><button className="knop" type="button" disabled={!kan} onClick={() => doe(() => geefBeschikbaarheid(toegang, dagen, delen, akkoord))}>{bezig ? "Bezig…" : "Beschikbaarheid doorgeven"}</button></div>
        </div>
      </div>
    );
  }

  const [kop, ...regels]: React.ReactNode[] =
    antwoord.soort === "bevestigd" ? ["Je energiescan is gepland", <>Een adviseur van Gijs komt op <strong>{antwoord.label}</strong> bij je langs, op {adres?.label ?? "je adres"}.</>, "Het bezoek duurt ongeveer anderhalf uur. Moet je toch verzetten? Bel ons op 074 - 234 0 777."]
    : antwoord.soort === "wacht" ? ["Bedankt, we hebben je beschikbaarheid", "Zodra er een passend moment is, plannen we je energiescan binnen de dagen die je hebt opgegeven. Je hoort het moment van ons."]
    : antwoord.soort === "verwerking" ? ["We verwerken je afspraak", "Je hoort van ons zodra je afspraak definitief is."]
    : antwoord.soort === "fout" ? ["Er ging iets mis", antwoord.melding]
    : ["Bedankt voor je aanvraag", "Op dit moment hebben we geen passend afspraakmoment voor je. Gijs neemt zo snel mogelijk contact met je op."];
  return (
    <div ref={kaartRef} className="melding" role="status">
      <h2>{kop}</h2>
      {regels.map((r, i) => <p key={i}>{r}</p>)}
    </div>
  );
}
