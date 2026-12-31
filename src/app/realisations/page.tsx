"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  ArrowRight,
  ShieldCheck,
  Camera,
  BadgeCheck,
  Eye,
} from "lucide-react";
import {
  PROJECTS_DATA,
  CATEGORIES_LIST,
  ProjectItem,
} from "@/data/projects";
import { ScrollReveal } from "@/components/common/ScrollReveal";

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
            {/* Cycle 104 (animation, references de Sory : Active Theory,
                Lusion, Rive, logiques adaptees, aucun design copie).
                Avant, vu en ligne le 31 decembre 2026 : trois images
                sages en grille, etiquettes figees, seul un zoom au
                survol. Apres : composition en eventail, la grande
                image porte la scene avec un halo de marque qui
                respire, les deux petites images chevauchent en bas,
                inclinees, et se redressent en elasticite facon Rive
                au survol et a l'appui, etiquettes qui glissent.
                Transform et opacity seulement, etat de repos visible,
                reduced-motion coupe tout, rien invente, les visuels
                restent des illustrations du domaine. */}
            <figure className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 right-0 h-56 w-56 rounded-full bg-primary opacity-25 blur-3xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-16 left-0 h-48 w-48 rounded-full bg-secondary opacity-20 blur-3xl"
              />
              <div className="group relative aspect-[16/10] overflow-hidden rounded-panel bg-ink shadow-card lg:aspect-[16/9]">
                <Image
                  src="/images/ia-main-robot-reseau.svg"
                  alt="Main de robot devant un réseau lumineux, illustration de l’intelligence artificielle"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 to-transparent" />
                <p className="absolute bottom-5 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-full bg-black/70 px-5 py-2.5 text-base font-extrabold text-white backdrop-blur-sm transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1.5 motion-reduce:transition-none sm:left-6 sm:text-lg">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
                  Développement web et mobile
                </p>
              </div>
              <div className="relative z-10 -mt-10 grid grid-cols-2 gap-3 px-2 sm:-mt-16 sm:gap-5 sm:px-6">
                <div className="group/card relative aspect-[4/3] -rotate-2 overflow-hidden rounded-panel bg-ink shadow-card ring-4 ring-white transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:z-20 hover:rotate-0 hover:scale-[1.04] active:rotate-0 motion-reduce:transition-none">
                  <Image
                    src="/images/eleves-ordinateurs-classe.svg"
                    alt="Élèves travaillant sur des ordinateurs dans une salle informatique lumineuse"
                    fill
                    sizes="(max-width: 1024px) 50vw, 29vw"
                    className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
                  <p className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2.5 rounded-full bg-black/70 px-4 py-2 text-sm font-extrabold text-white backdrop-blur-sm transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/card:-translate-y-1 motion-reduce:transition-none sm:bottom-4 sm:left-4 sm:text-base">
                    <span aria-hidden="true" className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-primary sm:block" />
                    Formation &amp; mentoring
                  </p>
                </div>
                <div className="group/card relative aspect-[4/3] rotate-2 overflow-hidden rounded-panel bg-ink shadow-card ring-4 ring-white transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:z-20 hover:rotate-0 hover:scale-[1.04] active:rotate-0 motion-reduce:transition-none">
                  <Image
                    src="/images/cadrage-carnet-laptop.svg"
                    alt="Deux professionnels africains en réunion devant leurs ordinateurs, pendant le cadrage d'un projet"
                    fill
                    sizes="(max-width: 1024px) 50vw, 29vw"
                    className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
                  <p className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-2.5 rounded-full bg-black/70 px-4 py-2 text-sm font-extrabold text-white backdrop-blur-sm transition-transform duration-500 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/card:-translate-y-1 motion-reduce:transition-none sm:bottom-4 sm:left-4 sm:text-base">
                    <span aria-hidden="true" className="hidden h-2.5 w-2.5 shrink-0 rounded-full bg-primary sm:block" />
                    Cadrage et suivi de projet
                  </p>
                </div>
              </div>
              <figcaption className="relative mt-6 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 text-[17px] font-bold leading-relaxed text-ink shadow-card">
                Ces visuels illustrent nos domaines. Seules les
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
          {/* Cycle 82 (design, directive de Sory du 23 decembre 2026 :
              aucune repetition entre les pages. References Active
              Theory, Lusion, Rive, logiques adaptees, aucun design
              copie). Avant, vu en ligne : cette page recopiait les
              cinq cartes domaines de Services et de l'accueil, les
              trois etapes devis de Services, le bloc transparence de
              l'accueil, la paire de boutons du hero et le delai de
              reponse trois fois. Apres : le contenu propre a cette
              page seulement, la regle de publication reelle et le
              format de chaque cas publie. Les domaines sont resumes
              en un lien vers Services, jamais recopies. Ecritures
              pleines agrandies, cartes qui se soulevent de facon
              elastique facon Rive, etat de repos visible,
              reduced-motion coupe tout, rien invente, aucun delai ni
              appel repete, aucun tiret decoratif. */}
          <ScrollReveal>
            <div className="mb-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  Notre règle de publication
                </p>
                <h2 className="mt-5 text-[clamp(2.4rem,4.5vw,3.9rem)] font-extrabold leading-[1.0] tracking-[-0.025em] text-ink">
                  Ici, uniquement du réel.
                </h2>
                <p className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-ink/85 sm:text-xl">
                  Aucun faux client, aucune capture inventée, aucun
                  résultat fabriqué. Un projet ne paraît sur cette page
                  que lorsqu&apos;il existe vraiment et que sa
                  publication est validée.
                </p>
              </div>
              <div className="rounded-panel border-2 border-ink/10 bg-white p-7 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8 lg:col-span-5">
                <p className="text-2xl font-extrabold leading-tight text-ink">
                  Vous cherchez ce que nous savons construire ?
                </p>
                <p className="mt-3 text-[17px] font-medium leading-relaxed text-ink/80">
                  Nos cinq domaines sont détaillés sur la page Services,
                  avec leurs prestations et leurs livrables. Cette page
                  ci garde une seule mission : montrer les projets réels.
                </p>
                <Link
                  href="/services"
                  className="group mt-6 inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                >
                  <span>Voir les cinq domaines</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="mb-12 grid gap-6 md:grid-cols-3">
            {[
              {
                Icon: ShieldCheck,
                title: "Autorisation expresse",
                text: "Le client accepte que son projet soit montré publiquement, avec son nom et ses visuels.",
                chip: "bg-ink text-[#5EE089]",
              },
              {
                Icon: Camera,
                title: "Captures réelles",
                text: "Les images viennent du produit livré, jamais d'une maquette présentée comme un résultat.",
                chip: "bg-primary-700 text-white",
              },
              {
                Icon: BadgeCheck,
                title: "Validation avant publication",
                text: "Chaque cas est relu et validé avant de paraître ici, pour ne montrer que du vérifiable.",
                chip: "bg-secondary-700 text-white",
              },
            ].map(({ Icon, title, text: cardText, chip }, index) => (
              <ScrollReveal key={title} delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col rounded-panel border-2 border-ink/15 bg-white p-8 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-primary/60 hover:shadow-card-hover motion-reduce:transition-none sm:p-9">
                  <span aria-hidden="true" className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none ${chip}`}>
                    <Icon strokeWidth={2} className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 text-[1.7rem] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink">
                    {title}
                  </h3>
                  <p className="mt-4 text-[17px] font-medium leading-relaxed text-ink/80">
                    {cardText}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.08}>
            <div className="mb-12 grid gap-10 rounded-panel bg-ink p-8 text-white shadow-card sm:p-12 lg:grid-cols-12 lg:items-center lg:p-14">
              <div className="lg:col-span-6">
                <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-primary-300">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
                  Le format de chaque cas
                </p>
                <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em]">
                  Ce que vous verrez dans chaque projet publié
                </h2>
                <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/85 sm:text-xl">
                  Pas une simple galerie d&apos;images : chaque
                  réalisation racontera le besoin de départ et la réponse
                  construite, pour que vous puissiez juger le travail.
                </p>
              </div>
              <ul className="pole-pop-list space-y-3 lg:col-span-6">
                {[
                  ["Le contexte", "Qui est le client et dans quel cadre le projet est né."],
                  ["Le problème", "Ce qui ne fonctionnait pas et ce qu'il fallait changer."],
                  ["La réponse construite", "Ce que PROJEKTA a conçu, développé ou formé, concrètement."],
                  ["Les preuves visuelles", "Captures réelles du produit livré et lien public quand il existe."],
                ].map(([title, line]) => (
                  <li key={title} className="group/row flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none">
                    <span aria-hidden="true" className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5EE089] text-[#0E281C] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/row:scale-110 motion-reduce:transition-none">
                      <Eye strokeWidth={2.25} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-base font-extrabold leading-snug text-white">
                        {title}
                      </span>
                      <span className="mt-1 block text-[15px] font-semibold leading-snug text-white/80">
                        {line}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="grid items-center gap-8 rounded-panel border-2 border-primary/40 bg-primary-50 p-8 shadow-card sm:p-12 lg:grid-cols-12 lg:p-14">
              <div className="lg:col-span-8">
                <h2 className="text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink">
                  Votre projet peut ouvrir cette page.
                </h2>
                <p className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-ink/85 sm:text-xl">
                  Présentez nous votre besoin : si le projet aboutit et
                  que vous l&apos;autorisez, il pourra devenir la
                  première réalisation publiée ici.
                </p>
              </div>
              <div className="lg:col-span-4">
                <Link
                  href="/devis"
                  className="hero-cta-primary group inline-flex min-h-16 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-lg font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                >
                  <span>Présenter mon projet</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <p className="mt-4 text-center text-base font-bold text-ink/80">
                  Vous préférez échanger d&apos;abord ?{" "}
                  <Link href="/contact" className="inline-block py-2 font-extrabold text-primary-700 underline decoration-2 underline-offset-4 hover:text-primary-800">
                    Écrivez nous
                  </Link>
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
