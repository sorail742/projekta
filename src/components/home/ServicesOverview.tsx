import Image from "next/image";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ServicePoleCard } from "@/components/services/ServicePoleCard";
import { SERVICES_DATA } from "@/data/services";
import { StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";

export function ServicesOverview() {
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
              src="/dev_web_et_mobile.webp"
              alt="Développeur travaillant sur un ordinateur portable et un grand écran, avec une tablette et un téléphone posés sur le bureau"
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
              Développement web et mobile
            </figcaption>
          </figure>
        </div>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.slice(0, 5).map((service) => (
            <StaggerCard key={service.id} className="h-full">
              <ServicePoleCard service={service} />
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
