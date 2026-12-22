import {
  Code,
  FileCheck,
  MessageSquare,
  Rocket,
  Search,
} from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import {
  RevealLine,
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/common/ScrollReveal";

const STEPS = [
  {
    step: "01",
    title: "Prise de contact",
    icon: MessageSquare,
    description:
      "Premier échange via notre formulaire, WhatsApp ou par téléphone pour cerner les grandes lignes de votre demande.",
  },
  {
    step: "02",
    title: "Compréhension du besoin",
    icon: Search,
    description:
      "Analyse approfondie de votre cible, de vos objectifs métiers, de votre identité et des fonctionnalités attendues.",
  },
  {
    step: "03",
    title: "Étude & Proposition",
    icon: FileCheck,
    description:
      "Élaboration d'une proposition technique détaillée accompagnée d'un devis transparent et d'un calendrier précis.",
  },
  {
    step: "04",
    title: "Réalisation du projet",
    icon: Code,
    description:
      "Phase active de design UI/UX et de développement, jalonnée de points d'avancement pour valider chaque étape.",
  },
  {
    step: "05",
    title: "Livraison & Accompagnement",
    icon: Rocket,
    description:
      "Mise en ligne, tests finaux, remise des livrables et formation pratique à la prise en main de vos outils.",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-ink/5 bg-white py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cycle 18 (animation) : la frise se dessine de gauche à
            droite et les 5 étapes arrivent en cascade dans l'ordre
            de lecture. Avant, la section apparaissait d'un bloc,
            statique, pendant que les autres sections se révélaient. */}
        <ScrollReveal>
          <SectionHeader
            badge="Méthodologie de travail"
            title="Un processus transparent en 5 étapes pour mener à bien votre projet"
            subtitle="De la première idée jusqu'au déploiement de votre solution, chaque étape est structurée avec rigueur et clarté."
          />
        </ScrollReveal>

        <div className="relative">
          <RevealLine
            delay={0.15}
            className="absolute left-[10%] right-[10%] top-6 hidden h-px bg-primary/30 lg:block"
          />
          <StaggerGrid
            as="ol"
            staggerDelay={0.12}
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-5"
          >
            {STEPS.map(({ step, title, icon: Icon, description }) => (
              <StaggerCard
                as="li"
                key={step}
                className="flex gap-4 border-l border-primary/20 pl-4 lg:flex-col lg:items-center lg:border-0 lg:pl-0 lg:text-center"
              >
                <span className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-white text-primary shadow-soft">
                  <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.7} />
                </span>
                <div className="pb-3 lg:pt-3">
                  <span className="tagline-label text-[10px] text-primary">
                    Étape {step}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {description}
                  </p>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
