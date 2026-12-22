import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ServicePoleCard } from "@/components/services/ServicePoleCard";
import { SERVICES_DATA } from "@/data/services";
import { StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";

/**
 * Cycle 19 (design) — les 5 pôles en composition bento asymétrique.
 * Avant : cinq cartes blanches identiques en grille 3 + 2, avec un trou
 * vide en bas à droite sur bureau et aucun pôle mis en avant.
 * Après : le pôle 01 (développement web et mobile, le cœur de métier)
 * devient un grand panneau sombre sur les deux tiers de la largeur, les
 * pôles 02 à 05 ferment la grille sans trou (4 + 2 puis 2 + 2 + 2 sur
 * six colonnes). Même contenu, mêmes liens, aucune information ajoutée.
 */
export function ServicesOverview() {
  const [featured, ...others] = SERVICES_DATA.slice(0, 5);

  return (
    <section className="py-section border-b border-ink/5 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid items-center gap-8 lg:mb-16 lg:grid-cols-12 lg:gap-12">
          <SectionHeader
            badge="Domaines d'expertise"
            title="Nos 5 pôles de compétences numériques"
            subtitle="Découvrez nos expertises complètes pensées pour répondre à chacun de vos défis, de la conception logicielle à la communication de marque."
            align="left"
            className="mb-0 lg:col-span-5"
          />
          <figure className="relative aspect-[4/3] overflow-hidden rounded-panel shadow-card sm:aspect-[16/10] lg:col-span-7">
            <Image
              src="/developpement-digital-defis.jpg"
              alt="Personne travaillant sur un ordinateur portable, entourée d'icônes de commerce et de services en ligne"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-sm font-semibold text-white sm:p-7 sm:text-base">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary" />
              Présence numérique et services en ligne
            </figcaption>
          </figure>
        </div>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <StaggerCard className="h-full sm:col-span-2 lg:col-span-4">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-ink p-7 text-white shadow-card transition duration-200 hover:-translate-y-1 sm:p-9">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 select-none text-[9rem] font-light leading-none tracking-tight text-white/[0.07] sm:text-[11rem]"
              >
                {featured.number}
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
              />

              <div className="relative flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                  <Code2 aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
                </span>
                <span className="h-px w-10 shrink-0 bg-primary" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  Pôle {featured.number} · Cœur de métier
                </span>
              </div>

              <h3 className="relative mt-6 max-w-md text-2xl font-semibold leading-snug sm:text-3xl">
                {featured.title}
              </h3>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {featured.shortDescription}
              </p>

              <ul className="relative mt-7 grid gap-x-8 gap-y-2.5 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/85 sm:grid-cols-2">
                {featured.prestations.slice(0, 4).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/services#${featured.id}`}
                aria-label={`En savoir plus sur notre offre ${featured.title}`}
                className="relative mt-auto inline-flex min-h-11 w-fit items-center gap-2 pt-8 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:text-primary"
              >
                <span>En savoir plus</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                />
              </Link>
            </article>
          </StaggerCard>

          {others.map((service) => (
            <StaggerCard key={service.id} className="h-full lg:col-span-2">
              <ServicePoleCard service={service} />
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
