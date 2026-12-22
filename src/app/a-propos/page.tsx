"use client";

import Image from "next/image";
import Link from "next/link";
import {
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
import { Badge } from "@/components/common/Badge";
import { COMPANY_INFO, type CompanyValueIcon } from "@/data/company";
import { Logo } from "@/components/common/Logo";
import { ScrollReveal, StaggerGrid, StaggerCard } from "@/components/common/ScrollReveal";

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
    <div className="pt-36 pb-24 md:pt-44 md:pb-32">
      {/* En-tête de page aéré */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <ScrollReveal>
          <div className="max-w-3xl">
            <Badge variant="primary" className="mb-4">
              Notre Identité & Vision
            </Badge>
            <h1 className="text-[clamp(2.7rem,4.6vw,4.3rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
              Accompagner la transformation numérique avec rigueur et
              créativité.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-ink-muted sm:text-xl">
              PROJEKTA est née de la volonté d&apos;offrir aux entrepreneurs, aux entreprises et aux organisations des solutions numériques accessibles et adaptées à leurs besoins.
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Histoire & Origine */}
      <section className="bg-surface-muted/60 py-20 lg:py-28 border-y border-ink/5">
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
                    src="/images/developpement-code.svg"
                    alt="Développeur écrivant du code sur un ordinateur portable, vu par-dessus l'épaule"
                    fill
                    sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                    className="object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
                  />
                  <p className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-base font-bold text-white sm:p-7 sm:text-lg">
                    <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary" />
                    Web &amp; mobile · Identité visuelle · Formations pratiques
                  </p>
                </div>
                <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-ink">
                    Le métier, en vrai : concevoir et coder.
                  </span>{" "}
                  Illustration libre de droits (CC0) — pas une photo de
                  l&apos;équipe PROJEKTA.
                </figcaption>
              </figure>

              <div>
                <span className="tagline-label text-primary">
                  L&apos;histoire de PROJEKTA
                </span>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  Une initiative au service de l&apos;émancipation numérique
                </h2>
              </div>

              <p className="text-base leading-[1.75] text-ink-muted sm:text-lg">
                Dans un environnement économique où la présence en ligne est devenue l&apos;un des piliers majeurs de la crédibilité et du développement des affaires, nous avons constaté un écart récurrent : beaucoup d&apos;entreprises peinent à trouver des partenaires capables de combiner à la fois l&apos;excellence technique, le sens artistique et la proximité relationnelle.
              </p>
              <p className="text-base leading-[1.75] text-ink-muted sm:text-lg">
                C&apos;est pour répondre à ce défi que PROJEKTA a été fondée. Depuis Conakry, notre équipe conçoit des plateformes modernes, forge des identités visuelles fortes et forme la jeunesse aux compétences d&apos;avenir, tout en collaborant avec des clients sur les marchés internationaux.
              </p>
            </ScrollReveal>

            <div className="lg:col-span-6">
              <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StaggerCard>
                  <div className="p-7 rounded-3xl bg-white border border-ink/[0.06] shadow-soft hover:shadow-card hover:-translate-y-[4px] transition-all duration-300 space-y-3 h-full">
                    <div className="h-10 w-10 rounded-2xl bg-primary-50 border border-primary/20 text-primary flex items-center justify-center">
                      <Target className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-ink">
                      Notre Mission
                    </h3>
                    <p className="text-base leading-relaxed text-ink-muted">
                      Démocratiser l&apos;accès aux meilleures technologies et créer des outils numériques qui génèrent un impact économique tangible pour nos partenaires.
                    </p>
                  </div>
                </StaggerCard>

                <StaggerCard>
                  <div className="p-7 rounded-3xl bg-ink text-white border border-white/10 shadow-soft hover:shadow-card hover:-translate-y-[4px] transition-all duration-300 space-y-3 h-full">
                    <div className="h-10 w-10 rounded-2xl bg-white/10 border border-white/15 text-secondary-300 flex items-center justify-center">
                      <Compass className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      Notre Vision
                    </h3>
                    <p className="text-base leading-relaxed text-white/75">
                      Devenir une référence incontournable de l&apos;ingénierie logicielle, du design et de la formation numérique en Guinée et dans l&apos;espace francophone.
                    </p>
                  </div>
                </StaggerCard>

                <StaggerCard className="sm:col-span-2">
                  <div className="p-7 rounded-3xl bg-white border border-ink/[0.06] shadow-soft hover:shadow-card hover:-translate-y-[4px] transition-all duration-300 space-y-3">
                    <div className="h-10 w-10 rounded-2xl bg-secondary-50 border border-secondary/20 text-secondary flex items-center justify-center">
                      <Globe className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-ink">
                      Ancrage local, portée internationale
                    </h3>
                    <p className="text-base leading-relaxed text-ink-muted">
                      Nous combinons une connaissance intime des réalités du terrain guinéen (connexions mobiles, WhatsApp commerce, ergonomie intuitive) avec les standards d&apos;ingénierie les plus exigeants de la scène tech mondiale.
                    </p>
                  </div>
                </StaggerCard>
              </StaggerGrid>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs fondamentales */}
      <section className="py-24 bg-white border-b border-ink/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <Badge variant="primary" className="mb-3.5">
                Ce qui nous guide
              </Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Nos valeurs fondamentales
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                Ces principes forgent notre éthique de travail et dictent chacune de nos décisions au quotidien.
              </p>
            </div>
          </ScrollReveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPANY_INFO.values.map((val) => {
              const ValueIcon = VALUE_ICONS[val.icon];
              return (
                <StaggerCard key={val.title} className="h-full">
                  <div className="h-full p-7 rounded-3xl bg-surface-muted border border-ink/[0.06] shadow-soft hover:shadow-card hover:border-primary/40 hover:-translate-y-[4px] transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="h-10 w-10 rounded-2xl bg-white border border-ink/[0.06] text-primary flex items-center justify-center mb-5 shadow-soft">
                        <ValueIcon aria-hidden="true" className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-ink">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 text-base leading-relaxed text-ink-muted">
                        {val.description}
                      </p>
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
              <p className="tagline-label text-[10px] text-white/70">
                Identité de PROJEKTA
              </p>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary-50 text-primary">
                <UserRound aria-hidden="true" className="h-6 w-6" />
              </span>
              <span className="tagline-label mt-6 text-[10px] text-primary">
                Fondateur
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-ink">
                Présentation du fondateur
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">
                La photo et le texte de présentation seront ajoutés lorsque les éléments authentiques auront été fournis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement client & Approche */}
      <section className="py-20 lg:py-24 bg-surface-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="p-8 sm:p-14 rounded-3xl bg-ink text-white shadow-card border border-white/10">
              <div className="max-w-3xl">
                <span className="tagline-label text-primary text-xs">
                  Notre engagement envers chaque client
                </span>
                <h2 className="mt-3 text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-4xl md:text-5xl">
                  Transparence, écoute active et respect des engagements
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-[1.75] text-white/80 sm:text-lg">
                  Faire appel à PROJEKTA, c&apos;est choisir un partenaire qui prend le temps de vous écouter, qui respecte scrupuleusement les délais convenus et qui vous livre un travail soigné, sans jargon inutile ni mauvaise surprise.
                </p>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
                  <Link
                    href="/devis"
                    className="hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-white px-9 py-4 text-base font-bold text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white active:translate-y-0 active:scale-[0.97] sm:w-auto"
                  >
                    <span>Démarrer une collaboration</span>
                    <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>

                  <Link
                    href="/services"
                    className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full border-2 border-white/40 bg-transparent px-9 py-4 text-base font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 active:scale-[0.97] sm:w-auto"
                  >
                    <span>Explorer nos prestations</span>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
