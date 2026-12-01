import { SectionHeader } from "@/components/common/SectionHeader";
import { ServicePoleCard } from "@/components/services/ServicePoleCard";
import { SERVICES_DATA } from "@/data/services";

export function ServicesOverview() {
  return (
    <section className="py-section border-b border-ink/5 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Domaines d'expertise"
          title="Nos 5 pôles de compétences numériques"
          subtitle="Découvrez nos expertises complètes pensées pour répondre à chacun de vos défis, de la conception logicielle à la communication de marque."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_DATA.slice(0, 5).map((service) => (
            <ServicePoleCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
