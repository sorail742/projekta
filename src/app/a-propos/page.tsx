"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Target,
  Compass,
  ArrowRight,
  Globe,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { COMPANY_INFO, type CompanyValueIcon } from "@/data/company";
import { Logo } from "@/components/common/Logo";
import { ScrollReveal, StaggerGrid, StaggerCard } from "@/components/common/ScrollReveal";

/* Cycle 65 (animation, références de Sory : Active Theory, Lusion,
   Rive — logiques adaptées, aucun design copié) : les cartes de la
   page À propos se ferment en bas. Avant (vu en ligne le
   23 décembre 2026 à 1920 px) : environ 70 à 90 px de vide en bas
   des 4 cartes de valeurs et 50 à 70 px dans Mission, Vision et
   Ancrage, sans aucun élément d'ancrage. Après : deux preuves
   concrètes reprises de chaque description, en cartes teintées à
   coche verte ancrées en bas, qui pop en cascade élastique façon
   Rive (pole-pop-list du cycle 61) ; le filet dégradé en haut des
   cartes de valeurs disparaît, remplacé par le trio de pastilles
   rondes, directive de Sory du 23 décembre : aucun tiret. État de
   repos visible, reduced-motion coupe tout, rien d'inventé. */
const VALUE_PROOFS: Record<string, string[]> = {
  "Excellence & Rigueur": [
    "Meilleures pratiques de développement",
    "Des livrables robustes et soignés",
  ],
  "Proximité & Écoute": [
    "Vos enjeux compris avant le code",
    "Chaque client est unique",
  ],
  "Créativité & Innovation": [
    "Une esthétique percutante",
    "Des technologies de pointe",
  ],
  "Orientation Résultats": [
    "Génération de prospects",
    "Ergonomie soignée, marque valorisée",
  ],
};

const VALUE_ICONS: Record<CompanyValueIcon, LucideIcon> = {
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  TrendingUp,
};

