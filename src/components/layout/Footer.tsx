import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { COMPANY_INFO } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";

/**
 * Cycle 98 (animation, références de Sory : Active Theory, Lusion,
 * Rive, logiques adaptées, aucun design copié). Avant (vu en ligne
 * le 31 décembre 2026 à 00h31 GMT, bureau 1920 px, cycle 97 fusionné
 * mais pas encore déployé) : quatre panneaux de même hauteur aux
 * ventres vides très inégaux, environ 110 px de vide noir dans le
 * panneau marque et environ 250 px, près de la moitié du panneau,
 * dans le panneau contact, boutons plaqués en bas comme si du
 * contenu manquait au centre. Après : le vide est absorbé par des
 * cartes pleines qui grandissent à hauteur égale et centrent leur
 * contenu, zone d'intervention en carte pleine dans le panneau
 * marque, adresse téléphone et e-mail en trois grandes cartes
 * tactiles de même hauteur dans le panneau contact, encadrés des
 * panneaux centraux étirés et centrés, slogan agrandi, pilules
 * sociales plus hautes. Au survol, chaque carte se soulève de façon
 * élastique façon Rive et son icône pivote, ombre de marque dessous.
 * Textes et liens inchangés, rien inventé, aucun tiret décoratif,
 * état de repos visible, reduced-motion coupe tout, mobile vérifié
 * en code de 320 à 1920 px.
 *
 * Cycle 95 (design, références de Sory : Active Theory, Lusion, Rive,
 * logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 30 décembre 2026 au soir, bureau large) : quatre colonnes nues de
 * longueurs inégales, grand vide noir sous les icônes sociales de la
 * colonne marque et sous le bouton WhatsApp de la colonne contact,
 * pied de page creux et déséquilibré. Après : chaque colonne devient
 * un panneau plein de même hauteur, le bas de chaque panneau est
 * aligné (réseaux sociaux, cartes et boutons épinglés en bas), les
 * réseaux sociaux deviennent deux pilules nommées Facebook et
 * WhatsApp qui remplissent la largeur, aucun vide noir ne reste.
 * Textes et liens inchangés, rien inventé, état de repos visible,
 * reduced-motion coupe tout.
 *
 * Cycle 68 (design, références de Sory : Active Theory, Lusion, Rive,
 * logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 23 décembre 2026, 1920 px) : colonnes inégales, grand vide noir sous
 * la Navigation, mot PROJEKTA géant pâle et centré après la ligne
 * légale, bouton WhatsApp en contour peu visible. Après : chaque
 * colonne se ferme en bas par une carte pleine reprise des textes du
 * site, lien Devis ajouté à la Navigation, bouton WhatsApp blanc
 * plein, mot PROJEKTA en pleine largeur et en dégradé vert vers bleu
 * bien visible avant la barre légale qui ferme la page. État de repos
 * visible, reduced-motion coupe tout, rien inventé.
 *
 * Cycle 57 (animation, références de Sory : Active Theory, Lusion,
 * Rive — logiques adaptées, aucun design copié). Avant (vu en ligne
 * le 23 décembre 2026, 1920 px) : pied de page plus haut qu'un écran,
 * colonnes déséquilibrées, grand vide sous le bouton Contact, nom
 * PROJEKTA géant coupé en bas. Après : pied de page resserré et
 * équilibré, colonnes qui montent en cascade au défilement, bouton
 * WhatsApp plein qui remplit la colonne Contact, lettres PROJEKTA
 * qui se lèvent une à une en dégradé vert vers bleu, entièrement
 * visibles. Textes et liens inchangés, rien inventé.
 *
 * Cycle 35 (design, références de Sory : Active Theory, Lusion, Rive —
 * logiques adaptées, aucun design copié).
 *
 * Avant (vu en ligne le 22 décembre 2026) : pied de page petit et pâle,
 * logo minuscule, titres de colonnes 11-12 px, liens 14 px, bouton
 * « Demander un devis » translucide en 12 px, barre légale 12 px — tout
 * le reste du site était passé en grand, pas lui.
 * Après : signature de marque massive (slogan en très grandes écritures
 * qui se révèlent ligne par ligne au défilement, nom PROJEKTA géant en
 * filigrane en bas), colonnes en 17 px gras avec soulignement qui se
 * dessine au survol, gros bouton devis vert plein 60 px, icônes
 * sociales 56 px, barre légale lisible. Textes inchangés, rien inventé.
 */
