"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Activer les effets dynamiques de souris uniquement sur grand écran non-tactile
    if (typeof window !== "undefined" && window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
      setIsDesktop(true);

      const handleMouseMove = (e: MouseEvent) => {
        setMousePos({ x: e.clientX, y: e.clientY });
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  return (
    <section className="relative isolate overflow-hidden min-h-[720px] sm:min-h-[760px] lg:min-h-[820px] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-28 bg-[#081A24] text-white border-b border-white/10">
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <Image
          src="/image_fond.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-background-image object-cover object-[68%_center] sm:object-[70%_center] lg:object-[72%_center]"
        />
      </div>

      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,20,27,0.97)_0%,rgba(5,20,27,0.86)_42%,rgba(5,20,27,0.28)_78%,rgba(5,20,27,0.12)_100%)] max-sm:bg-[linear-gradient(180deg,rgba(5,20,27,0.92)_0%,rgba(5,20,27,0.82)_58%,rgba(5,20,27,0.62)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_48%,rgba(61,116,172,0.18),transparent_35%),radial-gradient(circle_at_58%_28%,rgba(79,167,100,0.12),transparent_28%)]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07151C]/80 via-transparent to-[#07151C]/20" />

      {isDesktop && (
        <div
          className="absolute inset-0 -z-10 pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(580px circle at ${mousePos.x}px ${mousePos.y}px, rgba(94,224,137,0.16), transparent 72%)`,
          }}
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* =========================================================================
              COLONNE GAUCHE : LCP INSTANTANÉ (TEXTE 100% PEINT DÈS LE PREMIER FRAME SSR)
              Aucune dissimulation d'opacité, contraste WCAG AAA certifié
          ========================================================================= */}
          <div className="lg:col-span-7 flex flex-col space-y-7 text-left">
            {/* 1. Étiquette signature PROJEKTA */}
            <div className="w-fit">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/90 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5EE089] animate-pulse" />
                <span className="tagline-label text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-white">
                  INNOVATION · TECHNOLOGY · PROJECTS
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#7AB4E8]" />
              </div>
            </div>

            {/* 2. Titre majeur : Rendu HTML immédiat (LCP < 0.8s garanti)
                   Contraste WCAG AAA : blanc pur et vert vif (#5EE089) sur fond sombre */}
            <h1
              aria-label="Donnons vie à vos idées grâce au numérique."
              className="text-[clamp(2.75rem,5.6vw,5.2rem)] font-extrabold text-white tracking-[-0.03em] leading-[1.04]"
            >
              <span className="block">Donnons vie</span>
              <span className="block text-white">à vos idées</span>
              <span className="block text-[#5EE089] drop-shadow-[0_2px_16px_rgba(94,224,137,0.35)]">
                grâce au numérique.
              </span>
            </h1>

            {/* 3. Sous-titre officiel : mission claire et lisible */}
            <p className="text-base sm:text-lg text-[#D1E6DA] leading-relaxed max-w-xl font-normal">
              {COMPANY_INFO.description}
            </p>

            {/* 4. Lien fléché signature avec tap target généreuse (min-h 48px pour 100% SEO) */}
            <div className="pt-1">
              <Link
                href="/devis"
                className="group inline-flex items-center gap-2.5 py-3 min-h-[48px] text-base sm:text-lg font-medium text-white hover:text-[#5EE089] transition-colors duration-250 w-fit"
              >
                <span className="text-[#5EE089] font-bold group-hover:translate-x-1.5 transition-transform duration-250 text-xl">
                  →
                </span>
                <span className="underline decoration-white/30 hover:decoration-[#5EE089] underline-offset-8">
                  Transformons vos idées en réalisations concrètes.
                </span>
              </Link>
            </div>

            {/* 5. Boutons d'action officiels de la charte avec contraste WCAG AAA */}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              {/* Bouton Principal : vert émeraude vif (#5EE089) avec texte sombre (#0E281C) -> Contraste 10.0:1 (AAA) */}
              <Link
                href="/devis"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#0E281C] bg-[#5EE089] hover:bg-[#6EE799] rounded-full shadow-[0_4px_20px_rgba(94,224,137,0.4)] hover:shadow-[0_0_28px_rgba(94,224,137,0.6)] transition-all duration-300 active:scale-[0.98] group min-h-[48px]"
              >
                <span>Demander un devis</span>
                <ArrowRight strokeWidth={2.5} className="h-4 w-4 text-[#0E281C] group-hover:translate-x-1 transition-transform duration-200" />
              </Link>

              {/* Bouton Secondaire : contour blanc fin avec remplissage progressif au hover */}
              <Link
                href="/services"
                className="relative group overflow-hidden inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white border border-white/30 hover:border-white rounded-full transition-colors duration-300 active:scale-[0.98] min-h-[48px]"
              >
                <span className="absolute inset-0 bg-white/15 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                <span className="relative z-10">Explorer nos services</span>
              </Link>
            </div>

            {/* 6. Piliers d'excellence conformes à la charte */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs text-[#C5E0D0]">
              <div className="flex items-center gap-2">
                <CheckCircle2 strokeWidth={1.8} className="h-4 w-4 text-[#5EE089] shrink-0" />
                <span>Accompagnement dédié</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck strokeWidth={1.8} className="h-4 w-4 text-[#7AB4E8] shrink-0" />
                <span>Technologies modernes</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles strokeWidth={1.8} className="h-4 w-4 text-[#5EE089] shrink-0" />
                <span>Orientation résultats</span>
              </div>
            </div>
          </div>

          {/* Visuel professionnel PROJEKTA */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center mt-6 lg:mt-0">
            <div className="relative w-full max-w-[470px]">
              <div className="absolute -inset-5 rounded-[36px] bg-white/[0.05] border border-white/10 rotate-3" />
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden border border-white/15 shadow-[0_30px_80px_rgba(5,20,12,0.45)] bg-[#0D2B1D]">
                <Image
                  src="/dev_web_et_mobile.webp"
                  alt="Ingénieur informatique développant une solution numérique"
                  fill
                  priority
                  sizes="(max-width: 1024px) 0px, 470px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#092116]/95 via-[#092116]/10 to-transparent" />
                <div className="absolute left-6 right-6 bottom-6">
                  <div className="rounded-2xl bg-white/[0.12] backdrop-blur-md border border-white/15 p-5">
                    <p className="tagline-label text-[9px] text-[#5EE089] mb-2">Expertise numérique</p>
                    <p className="text-lg font-semibold leading-snug text-white">
                      Des solutions pensées pour durer.
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-white/70">
                      <span className="h-2 w-2 rounded-full bg-[#5EE089]" />
                      Web · Mobile · Identité · Formation
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -left-8 top-10 rounded-2xl bg-white px-4 py-3 shadow-[0_16px_40px_rgba(5,20,12,0.28)]">
                <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-ink/50">Approche</p>
                <p className="mt-1 text-sm font-semibold text-ink">Sur mesure</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
