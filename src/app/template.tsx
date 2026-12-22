"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Cycle 22 (animation) — transition de page signature.
 * Avant : simple fondu depuis le blanc (300 ms), doublé par le
 * PageTransition du layout ; vu sur le site en ligne le 22 décembre,
 * le contenu paraissait gris et délavé un instant, impression de
 * lenteur plutôt que de fluidité.
 * Après : le contenu arrive en montant légèrement (14 px, courbe
 * premium, 450 ms) pendant qu'un filet vert→bleu, aux couleurs du
 * logo, balaie le haut de l'écran puis s'efface : on comprend qu'on
 * a changé de page, sans attendre. Transform/opacity uniquement,
 * prefers-reduced-motion affiche la page directement.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <>{children}</>;
  }

  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.3, delay: 0.45, ease: "easeOut" },
        }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-primary to-secondary"
      />
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 flex flex-col w-full"
      >
        {children}
      </motion.div>
    </>
  );
}
