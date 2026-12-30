import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import {
  Award,
  BarChart3,
  Database,
  FileText,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Users,
} from "lucide-react";
import { getDashboardCounts } from "@/lib/admin/db";
import {
  ADMIN_SESSION_COOKIE,
  isAdminSecretPath,
  verifyAdminSessionToken,
} from "@/lib/admin/session";
import { logoutAdminAction } from "../actions";

/**
 * Dashboard administrateur Projekta, vue d'ensemble (phase 1).
 * Protégé par le middleware et revérifié ici côté serveur.
 * Compteurs réels depuis Neon, ou état clair sans chiffres inventés.
 */

const ROADMAP = [
  {
    title: "Demandes reçues",
    text: "Lire et traiter les messages Contact et les demandes de devis stockés.",
    phase: "Phase 2",
  },
  {
    title: "Actualités, formations et preuves",
    text: "Publier et personnaliser les contenus du site sans changer le code.",
    phase: "Phase 3",
  },
  {
    title: "Inscriptions aux formations",
    text: "Ouvrir les inscriptions et récupérer la liste des inscrits.",
    phase: "Phase 4",
  },
  {
    title: "Visites détaillées",
    text: "Suivre les pages vues et les visiteurs jour par jour.",
    phase: "Phase 5",
  },
];

export default async function AdminDashboardPage({
  params,
}: {
  params: Promise<{ adminSlug: string }>;
}) {
  const { adminSlug } = await params;
  if (!isAdminSecretPath(adminSlug)) notFound();

  const cookieStore = await cookies();
  const authenticated = await verifyAdminSessionToken(
    cookieStore.get(ADMIN_SESSION_COOKIE)?.value,
  );
  if (!authenticated) redirect(`/${adminSlug}`);

  const result = await getDashboardCounts();
  const counts = result.state === "ready" ? result.counts : null;

  const cards = [
    {
      label: "Actualités publiées",
      value: counts?.newsPublished,
      icon: Newspaper,
      tone: "bg-primary text-white",
    },
    {
      label: "Formations publiées",
      value: counts?.trainingsPublished,
      icon: GraduationCap,
      tone: "bg-secondary text-white",
    },
    {
      label: "Preuves publiées",
      value: counts?.showcasesPublished,
      icon: Award,
      tone: "bg-ink text-white",
    },
    {
      label: "Messages Contact nouveaux",
      value: counts?.contactNew,
      icon: Inbox,
      tone: "bg-primary text-white",
    },
    {
      label: "Demandes de devis nouvelles",
      value: counts?.quoteNew,
      icon: FileText,
      tone: "bg-secondary text-white",
    },
    {
      label: "Inscriptions formations",
      value: counts?.registrations,
      icon: Users,
      tone: "bg-ink text-white",
    },
    {
      label: "Pages vues, 30 derniers jours",
      value: counts?.pageViews30d,
      icon: BarChart3,
      tone: "bg-primary text-white",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-[94rem] px-4 py-6 sm:px-6 sm:py-10">
      <header className="rounded-[2rem] bg-ink p-6 text-white sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-base font-bold uppercase tracking-[0.2em] text-primary-200">
              <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
              PROJEKTA
            </p>
            <h1 className="mt-3 font-heading text-4xl font-extrabold leading-tight sm:text-6xl">
              Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-white/80">
              Vue d&apos;ensemble de la plateforme : contenus publiés,
              demandes reçues, inscriptions et visites.
            </p>
          </div>
          <form action={logoutAdminAction.bind(null, adminSlug)}>
            <button
              type="submit"
              className="flex h-14 items-center gap-2 rounded-2xl bg-white px-6 text-base font-extrabold text-ink transition hover:bg-primary-50 active:scale-[0.99]"
            >
              <LogOut className="h-5 w-5" aria-hidden="true" />
              Se déconnecter
            </button>
          </form>
        </div>
      </header>

      {result.state !== "ready" ? (
        <section className="mt-6 rounded-[2rem] border-2 border-secondary-200 bg-secondary-50 p-6 sm:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-white">
              <Database className="h-7 w-7" aria-hidden="true" />
            </div>
            <div className="min-w-0 max-w-3xl">
              <h2 className="font-heading text-3xl font-extrabold">
                {result.state === "not_configured"
                  ? "Base de données non connectée"
                  : "Base connectée, tables pas encore prêtes"}
              </h2>
              <p className="mt-2 text-lg leading-relaxed text-ink-muted">
                {result.state === "not_configured"
                  ? "La connexion admin fonctionne. Il reste à relier le projet Neon Projekta, régler DATABASE_URL sur Vercel et lancer le fichier de création des tables. Le guide complet est dans docs/dashboard-admin.md."
                  : "La base répond, mais les tables du dashboard sont absentes ou illisibles. Lancez le fichier db/migrations/0001_dashboard_admin.sql dans la console SQL de Neon, puis rechargez cette page."}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <section
        aria-label="Compteurs du dashboard"
        className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {cards.map((card) => (
          <article
            key={card.label}
            className="min-w-0 rounded-[1.75rem] border border-ink-border bg-white p-6 shadow-[0_18px_45px_-24px_rgba(24,24,24,0.35)]"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${card.tone}`}
            >
              <card.icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <p className="mt-5 font-heading text-5xl font-extrabold leading-none">
              {card.value === undefined ? "—" : card.value}
            </p>
            <p className="mt-2 text-lg font-semibold leading-snug text-ink-muted">
              {card.label}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-[2rem] border border-ink-border bg-white p-6 sm:p-10">
        <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
          Prochaines étapes du dashboard
        </h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-muted">
          La fondation est en place : base Neon, connexion cachée et
          compteurs réels. Les écrans de gestion arrivent phase par
          phase, chacun validé avant la suite.
        </p>
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ROADMAP.map((item) => (
            <article
              key={item.title}
              className="min-w-0 rounded-[1.5rem] bg-surface-muted p-6"
            >
              <p className="inline-flex rounded-full bg-ink px-4 py-2 text-sm font-extrabold uppercase tracking-wide text-white">
                {item.phase}
              </p>
              <h3 className="mt-4 font-heading text-2xl font-extrabold leading-tight">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-ink-muted">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
