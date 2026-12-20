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
      <header className="mx-auto mb-12 grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:mb-14 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="max-w-3xl lg:col-span-6">
          <Badge variant="primary" className="mb-4">
            Pôle Formation & Mentoring
          </Badge>
          <h1 className="text-3xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
            Apprenez le numérique par la{" "}
            <span className="font-semibold">pratique et le projet.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            PROJEKTA propose des initiations et formations adaptées aux débutants, étudiants et professionnels souhaitant acquérir des compétences concrètes en informatique et développement web.
          </p>
        </div>
        <figure className="relative aspect-[4/3] overflow-hidden rounded-panel shadow-card sm:aspect-[16/10] lg:col-span-6">
          <Image
            src="/formation.jpeg"
            alt="Un doigt appuie sur une touche bleue « Formation » au milieu d'un clavier d'ordinateur"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-sm font-semibold text-white sm:p-7 sm:text-base">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary" />
            Formation &amp; mentoring
          </figcaption>
        </figure>
      </header>

      <section
        aria-label="Piliers pédagogiques"
        className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <StaggerGrid className="grid gap-4 md:grid-cols-3">
          {LEARNING_PILLARS.map(({ title, description, icon: Icon }) => (
            <StaggerCard key={title} className="h-full">
              <article className="flex h-full items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-ink/[0.06] bg-white text-primary shadow-soft">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-ink">{title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                  {description}
                </p>
              </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>

      <section
        aria-label="Catalogue des formations"
        className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:px-8"
      >
        {FORMATIONS_DATA.map((formation) => (
          <ScrollReveal key={formation.id} amount={0.1} yOffset={24}>
            <FormationCard formation={formation} />
          </ScrollReveal>
        ))}
      </section>

      <section data-hide-floating-actions className="mx-auto mt-16 max-w-4xl px-4 sm:px-6 lg:mt-20 lg:px-8">
        <div className="rounded-panel border border-ink/[0.08] bg-white p-6 text-center shadow-soft sm:p-10">
          <h2 className="text-2xl font-light text-ink">
            Modalités d&apos;inscription et{" "}
            <span className="font-semibold">sessions à venir</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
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
            className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-7 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary"
          >
            <span>Contacter l&apos;équipe formations</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
