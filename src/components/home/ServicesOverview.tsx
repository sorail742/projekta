import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  GraduationCap,
  Palette,
  Share2,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { SERVICES_DATA } from "@/data/services";

function getServiceIcon(name: string) {
  const className = "h-6 w-6";
  switch (name) {
    case "Code2":
      return <Code2 aria-hidden="true" className={className} strokeWidth={1.7} />;
    case "Palette":
      return <Palette aria-hidden="true" className={className} strokeWidth={1.7} />;
    case "Briefcase":
      return <Briefcase aria-hidden="true" className={className} strokeWidth={1.7} />;
    case "Share2":
      return <Share2 aria-hidden="true" className={className} strokeWidth={1.7} />;
    case "GraduationCap":
      return <GraduationCap aria-hidden="true" className={className} strokeWidth={1.7} />;
    default:
      return <Sparkles aria-hidden="true" className={className} strokeWidth={1.7} />;
  }
}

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
            <article
              key={service.id}
              className="group flex h-full flex-col rounded-card border border-ink/[0.08] bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
                  {getServiceIcon(service.iconName)}
                </span>
                <span aria-hidden="true" className="text-4xl font-light tracking-tight text-ink/20">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold leading-snug text-ink">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {service.shortDescription}
              </p>

              <div className="mt-5 border-t border-ink/[0.06] pt-4">
                <span className="tagline-label text-[10px] text-ink-light">
                  Prestations clés
                </span>
                <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                  {service.prestations.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/services#${service.id}`}
                aria-label={`En savoir plus sur notre offre ${service.title}`}
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-primary"
              >
                <span>En savoir plus</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
