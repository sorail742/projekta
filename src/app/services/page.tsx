import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SERVICES_DATA, type ServiceItem } from "@/data/services";

function PrestationsList({
  items,
  dark = false,
}: {
  items: string[];
  dark?: boolean;
}) {
  return (
    <ul
      className={`grid gap-x-8 gap-y-2.5 text-sm leading-relaxed sm:grid-cols-2 ${
        dark ? "text-white/85" : "text-ink-muted"
      }`}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Check
            aria-hidden="true"
            strokeWidth={2}
            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="mb-2 text-sm font-semibold text-ink">{title}</h3>
      <ul className="space-y-1.5 text-sm leading-relaxed text-ink-muted">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PoleDetails({ service }: { service: ServiceItem }) {
  return (
    <details className="group mt-6 border-t border-ink/[0.08] pt-2">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink focus-visible:outline">
        <span>Tout le détail du pôle</span>
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="grid gap-6 pb-2 pt-4 sm:grid-cols-2">
        <DetailBlock title="Autres prestations" items={service.prestations.slice(4)} />
        <DetailBlock title="Public concerné" items={service.targetAudience} />
        <DetailBlock title="Atouts clés" items={service.benefits} />
        <DetailBlock title="Livrables inclus" items={service.deliverables} />
      </div>
    </details>
  );
}

export default function ServicesPage() {
  const [featured, ...poles] = SERVICES_DATA;

  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      {/* En-tête éditorial : filet vert, grand titre d'une pièce, sommaire numéroté */}
      <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span aria-hidden="true" className="block h-[3px] w-12 rounded-full bg-primary" />
        <p className="mt-5 text-sm font-semibold text-primary">
          Catalogue des prestations
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
          5 pôles d&apos;expertise pour tous vos défis numériques.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          De l&apos;ingénierie web à la création visuelle en passant par le
          community management et la formation, découvrez nos solutions
          d&apos;accompagnement complètes et sur mesure.
        </p>

        <nav
          aria-label="Accès rapide aux pôles de services"
          className="mt-10 grid border-t border-ink/10 sm:grid-cols-2 lg:grid-cols-5"
        >
          {SERVICES_DATA.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="group flex min-h-11 items-baseline gap-3 border-b border-ink/10 py-3.5 pr-4 transition-colors duration-200 hover:text-primary sm:border-b-0 lg:border-r lg:px-4 lg:first:pl-0 lg:last:border-r-0"
            >
              <span aria-hidden="true" className="text-sm font-semibold text-primary">
                {service.number}
              </span>
              <span className="text-sm font-medium leading-snug text-ink transition-colors duration-200 group-hover:text-primary">
                {service.title}
              </span>
            </a>
          ))}
        </nav>
      </header>

      {/* Pôle vedette : grand panneau sombre, grande image dominante */}
      <section
        aria-label="Nos pôles de services"
        className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:mt-16 lg:px-8"
      >
        <ScrollReveal>
          <article
            id={featured.id}
            className="group grid scroll-mt-32 overflow-hidden rounded-panel bg-ink text-white shadow-card lg:grid-cols-12"
          >
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
              <p className="flex items-center gap-3 text-sm font-semibold text-primary">
                <span aria-hidden="true" className="h-px w-8 bg-primary" />
                Pôle {featured.number}
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                {featured.fullDescription}
              </p>
              <div className="mt-7">
                <PrestationsList items={featured.prestations} dark />
              </div>
              <div className="mt-9">
                <Link
                  href={`/devis?service=${featured.id}`}
                  aria-label={`Demander un accompagnement pour ${featured.title}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-primary px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-hover active:scale-[0.98]"
                >
                  <span>Demander un accompagnement</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <figure className="relative min-h-[300px] overflow-hidden sm:min-h-[380px] lg:col-span-6 lg:min-h-[560px]">
              <Image
                src="/dev_web_et_mobile.webp"
                alt="Développeur travaillant sur un ordinateur portable et un grand écran, avec une tablette et un téléphone posés sur le bureau"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent"
              />
              <figcaption className="absolute bottom-5 left-6 flex items-center gap-3 text-sm font-medium text-white">
                <span aria-hidden="true" className="h-px w-8 bg-primary" />
                Développement web et mobile — illustration du domaine
              </figcaption>
            </figure>
          </article>
        </ScrollReveal>

        {/* Index éditorial des autres pôles : lignes pleine largeur, hiérarchie claire */}
        <div className="mt-4">
          {poles.map((service) => (
            <ScrollReveal key={service.id}>
              <article
                id={service.id}
                className="grid scroll-mt-32 gap-6 border-b border-ink/10 py-12 lg:grid-cols-12 lg:gap-10 lg:py-14"
              >
                <div className="lg:col-span-3">
                  <span
                    aria-hidden="true"
                    className="text-5xl font-light tracking-tight text-primary lg:text-6xl"
                  >
                    {service.number}
                  </span>
                  <h2 className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                    {service.title}
                  </h2>
                  <Link
                    href={`/devis?service=${service.id}`}
                    aria-label={`Demander un accompagnement pour ${service.title}`}
                    className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors duration-200 hover:text-primary"
                  >
                    <span>Demander un accompagnement</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
                <div className="lg:col-span-9">
                  <p className="max-w-3xl text-base leading-relaxed text-ink-muted">
                    {service.fullDescription}
                  </p>
                  <div className="mt-6">
                    <PrestationsList items={service.prestations.slice(0, 4)} />
                  </div>
                  <PoleDetails service={service} />
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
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
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-7 text-xs font-semibold uppercase tracking-wider text-ink transition-colors duration-200 hover:bg-primary hover:text-white active:scale-[0.98] sm:w-auto"
          >
            <span>Demander un devis</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
