import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";
import { ScrollReveal, StaggerGrid, StaggerCard } from "@/components/common/ScrollReveal";
import { PROJECTS_DATA } from "@/data/projects";

/*
 * Cycle 109 (design, accueil, références de Sory : Active Theory,
 * Lusion, Rive, logiques adaptées). Avant, vu en ligne le
 * 1er janvier 2027 : l'attente des réalisations était un panneau
 * sombre coupé en deux, texte à gauche, image à droite, deux
 * boutons empilés comme ailleurs. Après : l'image IA occupe tout
 * le panneau en pleine largeur, le texte vit dans une grande
 * carte encre posée dessus, mot géant BIENTÔT en fond, boutons
 * côte à côte sur écran large et empilés au doigt sur mobile.
 * Rien inventé, aucune réalisation présentée, marges inchangées.
 *
 * Cycle 29 (design) — section « Aperçu de nos projets » au niveau des
 * références de Sory : écritures très grandes et grasses, boutons 56 px
 * bien visibles. Correction du défaut vu en ligne le 22 décembre 2026 :
 * le bouton « Échanger sur votre besoin » débordait de sa colonne et
 * passait sous l'image voisine (deux boutons nowrap côte à côte dans
 * une colonne trop étroite). Les boutons sont désormais empilés en
 * pleine largeur dans une colonne élargie : plus aucun recouvrement,
 * à toutes les largeurs. Légende de l'image sur fond plein lisible.
 */
export function FeaturedProjects() {
  const publicProjects = PROJECTS_DATA.filter((project) => project.isReal);

  return (
    <section className="border-b border-ink/5 bg-surface-muted py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0"><span className="absolute inset-0 rounded-full bg-primary/35 motion-safe:animate-ping" /><span className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-4 ring-primary/15" /></span>
              <p className="mt-5 text-base font-extrabold uppercase tracking-[0.16em] text-primary-700">
                Portfolio &amp; Réalisations
              </p>
              <h2 className="mt-3 text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.01em] text-ink [word-spacing:0.06em]">
                Aperçu de nos projets
              </h2>
            </div>
            <Link
              href="/realisations"
              className="group inline-flex min-h-14 shrink-0 items-center gap-3 rounded-full bg-ink px-8 text-base font-extrabold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-800 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
            >
              <span>Voir l&apos;espace réalisations</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </ScrollReveal>

        {publicProjects.length === 0 ? (
          <ScrollReveal delay={0.08}>
            <div
              data-hide-floating-actions
              className="group relative overflow-hidden rounded-panel bg-ink text-white shadow-card"
            >
              <figure className="absolute inset-0">
                <Image
                  src="/images/ia-reseau-neurones.svg"
                  alt="Réseau de neurones artificiels en lignes fines sur fond clair, illustration de l'intelligence artificielle"
                  fill
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#07151C]/55 via-transparent to-transparent" />
                <figcaption className="caption-pop absolute right-5 top-5 hidden items-center gap-3 rounded-full bg-[#07151C]/92 px-5 py-3 text-base font-extrabold leading-snug text-white shadow-card ring-1 ring-white/25 backdrop-blur-sm sm:flex">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" />
                  Un réseau de neurones, l&apos;intelligence artificielle en image
                </figcaption>
              </figure>
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 bottom-0 select-none text-[clamp(4rem,12vw,10rem)] font-extrabold leading-none tracking-tight text-white/25">BIENTÔT</span>
              <div className="relative flex min-h-[560px] flex-col justify-end p-4 sm:p-8 lg:p-12">
                <div className="max-w-2xl rounded-[2rem] bg-[#07151C]/94 p-7 shadow-card ring-1 ring-white/20 backdrop-blur-sm sm:p-10">
                  <p className="flex items-center gap-3 text-base font-bold text-primary-300">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
                    Transparence &amp; Rigueur
                  </p>
                  <h3 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.01em] [word-spacing:0.06em] sm:text-6xl">
                    Nos premières réalisations arrivent bientôt
                  </h3>
                  <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85 sm:text-xl">
                    Seules les réalisations réelles validées pour publication seront présentées ici.
                  </p>
                  <div className="mt-8 flex w-full flex-col gap-3.5 sm:flex-row">
                    <Link href="/devis" className="hero-cta-primary group/bouton inline-flex min-h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#5EE089] px-6 text-base font-bold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] active:translate-y-0 active:scale-[0.97]">
                      <span>Démarrer un projet</span>
                      <ArrowRight aria-hidden="true" strokeWidth={1.5} className="h-5 w-5 transition-transform duration-200 group-hover/bouton:translate-x-1" />
                    </Link>
                    <Link href="/contact" className="inline-flex min-h-14 flex-1 items-center justify-center rounded-full bg-white px-6 text-base font-extrabold text-ink shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-primary-100 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50">
                      Échanger sur votre besoin
                    </Link>
                  </div>
                </div>
              </div>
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
                    <span className="absolute left-4 top-4 rounded-full border border-ink/10 bg-white/95 px-3.5 py-2 text-[13px] font-bold uppercase tracking-wider text-ink shadow-soft">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-extrabold leading-snug text-ink [word-spacing:0.04em]">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                      {project.description}
                    </p>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex min-h-12 items-center gap-2 border-t border-ink/[0.06] pt-4 text-base font-bold text-primary hover:text-primary-hover"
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
