"use server";

import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { verifyAdminCredentials } from "@/lib/admin/auth";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_MAX_AGE_SECONDS,
  createAdminSessionToken,
  isAdminSecretPath,
} from "@/lib/admin/session";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";

/**
 * Connexion et déconnexion administrateur (phase 1 dashboard).
 * Toute adresse différente de l'adresse cachée réglée dans
 * l'environnement répond 404, comme une page qui n'existe pas.
 */

export async function loginAdminAction(
  slug: string,
  formData: FormData,
): Promise<void> {
  if (!isAdminSecretPath(slug)) notFound();

  const email = String(formData.get("email") ?? "").slice(0, 254);
  const password = String(formData.get("password") ?? "").slice(0, 256);

  const headerStore = await headers();
  const clientIp = getClientIp(
    new Request("http://localhost", { headers: headerStore }),
  );
  const rateCheck = checkRateLimit(
    `admin-login:${clientIp}`,
    5,
    15 * 60 * 1000,
  );
  if (!rateCheck.allowed) {
    redirect(`/${slug}?erreur=attente`);
  }

  const valid = await verifyAdminCredentials(email, password);
  if (!valid) {
    // Petit délai constant : ralentit les essais en rafale.
    await new Promise((resolve) => setTimeout(resolve, 400));
    redirect(`/${slug}?erreur=identifiants`);
  }

  const token = await createAdminSessionToken();
  if (!token) {
    redirect(`/${slug}?erreur=configuration`);
  }

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_MAX_AGE_SECONDS,
  });
  redirect(`/${slug}/dashboard`);
}

export async function logoutAdminAction(slug: string): Promise<void> {
  if (!isAdminSecretPath(slug)) notFound();
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  redirect(`/${slug}`);
}
