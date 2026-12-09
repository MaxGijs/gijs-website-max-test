import { NextResponse, type NextRequest } from "next/server";

// Het interne overzicht (/intern) alleen met een inlog. Zonder INTERN_WACHTWOORD bestaat de pagina
// niet (404), zodat hij nooit per ongeluk open staat.
export function proxy(request: NextRequest) {
  const gebruiker = process.env.INTERN_GEBRUIKER, wachtwoord = process.env.INTERN_WACHTWOORD;
  if (!gebruiker || !wachtwoord) return new NextResponse("Niet gevonden", { status: 404 });
  if (request.headers.get("authorization") === "Basic " + btoa(`${gebruiker}:${wachtwoord}`)) return NextResponse.next();
  return new NextResponse("Inloggen vereist", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="GIJS intern", charset="UTF-8"' } });
}

export const config = { matcher: ["/intern", "/intern/:path*"] };
