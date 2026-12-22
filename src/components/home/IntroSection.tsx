import Link from "next/link";
import { ArrowRight, GraduationCap, Layers, Palette } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import {
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/common/ScrollReveal";

const COMMITMENTS = [
  {
    title: "Conception sur mesure",
    description:
      "Des solutions techniques qui s'adaptent à vos besoins réels, sans complexité superflue.",
    icon: Layers,
  },
  {
    title: "Valorisation de marque",
    description:
      "Une image de prestige pour gagner la confiance immédiate de vos partenaires et clients.",
    icon: Palette,
  },
  {
    title: "Montée en compétences",
    description:
      "Des formations pragmatiques pour rendre le numérique accessible à tous les profils.",
    icon: GraduationCap,
  },
];

export function IntroSection() {
  return (
    <section className="py-section bg-white border-b border-ink/5">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-3.5 py-1 text-ink shadow-soft">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span className="tagline-label text-[11px] font-semibold tracking-[0.22em]">
              À propos de PROJEKTA
            </span>
          </div>

          <h2 className="text-3xl font-light leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
            L&apos;allié stratégique de votre réussite à l&apos;ère du{" "}
            <span className="font-semibold text-accent-gradient">numérique</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            {COMPANY_INFO.fullBio}
          </p>

          <Link
            href="/a-propos"
            className="mt-5 inline-flex min-h-11 items-center gap-2 py-2.5 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:text-primary"
          >
            <span>En savoir plus sur notre histoire et notre vision</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        {/* Cycle 18 : les trois engagements arrivent en cascade,
            comme les cartes des autres sections de l'accueil. */}
        <StaggerGrid
          as="ul"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
        >
          {COMMITMENTS.map(({ title, description, icon: Icon }) => (
            <StaggerCard
              as="li"
              key={title}
              className="flex items-start gap-4 rounded-card border border-ink/[0.08] bg-surface-muted p-5 transition-colors hover:border-primary/40 sm:p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-white text-primary shadow-soft">
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink">{title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
                  {description}
                </span>
              </span>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
