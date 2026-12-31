"use client";

import React from "react";
import {
  Layers,
  HeartHandshake,
  Sparkles,
  TrendingUp,
  Headphones,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ScrollReveal, StaggerGrid, StaggerCard } from "@/components/common/ScrollReveal";

/**
 * Cycle 99 (design, accueil sans répétition, références de Sory :
 * Active Theory, Lusion, Rive, logiques adaptées). Avant, vu en
 * ligne le 31 décembre 2026 vers 00h54 GMT : la légende de la
 * grande photo Engagement recopiait la triade de l'introduction
 * juste au dessus, puis décrivait la photo comme un espace de
 * travail soigné alors qu'elle montre une personne près d'un
 * tableau de notes. Après : légende éditoriale grande et propre
 * à la scène, barre de marque, mention honnête en petit, pop
 * élastique façon Rive déjà en place. Marges gauche droite
 * inchangées, rien inventé, reduced-motion coupe tout.
 *
 * Cycle 90 (design, accueil sans répétition, directive de Sory du
 * 23 décembre, références Active Theory, Lusion, Rive adaptées).
 * Avant, vu en ligne le 30 décembre 2026 : les cinq cartes
 * Engagement redisaient leur description en deux pastilles pleine
 * largeur à coche ayant l'apparence de boutons non cliquables,
 * surtitres présents sur deux cartes seulement, et le bandeau
 * Promesse répétait ses trois publics en pastilles indiscernables
 * du bouton Notre vision. Après : pastilles copiées retirées des
 * cinq cartes et de la Promesse, surtitres incohérents retirés,
 * écritures agrandies partout, barre de marque ancrée en bas de
 * chaque carte, Promesse en pleine largeur avec citation géante
 * et un seul vrai bouton. État de repos visible, reduced-motion
 * coupe tout, marges gauche droite inchangées, rien inventé.
 *
 * Cycle 70 (design, références de Sory : Active Theory, Lusion, Rive —
 * logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 23 décembre 2026, 1920 px) : la grande photo Engagement, portrait
 * 1280 sur 1920 dans un cadre 21/9 centré, coupait entièrement la tête
 * de la personne debout. Après : cadre 16/9 plus généreux et point
 * focal remonté à 20 pour cent, le visage entier, le tableau et le
 * torse portent la section, zoom doux au survol façon Lusion.
 * Marges gauche droite inchangées, rien inventé.
 *
 * Cycle 66 (design, références de Sory : Active Theory, Lusion, Rive —
 * logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 23 décembre 2026, 1920 px) : carte 02 creuse d'environ 110 à 130 px
 * de blanc au milieu, cartes 04 et 05 creuses de 60 à 75 px, une seule
 * preuve en bas des cartes 02 à 05 contre deux pour la 01, et moitié
 * droite du bandeau Promesse presque entièrement vide autour du seul
 * bouton. Après : chaque carte se ferme par deux preuves concrètes en
 * cartes teintées à coche verte qui pop en cascade élastique façon
 * Rive, et le bandeau Promesse montre à droite les trois publics
 * réels du texte en grandes cartes translucides au dessus du bouton
 * pleine largeur. Preuves reprises des descriptions existantes, rien
 * inventé, marges gauche droite inchangées.
 *
 * Cycle 33 (design, références de Sory : Active Theory, Lusion, Rive —
 * logiques adaptées) — la section « Pourquoi choisir PROJEKTA » était la
 * plus pâle de l'accueil : titres en graisse fine, étiquettes de 10 px,
 * textes de 12 à 14 px, numéros quasi invisibles, aucune image, bouton
 * de 48 px en capitales de 12 px. Après : grande photo d'espace de
 * travail en pleine largeur avec légende sur pastille sombre, titres
 * très gras et grands, étiquettes et textes lisibles d'un coup d'œil,
 * numéros pleins aux couleurs de marque, icônes pleines, panneau
 * promesse en encre profonde avec un vrai gros bouton vert de 56 px.
 * Textes et liens inchangés, aucun contenu inventé. La photo est une
 * illustration libre CC0 hébergée dans le dépôt, pas une réalisation.
 */
