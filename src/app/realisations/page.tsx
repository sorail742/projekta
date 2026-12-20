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
    <div className="pt-36 pb-24 md:pt-44 md:pb-32">
      {/* En-tête éditorial : le titre à gauche, les domaines en grandes images à droite */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:col-span-5">
            <div>
              <span aria-hidden="true" className="block h-[3px] w-12 rounded-full bg-primary" />
              <p className="mt-5 text-sm font-semibold text-primary">
                Portfolio &amp; Réalisations
              </p>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                Nos projets et réalisations numériques.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
                Découvrez les réalisations de PROJEKTA publiées et présentées avec autorisation.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <figure>
              <div className="grid gap-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-panel bg-ink shadow-card lg:aspect-[16/9]">
                  <Image
                    src="/atelier-numerique-image.jpg"
                    alt="Une main touche un écran lumineux d'où s'échappent les icônes des services numériques"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
                  <p className="absolute bottom-4 left-5 flex items-center gap-3 text-sm font-medium text-white">
                    <span aria-hidden="true" className="h-px w-8 bg-primary" />
                    Atelier numérique
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
                    <Image
                      src="/dev_web_et_mobile.webp"
                      alt="Développeur travaillant sur un ordinateur portable et un grand écran, avec une tablette et un téléphone posés sur le bureau"
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                    <p className="absolute bottom-4 left-5 flex items-center gap-3 text-sm font-medium text-white">
                      <span aria-hidden="true" className="hidden h-px w-8 bg-primary sm:block" />
                      Développement web et mobile
                    </p>
                  </div>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
                    <Image
                      src="/formation.jpeg"
                      alt="Un doigt appuie sur une touche bleue « Formation » au milieu d'un clavier d'ordinateur"
                      fill
                      sizes="(max-width: 1024px) 50vw, 29vw"
                      className="object-cover"
                    />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                    <p className="absolute bottom-4 left-5 flex items-center gap-3 text-sm font-medium text-white">
                      <span aria-hidden="true" className="hidden h-px w-8 bg-primary sm:block" />
                      Formation &amp; mentoring
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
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
                    className={`tagline-label text-[10px] px-4 py-2 rounded-full border transition-all duration-250 active:scale-[0.97] ${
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
                <p className="flex items-center gap-3 text-sm font-semibold text-primary">
                  <span aria-hidden="true" className="h-px w-8 bg-primary" />
                  Transparence &amp; Rigueur
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Nos premières réalisations arrivent bientôt
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                  Seules les réalisations réelles validées pour publication seront présentées ici.
                </p>
              </div>
              <div className="flex flex-col items-stretch gap-3 lg:col-span-5 lg:items-end">
                <Link
                  href="/devis"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-hover active:scale-[0.98]"
                >
                  <span>Démarrer un projet</span>
                  <ArrowRight aria-hidden="true" strokeWidth={1.5} className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-8 text-sm font-semibold text-white transition-colors duration-200 hover:border-primary hover:text-primary"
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
                      <h2 className="text-lg font-medium text-ink leading-snug">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-ink-muted leading-relaxed font-normal">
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
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover transition-colors"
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
