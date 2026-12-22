import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import type { FormationItem } from "@/data/formations";

interface FormationCardProps {
  formation: FormationItem;
}

export function FormationCard({ formation }: FormationCardProps) {
  return (
    <article
      id={formation.id}
      className="scroll-mt-32 rounded-card border border-ink/[0.08] bg-white p-6 shadow-soft sm:p-8"
    >
      <header>
        <div className="flex flex-wrap gap-2">
          <Badge size="sm" variant="primary">
            {formation.level}
          </Badge>
          <Badge size="sm" variant="accent">
            {formation.badge}
          </Badge>
        </div>
        <h2 className="mt-4 text-xl font-semibold leading-snug text-ink sm:text-2xl">
          {formation.title}
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {formation.shortDescription}
        </p>
      </header>

      <dl className="mt-5 grid gap-3 border-y border-ink/[0.06] py-4 text-sm sm:grid-cols-2">
        <div className="flex items-start gap-2.5">
          <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <dt className="font-semibold text-ink">Durée</dt>
            <dd className="text-ink-muted">{formation.duration}</dd>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
          <div>
            <dt className="font-semibold text-ink">Format</dt>
            <dd className="text-ink-muted">{formation.format}</dd>
          </div>
        </div>
      </dl>

      <details className="smooth-details group border-b border-ink/[0.06]">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink focus-visible:outline">
          <span className="flex items-center gap-2">
            <BookOpen aria-hidden="true" className="h-4 w-4 text-primary" />
            Programme et objectifs
          </span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
          />
        </summary>
        <div className="space-y-5 pb-5">
          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">
              Objectifs pédagogiques
            </h3>
            <ul className="grid gap-2 text-sm leading-relaxed text-ink-muted sm:grid-cols-2">
              {formation.learningGoals.map((goal) => (
                <li key={goal} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">
              Programme indicatif
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {formation.curriculum.map((item) => (
                <div
                  key={item.module}
                  className="rounded-2xl border border-ink/[0.06] bg-surface-muted p-4"
                >
                  <h4 className="text-sm font-semibold text-ink">{item.module}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-primary/20 bg-primary-50/60 p-4">
            <h3 className="text-sm font-semibold text-ink">
              Projet pratique de fin de cursus
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              {formation.finalProject}
            </p>
          </section>
        </div>
      </details>

      <details className="smooth-details group border-b border-ink/[0.06]">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink focus-visible:outline">
          <span>Public, prérequis et détails</span>
          <ChevronDown
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
          />
        </summary>
        <div className="space-y-4 pb-5">
          <p className="text-sm leading-relaxed text-ink-muted">
            {formation.longDescription}
          </p>
          <section>
            <h3 className="mb-2 text-sm font-semibold text-ink">Public concerné</h3>
            <ul className="space-y-2 text-sm leading-relaxed text-ink-muted">
              {formation.targetAudience.map((target) => (
                <li key={target} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{target}</span>
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h3 className="mb-1 text-sm font-semibold text-ink">Prérequis</h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {formation.prerequisites}
            </p>
          </section>
        </div>
      </details>

      <Link
        href={`/contact?subject=${encodeURIComponent(
          `Renseignements sur la formation : ${formation.title}`
        )}`}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary sm:w-auto"
      >
        <span>Demander des informations</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </article>
  );
}
