import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  Code2,
  GraduationCap,
  Palette,
  Share2,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface ServicePoleCardProps {
  service: ServiceItem;
  detailed?: boolean;
}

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

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ServicePoleCard({
  service,
  detailed = false,
}: ServicePoleCardProps) {
  const visiblePrestations = service.prestations.slice(0, detailed ? 4 : 3);
  const remainingPrestations = service.prestations.slice(detailed ? 4 : 3);

  return (
    <article
      id={detailed ? service.id : undefined}
      className="group flex h-full flex-col scroll-mt-32 rounded-card border border-ink/[0.08] bg-white p-6 shadow-soft transition duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-card sm:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary">
          {getServiceIcon(service.iconName)}
        </span>
        <span aria-hidden="true" className="text-4xl font-light tracking-tight text-ink/20">
          {service.number}
        </span>
      </div>

      <h2 className="mt-5 text-lg font-semibold leading-snug text-ink">
        {service.title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      <div className="mt-5 border-t border-ink/[0.06] pt-4">
        <h3 className="tagline-label text-[10px] text-ink-light">
          Prestations clés
        </h3>
        <div className="mt-3">
          <ItemList items={visiblePrestations} />
        </div>
      </div>

      {detailed && (
        <details className="smooth-details group mt-4 border-t border-ink/[0.06] pt-4">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink focus-visible:outline">
            <span>Tout le détail du pôle</span>
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="space-y-5 pb-2 pt-3">
            {remainingPrestations.length > 0 && (
              <section>
                <h3 className="mb-2 text-sm font-semibold text-ink">
                  Autres prestations
                </h3>
                <ItemList items={remainingPrestations} />
              </section>
            )}
            <section>
              <h3 className="mb-2 text-sm font-semibold text-ink">
                Public concerné
              </h3>
              <ItemList items={service.targetAudience} />
            </section>
            <section>
              <h3 className="mb-2 text-sm font-semibold text-ink">Atouts clés</h3>
              <ItemList items={service.benefits} />
            </section>
            <section>
              <h3 className="mb-2 text-sm font-semibold text-ink">
                Livrables inclus
              </h3>
              <ItemList items={service.deliverables} />
            </section>
          </div>
        </details>
      )}

      <Link
        href={
          detailed
            ? `/devis?service=${service.id}`
            : `/services#${service.id}`
        }
        aria-label={
          detailed
            ? `Demander un accompagnement pour ${service.title}`
            : `En savoir plus sur notre offre ${service.title}`
        }
        className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-primary"
      >
        <span>{detailed ? "Demander un accompagnement" : "En savoir plus"}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}
