"use client";

import React from "react";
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
 * Lusion, Rive) sans copier leur design. Avant : titres en graisse
 * fine qui apparaissaient en fondu pâle, impression « petite » vue
 * sur le site en ligne le 22 décembre. Après : chaque mot monte dans
 * son cadre (transform seul, 0,65 s, décalage 45 ms), le titre complet
 * reste lu d'un bloc par les lecteurs d'écran (aria-label), et
 * prefers-reduced-motion affiche le titre immédiatement, sans masque.
 */
export function MaskedTitle({ text, accentWords = [], className }: MaskedTitleProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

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
    <h2 aria-label={text} className={className}>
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
                initial={{ y: "112%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, amount: 0.6, margin: "0px 0px 80px 0px" }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.045,
                  ease: EASE_PREMIUM,
                }}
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
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className,
  dark = false,
}: SectionHeaderProps) {
  const shouldReduceMotion = useReducedMotion();
  const alignClass = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  }[align];

  return (
    <div className={cn("flex flex-col max-w-3xl mb-14 md:mb-18", alignClass, className)}>
      {badge && (
        <div
          className={cn(
            "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border mb-5 shadow-soft",
            dark
              ? "bg-white/5 border-white/15 text-white/90"
              : "bg-white border-ink/10 text-ink"
          )}
        >
          <span className="h-2 w-2 rounded-full bg-primary" />
          <span className="tagline-label text-xs font-bold tracking-[0.22em] uppercase">
            {badge}
          </span>
          <span className="h-2 w-2 rounded-full bg-secondary" />
        </div>
      )}
      <MaskedTitle
        text={title}
        className={cn(
          "text-[2rem] sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.05]",
          dark ? "text-white" : "text-ink"
        )}
      />
      {/* Filet de marque qui se dessine sous le titre, dans le sens de
          lecture ; reduced-motion l'affiche complet, sans dessin. */}
      {shouldReduceMotion ? (
        <span
          aria-hidden="true"
          className="mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-secondary"
        />
      ) : (
        <motion.span
          aria-hidden="true"
          className="mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-primary to-secondary"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6, margin: "0px 0px 80px 0px" }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE_PREMIUM }}
          style={{
            transformOrigin:
              align === "right" ? "right center" : align === "center" ? "center" : "left center",
          }}
        />
      )}
      {subtitle && (
        <p
          className={cn(
            "mt-6 text-lg sm:text-xl leading-relaxed max-w-2xl font-medium",
            dark ? "text-white/80" : "text-ink-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
