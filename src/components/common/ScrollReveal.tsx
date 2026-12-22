"use client";

import React from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  amount?: number;
}

/**
 * Cycle 18 (animation) — révélations signature sans zones blanches.
 * Avant : déclenchement à 20 % de visibilité, en défilement rapide de
 * grandes zones blanches vides apparaissaient sous les titres avant
 * que le contenu n'arrive (vu sur le site en ligne le 22 décembre).
 * Après : la marge basse élargit la zone de déclenchement, le contenu
 * commence sa révélation avant d'entrer franchement à l'écran, avec
 * un déplacement plus court (16 px) et la même courbe premium.
 * Apparition au scroll : fade + translateY, une seule fois.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 16,
  amount = 0.15,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px 120px 0px" }}
      transition={{
        duration: 0.45,
        delay,
        ease: EASE_PREMIUM,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  amount?: number;
  as?: "div" | "ol" | "ul";
}

const staggerGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (staggerDelay: number = 0.08) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
    },
  }),
};

/**
 * Conteneur de grille avec stagger de 0.08s entre les cartes déclenché à 20% de visibilité.
 */
export function StaggerGrid({
  children,
  className,
  staggerDelay = 0.07,
  amount = 0.15,
  as = "div",
}: StaggerGridProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  return (
    <MotionTag
      variants={staggerGridVariants}
      custom={staggerDelay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount, margin: "0px 0px 120px 0px" }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}

const staggerCardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE_PREMIUM,
    },
  },
};

/**
 * Carte individuelle apparaissant dans une grille avec fade + translateY(24px).
 */
export function StaggerCard({
  children,
  className,
  as = "div",
}: StaggerCardProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  return (
    <MotionTag variants={staggerCardVariants} className={className}>
      {children}
    </MotionTag>
  );
}

interface RevealLineProps {
  className?: string;
  delay?: number;
}

/**
 * Cycle 18 : trait qui se dessine de gauche à droite quand il entre
 * à l'écran (frise du processus). Le sens de lecture suit la séquence
 * des étapes ; reduced-motion affiche le trait complet, sans dessin.
 */
export function RevealLine({ className, delay = 0 }: RevealLineProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px 120px 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE_PREMIUM }}
      style={{ transformOrigin: "left center" }}
      className={className}
    />
  );
}
