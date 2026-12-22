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
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-white shadow-card">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#5EE089]" />
            <span className="tagline-label text-sm font-extrabold tracking-[0.18em]">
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
            className="group mt-8 inline-flex min-h-14 items-center gap-3 rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-800 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
          >
            <span>En savoir plus sur notre histoire et notre vision</span>
            <ArrowRight strokeWidth={2.5} className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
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