export default function AProposPage() {
  // TODO: Remplacer cette illustration par une photo authentique de PROJEKTA lorsqu'elle sera disponible.
  // TODO: Ajouter une photo et une présentation du fondateur après réception des éléments authentiques.
  return (
    <div className="pt-28 pb-14 md:pt-32 md:pb-16">
      {/* En-tête de page aéré */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14 lg:mb-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
            <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0"><span className="absolute inset-0 rounded-full bg-primary/35 motion-safe:animate-ping" /><span className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-4 ring-primary/15" /></span>
            <p className="mt-6 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
              Notre Identité &amp; Vision
            </p>
            <h1 className="mt-4 text-[clamp(2.9rem,5vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
              <span className="hero-line-mask"><span className="hero-line hero-line-1">Accompagner la</span></span>
              <span className="hero-line-mask"><span className="hero-line hero-line-2">transformation numérique</span></span>
              <span className="hero-line-mask"><span className="hero-line hero-line-3">avec rigueur et créativité.</span></span>
            </h1>
            <p className="mt-7 text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
              PROJEKTA est née de la volonté d&apos;offrir aux entrepreneurs, aux entreprises et aux organisations des solutions numériques accessibles et adaptées à leurs besoins.
            </p>
            {/* Cycle 75 (animation, références de Sory : Active Theory,
                Lusion, Rive, logiques adaptées) : le hero À propos
                laissait un vide sous le paragraphe, sans aucun bouton,
                face à la grande image (contrôle en ligne du
                23 décembre 2026 à 1920 px). Deux gros boutons pleins
                ferment la colonne, soulèvement élastique façon Rive,
                flèche qui avance, état de repos visible,
                reduced-motion coupe tout. */}
            <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <Link
                href="/devis"
                className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-primary px-9 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>Démarrer un projet</span>
                <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                href="/services"
                className="cta-fill cta-fill-ink group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ink px-9 py-4 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>Découvrir nos services</span>
                <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </div>
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-panel shadow-card lg:col-span-5 lg:aspect-[4/5]">
            <Image
              src="/images/reunion-bureau-moderne.svg"
              alt="Équipe africaine en discussion dans un bureau moderne lumineux, illustration du domaine"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <figcaption className="caption-pop absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-3xl bg-ink/85 px-5 py-3 text-base font-bold leading-snug text-white shadow-card backdrop-blur-sm sm:right-auto sm:bottom-7 sm:left-7 sm:rounded-full sm:px-6 sm:text-lg">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" />
              Illustration : échange en bureau moderne
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Histoire & Origine */}
      <section className="bg-surface-muted/60 py-14 lg:py-16 border-y border-ink/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-6">
              {/* Cycle 25 (design, images téléchargées demandées par
                  Sory) : l'illustration générique réutilisée partout
                  est remplacée par une vraie photo libre de droits
                  (CC0, voir légende) du métier de développeur. */}
              <figure>
                <div className="photo-reveal relative aspect-[4/3] overflow-hidden rounded-panel border border-ink/[0.08] shadow-card sm:aspect-[16/10]">
                  <Image
                    src="/images/equipe-reunion-table.svg"
                    alt="Trois professionnels africains regardant ensemble une tablette, illustration du domaine"
                    fill
                    sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
                  />
                  <p className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-base font-bold text-white sm:p-7 sm:text-lg">
                    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                    Web &amp; mobile · Identité visuelle · Formations pratiques
                  </p>
                </div>
                <figcaption className="mt-4 text-base font-medium leading-relaxed text-ink/70">
                  <span className="font-semibold text-ink">
                    Le métier, en vrai : concevoir et coder.
                  </span>{" "}
                  Illustration libre de droits, pas une photo de
                  l&apos;équipe PROJEKTA.
                </figcaption>
              </figure>

              <div>
                <span className="text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                  L&apos;histoire de PROJEKTA
                </span>
                <h2 className="mt-3 text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink">
                  Une initiative au service de l&apos;émancipation numérique
                </h2>
              </div>

              <p className="text-lg font-medium leading-[1.75] text-ink/80">
                Dans un environnement économique où la présence en ligne est devenue l&apos;un des piliers majeurs de la crédibilité et du développement des affaires, nous avons constaté un écart récurrent : beaucoup d&apos;entreprises peinent à trouver des partenaires capables de combiner à la fois l&apos;excellence technique, le sens artistique et la proximité relationnelle.
              </p>
              <p className="text-lg font-medium leading-[1.75] text-ink/80">
                C&apos;est pour répondre à ce défi que PROJEKTA a été fondée. Depuis Conakry, notre équipe conçoit des plateformes modernes, forge des identités visuelles fortes et forme la jeunesse aux compétences d&apos;avenir, tout en collaborant avec des clients sur les marchés internationaux.
              </p>
            </ScrollReveal>

            <div className="lg:col-span-6">
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StaggerCard>
                  <div className="flex h-full flex-col p-7 rounded-3xl bg-white border border-ink/[0.06] shadow-soft hover:shadow-card group transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary-50 text-primary transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
                      <Target className="h-7 w-7" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
                      Notre Mission
                    </h3>
                    <p className="mt-4 text-[17px] font-medium leading-relaxed text-ink/80">
                      Démocratiser l&apos;accès aux meilleures technologies et créer des outils numériques qui génèrent un impact économique tangible pour nos partenaires.
                    </p>
                    <div className="mt-auto pt-6">
                      <div className="rounded-2xl bg-[#EAF6EE] px-5 py-4 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5">
                        <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#2E7D46]">
                          Le résultat visé
                        </p>
                        <p className="mt-1.5 text-base font-bold leading-relaxed text-ink">
                          Un impact économique tangible pour nos partenaires.
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerCard>

                <StaggerCard>
                  <div className="flex h-full flex-col p-7 rounded-3xl bg-ink text-white border border-white/10 shadow-soft hover:shadow-card group transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-secondary-300 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
                      <Compass className="h-7 w-7" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                      Notre Vision
                    </h3>
                    <p className="mt-4 text-[17px] font-medium leading-relaxed text-white/85">
                      Devenir une référence incontournable de l&apos;ingénierie logicielle, du design et de la formation numérique en Guinée et dans l&apos;espace francophone.
                    </p>
                    <div className="mt-auto pt-6">
                      <div className="rounded-2xl bg-white/10 px-5 py-4 ring-1 ring-white/15 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5">
                        <p className="text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#5EE089]">
                          Notre horizon
                        </p>
                        <p className="mt-1.5 text-base font-bold leading-relaxed text-white">
                          La Guinée et l&apos;espace francophone.
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerCard>

                <StaggerCard className="sm:col-span-2">
                  <div className="flex h-full flex-col p-7 rounded-3xl bg-white border border-ink/[0.06] shadow-soft hover:shadow-card group transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-secondary/20 bg-secondary-50 text-secondary transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
                      <Globe className="h-7 w-7" strokeWidth={2.2} />
                    </div>
                    <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">
                      Ancrage local, portée internationale
                    </h3>
                    <p className="mt-4 text-[17px] font-medium leading-relaxed text-ink/80">
                      Nous combinons une connaissance intime des réalités du terrain guinéen (connexions mobiles, WhatsApp commerce, ergonomie intuitive) avec les standards d&apos;ingénierie les plus exigeants de la scène tech mondiale.
                    </p>
                    <ul className="pole-pop-list mt-auto flex flex-wrap gap-2.5 pt-6">
                      {["Connexions mobiles", "WhatsApp commerce", "Ergonomie intuitive"].map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-2.5 rounded-full bg-[#EAF1F8] px-4 py-2.5 text-[15px] font-bold text-ink transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5"
                        >
                          <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#3D74AC]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerCard>
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs fondamentales */}
      <section className="py-12 lg:py-16 bg-white border-b border-ink/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="mb-10 grid items-end gap-8 lg:mb-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0"><span className="absolute inset-0 rounded-full bg-primary/35 motion-safe:animate-ping" /><span className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-4 ring-primary/15" /></span>
                <p className="mt-6 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                  Ce qui nous guide
                </p>
                <h2 className="mt-4 text-[clamp(2.6rem,5vw,4.4rem)] font-extrabold leading-[1.0] tracking-[-0.02em] text-ink">
                  Nos valeurs fondamentales
                </h2>
              </div>
              <p className="text-lg font-medium leading-relaxed text-ink/80 sm:text-xl lg:col-span-5 lg:pb-2">
                Ces principes forgent notre éthique de travail et dictent chacune de nos décisions au quotidien.
              </p>
            </div>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_INFO.values.map((val, index) => {
              const ValueIcon = VALUE_ICONS[val.icon];
              return (
                <StaggerCard key={val.title} className="h-full">
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-ink/[0.06] bg-surface-muted p-8 shadow-soft transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-primary/50 hover:bg-white hover:shadow-card">
                    <div>
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-ink/[0.06] bg-white text-primary shadow-soft transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
                        <ValueIcon aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
                      </div>
                      <h3 className="text-[22px] font-extrabold leading-snug tracking-tight text-ink">
                        {val.title}
                      </h3>
                      <p className="mt-3 text-[17px] font-medium leading-relaxed text-ink/80">
                        {val.description}
                      </p>
                    </div>
                    <div className="mt-auto pt-7">
                      <ul className="pole-pop-list grid gap-2.5">
                        {(VALUE_PROOFS[val.title] ?? []).map((proof) => (
                          <li
                            key={proof}
                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-bold leading-snug text-ink transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 ${index % 2 === 0 ? "bg-[#EAF6EE]" : "bg-[#EAF1F8]"}`}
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
                    </div>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <section className="border-b border-ink/5 bg-surface-muted/60 py-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-panel border border-ink/[0.08] bg-white shadow-card lg:grid lg:grid-cols-12">
            <div className="flex min-h-64 flex-col items-center justify-center gap-5 bg-ink p-8 text-center lg:col-span-5 lg:min-h-full">
              <div className="rounded-2xl bg-white p-4 shadow-soft">
                <Logo size="lg" />
              </div>
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-white/80">
                Identité de PROJEKTA
              </p>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary-50 text-primary">
                <UserRound aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
              </span>
              <span className="mt-6 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                Fondateur
              </span>
              <h2 className="mt-3 text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
                Présentation du fondateur
              </h2>
              <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed text-ink/80">
                La photo et le texte de présentation seront ajoutés lorsque les éléments authentiques auront été fournis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement client & Approche */}
      <section className="py-14 lg:py-16 bg-surface-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="p-8 sm:p-12 lg:p-14 rounded-3xl bg-ink text-white shadow-card border border-white/10">
              {/* Cycle 75 (animation) : le bloc engagement laissait un
                  grand vide noir a droite du texte (controle en ligne
                  du 23 decembre 2026). Grille deux colonnes : titre,
                  texte et boutons a gauche ; les 3 engagements deja
                  ecrits dans le paragraphe, en cartes translucides
                  egales a droite, cascade elastique facon Rive
                  (pole-pop-list), rien invente. */}
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <span className="text-base font-extrabold uppercase tracking-[0.18em] text-primary">
                  Notre engagement envers chaque client
                </span>
                <h2 className="mt-4 text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-white">
                  Transparence, écoute active et respect des engagements
                </h2>
                <p className="mt-6 max-w-4xl text-lg font-medium leading-[1.75] text-white/85 sm:text-xl">
                  Faire appel à PROJEKTA, c&apos;est choisir un partenaire qui prend le temps de vous écouter, qui respecte scrupuleusement les délais convenus et qui vous livre un travail soigné, sans jargon inutile ni mauvaise surprise.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row items-center gap-4">
                  <Link
                    href="/devis"
                    className="hero-cta-primary cta-fill cta-fill-green group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-white px-9 py-4 text-base font-extrabold text-ink transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card active:translate-y-0 active:scale-[0.97] sm:w-auto"
                  >
                    <span>Démarrer une collaboration</span>
                    <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>

                  <Link
                    href="/services"
                    className="cta-fill cta-fill-white group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-white px-9 py-4 text-base font-extrabold text-ink transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none sm:w-auto"
                  >
                    <span>Explorer nos prestations</span>
                    <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </div>
              <ul className="pole-pop-list grid gap-3.5 lg:col-span-5">
                {[
                  {
                    Icon: HeartHandshake,
                    title: "Écoute active",
                    text: "Un partenaire qui prend le temps de vous écouter.",
                  },
                  {
                    Icon: ShieldCheck,
                    title: "Délais respectés",
                    text: "Les délais convenus, respectés scrupuleusement.",
                  },
                  {
                    Icon: Check,
                    title: "Sans mauvaise surprise",
                    text: "Un travail soigné, sans jargon inutile.",
                  },
                ].map(({ Icon, title, text }) => (
                  <li
                    key={title}
                    className="group flex items-start gap-4 rounded-2xl bg-white/[0.07] px-6 py-5 ring-1 ring-white/15 transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-white/[0.12] motion-reduce:transition-none"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110">
                      <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={2.4} />
                    </span>
                    <span>
                      <span className="block text-lg font-extrabold leading-snug text-white">
                        {title}
                      </span>
                      <span className="mt-1 block text-[15px] font-medium leading-relaxed text-white/80">
                        {text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