export function WhyUsSection() {
  return (
    <section className="py-16 sm:py-14 lg:py-16 bg-white border-b border-ink/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            badge="Notre engagement"
            title="Pourquoi choisir PROJEKTA pour vos projets numériques ?"
            subtitle="Nous combinons rigueur technique, sensibilité artistique et accompagnement de proximité pour transformer vos ambitions en réussites concrètes."
            align="center"
          />
        </ScrollReveal>

        {/* Grande photo dominante : l'espace de travail soigné qui porte
            la promesse de la section. Illustration libre CC0 (Damian
            Patkowski, Wikimedia Commons), hébergée dans le dépôt. */}
        <ScrollReveal className="mb-10 sm:mb-12">
          <figure className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] shadow-card ring-1 ring-ink/10 sm:aspect-[16/9]">
            <Image
              src="/images/bureau-equipe-collaboration.svg"
              alt="Équipe africaine en réunion dans un bureau moderne lumineux"
              fill
              sizes="(max-width: 1280px) 100vw, 1216px"
              className="object-cover object-[center_20%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07151C]/45 via-transparent to-transparent"
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <span className="caption-pop flex max-w-2xl items-stretch gap-4 rounded-[1.75rem] bg-[#07151C]/92 px-5 py-4 text-white shadow-card ring-1 ring-white/25 backdrop-blur-sm sm:px-7 sm:py-5">
                <span
                  aria-hidden="true"
                  className="w-1.5 shrink-0 rounded-full bg-gradient-to-b from-[#5EE089] to-[#3D74AC]"
                />
                <span className="flex min-w-0 flex-col justify-center gap-1">
                  <span className="text-xl font-extrabold leading-tight sm:text-3xl">
                    Des idées posées, discutées, puis construites
                  </span>
                  <span className="text-sm font-semibold text-white/80 sm:text-base">
                    Image libre de droits du travail en équipe, pas notre équipe
                  </span>
                </span>
              </span>
            </figcaption>
          </figure>
        </ScrollReveal>

        {/* Grille asymétrique : écritures grandes et très grasses,
            numéros pleins, une carte majeure qui porte le récit. */}
        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {/* CARTE 1 (Majeure, Large - span 7 cols) : Solutions adaptées aux besoins réels */}
          <StaggerCard className="lg:col-span-7 h-full">
            <div className="h-full group relative rounded-[1.75rem] bg-[#F7F8FA] p-8 sm:p-10 border border-ink/10 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-ink/[0.08]">
                  <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-card group-hover:scale-110 transition-transform duration-300">
                    <Layers strokeWidth={2} className="h-7 w-7" />
                  </div>
                  <span aria-hidden="true" className="text-6xl sm:text-7xl font-extrabold text-primary-700 tracking-tighter select-none">
                    01
                  </span>
                </div>

                <div className="pt-6">
                  <h3 className="text-[2rem] sm:text-[2.75rem] font-extrabold text-ink leading-[1.1] tracking-[-0.01em] [word-spacing:0.04em]">
                    Solutions rigoureusement adaptées à vos <span className="text-primary-700">besoins réels</span>
                  </h3>
                  <p className="mt-5 text-lg sm:text-xl text-ink-muted leading-relaxed font-medium">
                    Nous rejetons catégoriquement les modèles génériques et les surcoûts injustifiés. Chaque architecture logicielle et chaque identité visuelle est conçue sur mesure pour répondre exactement à vos objectifs d&apos;affaires, sans complexité superflue.
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="mt-8 block h-2 w-24 rounded-full bg-gradient-to-r from-[#2E7D46] to-[#3D74AC] transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:w-40" />
            </div>
          </StaggerCard>

          {/* CARTE 2 (Haute - span 5 cols) : Accompagnement personnalisé */}
          <StaggerCard className="lg:col-span-5 h-full">
            <div className="h-full group relative rounded-[1.75rem] bg-white p-8 sm:p-10 border border-ink/10 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-ink/[0.08]">
                  <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-card group-hover:scale-110 transition-transform duration-300">
                    <HeartHandshake strokeWidth={2} className="h-7 w-7" />
                  </div>
                  <span aria-hidden="true" className="text-6xl sm:text-7xl font-extrabold text-secondary-700 tracking-tighter select-none">
                    02
                  </span>
                </div>

                <div className="pt-6">
                  <h3 className="text-[1.75rem] sm:text-[2.125rem] font-extrabold text-ink leading-[1.15] tracking-[-0.01em] [word-spacing:0.04em]">
                    Accompagnement dédié pas à pas
                  </h3>
                  <p className="mt-4 text-lg sm:text-[19px] text-ink-muted leading-relaxed font-medium">
                    Un interlocuteur unique et disponible vous guide de l&apos;expression initiale de vos besoins jusqu&apos;à la livraison finale et la formation de vos équipes.
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="mt-8 block h-2 w-24 rounded-full bg-gradient-to-r from-[#2E7D46] to-[#3D74AC] transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:w-40" />
            </div>
          </StaggerCard>

          {/* CARTE 3 (span 4 cols) : Créativité et innovation */}
          <StaggerCard className="lg:col-span-4 h-full">
            <div className="h-full group relative rounded-[1.75rem] bg-white p-8 border border-ink/10 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-ink/[0.08]">
                  <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-card group-hover:scale-110 transition-transform duration-300">
                    <Sparkles strokeWidth={2} className="h-7 w-7" />
                  </div>
                  <span aria-hidden="true" className="text-5xl sm:text-6xl font-extrabold text-primary-700 tracking-tighter select-none">
                    03
                  </span>
                </div>

                <div className="pt-5">
                  <h3 className="text-[1.625rem] sm:text-[1.75rem] font-extrabold text-ink leading-[1.15] tracking-[-0.01em] [word-spacing:0.04em]">
                    Créativité & Sens esthétique
                  </h3>
                  <p className="mt-4 text-lg text-ink-muted leading-relaxed font-medium">
                    Nous marions les tendances visuelles contemporaines aux technologies les plus fiables pour valoriser votre crédibilité auprès de vos partenaires.
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="mt-8 block h-2 w-24 rounded-full bg-gradient-to-r from-[#2E7D46] to-[#3D74AC] transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:w-40" />
            </div>
          </StaggerCard>

          {/* CARTE 4 (span 4 cols) : Approche orientée résultats */}
          <StaggerCard className="lg:col-span-4 h-full">
            <div className="h-full group relative rounded-[1.75rem] bg-white p-8 border border-ink/10 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-ink/[0.08]">
                  <div className="h-16 w-16 rounded-2xl bg-secondary flex items-center justify-center text-white shadow-card group-hover:scale-110 transition-transform duration-300">
                    <TrendingUp strokeWidth={2} className="h-7 w-7" />
                  </div>
                  <span aria-hidden="true" className="text-5xl sm:text-6xl font-extrabold text-secondary-700 tracking-tighter select-none">
                    04
                  </span>
                </div>

                <div className="pt-5">
                  <h3 className="text-[1.625rem] sm:text-[1.75rem] font-extrabold text-ink leading-[1.15] tracking-[-0.01em] [word-spacing:0.04em]">
                    Impact & Rentabilité réelle
                  </h3>
                  <p className="mt-4 text-lg text-ink-muted leading-relaxed font-medium">
                    Acquisition de prospects, clarté des messages, conversion client : chaque élément livré est pensé comme un investissement productif.
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="mt-8 block h-2 w-24 rounded-full bg-gradient-to-r from-[#2E7D46] to-[#3D74AC] transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:w-40" />
            </div>
          </StaggerCard>

          {/* CARTE 5 (span 4 cols) : Écoute et compréhension */}
          <StaggerCard className="lg:col-span-4 h-full">
            <div className="h-full group relative rounded-[1.75rem] bg-white p-8 border border-ink/10 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-ink/[0.08]">
                  <div className="h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-card group-hover:scale-110 transition-transform duration-300">
                    <Headphones strokeWidth={2} className="h-7 w-7" />
                  </div>
                  <span aria-hidden="true" className="text-5xl sm:text-6xl font-extrabold text-primary-700 tracking-tighter select-none">
                    05
                  </span>
                </div>

                <div className="pt-5">
                  <h3 className="text-[1.625rem] sm:text-[1.75rem] font-extrabold text-ink leading-[1.15] tracking-[-0.01em] [word-spacing:0.04em]">
                    Écoute active & Réactivité
                  </h3>
                  <p className="mt-4 text-lg text-ink-muted leading-relaxed font-medium">
                    Nous prenons le temps de comprendre vos contraintes sectorielles avant de proposer quoi que ce soit.
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="mt-8 block h-2 w-24 rounded-full bg-gradient-to-r from-[#2E7D46] to-[#3D74AC] transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:w-40" />
            </div>
          </StaggerCard>

          {/* CARTE 6 (Bannière Promesse PROJEKTA en noir doux #1A1A1A - span 12 cols pleine largeur) */}
          <StaggerCard className="lg:col-span-12">
            <div className="rounded-[2rem] bg-[#07151C] text-white p-8 sm:p-12 lg:p-14 border border-white/10 shadow-card relative overflow-hidden">
              {/* Liseré de filigrane discret */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-[#5EE089] tagline-label text-[13px] font-extrabold mb-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span>La promesse PROJEKTA</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                </div>
                <h3 className="max-w-5xl text-4xl sm:text-[3.75rem] font-extrabold text-white leading-[1.08] tracking-[-0.01em] [word-spacing:0.04em]">
                  « Faire du numérique un levier de croissance accessible, élégant et crédible. »
                </h3>
                <p className="mt-6 max-w-3xl text-lg sm:text-xl text-white/85 leading-relaxed font-medium">
                  Que vous soyez un jeune créateur, une PME établie ou une institution, nous mettons le même niveau d&apos;exigence dans chacun de nos partenariats.
                </p>
              </div>

              <Link
                href="/a-propos"
                className="hero-cta-primary group relative z-10 mt-9 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#5EE089] px-10 py-4 text-lg font-extrabold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] active:translate-y-0 active:scale-[0.97] sm:w-auto"
              >
                <span>Notre vision</span>
                <ArrowRight strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </StaggerCard>
        </StaggerGrid>
      </div>
    </section>
  );
}
