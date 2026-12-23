import Link from "next/link";
import {
  ArrowRight,
  Check,
  Code,
  FileCheck,
  MessageSquare,
  Rocket,
  Search,
} from "lucide-react";
import { MaskedTitle } from "@/components/common/SectionHeader";
import { ScrollReveal, StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";

const STEPS = [
  {
    step: "01",
    title: "Prise de contact",
    icon: MessageSquare,
    description:
      "Premier échange via notre formulaire, WhatsApp ou par téléphone pour cerner les grandes lignes de votre demande.",
    outcome: "Les grandes lignes de votre demande sont cernées.",
    proofs: ["Formulaire, WhatsApp ou téléphone", "Grandes lignes de votre demande"],
  },
  {
    step: "02",
    title: "Compréhension du besoin",
    icon: Search,
    description:
      "Analyse approfondie de votre cible, de vos objectifs métiers, de votre identité et des fonctionnalités attendues.",
    outcome: "Votre cible, vos objectifs et les fonctionnalités attendues sont clarifiés.",
    proofs: ["Votre cible et vos objectifs métiers", "Identité et fonctionnalités attendues"],
  },
  {
    step: "03",
    title: "Étude & Proposition",
    icon: FileCheck,
    description:
      "Élaboration d'une proposition technique détaillée accompagnée d'un devis transparent et d'un calendrier précis.",
    outcome: "Vous recevez une proposition détaillée, un devis transparent et un calendrier précis.",
    proofs: ["Proposition technique détaillée", "Devis transparent, calendrier précis"],
  },
  {
    step: "04",
    title: "Réalisation du projet",
    icon: Code,
    description:
      "Phase active de design UI/UX et de développement, jalonnée de points d'avancement pour valider chaque étape.",
    outcome: "Vous validez chaque point d'avancement avant la suite.",
    proofs: ["Design UI/UX et développement", "Points d\u2019avancement à valider"],
  },
  {
    step: "05",
    title: "Livraison & Accompagnement",
    icon: Rocket,
    description:
      "Mise en ligne, tests finaux, remise des livrables et formation pratique à la prise en main de vos outils.",
    outcome: "Votre solution est en ligne et vous savez utiliser vos outils.",
    proofs: ["Mise en ligne et tests finaux", "Formation à la prise en main"],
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
        {/* Cycle 67 (animation, références de Sory : Active Theory,
            Lusion, Rive, logiques adaptées, aucun design copié).
            Avant (vu en ligne le 23 décembre 2026, 1920 px) : grand
            rectangle blanc vide en haut à droite de l'en-tête Méthode,
            cartes étirées avec un double vide intérieur et bas
            désalignés. Après : une grande carte sombre « Votre
            parcours en un coup d'œil » remplit la droite, ses 5 étapes
            pop en cascade élastique façon Rive ; chaque carte se ferme
            par deux preuves concrètes reprises de sa description,
            titres et blocs résultat alignés à la même hauteur. État de
            repos visible, reduced-motion coupe tout. */}
        <ScrollReveal>
          <div className="mb-10 grid items-stretch gap-8 lg:mb-14 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="inline-flex items-center gap-3 self-start rounded-full border-2 border-ink bg-ink px-5 py-2.5 shadow-card">
                <span className="h-2.5 w-2.5 rounded-full bg-[#5EE089]" />
                <span className="tagline-label text-sm font-extrabold uppercase tracking-[0.18em] text-white">
                  Méthodologie de travail
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-secondary-300" />
              </div>
              <MaskedTitle
                text="Un processus transparent en 5 étapes pour mener à bien votre projet"
                className="mt-6 text-[2.4rem] font-extrabold leading-[1.0] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]"
              />
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink-muted sm:text-xl">
                De la première idée jusqu&apos;au déploiement de votre solution,
                chaque étape est structurée avec rigueur et clarté.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-[#121212] p-7 text-white shadow-soft sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
              />
              <p className="relative text-sm font-extrabold uppercase tracking-[0.18em] text-[#5EE089]">
                Votre parcours en un coup d&apos;œil
              </p>
              <ol className="pole-pop-list relative mt-5 flex flex-col gap-2.5">
                {STEPS.map(({ step, title }, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 rounded-2xl bg-white/10 px-5 py-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-base font-extrabold text-white ${
                        index % 2 === 0 ? "bg-[#2E7D46]" : "bg-[#3D74AC]"
                      }`}
                    >
                      {step}
                    </span>
                    <span className="text-lg font-extrabold leading-snug">{title}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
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
            {STEPS.map(({ step, title, icon: Icon, description, outcome, proofs }, index) => (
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
                <h3 className="mt-2 text-xl font-extrabold leading-snug tracking-tight text-ink lg:min-h-[3.5rem]">
                  {title}
                </h3>
                <p className="mt-3 text-base font-medium leading-relaxed text-ink/75">
                  {description}
                </p>
                <ul className="pole-pop-list mt-5 flex flex-col gap-2.5">
                  {proofs.map((proof) => (
                    <li
                      key={proof}
                      className={`flex items-start gap-2.5 rounded-2xl px-4 py-3 text-[15px] font-bold leading-snug text-ink ${
                        index % 2 === 0 ? "bg-[#EAF6EE]" : "bg-[#EAF1F8]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2E7D46] text-white"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span>{proof}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <span aria-hidden="true" className="pastilles-vivantes mb-4"><span className="pastille pastille-verte" /><span className="pastille pastille-bleue" /><span className="pastille pastille-encre" /></span>
                  <div className={`rounded-2xl px-5 py-4 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 lg:min-h-[10.5rem] ${index % 2 === 0 ? "bg-[#EAF6EE]" : "bg-[#EAF1F8]"}`}>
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
