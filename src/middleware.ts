import { NextResponse, type NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  getAdminSecretPath,
  verifyAdminSessionToken,
} from "@/lib/admin/session";

/**
 * Protection de l'administration Projekta (phase 1 dashboard).
 *
 * L'adresse cachée vient de ADMIN_SECRET_PATH, jamais du code.
 * Le dashboard sous cette adresse exige une session valide, sinon
 * retour à la page de connexion cachée. Toutes les réponses de
 * l'espace admin portent noindex : rien n'est référencé, rien n'est
 * lié depuis le site public, et l'adresse ne paraît ni dans le
 * sitemap ni dans robots.txt (l'y écrire la révélerait).
 */
export async function middleware(request: NextRequest) {
  const secretPath = getAdminSecretPath();
  if (!secretPath) return NextResponse.next();

  const { pathname } = request.nextUrl;
  const adminRoot = `/${secretPath}`;
  const isAdminPath =
    pathname === adminRoot || pathname.startsWith(`${adminRoot}/`);
  if (!isAdminPath) return NextResponse.next();

  const isDashboardPath =
    pathname === `${adminRoot}/dashboard` ||
    pathname.startsWith(`${adminRoot}/dashboard/`);

  if (isDashboardPath) {
    const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const authenticated = await verifyAdminSessionToken(token);
    if (!authenticated) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = adminRoot;
      loginUrl.search = "";
      const redirect = NextResponse.redirect(loginUrl);
      redirect.headers.set("X-Robots-Tag", "noindex, nofollow");
      redirect.headers.set("Cache-Control", "no-store");
      return redirect;
    }
  }

  const response = NextResponse.next();
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  response.headers.set("Cache-Control", "no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
