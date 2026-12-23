"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

interface MaskedTitleProps {
  /** Texte complet du titre, inchangé par l'animation. */
  text: string;
  /** Mots exacts à mettre en valeur avec le dégradé de marque. */
  accentWords?: string[];
  className?: string;
}

/**
 * Cycle 26 (animation) — révélation des titres de section mot à mot
 * sous masque, logique adaptée des références de Sory (Active Theory,
 * Lusion, Rive) sans copier leur design. Chaque mot monte dans son
 * cadre (transform seul, 0,65 s, décalage 45 ms), le titre complet
 * reste lu d'un bloc par les lecteurs d'écran (aria-label), et
 * prefers-reduced-motion affiche le titre immédiatement, sans masque.
 *
 * Cycle 28 (correction urgente) — les titres étaient VISUELLEMENT
 * INVISIBLES sur le site en ligne : chaque mot, déjà décalé à 112 %
 * sous son masque overflow-hidden, était lui-même observé par
 * whileInView avec amount 0,6. Or l'IntersectionObserver calcule la
 * part visible après découpe par les ancêtres overflow-hidden : un mot
 * caché sous son masque a une part visible de 0, le seuil de 60 %
 * n'était donc jamais atteint et la révélation ne partait jamais.
 *
 * Correction : l'état de repos est VISIBLE (rendu serveur et sans JS
 * compris, initial={false}). L'animation devient une amélioration
 * progressive : au montage, on ne masque les mots que si le titre est
 * encore hors écran, on observe le titre entier (jamais découpé), et
 * un filet de sécurité revérifie la position réelle du titre à chaque
 * défilement/redimensionnement si l'observateur ne se déclenche pas.
 * Un titre déjà à l'écran au montage n'est jamais caché.
 */
type MaskedTitlePhase = "visible" | "armed" | "revealed";

export function MaskedTitle({ text, accentWords = [], className }: MaskedTitleProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const hasRevealedRef = useRef(false);
  const [phase, setPhase] = useState<MaskedTitlePhase>("visible");

  useEffect(() => {
    // Une fois révélé, un titre ne se recache plus jamais.
    if (hasRevealedRef.current) return;
    if (shouldReduceMotion) {
      setPhase("visible");
      return;
    }
    const node = titleRef.current;
    if (!node) return;

    const isNearViewport = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
    };

    // Titre déjà à l'écran (ou au-dessus après restauration du
    // défilement) : on ne le cache jamais, il reste simplement visible.
    if (isNearViewport()) return;

    // Titre encore hors écran : on arme le masque hors de la vue,
    // puis on révèle dès qu'il approche de l'écran.
    setPhase("armed");

    let done = false;
    let observer: IntersectionObserver | null = null;
    let safetyTimer = 0;

    function cleanup() {
      observer?.disconnect();
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
      window.clearTimeout(safetyTimer);
    }

    function reveal() {
      if (done) return;
      done = true;
      hasRevealedRef.current = true;
      setPhase("revealed");
      cleanup();
    }

    // Filet de sécurité : si l'IntersectionObserver ne se déclenche
    // pas (absent, bloqué, cas limite), la position réelle du titre
    // est revérifiée à chaque défilement et redimensionnement.
    function checkPosition() {
      if (isNearViewport()) reveal();
    }

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) reveal();
        },
        { rootMargin: "0px 0px 80px 0px", threshold: 0.2 }
      );
      observer.observe(node);
    }
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition);
    safetyTimer = window.setTimeout(checkPosition, 1200);

    return cleanup;
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <h2 className={className}>
        {words.map((word, index) => (
          <React.Fragment key={index}>
            {index > 0 ? " " : null}
            <span className={accentWords.includes(word) ? "text-accent-gradient" : undefined}>
              {word}
            </span>
          </React.Fragment>
        ))}
      </h2>
    );
  }

  return (
    <h2 ref={titleRef} aria-label={text} className={className}>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <React.Fragment key={index}>
            {index > 0 ? " " : null}
            <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
              <motion.span
                className={cn(
                  "inline-block will-change-transform",
                  accentWords.includes(word) && "text-accent-gradient"
                )}
                initial={false}
                animate={{ y: phase === "armed" ? "112%" : "0%" }}
                transition={
                  phase === "revealed"
                    ? {
                        duration: 0.65,
                        delay: index * 0.045,
                        ease: EASE_PREMIUM,
                      }
                    : { duration: 0 }
                }
              >
                {word}
              </motion.span>
            </span>
          </React.Fragment>
        ))}
      </span>
    </h2>
  );
}

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  className?: string;
  dark?: boolean;
  /**
   * Cycle 51 (directive de Sory : aucun espace vide) — "split" occupe
   * toute la largeur : titre massif à gauche (7 colonnes), filet et
   * sous-titre à droite (5 colonnes). "stack" garde l'empilement pour
   * les en-têtes déjà placés dans une colonne (expertises accueil).
   */
  layout?: "split" | "stack";
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
  dark = false,
  layout = "split",
}: SectionHeaderProps) {
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  }[align];

  /* Cycle 81 (animation, références de Sory : Active Theory,
     Lusion, Rive, logiques adaptées, aucun design copié). Avant
     (vu en ligne le 23 décembre 2026) : les trois points vert,
     bleu et noir répétés sous chaque titre de section, sans
     fonction lisible, plus deux points dans chaque badge. Après :
     un seul marqueur vivant, pastille dégradée vert vers bleu de
     la marque avec halo qui respire de façon élastique façon Rive,
     badge à un seul point et écriture agrandie, sous-titre en
     encre pleine. État de repos visible, reduced-motion coupe le
     halo, rien inventé, aucun tiret décoratif. */
  const filet = <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0"><span className="absolute inset-0 rounded-full bg-primary/35 motion-safe:animate-ping" /><span className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-4 ring-primary/15" /></span>;

  const badgePill = badge ? (
    <div
      className={cn(
        "inline-flex items-center gap-3 self-start rounded-full border-2 px-5 py-2.5 shadow-card",
        dark ? "bg-white border-white text-ink" : "bg-ink border-ink text-white"
      )}
    >
      <span className="h-3 w-3 shrink-0 rounded-full bg-gradient-to-br from-[#5EE089] to-secondary" />
      <span className="tagline-label text-base font-extrabold tracking-[0.16em] uppercase">
        {badge}
      </span>
    </div>
  ) : null;

  if (layout === "stack") {
    return (
      <div className={cn("flex flex-col mb-10 lg:mb-14", alignClass, className)}>
        {badgePill}
        <MaskedTitle
          text={title}
          className={cn(
            "mt-6 text-[2.4rem] sm:text-6xl lg:text-[4.2rem] font-extrabold tracking-tight leading-[1.0]",
            dark ? "text-white" : "text-ink"
          )}
        />
        <span className="mt-6">{filet}</span>
        {subtitle && (
          <p
            className={cn(
              "mt-6 text-lg sm:text-xl leading-relaxed font-semibold",
              dark ? "text-white/90" : "text-ink/85"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={cn("mb-10 lg:mb-14", className)}>
      {badgePill}
      <div className="mt-6 grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
        <MaskedTitle
          text={title}
          className={cn(
            "text-[2.4rem] sm:text-6xl lg:col-span-7 lg:text-[4.4rem] font-extrabold tracking-tight leading-[1.0]",
            dark ? "text-white" : "text-ink"
          )}
        />
        <div className="lg:col-span-5 lg:pb-2">
          {filet}
          {subtitle && (
            <p
              className={cn(
                "mt-6 text-lg sm:text-xl leading-relaxed font-semibold",
                dark ? "text-white/90" : "text-ink/85"
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
