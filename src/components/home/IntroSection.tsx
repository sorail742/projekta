import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, GraduationCap, Layers, Palette } from "lucide-react";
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
    proofs: [
      "Adapté à vos besoins réels",
      "Sans complexité superflue",
    ],
    description:
      "Des solutions techniques qui s'adaptent à vos besoins réels, sans complexité superflue.",
    icon: Layers,
    iconClassName: "bg-[#2E7D46]",
    href: "/services",
    linkLabel: "Voir nos services",
    buttonClassName: "bg-[#2E7D46] hover:bg-[#256B3B] focus-visible:ring-[#2E7D46]/50",
  },
  {
    title: "Valorisation de marque",
    proofs: [
      "La confiance de vos partenaires",
      "La confiance de vos clients",
    ],
    description:
      "Une image de prestige pour gagner la confiance immédiate de vos partenaires et clients.",
    icon: Palette,
    iconClassName: "bg-[#3D74AC]",
    href: "/services",
    linkLabel: "Valoriser ma marque",
    buttonClassName: "bg-[#3D74AC] hover:bg-[#32648F] focus-visible:ring-[#3D74AC]/50",
  },
  {
    title: "Montée en compétences",
    proofs: [
      "Des formations pragmatiques",
      "Accessible à tous les profils",
    ],
    description:
      "Des formations pragmatiques pour rendre le numérique accessible à tous les profils.",
    icon: GraduationCap,
    iconClassName: "bg-[#2E7D46]",
    href: "/formations",
    linkLabel: "Voir les formations",
    buttonClassName: "bg-[#07151C] hover:bg-[#0E281C] focus-visible:ring-[#07151C]/40",
  },
];

/**
 * Cycle 79 (animation, accueil, références de Sory : Active Theory,
 * Lusion, Rive, logiques adaptées, aucun design copié) : les trois
 * cartes Conception, Valorisation et Montée en compétences deviennent
 * pleines. Avant, vu en ligne le 23 décembre 2026 : fond gris bleuté
 * pâle à peine distinct du blanc, grand vide entre le texte et les
 * preuves, trois points décoratifs répétés dans chaque carte et sous
 * le titre, preuves presque blanches. Après : cartes blanches pleines
 * à bordure nette et ombre portée qui se soulèvent de façon élastique
 * façon Rive, preuves teintées franches agrandies en cascade, et un
 * gros bouton plein pleine largeur par carte vers la page réelle
 * (Services ou Formations) qui ferme le bas, flèche qui avance au
 * survol. Trois points retirés de la section. État de repos visible,
 * reduced-motion coupe tout, marges gauche droite inchangées,
 * aucun tiret décoratif ajouté, rien d'inventé.
 * Cycle 65 (animation, références de Sory : Active Theory,
 * Lusion, Rive — logiques adaptées, aucun design copié) : les
 * trois cartes engagements de l'accueil se ferment en bas.
 * Avant (vu en ligne le 23 décembre 2026 à 1920 px) : environ
 * 65 à 75 px de vide sous le trio de pastilles, bas de cartes
 * creux. Après : deux preuves concrètes reprises de chaque
 * description, en cartes teintées à coche verte ancrées en bas,
 * qui pop en cascade élastique façon Rive (pole-pop-list du
 * cycle 61) quand la section entre à l'écran. État de repos
 * visible, reduced-motion coupe tout, rien d'inventé.
 * Cycle 48 (design, page Accueil — références de Sory : Active
 * Theory, Lusion, Rive, logiques adaptées, aucun design copié).
 * Direction : la présentation de Projekta devient une couverture
 * éditoriale, titre massif et grande photo du métier côte à côte.
 * Avant, vu sur le site en ligne : aucune image dans la section,
 * titre plafonné, trois petites cartes plates à icônes pâles de
 * 44 px — la section la plus en retard de l'accueil. Après : titre
 * très grand révélé mot à mot sous masque, filet dégradé de
 * marque, grande photo qui se dévoile et zoome au survol avec
 * légende honnête, bouton vert plein de 56 px, et les trois
 * engagements en grandes cartes qui se soulèvent avec icônes
 * pleines élastiques façon Rive. Textes et liens inchangés, rien
 * d'inventé. La photo est l'illustration libre CC0 déjà hébergée
 * dans le dépôt (cycle 25), pas une photo de l'équipe.
 */
