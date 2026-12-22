import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import {
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/common/ScrollReveal";
import { FormationCard } from "@/components/formations/FormationCard";
import { FORMATIONS_DATA, NEXT_FORMATION_SESSION } from "@/data/formations";

const LEARNING_PILLARS = [
  {
    title: "Axé sur la pratique",
    description:
      "Moins de théorie abstraite, plus de code et de mini-projets concrets dès la première séance.",
    icon: Target,
  },
  {
    title: "Petits effectifs",
    description:
      "Des groupes réduits pour permettre un suivi personnalisé et répondre à toutes vos questions.",
    icon: Users,
  },
  {
    title: "Projet Portfolio inclus",
    description:
      "Chaque apprenant repart avec un livrable tangible qu'il peut valoriser sur son CV ou profil LinkedIn.",
    icon: Sparkles,
  },
];

export default function FormationsPage() {
  const hasNextSession = Boolean(
    NEXT_FORMATION_SESSION.date ||
      NEXT_FORMATION_SESSION.place ||
      NEXT_FORMATION_SESSION.price
  );

  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      {/* Cycle 25 (design, demande de Sory du 22 décembre au soir :
          télécharger de bonnes images et les inclure). Avant : page
          100 % texte, grand vide à droite du titre, aucune image.
          Après : en-tête éditorial scindé, titre très grand et gras,
          boutons grands et visibles, grande photo téléchargée libre
          de droits (CC0, voir légende) qui se dévoile en douceur. */}
      <header className="mx-auto mb-14 grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:mb-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <ScrollReveal>
          <Badge variant="primary" className="mb-5">
            Pôle Formation & Mentoring
          </Badge>
          <h1 className="text-[clamp(2.7rem,4.6vw,4.3rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            Apprenez le numérique par la pratique et le projet.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.7] text-ink-muted sm:text-xl">
            PROJEKTA propose des initiations et formations adaptées aux débutants, étudiants et professionnels souhaitant acquérir des compétences concrètes en informatique et développement web.
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="#catalogue"
              className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-9 py-4 text-base font-bold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-600 hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97]"
            >
              <span>Voir les formations</span>
              <ArrowRight
                strokeWidth={2.5}
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border-2 border-ink/25 bg-white px-9 py-4 text-base font-bold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white active:translate-y-0 active:scale-[0.97]"
            >
              <span>Contacter l&apos;équipe</span>
            </Link>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <figure>
            <div className="photo-reveal relative aspect-[4/3] overflow-hidden rounded-panel border border-ink/[0.08] shadow-card">
              <Image
                src="/images/formation-apprentissage.svg"
                alt="Jeunes apprenants concentrés devant un ordinateur, en train d'apprendre l'informatique ensemble"
                fill
                priority
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
              <span className="font-semibold text-ink">
                Apprendre en pratiquant, ensemble.
              </span>{" "}
              Illustration libre de droits (CC0) de l&apos;apprentissage de
              l&apos;informatique en Afrique de l&apos;Ouest — pas une photo
              d&apos;une session PROJEKTA.
            </figcaption>
          </figure>
        </ScrollReveal>
      </header>

      <section aria-label="Piliers pédagogiques">
      <StaggerGrid className="mx-auto mb-12 grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        {LEARNING_PILLARS.map(({ title, description, icon: Icon }) => (
          <StaggerCard key={title} className="h-full">
          <article
            aria-label={title}
            className="flex h-full items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-ink/[0.06] bg-white text-primary shadow-soft">
              <Icon aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-ink">{title}</h2>
              <p className="mt-1.5 text-base leading-relaxed text-ink-muted">
                {description}
              </p>
            </div>
          </article>
          </StaggerCard>
        ))}
      </StaggerGrid>
      </section>

      <section
        id="catalogue"
        aria-label="Catalogue des formations"
        className="mx-auto grid max-w-7xl scroll-mt-32 gap-5 px-4 sm:px-6 lg:px-8"
      >
        {FORMATIONS_DATA.map((formation) => (
          <ScrollReveal key={formation.id} amount={0.08}>
            <FormationCard formation={formation} />
          </ScrollReveal>
        ))}
      </section>

      <ScrollReveal>
      <section data-hide-floating-actions className="mx-auto mt-16 max-w-4xl px-4 sm:px-6 lg:mt-20 lg:px-8">
        <div className="rounded-panel border border-ink/[0.08] bg-white p-6 text-center shadow-soft sm:p-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Modalités d&apos;inscription et{" "}
            sessions à venir
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Les sessions de formation sont organisées par cohortes régulières en présentiel à Conakry et en sessions interactives en ligne. Contactez notre équipe pour connaître les dates de la prochaine rentrée et réserver votre place.
          </p>

          {hasNextSession && (
            <div className="mx-auto mt-6 max-w-xl rounded-card border border-primary/20 bg-primary-50/60 p-5 text-left">
              <h3 className="text-sm font-semibold text-ink">Prochaine session</h3>
              <dl className="mt-3 grid gap-3 text-sm text-ink-muted sm:grid-cols-3">
                {NEXT_FORMATION_SESSION.date && (
                  <div>
                    <dt className="font-semibold text-ink">Date</dt>
                    <dd>{NEXT_FORMATION_SESSION.date}</dd>
                  </div>
                )}
                {NEXT_FORMATION_SESSION.place && (
                  <div>
                    <dt className="font-semibold text-ink">Lieu</dt>
                    <dd>{NEXT_FORMATION_SESSION.place}</dd>
                  </div>
                )}
                {NEXT_FORMATION_SESSION.price && (
                  <div>
                    <dt className="font-semibold text-ink">Prix</dt>
                    <dd>{NEXT_FORMATION_SESSION.price}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <Link
            href="/contact"
            className="hero-cta-primary group mt-8 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink px-9 py-4 text-base font-bold text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-primary active:translate-y-0 active:scale-[0.97]"
          >
            <span>Contacter l&apos;équipe formations</span>
            <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </section>
      </ScrollReveal>
    </div>
  );
}
