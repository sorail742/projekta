import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ServicePoleCard } from "@/components/services/ServicePoleCard";
import { StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";
import { SERVICES_DATA } from "@/data/services";

export default function ServicesPage() {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      <header className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:mb-14 lg:px-8">
        <div className="max-w-3xl">
          <Badge variant="primary" className="mb-4">
            Catalogue des Prestations
          </Badge>
          <h1 className="text-3xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
            5 pôles d&apos;expertise pour tous vos{" "}
            <span className="font-semibold">défis numériques.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            De l&apos;ingénierie web à la création visuelle en passant par le community management et la formation, découvrez nos solutions d&apos;accompagnement complètes et sur mesure.
          </p>
        </div>

        <nav
          aria-label="Accès rapide aux pôles de services"
          className="mt-8 flex flex-wrap gap-2 border-t border-ink/10 pt-5"
        >
          {SERVICES_DATA.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="tagline-label inline-flex min-h-11 items-center rounded-full border border-ink/[0.08] bg-surface-muted px-4 text-[10px] text-ink-muted transition-colors hover:border-primary/50 hover:text-primary"
            >
              {service.title}
            </a>
          ))}
        </nav>
      </header>

      <section
        aria-label="Nos pôles de services"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <StaggerGrid className="grid gap-5 md:grid-cols-2">
          {SERVICES_DATA.map((service) => (
            <StaggerCard key={service.id} className="h-full">
              <ServicePoleCard service={service} detailed />
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      <section data-hide-floating-actions className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:mt-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-panel bg-ink p-7 text-white shadow-card sm:p-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="tagline-label text-xs text-primary">
              Votre projet sur mesure
            </span>
            <h2 className="mt-2 text-2xl font-light leading-snug text-white sm:text-3xl">
              Une idée à modéliser ou un défi spécifique ?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Consultez nos experts pour une séance de cadrage sans engagement et obtenez un devis précis adapté à votre feuille de route.
            </p>
          </div>

          <Link
            href="/devis"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-primary hover:text-white sm:w-auto"
          >
            <span>Demander un devis</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
