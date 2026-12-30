"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowRight, MessageCircle } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { COMPANY_INFO } from "@/data/company";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/formations", label: "Formations" },
  { href: "/contact", label: "Contact" },
];

/**
 * Cycle 96 (animation, références de Sory : Active Theory, Lusion,
 * Rive, logiques adaptées, aucun design copié). Avant (vu en ligne
 * le 30 décembre 2026 au soir, bureau large, cycle 95 déjà déployé
 * dans le pied de page) : le logo nu et fin était l'élément le moins
 * présent de l'en-tête, pâle sur le hero sombre et encore plus pâle
 * sur la barre claire après défilement, face à la capsule de
 * navigation et aux grosses pilules WhatsApp et Devis, hiérarchie
 * inversée. Après : le logo officiel blanc vit dans une plaque de
 * marque pleine encre profonde, bordée et ombrée, même hauteur
 * visuelle que les boutons, qui se soulève en ressort au survol
 * avec un balayage lumineux, façon micro-interaction Rive. La
 * marque se lit en premier, sur fond sombre comme sur fond clair.
 * Logo officiel non modifié, textes et liens inchangés, état de
 * repos visible, reduced-motion coupe le soulèvement.
 *
 * Cycle 92 (design, références de Sory : Active Theory, Lusion,
 * Rive, logiques adaptées, aucun design copié) : la navigation
 * bureau devient une seule barre unifiée. Avant, vu en ligne le
 * 30 décembre 2026 : liens inactifs gris délavés qui semblaient
 * désactivés, chaque lien sa propre pastille séparée, état actif
 * réduit à un fin soulignement facile à manquer, survol plus fort
 * que l'actif avec soulèvement qui cassait l'alignement. Après :
 * une capsule unique bordée et ombrée, liens inactifs en pleine
 * encre ou plein blanc, lien actif en pilule verte pleine qui
 * glisse en ressort d'une page à l'autre, survol discret sous
 * l'actif, aucun soulèvement. Textes et liens inchangés.
 *
 * Cycle 52 (animation, références de Sory : Active Theory, Lusion,
 * Rive — logiques adaptées, aucun design copié) : l'en-tête passe
 * enfin à l'échelle du reste du site. Avant : logo fin peu lisible,
 * liens 15 px, boutons 52 px, WhatsApp en contour fin presque vide.
 * Après : logo agrandi qui réagit en ressort au survol, liens 16 px
 * très gras sur 56 px, WhatsApp plein (blanc sur hero sombre, encre
 * sur fond clair), bouton devis vert 56 px texte 16 px, actions
 * mobiles 56 px. Textes et liens inchangés.
 *
 * Cycle 36 (animation, références de Sory : Active Theory, Lusion,
 * Rive — logiques adaptées, aucun design copié) : la navigation
 * devient vivante et lisible d'un coup d'œil. Logo agrandi, liens
 * 15 px très gras avec pilule qui se remplit au survol et indicateur
 * actif vert → bleu qui glisse en ressort, bouton devis vert vif
 * 52 px avec balayage lumineux, menu mobile en très grandes
 * écritures qui montent en cascade. Textes et liens inchangés.
 */
