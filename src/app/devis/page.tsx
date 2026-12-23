import Image from "next/image";
import Link from "next/link";
import { DevisForm } from "@/components/devis/DevisForm";
import { ContactFallbackLinks } from "@/components/contact/ContactFallbackLinks";
import { Badge } from "@/components/common/Badge";
import { ArrowDown, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { ScrollReveal, StaggerGrid, StaggerCard } from "@/components/common/ScrollReveal";
import { RESPONSE_TIME_TEXT } from "@/data/company";

const ATOUTS = [
  {
    icon: Clock,
    title: "Délai de réponse",
    text: RESPONSE_TIME_TEXT,
  },
  {
    icon: ShieldCheck,
    title: "Gratuit & Sans engagement",
    text: "Étude confidentielle de votre projet",
  },
  {
    icon: Sparkles,
    title: "Solutions sur mesure",
    text: "Parfaitement dimensionnées",
  },
];

export default function DevisPage() {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      {/* Cycle 27 (design) — Devis en couverture éditoriale, références de
          Sory du 22 décembre au soir (écritures et boutons qui ressortent,
          bonnes images téléchargées). Avant : titre léger, aucune image,
          atouts en 11-12 px. Après : titre énorme et gras à gauche, grande
          photo de cadrage à droite, deux boutons très visibles, atouts
          lisibles. Photo d'illustration libre de droits (CC0), pas une
          photo d'équipe PROJEKTA. */}
      <header className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <ScrollReveal className="lg:col-span-7">
          <Badge variant="primary" className="mb-6">
            Estimation Personnalisée Gratuite
          </Badge>
          <h1 className="text-[clamp(2.9rem,4.9vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
            <span className="hero-line-mask">
              <span className="hero-line hero-line-1 lg:whitespace-nowrap">Configurez votre</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line-2 lg:whitespace-nowrap">projet, recevez votre</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line-3 lg:whitespace-nowrap">devis sur mesure.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-ink-muted sm:text-xl">
            Prenez 2 minutes pour nous décrire vos besoins. Notre équipe
            analysera vos exigences et vous transmettra une proposition
            adaptée. {RESPONSE_TIME_TEXT}
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#formulaire-devis"
              className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-8 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 active:scale-[0.97]"
            >
              <span>Commencer ma demande</span>
              <ArrowDown
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(7,21,28,0.35)] active:translate-y-0 active:scale-[0.97]"
            >
              Nous contacter directement
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-5">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full rounded-panel border border-primary/40 sm:-right-5 sm:-top-5"
            />
            <div className="photo-reveal relative aspect-[4/3] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/10 sm:aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src="/images/devis-cadrage.svg"
                alt="Personne prenant des notes dans un carnet à côté d'un ordinateur portable, pendant le cadrage d'un projet"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-base font-bold text-white sm:p-7 sm:text-lg">
                <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary" />
                Le cadrage de votre projet, avant l&apos;estimation
              </figcaption>
            </div>
            <p className="mt-5 text-right text-sm font-semibold text-ink-muted">
              Illustration libre de droits (CC0) — pas une photo d&apos;équipe PROJEKTA
            </p>
          </figure>
        </ScrollReveal>
      </header>

      {/* Atouts clés, à la même échelle lisible que le reste de la page */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="mt-14 grid grid-cols-1 gap-4 border-t border-ink/10 pt-10 sm:grid-cols-3">
          {ATOUTS.map((atout) => (
            <StaggerCard key={atout.title}>
              <div className="flex h-full items-center gap-4 rounded-3xl border-2 border-ink/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-card-hover">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink shadow-soft">
                  <atout.icon aria-hidden="true" className="h-7 w-7 text-white" strokeWidth={2.25} />
                </span>
                <div>
                  <p className="text-lg font-extrabold text-ink">{atout.title}</p>
                  <p className="mt-0.5 text-base font-medium leading-snug text-ink-muted">{atout.text}</p>
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>

      {/* Conteneur principal du formulaire */}
      <div
        id="formulaire-devis"
        className="mx-auto mt-14 max-w-7xl scroll-mt-32 px-4 sm:px-6 lg:px-8"
      >
        <ScrollReveal delay={0.15}>
          <DevisForm />
        </ScrollReveal>
        <ContactFallbackLinks />
      </div>
    </div>
  );
}
