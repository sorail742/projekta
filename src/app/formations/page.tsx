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
      <header className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:mb-14 lg:px-8">
        <ScrollReveal className="max-w-3xl">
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
          <ScrollReveal key={formation.id} amount={0.08}>
            <FormationCard formation={formation} />
          </ScrollReveal>
        ))}
      </section>

      <ScrollReveal>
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
      </ScrollReveal>
    </div>
  );
}
