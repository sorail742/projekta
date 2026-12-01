import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { PROJECTS_DATA } from "@/data/projects";

export function FeaturedProjects() {
  const publicProjects = PROJECTS_DATA.filter((project) => project.isReal);

  return (
    <section className="border-b border-ink/5 bg-surface-muted py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            badge="Portfolio & Réalisations"
            title="Aperçu de nos projets"
            className="mb-0"
          />
          <Link
            href="/realisations"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-primary"
          >
            <span>Voir l&apos;espace réalisations</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {publicProjects.length === 0 ? (
          <div data-hide-floating-actions className="mx-auto flex max-w-3xl flex-col items-center rounded-panel border border-ink/[0.08] bg-white px-6 py-8 text-center shadow-soft sm:px-10 sm:py-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
              <Sparkles aria-hidden="true" className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
              Nos premières réalisations arrivent bientôt
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
              Seules les réalisations réelles validées pour publication seront présentées ici.
            </p>
            <div className="mt-5 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/devis"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary"
              >
                <span>Démarrer un projet</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink/10 px-6 text-xs font-semibold tracking-wider text-ink transition-colors hover:border-primary/40 hover:text-primary"
              >
                Échanger sur votre besoin
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publicProjects.slice(0, 3).map((project) => (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-ink/[0.08] bg-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-card"
              >
                <div className="relative h-60 w-full overflow-hidden bg-surface-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 384px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-ink/10 bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink shadow-soft">
                    {project.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 items-center gap-2 border-t border-ink/[0.06] pt-4 text-sm font-semibold text-primary hover:text-primary-hover"
                    >
                      <span>Visiter le projet</span>
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
