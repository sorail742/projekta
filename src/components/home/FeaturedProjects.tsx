import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ScrollReveal, StaggerGrid, StaggerCard } from "@/components/common/ScrollReveal";
import { PROJECTS_DATA } from "@/data/projects";

export function FeaturedProjects() {
  const publicProjects = PROJECTS_DATA.filter((project) => project.isReal);

  return (
    <section className="border-b border-ink/5 bg-surface-muted py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span aria-hidden="true" className="block h-[3px] w-12 rounded-full bg-primary" />
              <p className="mt-5 text-sm font-semibold text-primary">
                Portfolio &amp; Réalisations
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
                Aperçu de nos projets
              </h2>
            </div>
            <Link
              href="/realisations"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-ink transition-colors duration-200 hover:text-primary"
            >
              <span>Voir l&apos;espace réalisations</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {publicProjects.length === 0 ? (
          <ScrollReveal delay={0.08}>
            <div
              data-hide-floating-actions
              className="group grid overflow-hidden rounded-panel bg-ink text-white shadow-card lg:grid-cols-12"
            >
              <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5 lg:p-14">
                <p className="flex items-center gap-3 text-sm font-semibold text-primary">
                  <span aria-hidden="true" className="h-px w-8 bg-primary" />
                  Transparence &amp; Rigueur
                </p>
                <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Nos premières réalisations arrivent bientôt
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-white/70">
                  Seules les réalisations réelles validées pour publication seront présentées ici.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                  <Link
                    href="/devis"
                    className="group/bouton inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-hover active:scale-[0.98]"
                  >
                    <span>Démarrer un projet</span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-4 w-4 transition-transform duration-200 group-hover/bouton:translate-x-1"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full border border-white/20 px-7 text-sm font-semibold text-white transition-colors duration-200 hover:border-primary hover:text-primary active:scale-[0.98]"
                  >
                    Échanger sur votre besoin
                  </Link>
                </div>
              </div>

              <figure className="relative min-h-[300px] overflow-hidden sm:min-h-[380px] lg:col-span-7 lg:min-h-[520px]">
                <Image
                  src="/atelier-numerique-image.jpg"
                  alt="Une main touche un écran lumineux d'où s'échappent les icônes des services numériques"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent"
                />
                <figcaption className="absolute bottom-5 left-6 flex items-center gap-3 text-sm font-medium text-white">
                  <span aria-hidden="true" className="h-px w-8 bg-primary" />
                  Atelier numérique — illustration de nos domaines d&apos;intervention
                </figcaption>
              </figure>
            </div>
          </ScrollReveal>
        ) : (
          <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {publicProjects.slice(0, 3).map((project) => (
              <StaggerCard key={project.id} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-card border border-ink/[0.08] bg-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-card">
                  <div className="relative h-60 w-full overflow-hidden bg-surface-muted">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 384px"
                      className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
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
              </StaggerCard>
            ))}
          </StaggerGrid>
        )}
      </div>
    </section>
  );
}
