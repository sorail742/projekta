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
  const className = "h-7 w-7";
  switch (name) {
    case "Code2":
      return <Code2 aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "Palette":
      return <Palette aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "Briefcase":
      return <Briefcase aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "Share2":
      return <Share2 aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "GraduationCap":
      return <GraduationCap aria-hidden="true" className={className} strokeWidth={1.8} />;
    default:
      return <Sparkles aria-hidden="true" className={className} strokeWidth={1.8} />;
  }
}

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] font-medium leading-relaxed text-ink/80">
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
      className="group relative flex h-full flex-col overflow-hidden scroll-mt-32 rounded-card border border-ink/10 bg-white p-6 shadow-soft transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-card focus-within:-translate-y-1.5 focus-within:border-primary/50 sm:p-7"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
      />
      <div className="flex items-center justify-between">
        <span className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-primary-50 text-primary-700 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110">
          {getServiceIcon(service.iconName)}
        </span>
        <span aria-hidden="true" className="bg-gradient-to-br from-primary to-secondary bg-clip-text text-6xl font-extrabold tracking-tight text-transparent transition-transform duration-500 group-hover:-translate-y-1">
          {service.number}
        </span>
      </div>

      <h2 className="mt-5 text-[22px] font-extrabold leading-tight tracking-tight text-ink">
        {service.title}
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-ink/75 sm:text-base">
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      <div className="mt-5 border-t border-ink/10 pt-4">
        <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-primary-700">
          Prestations clés
        </h3>
        <div className="mt-3">
          <ItemList items={visiblePrestations} />
        </div>
      </div>

      {detailed && (
        <details className="smooth-details group mt-4 border-t border-ink/[0.06] pt-4">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-ink focus-visible:outline">
            <span>Tout le détail du pôle</span>
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="space-y-5 pb-2 pt-3">
            {remainingPrestations.length > 0 && (
              <section>
                <h3 className="mb-2 text-base font-bold text-ink">
                  Autres prestations
                </h3>
                <ItemList items={remainingPrestations} />
              </section>
            )}
            <section>
              <h3 className="mb-2 text-base font-bold text-ink">
                Public concerné
              </h3>
              <ItemList items={service.targetAudience} />
            </section>
            <section>
              <h3 className="mb-2 text-base font-bold text-ink">Atouts clés</h3>
              <ItemList items={service.benefits} />
            </section>
            <section>
              <h3 className="mb-2 text-base font-bold text-ink">
                Livrables inclus
              </h3>
              <ItemList items={service.deliverables} />
            </section>
          </div>
        </details>
      )}

      <div className="mt-auto pt-6">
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
          className="cta-fill cta-fill-ink group/link flex min-h-14 w-full items-center justify-between gap-3 rounded-full border-2 border-ink bg-white px-5 text-[15px] font-extrabold text-ink transition-[transform,color] duration-300 hover:-translate-y-0.5 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:px-6 sm:text-base"
        >
          <span>{detailed ? "Demander un accompagnement" : "En savoir plus"}</span>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-700 transition-[transform,background-color,color] duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:translate-x-1.5 group-hover/link:bg-[#5EE089] group-hover/link:text-[#0E281C]"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
          </span>
        </Link>
      </div>
    </article>
  );
}
