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
    <div className="pt-32 pb-20 md:pt-40 md:pb-24">
      {/* En-tête éditorial : le titre à gauche, les domaines en grandes images à droite */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:col-span-5">
            <div>
              <span aria-hidden="true" className="block h-1 w-16 rounded-full bg-gradient-to-r from-primary to-[#2563EB]" />
              <p className="mt-6 text-base font-bold text-primary">
                Portfolio &amp; Réalisations
              </p>
              <h1 className="mt-4 text-[clamp(2.9rem,5.5vw,5rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink [word-spacing:0.05em]">
                Nos projets et réalisations numériques.
              </h1>
              <p className="mt-7 max-w-xl text-lg font-medium leading-relaxed text-ink/75 sm:text-xl">
                Découvrez les réalisations de PROJEKTA publiées et présentées avec autorisation.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/devis"
                  className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-bold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97]"
                >
                  <span>Démarrer un projet</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-ink/25 bg-white px-8 py-4 text-base font-bold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white active:translate-y-0 active:scale-[0.97]"
                >
                  Nous contacter directement
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <figure>
              <div className="grid gap-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-panel bg-ink shadow-card lg:aspect-[16/9]">
                  <Image
                    src="/images/developpement-code.svg"
                    alt="Développeur écrivant du code sur un ordinateur portable, vu par-dessus l'épaule"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
                  <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-[15px] font-bold text-white backdrop-blur-sm sm:left-5 sm:text-base">
                    <span aria-hidden="true" className="h-px w-8 bg-primary" />
                    Développement web et mobile
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
                    <Image
                      src="/images/formation-apprentissage.svg"
                      alt="Jeunes apprenants concentrés devant un ordinateur, en train d'apprendre l'informatique ensemble"
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                    <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-[15px] font-bold text-white backdrop-blur-sm sm:left-5 sm:text-base">
                      <span aria-hidden="true" className="hidden h-px w-8 bg-primary sm:block" />
                      Formation &amp; mentoring
                    </p>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
                    <Image
                      src="/images/devis-cadrage.svg"
                      alt="Personne prenant des notes dans un carnet à côté d'un ordinateur portable, pendant le cadrage d'un projet"
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                    <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-[15px] font-bold text-white backdrop-blur-sm sm:left-5 sm:text-base">
                      <span aria-hidden="true" className="hidden h-px w-8 bg-primary sm:block" />
                      Cadrage et suivi de projet
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-5 text-base font-medium leading-relaxed text-ink/75">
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
                    className={`min-h-12 px-6 py-3 rounded-full border-2 text-base font-bold transition-all duration-200 active:scale-[0.97] ${
                      isActive
                        ? "bg-ink text-white border-ink shadow-soft"
                        : "bg-surface-muted text-ink-muted border-ink/10 hover:border-primary/50 hover:text-ink"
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
          /* État d'attente élégant et transparent : aucune fausse réalisation */
          <ScrollReveal delay={0.1}>
            <div className="grid gap-10 rounded-panel bg-ink p-8 text-white shadow-card sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
              <div className="lg:col-span-7">
                <p className="flex items-center gap-3 text-base font-bold text-primary-300">
                  <span aria-hidden="true" className="h-px w-8 bg-primary" />
                  Transparence &amp; Rigueur
                </p>
                <h2 className="mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.02em] [word-spacing:0.05em]">
                  Nos premières réalisations arrivent bientôt
                </h2>
                <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/85 sm:text-xl">
                  Seules les réalisations réelles validées pour publication seront présentées ici.
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-3 lg:col-span-5 lg:items-end">
                <Link
                  href="/devis"
                  className="hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#5EE089] px-8 py-4 text-base font-bold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] active:translate-y-0 active:scale-[0.97]"
                >
                  <span>Démarrer un projet</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2} className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-14 w-full items-center justify-center rounded-full border-2 border-white/40 px-8 py-4 text-base font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0 active:scale-[0.97]"
                >
                  Nous contacter directement
                </Link>
              </div>
            </div>
          </ScrollReveal>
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
                  className="group rounded-3xl bg-white overflow-hidden border border-ink/[0.06] shadow-card hover:shadow-card-hover hover:-translate-y-[4px] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-60 w-full overflow-hidden bg-surface-muted">
                      <Image
                              src={project.image}
                              alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 384px"
                        loading="lazy"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="tagline-label text-[10px] px-3 py-1 rounded-full bg-white/95 text-ink shadow-soft border border-ink/10">
                          {project.categoryLabel}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-3.5 text-white">
                        <span className="text-xs font-medium text-white/95 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-7">
                      <h2 className="text-xl font-extrabold text-ink leading-snug">
                        {project.title}
                      </h2>
                      <p className="mt-3 text-base text-ink/75 leading-relaxed font-medium">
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
                        className="inline-flex min-h-12 items-center gap-2 text-base font-bold text-primary hover:text-primary-hover transition-colors"
                      >
                        <span>Consulter le projet</span>
                        <ExternalLink strokeWidth={1.5} className="h-3.5 w-3.5" />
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
