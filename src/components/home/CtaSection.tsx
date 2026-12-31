"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { MaskedTitle } from "@/components/common/SectionHeader";

/**
 * Cycle 100 (animation, accueil sans répétition, références de
 * Sory : Active Theory, Lusion, Rive, logiques adaptées). Avant,
 * vu en ligne le 31 décembre 2026 de 01h01 à 01h03 GMT : la
 * baseline était dite une quatrième fois au dessus du titre de
 * l'appel final, et la carte zone recopiait le slogan, déjà
 * titre du hero et signature du pied de page juste en dessous.
 * Après : le parcours propre à cette section en trois temps qui
 * pop en cascade élastique façon Rive, les trois cartes montent
 * en cascade à l'entrée à l'écran, la carte zone dit la zone
 * d'intervention réelle du dépôt. Écritures massives façon
 * Active Theory et Lusion, état de repos visible, reduced-motion
 * coupe tout, marges gauche droite inchangées, rien inventé.
 *
 * Cycle 62 (design, références de Sory : Active Theory, Lusion,
 * Rive — logiques adaptées, aucun design copié) : l'appel final
 * occupe enfin toute la largeur. Avant (vu en ligne le 23 décembre
 * 2026, fenêtre 1920 px) : contenu centré étroit, environ 500 px de
 * noir vide de chaque côté des boutons, titre et texte perdus au
 * milieu. Après : composition pleine largeur comme le reste du
 * site, titre massif aligné à gauche révélé mot par mot sous
 * masque, gros boutons très contrastés, et à droite trois grandes
 * cartes contact réelles du dépôt (délai de réponse, courriel et
 * téléphone, Conakry) qui remplissent l'espace et se soulèvent au
 * survol de façon élastique façon Rive. Marges gauche droite
 * inchangées, état de repos visible, rien d'inventé.
 *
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
    <section data-hide-floating-actions className="py-16 lg:py-20 bg-[#1A1A1A] text-white relative overflow-hidden border-t border-white/[0.08]">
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="flex flex-col justify-center lg:col-span-7">
            {/* Cycle 100 : la baseline, déjà dite dans le hero et
                au pied de page, laisse la place au parcours de
                cette section, trois temps qui pop en cascade. */}
            <ul className="pole-pop-list flex flex-wrap items-center gap-2.5 self-start">
              {["Vous écrivez", "Nous répondons", "Nous construisons"].map(
                (etape, index) => (
                  <li
                    key={etape}
                    className="flex min-h-11 items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-base font-extrabold text-white shadow-soft"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        index === 2 ? "bg-[#7AB4E8]" : "bg-[#5EE089]"
                      }`}
                    />
                    {etape}
                  </li>
                )
              )}
            </ul>

            <MaskedTitle
              text="Vous avez un projet en tête ? Parlons-en !"
              accentWords={["Parlons-en", "!"]}
              className="mt-8 text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[4.6rem]"
            />

            <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-white/90 sm:text-xl">
              Que vous ayez besoin d&apos;un nouveau site web, d&apos;une refonte graphique, d&apos;une stratégie digitale ou d&apos;une formation pratique, l&apos;équipe PROJEKTA est à votre écoute pour concrétiser vos ambitions.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact"
                className="cta-btn hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#5EE089] px-9 py-4 text-base font-extrabold text-[#0E281C] shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_0_28px_rgba(94,224,137,0.45)] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 sm:w-auto"
              >
                <Mail strokeWidth={2.25} className="h-5 w-5" />
                <span>Nous contacter</span>
                <ArrowRight strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>

              <Link
                href="/devis"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-white px-9 py-4 text-base font-extrabold text-ink shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-100 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50 sm:w-auto"
              >
                <span>Demander un devis gratuit</span>
                <ArrowRight strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>

              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#128C4B] px-9 py-4 text-base font-extrabold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0E7A40] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 sm:w-auto"
              >
                <MessageCircle strokeWidth={2.25} className="h-5 w-5 text-white transition-all duration-300 group-hover:-rotate-6 group-hover:scale-125" />
                <span>Échanger sur WhatsApp</span>
              </a>
            </div>

            {/* Cycle 83 (animation, directive anti repetition de
                Sory) : la ligne delai, deja dite dans le hero,
                devient les trois canaux reels de cette section, en
                pastilles qui pop en cascade elastique facon Rive,
                etat de repos visible, reduced-motion coupe tout. */}
            <ul className="pole-pop-list mt-8 flex flex-wrap gap-3">
              {["Par téléphone", "Par courriel", "Sur WhatsApp"].map(
                (canal) => (
                  <li
                    key={canal}
                    className="flex items-center gap-2.5 rounded-full bg-white/10 px-5 py-2.5 text-base font-extrabold text-white ring-1 ring-white/20"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-[#5EE089] to-secondary"
                    />
                    {canal}
                  </li>
                )
              )}
            </ul>
          </ScrollReveal>

          {/* Cycle 100 : les trois cartes montent en cascade
              élastique façon Rive quand la section entre à
              l'écran, état de repos visible. */}
          <ul className="pole-pop-list grid content-stretch gap-4 lg:col-span-5">
            <li className="group flex items-start gap-5 rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-6 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-7">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#5EE089] text-[#0E281C] shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110">
                <ShieldCheck aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#5EE089]">
                  Premier échange
                </p>
                <p className="mt-2 text-4xl font-extrabold leading-none tracking-tight text-white sm:text-5xl">
                  Sans engagement
                </p>
                <p className="mt-3 text-base font-semibold leading-relaxed text-white/85">
                  Étude confidentielle de votre projet, devis gratuit.
                </p>
              </div>
            </li>

            <li className="group flex items-start gap-5 rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-6 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-7">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-secondary text-white shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110">
                <Phone aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#7AB4E8]">
                  Contact direct
                </p>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
                  className="mt-1 block py-1.5 text-2xl font-extrabold leading-tight tracking-tight text-white transition-colors hover:text-[#5EE089] sm:text-3xl"
                >
                  {COMPANY_INFO.phone}
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="block break-all py-2 text-base font-bold text-white/90 transition-colors hover:text-[#5EE089] sm:text-lg"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </li>

            <li className="group flex items-start gap-5 rounded-[1.75rem] border border-white/12 bg-white/[0.06] p-6 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-7">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-ink shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110">
                <MapPin aria-hidden="true" className="h-7 w-7" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#5EE089]">
                  Zone d&apos;intervention
                </p>
                <p className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Guinée et international
                </p>
                <p className="mt-3 text-base font-semibold leading-relaxed text-white/85">
                  Basés à Conakry, nous accompagnons particuliers,
                  entrepreneurs, organisations et entreprises, en
                  Guinée et à l&apos;international.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