export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const mobileMenuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Vérification initiale
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fermeture du menu mobile lors d'un changement d'URL
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const dialog = mobileMenuRef.current;
    if (!dialog) return;

    if (mobileMenuOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileMenuOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  const isHomePage = pathname === "/";
  const isDarkHero = isHomePage && !isScrolled;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-ink/5 py-3 shadow-soft"
          : isDarkHero
          ? "bg-transparent border-b border-transparent py-4 sm:py-5"
          : "bg-transparent border-b border-transparent py-4 sm:py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Plaque de marque pleine : logo officiel blanc sur encre
              profonde, lisible sur hero sombre comme sur barre claire */}
          <div className="group relative shrink-0 overflow-hidden rounded-2xl border border-white/20 bg-[#07151C] px-2.5 py-1.5 shadow-[0_18px_44px_-14px_rgba(7,21,28,0.75)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[0_24px_52px_-14px_rgba(7,21,28,0.85)] active:scale-[0.97]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[160%] skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out motion-safe:group-hover:translate-x-[260%]"
            />
            <Logo
              variant="white"
              size="lg"
              priority
              className="relative [&_img]:h-[40px] sm:[&_img]:h-[52px]"
            />
          </div>

          {/* Navigation Desktop épurée avec trait animé sous le lien actif */}
          <nav
            aria-label="Navigation principale"
            className={cn(
              "hidden items-center gap-1 rounded-full border p-1.5 shadow-[0_18px_44px_-18px_rgba(7,21,28,0.45)] backdrop-blur-md xl:flex",
              isDarkHero
                ? "border-white/25 bg-white/10"
                : "border-ink/10 bg-white/85"
            )}
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "nav-link group relative inline-flex min-h-12 shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2.5 text-[17px] font-extrabold tracking-tight transition-colors duration-250",
                    isDarkHero ? "nav-link-dark" : "nav-link-light",
                    isActive
                      ? "text-[#0E281C]"
                      : isDarkHero
                      ? "text-white"
                      : "text-ink"
                  )}
                >
                  <span className="relative z-10">
                    {link.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : "activeNavIndicator"}
                      className="absolute inset-0 z-0 rounded-full bg-gradient-to-r from-[#5EE089] to-[#7FE3A8] shadow-[0_10px_26px_-8px_rgba(94,224,137,0.8)]"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions : WhatsApp discret & Bouton Devis avec micro-interactions */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group hidden min-h-14 items-center gap-2.5 rounded-full px-6 text-base font-extrabold shadow-card transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] 2xl:inline-flex",
                isDarkHero
                  ? "bg-white text-ink hover:bg-[#E8F7EE]"
                  : "bg-ink text-white hover:bg-[#0E281C]"
              )}
              title="Discuter directement sur WhatsApp"
            >
              <MessageCircle
                strokeWidth={2.4}
                className={cn(
                  "h-5 w-5 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-125",
                  isDarkHero ? "text-[#5EE089]" : "text-primary"
                )}
              />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/devis"
              className={cn(
                "nav-cta group inline-flex min-h-14 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#5EE089] px-8 text-base font-extrabold text-[#0E281C] shadow-[0_14px_38px_rgba(94,224,137,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_20px_48px_rgba(94,224,137,0.55)] active:translate-y-0 active:scale-[0.97]"
              )}
            >
              <span>Demander un devis</span>
              <ArrowRight
                strokeWidth={2.6}
                className="h-5 w-5 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5"
              />
            </Link>
          </div>

          {/* Bouton Menu Mobile */}
          <div className="flex items-center gap-2 xl:hidden">
            <Link
              href="/devis"
              className={cn(
                "nav-cta inline-flex min-h-14 min-w-[84px] items-center justify-center rounded-full bg-[#5EE089] px-6 text-base font-extrabold text-[#0E281C] shadow-[0_14px_38px_rgba(94,224,137,0.45)] transition duration-300 active:scale-[0.97]"
              )}
            >
              Devis
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={cn(
                "flex min-h-14 min-w-14 items-center justify-center rounded-full border-2 p-3 transition duration-300 active:scale-[0.94]",
                isDarkHero
                  ? "border-white/35 text-white hover:bg-white/10"
                  : "border-ink/15 text-ink hover:bg-surface-muted"
              )}
              aria-label={mobileMenuOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-sheet"
            >
              {mobileMenuOpen ? (
                <X aria-hidden="true" className={cn("h-6 w-6", isDarkHero ? "text-white" : "text-ink")} />
              ) : (
                <Menu aria-hidden="true" className={cn("h-6 w-6", isDarkHero ? "text-white" : "text-ink")} />
              )}
            </button>
          </div>
        </div>
      </div>

      <dialog
        id="mobile-nav-sheet"
        ref={mobileMenuRef}
        aria-labelledby="mobile-navigation-title"
        onCancel={(event) => {
          event.preventDefault();
          setMobileMenuOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setMobileMenuOpen(false);
          }
        }}
        onClose={() => setMobileMenuOpen(false)}
        onClick={(event) => {
          if (event.target === mobileMenuRef.current) {
            setMobileMenuOpen(false);
          }
        }}
        className="mobile-nav-sheet xl:hidden"
      >
        <div className="flex h-full flex-col overflow-y-auto bg-white px-5 pb-8 pt-4">
          <div className="mb-5 flex items-center justify-between border-b border-ink/10 pb-4">
            <Logo variant="default" size="lg" />
            <h2 id="mobile-navigation-title" className="sr-only">
              Menu de navigation
            </h2>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-14 min-w-14 items-center justify-center rounded-full border-2 border-ink/15 text-ink transition duration-300 hover:bg-surface-muted active:scale-[0.94]"
              aria-label="Fermer le menu de navigation"
              autoFocus
            >
              <X aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link, index) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className={cn(
                    "mobile-nav-link group flex min-h-16 items-center gap-4 rounded-2xl px-5 py-3 text-[28px] font-extrabold leading-none tracking-tight transition-colors",
                    isActive
                      ? "bg-[#07151C] text-white"
                      : "text-ink hover:bg-surface-muted"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-sm font-extrabold",
                      isActive ? "text-[#5EE089]" : "text-primary"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{link.label}</span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={2.6}
                    className={cn(
                      "h-6 w-6 shrink-0 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5",
                      isActive ? "text-[#5EE089]" : "text-ink/30"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 border-t border-ink/10 pt-5">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-14 items-center justify-center gap-2.5 rounded-full border-2 border-ink/15 bg-white px-6 text-base font-extrabold text-ink transition duration-300 hover:border-primary active:scale-[0.98]"
            >
              <MessageCircle
                aria-hidden="true"
                strokeWidth={2.4}
                className="h-5 w-5 text-primary transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-125"
              />
              <span>Contacter sur WhatsApp</span>
            </a>

            <Link
              href="/devis"
              className="nav-cta group flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-[#5EE089] px-6 text-base font-extrabold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.4)] transition duration-300 active:scale-[0.98]"
            >
              <span>Demander un devis personnalisé</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2.6}
                className="h-5 w-5 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5"
              />
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
