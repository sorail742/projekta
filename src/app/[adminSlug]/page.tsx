import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { LockKeyhole } from "lucide-react";
import { isAdminAuthConfigured } from "@/lib/admin/auth";
import {
  ADMIN_SESSION_COOKIE,
  isAdminSecretPath,
  verifyAdminSessionToken,
} from "@/lib/admin/session";
import { loginAdminAction } from "./actions";

/**
 * Page de connexion administrateur cachée (phase 1 dashboard).
 * Elle n'existe qu'à l'adresse réglée dans ADMIN_SECRET_PATH.
 * Toute autre adresse répond 404.
 */

const ERROR_MESSAGES: Record<string, string> = {
  identifiants: "Identifiants incorrects. Vérifiez puis réessayez.",
  attente:
    "Trop de tentatives. Patientez quelques minutes avant de réessayer.",
  configuration:
    "Administration pas encore configurée. Vérifiez les réglages du serveur.",
};

export default async function AdminLoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ adminSlug: string }>;
  searchParams: Promise<{ erreur?: string }>;
}) {
  const { adminSlug } = await params;
  if (!isAdminSecretPath(adminSlug)) notFound();

  const cookieStore = await cookies();
  const alreadyConnected = await verifyAdminSessionToken(
    cookieStore.get(ADMIN_SESSION_COOKIE)?.value,
  );
  if (alreadyConnected) redirect(`/${adminSlug}/dashboard`);

  const { erreur } = await searchParams;
  const errorMessage = erreur ? ERROR_MESSAGES[erreur] : undefined;
  const configured = isAdminAuthConfigured();

  return (
    <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-4 py-10 sm:px-6">
      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        <section className="hidden rounded-[2rem] bg-ink p-10 text-white lg:flex lg:flex-col lg:justify-between">
          <p className="text-base font-bold uppercase tracking-[0.22em] text-primary-200">
            PROJEKTA
          </p>
          <div>
            <h1 className="font-heading text-5xl font-extrabold leading-tight">
              Espace administration
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">
              Gérez les actualités, les formations, les preuves et les
              demandes reçues, sans toucher au code du site.
            </p>
          </div>
          <p className="text-sm text-white/60">
            Accès réservé aux administrateurs.
          </p>
        </section>

        <section className="rounded-[2rem] border border-ink-border bg-white p-6 shadow-[0_24px_60px_-24px_rgba(24,24,24,0.35)] sm:p-10">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
            <LockKeyhole className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
            Connexion admin
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-ink-muted">
            Entrez vos identifiants administrateur pour ouvrir le
            dashboard Projekta.
          </p>

          {!configured ? (
            <p
              role="alert"
              className="mt-6 rounded-2xl bg-secondary-50 p-5 text-base font-semibold leading-relaxed text-secondary-800"
            >
              Administration pas encore configurée sur le serveur. Réglez
              les variables d&apos;environnement décrites dans
              docs/dashboard-admin.md, puis redéployez.
            </p>
          ) : null}

          {errorMessage ? (
            <p
              role="alert"
              className="mt-6 rounded-2xl bg-red-50 p-5 text-base font-semibold leading-relaxed text-red-800"
            >
              {errorMessage}
            </p>
          ) : null}

          <form
            action={loginAdminAction.bind(null, adminSlug)}
            className="mt-8 space-y-5"
          >
            <div>
              <label
                htmlFor="admin-email"
                className="text-base font-bold text-ink"
              >
                E-mail administrateur
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                inputMode="email"
                className="mt-2 h-14 w-full min-w-0 rounded-2xl border-2 border-ink-border bg-white px-5 text-base text-ink outline-none transition focus:border-primary"
                placeholder="vous@exemple.com"
              />
            </div>
            <div>
              <label
                htmlFor="admin-password"
                className="text-base font-bold text-ink"
              >
                Mot de passe
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className="mt-2 h-14 w-full min-w-0 rounded-2xl border-2 border-ink-border bg-white px-5 text-base text-ink outline-none transition focus:border-primary"
                placeholder="Votre mot de passe"
              />
            </div>
            <button
              type="submit"
              className="flex h-14 w-full items-center justify-center rounded-2xl bg-primary px-6 text-lg font-extrabold text-white transition hover:bg-primary-hover active:scale-[0.99]"
            >
              Ouvrir le dashboard
            </button>
          </form>

          <p className="mt-6 text-sm leading-relaxed text-ink-muted">
            Session protégée de 8 heures. Ne partagez ni cette adresse ni
            vos identifiants.
          </p>
        </section>
      </div>
    </div>
  );
}
