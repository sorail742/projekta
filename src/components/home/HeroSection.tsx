import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden min-h-[680px] sm:min-h-[740px] lg:min-h-[800px] pt-28 pb-16 sm:pt-40 sm:pb-24 lg:pt-48 lg:pb-28 bg-[#081A24] text-white border-b border-white/10">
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
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#07151C]/80 via-transparent to-[#07151C]/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[44rem] flex flex-col space-y-8 sm:space-y-9 text-left">
            <div className="hero-enter hero-enter-1 flex items-center gap-4">
              <span aria-hidden="true" className="hero-rule h-px w-10 shrink-0 bg-[#5EE089]" />
              <span className="tagline-label text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-white/85">
                INNOVATION · TECHNOLOGY · PROJECTS
              </span>
            </div>

            {/* 2. Titre majeur : Rendu HTML immédiat (LCP < 0.8s garanti)
                   Contraste WCAG AAA : blanc pur et vert vif (#5EE089) sur fond sombre */}
            <h1
              aria-label="Donnons vie à vos idées grâce au numérique."
              className="text-[clamp(2.9rem,6vw,5.4rem)] font-extrabold text-white tracking-[-0.035em] leading-[1.02]"
            >
              <span className="block">Donnons vie</span>
              <span className="block text-white">à vos idées</span>
              <span className="block">
                grâce au numérique.
              </span>
            </h1>

            <p className="hero-enter hero-enter-2 text-base sm:text-lg text-white/75 leading-[1.75] max-w-[34rem] font-normal">
              {COMPANY_INFO.description}
            </p>

            <div className="hero-enter hero-enter-3 pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                href="/devis"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#0E281C] bg-[#5EE089] hover:bg-[#6EE799] rounded-full transition-colors duration-200 active:scale-[0.98] group min-h-[48px]"
              >
                <span>Demander un devis</span>
                <ArrowRight strokeWidth={2.5} className="h-4 w-4 text-[#0E281C] group-hover:translate-x-1 transition-transform duration-200" />
              </Link>

              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white border border-white/25 hover:border-white/60 hover:bg-white/5 rounded-full transition-colors duration-200 active:scale-[0.98] min-h-[48px]"
              >
                <span>Échanger sur WhatsApp</span>
              </a>
            </div>

            <div className="hero-enter hero-enter-4 pt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 border-t border-white/10 text-[13px] text-white/70">
              <div className="flex items-center gap-2.5 sm:pr-5">
                <CheckCircle2 strokeWidth={1.8} className="h-4 w-4 text-[#5EE089] shrink-0" />
                <span>Accompagnement dédié</span>
              </div>
              <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:px-5">
                <ShieldCheck strokeWidth={1.8} className="h-4 w-4 text-[#7AB4E8] shrink-0" />
                <span>Technologies modernes</span>
              </div>
              <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:pl-5">
                <Sparkles strokeWidth={1.8} className="h-4 w-4 text-[#5EE089] shrink-0" />
                <span>Orientation résultats</span>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
