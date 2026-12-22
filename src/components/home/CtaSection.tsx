"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Mail } from "lucide-react";
import { COMPANY_INFO, RESPONSE_TIME_TEXT } from "@/data/company";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { MaskedTitle } from "@/components/common/SectionHeader";

/**
 * Cycle 30 (animation, références de Sory : Active Theory, Lusion,
 * Rive — logiques adaptées) — l'appel final devient un moment vivant.
 * Avant (vu en ligne le 22 décembre 2026) : « Échanger sur WhatsApp »
 * n'était qu'un texte seul sans fond ni bordure à côté de deux grosses
 * pilules, formes en filigrane figées, boutons sans arrivée.
 * Après : trois vrais gros boutons de même hauteur qui montent en
 * cascade à l'entrée de la section (état de repos visible, cascade en
 * amélioration progressive), WhatsApp en pilule bordée verte qui se
 * remplit de vert vif au survol avec icône élastique, devis qui se
 * remplit en blanc translucide, filigranes du logo en dérive lente.
 * Textes et liens inchangés, reduced-motion coupe tout.
 */
export function CtaSection() {
  return (
    <section data-hide-floating-actions className="py-24 lg:py-32 bg-[#1A1A1A] text-white relative overflow-hidden border-t border-white/[0.08]">
      {/* =========================================================================
          FORMES GÉOMÉTRIQUES DU LOGO EN FILIGRANE VERT ET BLEU (WATERMARK)
          Grand chevron et arc de cercle inspirés du logo officiel à 10-14% d'opacité
      ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden select-none -z-0">
        {/* Halos d'ambiance très doux */}
        <div className="cta-halo absolute -top-24 left-1/4 w-[450px] h-[450px] bg-primary/10 rounded-full blur-3xl" />
        <div className="cta-halo absolute -bottom-24 right-1/4 w-[450px] h-[450px] bg-secondary/10 rounded-full blur-3xl" />

        {/* Grand Losange / Apex chevron vert (#4FA764) en filigrane à gauche */}
        <div className="cta-watermark absolute -top-16 -left-16 sm:left-4 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] opacity-[0.12]">
          <svg
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <rect
              x="250"
              y="50"
              width="260"
              height="260"
              rx="16"
              transform="rotate(45 250 50)"
              stroke="#4FA764"
              strokeWidth="1.5"
            />
            <rect
              x="250"
              y="90"
              width="200"
              height="200"
              rx="12"
              transform="rotate(45 250 90)"
              stroke="#4FA764"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
          </svg>
        </div>

        {/* Grand Arc de Cercle bleu (#3D74AC) en filigrane à droite */}
        <div className="cta-watermark-reverse absolute -bottom-16 -right-16 sm:right-4 w-[420px] h-[420px] sm:w-[500px] sm:h-[500px] opacity-[0.14]">
          <svg
            viewBox="0 0 500 500"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M 250,50 A 200,200 0 1,1 80,320"
              stroke="#3D74AC"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle
              cx="250"
              cy="50"
              r="4"
              fill="#3D74AC"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          {/* Petite étiquette en majuscules espacées */}
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-primary tagline-label text-sm mb-8 shadow-soft">
            <span className="h-2 w-2 rounded-full bg-[#5EE089]" />
            <span className="tracking-[0.22em] uppercase text-white font-bold">
              INNOVATION · TECHNOLOGY · PROJECTS
            </span>
            <span className="h-2 w-2 rounded-full bg-[#7AB4E8]" />
          </div>

          {/* Titre blanc avec la police de titres du site */}
          <MaskedTitle
            text="Vous avez un projet en tête ? Parlons-en !"
            accentWords={["Parlons-en", "!"]}
            className="text-[2.1rem] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-3xl mx-auto leading-[1.05]"
          />

          {/* Sous-texte blanc doux */}
          <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed font-medium">
            Que vous ayez besoin d&apos;un nouveau site web, d&apos;une refonte graphique, d&apos;une stratégie digitale ou d&apos;une formation pratique, l&apos;équipe PROJEKTA est à votre écoute pour concrétiser vos ambitions.
          </p>

          {/* Boutons d'action : Bouton émeraude principal (WCAG AAA 10:1) + Secondaire contour fin */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Bouton Principal : Vert vif officiel avec texte sombre -> Contraste 10:1 certifié */}
            <Link
              href="/contact"
              className="cta-btn hero-cta-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 text-base font-bold text-[#0E281C] bg-[#5EE089] hover:bg-[#6EE799] rounded-full transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] shadow-soft hover:shadow-[0_0_28px_rgba(94,224,137,0.45)] min-h-14 group focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50"
            >
              <Mail strokeWidth={2.25} className="h-5 w-5" />
              <span>Nous contacter</span>
              <ArrowRight strokeWidth={2.5} className="h-5 w-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>

            {/* Bouton Secondaire Contour Fin */}
            <Link
              href="/devis"
              className="cta-btn cta-btn-2 cta-fill cta-fill-white group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 text-base font-bold text-white bg-transparent border-2 border-white/40 hover:border-white rounded-full transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] min-h-14 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
            >
              <span>Demander un devis gratuit</span>
              <ArrowRight strokeWidth={2.5} className="h-5 w-5 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>

            {/* Bouton WhatsApp */}
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-btn cta-btn-3 cta-fill cta-fill-green group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 text-base font-bold text-white hover:text-[#0E281C] bg-transparent border-2 border-[#5EE089]/70 hover:border-[#5EE089] rounded-full transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] min-h-14 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50"
            >
              <MessageCircle strokeWidth={2.25} className="h-5 w-5 text-[#5EE089] transition-all duration-300 group-hover:-rotate-6 group-hover:scale-125 group-hover:text-[#0E281C]" />
              <span>Échanger sur WhatsApp</span>
            </a>
          </div>

          <p className="mt-8 text-base text-white/80 font-semibold">
            {RESPONSE_TIME_TEXT} • Étude confidentielle sans engagement
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