export function IntroSection() {
  return (
    <section className="relative overflow-hidden border-b border-ink/5 bg-white py-16 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-6">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border-2 border-ink bg-ink px-5 py-2.5 text-white shadow-card">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#5EE089]" />
              <span className="tagline-label text-[15px] font-extrabold tracking-[0.18em] sm:text-base">
                À propos de PROJEKTA
              </span>
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-secondary-300" />
            </div>

            <MaskedTitle
              text="L'allié stratégique de votre réussite à l'ère du numérique"
              accentWords={["numérique"]}
              className="text-[clamp(2.6rem,5vw,4.3rem)] font-extrabold leading-[1.0] tracking-[-0.02em] text-ink"
            />
            <p className="mt-7 max-w-2xl text-lg font-medium leading-[1.75] text-ink/80 sm:text-xl">
              {COMPANY_INFO.fullBio}
            </p>

            <Link
              href="/a-propos"
              className="hero-cta-primary group mt-9 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#5EE089] px-9 py-4 text-base font-extrabold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_18px_44px_rgba(94,224,137,0.45)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 sm:w-auto"
            >
              <span>En savoir plus sur notre histoire et notre vision</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2.5}
                className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-6">
            <figure className="relative">
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-gradient-to-br from-[#2E7D46] to-[#3D74AC]"
              />
              <div className="photo-reveal group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-ink/10 sm:aspect-[16/11]">
                <Image
                  src="/images/developpement-code.svg"
                  alt="Développeur africain écrivant du code devant ses écrans dans un bureau lumineux"
                  fill
                  sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#07151C]/70 via-transparent to-transparent"
                />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2.5 rounded-full bg-[#07151C]/90 px-4 py-2 text-[13px] font-extrabold tracking-[0.14em] text-white ring-1 ring-white/25 sm:left-6 sm:top-6 sm:text-sm">
                  INNOVATION • TECHNOLOGY • PROJECTS
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                  <span className="inline-flex max-w-full flex-col gap-0.5 rounded-3xl bg-[#07151C]/90 px-5 py-3.5 text-white shadow-card ring-1 ring-white/25 backdrop-blur-sm sm:rounded-full sm:px-6">
                    <span className="text-base font-extrabold leading-snug sm:text-lg">
                      Concevoir, coder, former : le métier Projekta
                    </span>
                    <span className="text-[13px] font-semibold text-white/80 sm:text-sm">
                      Illustration libre de droits (CC0), pas une photo de l&apos;équipe
                    </span>
                  </span>
                </figcaption>
              </div>
            </figure>
          </ScrollReveal>
        </div>

        <StaggerGrid as="ul" className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-14">
          {COMMITMENTS.map(({ title, description, proofs, icon: Icon, iconClassName, href, linkLabel, buttonClassName }, index) => (
            <StaggerCard
              as="li"
              key={title}
              className="group flex h-full flex-col rounded-[1.75rem] border-2 border-ink/15 bg-white p-8 shadow-[0_18px_44px_-18px_rgba(7,21,28,0.35)] transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_32px_60px_-20px_rgba(7,21,28,0.45)] sm:p-9"
            >
              <span
                className={`flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 ${iconClassName}`}
              >
                <Icon aria-hidden="true" className="h-8 w-8" strokeWidth={2} />
              </span>
              <span className="mt-6 block text-2xl font-extrabold leading-snug tracking-tight text-ink sm:text-[1.75rem]">
                {title}
              </span>
              <span className="mt-3 block text-lg font-medium leading-relaxed text-ink/80">
                {description}
              </span>
              <div className="mt-auto pt-7">
                <ul className="pole-pop-list grid gap-2.5">
                  {proofs.map((proof) => (
                    <li
                      key={proof}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-base font-extrabold leading-snug text-ink ring-1 ring-ink/10 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 ${index % 2 === 0 ? "bg-[#DFF2E4]" : "bg-[#DCEAF6]"}`}
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#2E7D46] text-white"
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <span>{proof}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={href}
                  className={`group/btn mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-full px-6 py-3.5 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 ${buttonClassName}`}
                >
                  <span>{linkLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={2.5}
                    className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1.5"
                  />
                </Link>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
