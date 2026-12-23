"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import {
  PROJECTS_DATA,
  CATEGORIES_LIST,
  ProjectItem,
} from "@/data/projects";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SERVICES_DATA } from "@/data/services";
import { RESPONSE_TIME_TEXT } from "@/data/company";

export default function RealisationsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();

  // Règle de crédibilité absolue : uniquement les projets avec autorisation expresse et capture réelle
  const authorizedProjects = PROJECTS_DATA.filter((project) => project.isReal);

  const filteredProjects =
    activeCategory === "all"
      ? authorizedProjects
      : authorizedProjects.filter((project) => project.category === activeCategory);

  return (
    <div className="pt-28 pb-14 md:pt-32 md:pb-16">
      {/* En-tête éditorial : le titre à gauche, les domaines en grandes images à droite */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:col-span-5">
            <div>
              <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                Portfolio &amp; Réalisations
              </p>
              <h1 className="mt-4 text-[clamp(2.9rem,5.5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
                <span className="hero-line-mask"><span className="hero-line hero-line-1">Nos projets et</span></span>
                <span className="hero-line-mask"><span className="hero-line hero-line-2">réalisations</span></span>
                <span className="hero-line-mask"><span className="hero-line hero-line-3">numériques.</span></span>
              </h1>
              <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
                Découvrez les réalisations de PROJEKTA publiées et présentées avec autorisation.
              </p>
              <div className="mt-9 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/devis"
                  className="hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-6 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                >
                  <span>Démarrer un projet</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="cta-fill cta-fill-ink inline-flex min-h-14 w-full items-center justify-center whitespace-nowrap rounded-full bg-ink px-6 py-4 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                >
                  Nous contacter directement
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <figure>
              <div className="grid gap-4">
                <div className="group relative aspect-[16/10] overflow-hidden rounded-panel bg-ink shadow-card lg:aspect-[16/9]">
                  <Image
                    src="/images/ia-main-robot-reseau.svg"
                    alt="Développeuse africaine écrivant du code devant ses écrans, illustration du domaine"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
                  <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/70 px-5 py-2.5 text-base font-extrabold text-white backdrop-blur-sm sm:left-5 sm:text-lg">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
                    Développement web et mobile
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
                    <Image
                      src="/images/eleves-ordinateurs-classe.svg"
                      alt="Élèves travaillant sur des ordinateurs dans une salle informatique lumineuse"
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                    <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/70 px-5 py-2.5 text-base font-extrabold text-white backdrop-blur-sm sm:left-5 sm:text-lg">
                      <span aria-hidden="true" className="hidden h-2.5 w-2.5 rounded-full bg-primary sm:block" />
                      Formation &amp; mentoring
                    </p>
                  </div>
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
                    <Image
                      src="/images/cadrage-carnet-laptop.svg"
                      alt="Deux professionnels africains en réunion devant leurs ordinateurs, pendant le cadrage d'un projet"
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                    <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/70 px-5 py-2.5 text-base font-extrabold text-white backdrop-blur-sm sm:left-5 sm:text-lg">
                      <span aria-hidden="true" className="hidden h-2.5 w-2.5 rounded-full bg-primary sm:block" />
                      Cadrage et suivi de projet
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-5 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 text-[17px] font-bold leading-relaxed text-ink shadow-card">
                Illustrations de nos domaines d&apos;intervention. Seules les
                réalisations réelles validées pour publication seront
                présentées ici.
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>

        {/* Filtres par catégorie (uniquement visibles si des projets sont publiés) */}
        {authorizedProjects.length > 0 && (
          <ScrollReveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2 pt-5 border-t border-ink/10">
              {CATEGORIES_LIST.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`min-h-14 px-7 py-3.5 rounded-full border-2 text-base font-extrabold transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] ${
                      isActive
                        ? "bg-ink text-white border-ink shadow-card"
                        : "bg-white text-ink border-ink/20 hover:border-ink"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        )}
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {authorizedProjects.length === 0 ? (
          <>
          {/* Cycle 60 : les domaines reels en grandes cartes, aucune fausse realisation */}
          <ScrollReveal>
            <div className="mb-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  Nos cinq domaines
                </p>
                <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,3.9rem)] font-extrabold leading-[1.0] tracking-[-0.025em] text-ink">
                  Ce que nous pouvons construire pour vous
                </h2>
                <p className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-ink/85 sm:text-xl">
                  En attendant la publication de nos premières réalisations
                  validées, voici nos cinq domaines d&apos;intervention, tels
                  qu&apos;ils sont présentés sur la page Services.
                </p>
              </div>
              <div className="rounded-panel border-2 border-ink bg-ink p-7 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8 lg:col-span-5">
                <p className="text-2xl font-extrabold leading-tight text-white">
                  Votre projet démarre par un échange simple
                </p>
                <ul className="pole-pop-list mt-6 space-y-3">
                  <li className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none">
                    <span aria-hidden="true" className="text-3xl font-extrabold leading-none text-[#5EE089]">5</span>
                    <span className="text-base font-extrabold leading-snug text-white">domaines, du site web à la formation</span>
                  </li>
                  <li className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none">
                    <span aria-hidden="true" className="text-3xl font-extrabold leading-none text-[#7AB4E8]">24h</span>
                    <span className="text-base font-extrabold leading-snug text-white">{RESPONSE_TIME_TEXT}</span>
                  </li>
                  <li className="flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none">
                    <span aria-hidden="true" className="text-3xl font-extrabold leading-none text-[#5EE089]">0</span>
                    <span className="text-base font-extrabold leading-snug text-white">engagement, devis gratuit et confidentiel</span>
                  </li>
                </ul>
              </div>
            </div>
          </ScrollReveal>
          <div className="mb-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES_DATA.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col rounded-panel border-2 border-ink/15 bg-white p-8 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-card-hover motion-reduce:transition-none sm:p-9">
                  <span aria-hidden="true" className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-ink text-3xl font-extrabold leading-none tracking-[-0.02em] text-[#5EE089] shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none">
                    {service.number}
                  </span>
                  <h3 className="mt-6 text-[1.7rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[17px] font-medium leading-relaxed text-ink/80">
                    {service.shortDescription}
                  </p>
                  <ul className="pole-pop-list mb-8 mt-6 space-y-3">
                    {service.prestations.slice(0, 3).map((prestation) => (
                      <li key={prestation} className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-surface-muted px-4 py-3.5 text-base font-bold leading-snug text-ink transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none">
                        <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                        <span>{prestation}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services#${service.id}`}
                    className="mt-auto inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                  >
                    <span>Voir ce domaine</span>
                    <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </article>
              </ScrollReveal>
            ))}
            <ScrollReveal delay={0.3} className="h-full">
              <article className="group flex h-full flex-col rounded-panel bg-ink p-8 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover sm:p-9">
                <span aria-hidden="true" className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#5EE089] text-3xl font-extrabold leading-none text-[#0E281C] shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-3 group-hover:scale-110 motion-reduce:transition-none">06</span>
                <h3 className="mt-6 text-[1.9rem] font-extrabold leading-[1.1] tracking-[-0.02em]">
                  Votre projet sera peut-être le premier publié ici
                </h3>
                <p className="mt-4 text-[17px] font-medium leading-relaxed text-white/85">
                  Site, application, identité visuelle, présence numérique
                  ou formation : parlons de votre besoin, sans engagement.
                </p>
                {/* Cycle 63 (animation, références de Sory : Active
                    Theory, Lusion, Rive, logiques adaptées, aucun design
                    copié) : la carte devis était courte face aux cartes
                    domaines, grand noir vide au centre vu en ligne le
                    23 décembre 2026. Les trois étapes réelles de la
                    demande de devis la remplissent maintenant en lignes
                    translucides qui pop en cascade élastique façon Rive
                    (pole-pop-list, cycle 61), numéro plein vert,
                    soulèvement au survol, état de repos visible,
                    reduced-motion coupe tout. Rien d'inventé : délai et
                    devis sans engagement viennent des données du dépôt. */}
                <ul className="pole-pop-list mb-8 mt-7 space-y-3">
                  <li className="group/row flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5">
                    <span aria-hidden="true" className="text-3xl font-extrabold leading-none tracking-[-0.02em] text-[#5EE089] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/row:scale-110">
                      01
                    </span>
                    <span>
                      <span className="block text-base font-extrabold leading-snug text-white">
                        Vous décrivez votre besoin
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold leading-snug text-white/80">
                        En quelques minutes, sur la page devis.
                      </span>
                    </span>
                    <span aria-hidden="true" className="ml-auto mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#7AB4E8]" />
                  </li>
                  <li className="group/row flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5">
                    <span aria-hidden="true" className="text-3xl font-extrabold leading-none tracking-[-0.02em] text-[#5EE089] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/row:scale-110">
                      02
                    </span>
                    <span>
                      <span className="block text-base font-extrabold leading-snug text-white">
                        Nous étudions votre projet
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold leading-snug text-white/80">
                        {RESPONSE_TIME_TEXT} Étude confidentielle.
                      </span>
                    </span>
                    <span aria-hidden="true" className="ml-auto mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#7AB4E8]" />
                  </li>
                  <li className="group/row flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5">
                    <span aria-hidden="true" className="text-3xl font-extrabold leading-none tracking-[-0.02em] text-[#5EE089] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/row:scale-110">
                      03
                    </span>
                    <span>
                      <span className="block text-base font-extrabold leading-snug text-white">
                        Vous recevez votre devis
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold leading-snug text-white/80">
                        Devis personnalisé, gratuit et sans engagement.
                      </span>
                    </span>
                    <span aria-hidden="true" className="ml-auto mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#7AB4E8]" />
                  </li>
                </ul>
                <Link
                  href="/devis"
                  className="hero-cta-primary group/btn mt-auto inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#5EE089] px-8 py-4 text-base font-extrabold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:bg-[#6EE799] active:translate-y-0 active:scale-[0.97]"
                >
                  <span>Demander un devis gratuit</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </Link>
              </article>
            </ScrollReveal>
          </div>
          {/* État d'attente élégant et transparent : aucune fausse réalisation */}
          <ScrollReveal delay={0.1}>
            <div className="grid gap-10 rounded-panel bg-ink p-8 text-white shadow-card sm:p-12 lg:grid-cols-12 lg:items-center lg:p-14">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-primary-300">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
                  Transparence &amp; Rigueur
                </p>
                <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,3.9rem)] font-extrabold leading-[1.0] tracking-[-0.025em]">
                  Nos premières réalisations arrivent bientôt
                </h2>
                <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/85 sm:text-xl">
                  Seules les réalisations réelles validées pour publication seront présentées ici.
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-3 lg:col-span-5 lg:items-end">
                <Link
                  href="/devis"
                  className="hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#5EE089] px-9 py-4 text-base font-extrabold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-[#6EE799] active:translate-y-0 active:scale-[0.97]"
                >
                  <span>Démarrer un projet</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="cta-fill cta-fill-white inline-flex min-h-14 w-full items-center justify-center rounded-full bg-white px-9 py-4 text-base font-extrabold text-ink shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                >
                  Nous contacter directement
                </Link>
                <p className="rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 text-center text-base font-extrabold leading-snug text-white">
                  {RESPONSE_TIME_TEXT} Devis gratuit, sans engagement.
                </p>
              </div>
            </div>
          </ScrollReveal>
          </>
        ) : (
          /* Grille des réalisations réelles autorisées */
          <motion.div
            layout={!shouldReduceMotion}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project: ProjectItem) => (
                <motion.div
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-3xl bg-white overflow-hidden border-2 border-ink/10 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-64 w-full overflow-hidden bg-surface-muted">
                      <Image
                              src={project.image}
                              alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 384px"
                        loading="lazy"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="inline-flex px-4 py-1.5 rounded-full bg-ink text-sm font-extrabold text-white shadow-card">
                          {project.categoryLabel}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-3.5 text-white">
                        <span className="text-sm font-bold text-white flex items-center gap-2 bg-black/70 backdrop-blur-sm px-4 py-1.5 rounded-full">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-7">
                      <h2 className="text-2xl font-extrabold text-ink leading-snug tracking-[-0.01em]">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-[17px] text-ink/80 leading-relaxed font-medium">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {project.demoUrl && (
                    <div className="p-7 pt-0 border-t border-ink/[0.06] flex items-center justify-between mt-4">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex min-h-14 items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97]"
                      >
                        <span>Consulter le projet</span>
                        <ExternalLink strokeWidth={2.5} className="h-5 w-5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