export function Footer() {
  const currentYear = 2026;

  return (
    <footer
      data-hide-floating-actions
      className="relative overflow-hidden border-t border-white/10 bg-[#121212] pb-0 pt-12 text-white lg:pt-14"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2E7D46] via-[#4FA764] to-[#3D74AC]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 pb-2 md:grid-cols-2 lg:grid-cols-12">
          <div className="footer-col flex flex-col gap-5 rounded-[2rem] border border-white/12 bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-6 shadow-card sm:p-7 lg:col-span-4">
            <div>
              <Logo variant="footer" size="lg" />
            </div>

            <p className="font-heading text-[2.15rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-[2.55rem]">
              <span className="footer-line-mask">
                <span className="footer-line">Donnons vie à vos idées</span>
              </span>
              <span className="footer-line-mask">
                <span className="footer-line footer-line-2">
                  grâce au numérique.
                </span>
              </span>
            </p>

            <p className="max-w-sm text-lg font-medium leading-relaxed text-white/85">
              {COMPANY_INFO.description}
            </p>

            <p className="tagline-label text-sm font-extrabold uppercase tracking-[0.22em] text-[#5EE089]">
              {COMPANY_INFO.baseline}
            </p>

            <div className="flex flex-1 flex-col justify-center rounded-3xl border border-white/12 bg-white/[0.06] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-6">
              <span className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#5EE089]">
                Zone d&apos;intervention :
              </span>
              <span className="mt-2 text-lg font-bold leading-snug text-white">
                {COMPANY_INFO.address.label}
              </span>
            </div>

            <div className="mt-auto grid grid-cols-1 gap-3 pt-2 min-[480px]:grid-cols-2">
              {COMPANY_INFO.socialLinks.facebook && (
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Page Facebook officielle PROJEKTA"
                  className="group flex min-h-[64px] items-center justify-center gap-2.5 rounded-full border-2 border-white/25 bg-white/5 px-4 text-[17px] font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:border-secondary hover:bg-secondary hover:shadow-[0_16px_32px_-12px_rgba(61,116,172,0.8)] active:translate-y-0 active:scale-95"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6 shrink-0">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                  </svg>
                  <span>Facebook</span>
                </a>
              )}
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discussion WhatsApp officielle PROJEKTA"
                className="group flex min-h-[64px] items-center justify-center gap-2.5 rounded-full border-2 border-[#5EE089]/60 bg-white/5 px-4 text-[17px] font-extrabold text-[#5EE089] transition-all duration-300 hover:-translate-y-1 hover:bg-[#5EE089] hover:text-[#0E281C] hover:shadow-[0_16px_32px_-12px_rgba(94,224,137,0.8)] active:translate-y-0 active:scale-95"
              >
                <MessageCircle
                  strokeWidth={2.25}
                  className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="footer-col footer-col-2 flex flex-col gap-4 rounded-[2rem] border border-white/12 bg-white/[0.04] p-6 shadow-card sm:p-7 lg:col-span-2">
            <h3 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.18em] text-white">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-[#4FA764] to-[#3D74AC]"
              />
              Navigation
            </h3>
            <ul className="flex flex-col text-[17px] font-bold text-white/90">
              {[
                { href: "/", label: "Accueil" },
                { href: "/a-propos", label: "À propos" },
                { href: "/services", label: "Nos Services" },
                { href: "/realisations", label: "Réalisations" },
                { href: "/formations", label: "Formations" },
                { href: "/devis", label: "Devis" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="footer-link group flex min-h-[44px] items-center gap-2 px-1 py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={2.5}
                      className="h-5 w-5 -translate-x-1 text-[#5EE089] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-1 flex-col justify-center rounded-3xl border border-white/12 bg-white/[0.06] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-6">
              <span
                aria-hidden="true"
                className="block h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#5EE089] to-secondary"
              />
              {/* Cycle 100 : cette carte recopiait le délai du
                  hero et l'étude confidentielle de l'appel final
                  juste au dessus. Elle oriente maintenant le
                  visiteur qui ne sait pas par où commencer. */}
              <p className="mt-3 text-lg font-extrabold leading-snug text-white">
                Vous ne savez pas par où commencer ?
              </p>
              <p className="mt-1.5 text-[15px] font-semibold leading-relaxed text-white/80">
                Écrivez nous depuis la page Contact, nous vous
                orientons vers le bon pôle.
              </p>
            </div>
          </div>

          <div className="footer-col footer-col-3 flex flex-col gap-4 rounded-[2rem] border border-white/12 bg-white/[0.04] p-6 shadow-card sm:p-7 lg:col-span-3">
            <h3 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.18em] text-white">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-[#4FA764] to-[#3D74AC]"
              />
              Nos 5 Expertises
            </h3>
            <ul className="flex flex-col text-[17px] font-bold text-white/90">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="footer-link group flex min-h-[44px] items-center gap-3 px-1 py-1.5 transition-colors duration-200 hover:text-white"
                  >
                    <span className="text-base font-extrabold text-[#5EE089]">
                      {service.number}
                    </span>
                    <span>{service.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-1 flex-col justify-center rounded-3xl border border-white/12 bg-white/[0.06] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-6">
              <span
                aria-hidden="true"
                className="block h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#5EE089] to-secondary"
              />
              <p className="mt-3 text-lg font-extrabold leading-snug text-white">
                Un seul interlocuteur dédié.
              </p>
              <p className="mt-1.5 text-[15px] font-semibold leading-relaxed text-white/80">
                De la première idée jusqu&apos;au déploiement de votre
                solution.
              </p>
            </div>
          </div>

          <div className="footer-col footer-col-4 flex flex-col gap-4 rounded-[2rem] border border-white/12 bg-white/[0.04] p-6 shadow-card sm:p-7 lg:col-span-3">
            <h3 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.18em] text-white">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-[#4FA764] to-[#3D74AC]"
              />
              Contact Direct
            </h3>
            <ul className="flex flex-1 flex-col gap-3 text-lg font-bold text-white/90">
              <li className="group flex flex-1 items-center gap-4 rounded-3xl border border-white/12 bg-white/[0.06] p-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <MapPin
                    strokeWidth={2}
                    className="h-7 w-7 text-[#5EE089] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  />
                </span>
                <span className="leading-snug">
                  {`${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.country}`}
                </span>
              </li>
              <li className="group flex flex-1 items-center gap-4 rounded-3xl border border-white/12 bg-white/[0.06] p-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Phone
                    strokeWidth={2}
                    className="h-7 w-7 text-[#5EE089] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  />
                </span>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="footer-link flex min-h-[48px] items-center px-1 py-2 leading-snug transition-colors duration-200 hover:text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="group flex flex-1 items-center gap-4 rounded-3xl border border-white/12 bg-white/[0.06] p-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:p-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5">
                  <Mail
                    strokeWidth={2}
                    className="h-7 w-7 text-[#5EE089] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  />
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="footer-link flex min-h-[48px] items-center break-all px-1 py-2 leading-snug transition-colors duration-200 hover:text-white"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>

            <div className="mt-auto flex flex-col gap-3 pt-2">
              <Link
                href="/devis"
                className="hero-cta-primary group inline-flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full bg-[#5EE089] px-6 py-4 text-[17px] font-extrabold text-[#0E281C] shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_0_32px_rgba(94,224,137,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 active:translate-y-0 active:scale-[0.97]"
              >
                <span>Demander un devis</span>
                <ArrowUpRight
                  strokeWidth={2.5}
                  className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[56px] w-full items-center justify-center gap-3 rounded-full border-2 border-white bg-white px-6 py-3.5 text-[17px] font-extrabold text-[#0E281C] shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5EE089] hover:bg-[#5EE089] hover:shadow-[0_0_28px_rgba(94,224,137,0.4)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:translate-y-0 active:scale-[0.97]"
              >
                <MessageCircle
                  strokeWidth={2.5}
                  className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                />
                <span>Discuter sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="footer-wordmark pointer-events-none relative z-0 mt-8 select-none overflow-hidden px-2 text-center font-heading text-[clamp(3.6rem,13.2vw,12.5rem)] font-extrabold leading-[0.88] tracking-tight"
      >
        {"PROJEKTA".split("").map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            className="footer-letter bg-gradient-to-b from-[#5EE089] via-white to-[#7FB3E0] bg-clip-text text-transparent drop-shadow-[0_14px_36px_rgba(94,224,137,0.35)]"
          >
            {letter}
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/15 py-5 text-[15px] font-semibold text-white/85 sm:flex-row">
          <p className="font-bold text-white">
            © {currentYear} PROJEKTA. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/mentions-legales"
              className="footer-link inline-flex min-h-[48px] items-center px-3 py-3 transition-colors duration-200 hover:text-white"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="footer-link inline-flex min-h-[48px] items-center px-3 py-3 transition-colors duration-200 hover:text-white"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
