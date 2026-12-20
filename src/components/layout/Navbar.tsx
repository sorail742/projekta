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
          {/* Logo officiel horizontal PROJEKTA (déclinaison blanche sur fond sombre, standard sinon) */}
          <Logo variant={isDarkHero ? "white" : "default"} size="md" priority />

          {/* Navigation Desktop épurée avec trait animé sous le lien actif */}
          <nav aria-label="Navigation principale" className="hidden xl:flex items-center space-x-0">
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
                    "relative px-2.5 py-2 text-xs tracking-wide transition-colors duration-250",
                    isDarkHero
                      ? isActive
                        ? "text-white font-semibold"
                        : "text-white/80 hover:text-white font-medium"
                      : isActive
                      ? "text-ink font-semibold"
                      : "text-ink-muted hover:text-ink font-medium"
                  )}
                >
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : "activeNavIndicator"}
                      className={cn(
                        "absolute bottom-0 left-3 right-3 h-[2px] rounded-full z-0",
                        isDarkHero ? "bg-[#5EE089]" : "bg-primary"
                      )}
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
                "hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors duration-250 border rounded-full active:scale-[0.98]",
                isDarkHero
                  ? "text-white/90 bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/40"
                  : "text-ink-muted hover:text-primary border-ink/10 hover:border-primary/40 bg-surface-muted"
              )}
              title="Discuter directement sur WhatsApp"
            >
              <MessageCircle className={cn("h-3.5 w-3.5", isDarkHero ? "text-[#5EE089]" : "text-primary")} />
              <span>WhatsApp</span>
            </a>

            <Link
              href="/devis"
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold tracking-wider uppercase rounded-full shadow-soft transition-all duration-250 active:scale-[0.98] group",
                isDarkHero
                  ? "text-[#143E2C] bg-white hover:bg-[#F0FAF4] shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                  : "text-white bg-ink hover:bg-primary"
              )}
            >
              <span>Demander un devis</span>
              <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform duration-250" />
            </Link>
          </div>

          {/* Bouton Menu Mobile */}
          <div className="flex items-center gap-2 xl:hidden">
            <Link
              href="/devis"
              className={cn(
                "inline-flex items-center justify-center min-h-[48px] min-w-[64px] px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full active:scale-[0.98] transition-transform duration-250",
                isDarkHero
                  ? "text-[#143E2C] bg-white font-bold"
                  : "text-white bg-ink"
              )}
            >
              Devis
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={cn(
                "p-3 min-h-[48px] min-w-[48px] flex items-center justify-center rounded-lg transition-colors duration-250 active:scale-[0.95]",
                isDarkHero
                  ? "text-white hover:bg-white/10"
                  : "text-ink hover:bg-surface-muted"
              )}
              aria-label={mobileMenuOpen ? "Fermer le menu de navigation" : "Ouvrir le menu de navigation"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-sheet"
            >
              {mobileMenuOpen ? (
                <X aria-hidden="true" className={cn("h-5 w-5", isDarkHero ? "text-white" : "text-ink")} />
              ) : (
                <Menu aria-hidden="true" className={cn("h-5 w-5", isDarkHero ? "text-white" : "text-ink")} />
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
            <Logo variant="default" size="sm" />
            <h2 id="mobile-navigation-title" className="sr-only">
              Menu de navigation
            </h2>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-12 min-w-12 items-center justify-center rounded-xl text-ink transition-colors hover:bg-surface-muted"
              aria-label="Fermer le menu de navigation"
              autoFocus
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="flex flex-col gap-1">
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
                    "flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "text-primary bg-primary-50 font-semibold"
                      : "text-ink hover:bg-surface-muted"
                  )}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 border-t border-ink/10 pt-5">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink/10 bg-surface-muted py-2.5 text-xs font-medium text-ink transition-colors hover:border-primary/40"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4 text-primary" />
              <span>Contacter sur WhatsApp</span>
            </a>

            <Link
              href="/devis"
              className="group flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-soft transition-colors hover:bg-primary"
            >
              <span>Demander un devis personnalisé</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
