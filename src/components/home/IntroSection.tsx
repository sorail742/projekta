import Link from "next/link";
import { ArrowRight, GraduationCap, Layers, Palette } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import {
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/common/ScrollReveal";
import { MaskedTitle } from "@/components/common/SectionHeader";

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

          <MaskedTitle
            text="L'allié stratégique de votre réussite à l'ère du numérique"
            accentWords={["numérique"]}
            className="text-[2rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
          />
          <p className="mt-6 text-lg font-medium leading-relaxed text-ink-muted sm:text-xl">
            {COMPANY_INFO.fullBio}
          </p>

          <Link
            href="/a-propos"
            className="mt-6 inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-ink/15 px-6 py-3 text-sm font-bold text-ink transition-all duration-200 hover:border-primary hover:text-primary active:scale-[0.98]"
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
                <span className="block text-base font-bold text-ink">{title}</span>
                <span className="mt-1.5 block text-base leading-relaxed text-ink-muted">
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
