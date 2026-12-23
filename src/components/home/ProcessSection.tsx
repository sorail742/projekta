import Link from "next/link";
import {
  ArrowRight,
  Code,
  FileCheck,
  MessageSquare,
  Rocket,
  Search,
} from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ScrollReveal, StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";

const STEPS = [
  {
    step: "01",
    title: "Prise de contact",
    icon: MessageSquare,
    description:
      "Premier échange via notre formulaire, WhatsApp ou par téléphone pour cerner les grandes lignes de votre demande.",
    outcome: "Les grandes lignes de votre demande sont cernées.",
  },
  {
    step: "02",
    title: "Compréhension du besoin",
    icon: Search,
    description:
      "Analyse approfondie de votre cible, de vos objectifs métiers, de votre identité et des fonctionnalités attendues.",
    outcome: "Votre cible, vos objectifs et les fonctionnalités attendues sont clarifiés.",
  },
  {
    step: "03",
    title: "Étude & Proposition",
    icon: FileCheck,
    description:
      "Élaboration d'une proposition technique détaillée accompagnée d'un devis transparent et d'un calendrier précis.",
    outcome: "Vous recevez une proposition détaillée, un devis transparent et un calendrier précis.",
  },
  {
    step: "04",
    title: "Réalisation du projet",
    icon: Code,
    description:
      "Phase active de design UI/UX et de développement, jalonnée de points d'avancement pour valider chaque étape.",
    outcome: "Vous validez chaque point d'avancement avant la suite.",
  },
  {
    step: "05",
    title: "Livraison & Accompagnement",
    icon: Rocket,
    description:
      "Mise en ligne, tests finaux, remise des livrables et formation pratique à la prise en main de vos outils.",
    outcome: "Votre solution est en ligne et vous savez utiliser vos outils.",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-ink/5 bg-white py-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cycle 64 (design, références de Sory : Active Theory,
            Lusion, Rive — logiques adaptées, aucun design copié) :
            le bas des cartes Méthode se ferme. Avant (vu en ligne
            le 23 décembre 2026) : environ 65 à 80 px de vide sous
            les pastilles, cartes inachevées. Après : un bloc teinté
            ancré en bas de chaque carte dit le résultat concret de
            l'étape, repris de sa description, pastilles juste
            au-dessus, soulèvement élastique au survol façon Rive.
            État de repos visible, reduced-motion coupe tout. */}
        {/* Cycle 34 (animation, références de Sory : Active Theory,
            Lusion, Rive — logiques adaptées, aucun design copié) :
            le processus devient un parcours vivant. Avant, vu sur le
            site en ligne le 22 décembre 2026 : étiquettes « Étape »
            de 10 px, titres de 14 px, descriptions pâles et ligne de
            liaison quasi invisible, la section la plus petite et la
            plus pâle de la page. Après : un filet de progression
            vert→bleu épais se dessine au défilement (amélioration
            progressive, état de repos visible), chaque étape est une
            grande carte qui se soulève au survol avec icône élastique
            façon Rive, numéro plein très gras, écritures 16 à 22 px,
            et un vrai gros bouton pour démarrer. Textes inchangés. */}
        <ScrollReveal>
          <SectionHeader
            badge="Méthodologie de travail"
            title="Un processus transparent en 5 étapes pour mener à bien votre projet"
            subtitle="De la première idée jusqu'au déploiement de votre solution, chaque étape est structurée avec rigueur et clarté."
          />
        </ScrollReveal>

        <div className="relative">
          {/* Fil conducteur : épais, en dégradé de marque, il se
              dessine de gauche à droite pendant le défilement. */}
          <div
            aria-hidden="true"
            className="process-progress absolute left-0 right-0 top-0 hidden h-1.5 origin-left rounded-full bg-gradient-to-r from-[#2E7D46] via-[#4FA764] to-[#3D74AC] lg:block"
          />
          <StaggerGrid
            as="ol"
            staggerDelay={0.12}
            className="grid gap-5 pt-2 md:grid-cols-2 lg:grid-cols-5 lg:pt-10"
          >
            {STEPS.map(({ step, title, icon: Icon, description, outcome }, index) => (
              <StaggerCard
                as="li"
                key={step}
                className={`group relative flex flex-col rounded-3xl border-2 border-ink/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_24px_48px_-20px_rgba(24,24,24,0.35)] sm:p-7 ${
                  index === STEPS.length - 1 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                      index % 2 === 0 ? "bg-[#2E7D46]" : "bg-[#3D74AC]"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-8 w-8" strokeWidth={2} />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-5xl font-extrabold leading-none tracking-tight ${
                      index % 2 === 0 ? "text-[#2E7D46]" : "text-[#3D74AC]"
                    }`}
                  >
                    {step}
                  </span>
                </div>
                <span
                  className={`mt-6 text-[13px] font-extrabold uppercase tracking-[0.18em] ${
                    index % 2 === 0 ? "text-[#2E7D46]" : "text-[#3D74AC]"
                  }`}
                >
                  Étape {step} sur 05
                </span>
                <h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-ink">
                  {title}
                </h3>
                <p className="mt-3 text-base font-medium leading-relaxed text-ink/75">
                  {description}
                </p>
                <div className="mt-auto pt-6">
                  <span aria-hidden="true" className="pastilles-vivantes mb-4"><span className="pastille pastille-verte" /><span className="pastille pastille-bleue" /><span className="pastille pastille-encre" /></span>
                  <div className={`rounded-2xl px-5 py-4 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 ${index % 2 === 0 ? "bg-[#EAF6EE]" : "bg-[#EAF1F8]"}`}>
                    <p className={`text-[13px] font-extrabold uppercase tracking-[0.16em] ${index % 2 === 0 ? "text-[#2E7D46]" : "text-[#3D74AC]"}`}>
                      À la fin de cette étape
                    </p>
                    <p className="mt-1.5 text-base font-bold leading-relaxed text-ink">
                      {outcome}
                    </p>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/devis"
            className="process-cta hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#5EE089] px-10 py-4 text-base font-extrabold text-[#0E281C] shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_0_28px_rgba(94,224,137,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 active:translate-y-0 active:scale-[0.97] sm:w-auto"
          >
            <span>Démarrer mon projet</span>
            <ArrowRight
              aria-hidden="true"
              strokeWidth={2.5}
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
