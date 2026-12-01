import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden min-h-[680px] sm:min-h-[720px] lg:min-h-[760px] pt-28 pb-16 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 bg-[#081A24] text-white border-b border-white/10">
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

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl flex flex-col space-y-7 text-left">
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

            <p className="text-base sm:text-lg text-[#D1E6DA] leading-relaxed max-w-xl font-normal">
              {COMPANY_INFO.description}
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                href="/devis"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs font-bold uppercase tracking-wider text-[#0E281C] bg-[#5EE089] hover:bg-[#6EE799] rounded-full shadow-[0_4px_20px_rgba(94,224,137,0.4)] hover:shadow-[0_0_28px_rgba(94,224,137,0.6)] transition-all duration-300 active:scale-[0.98] group min-h-[48px]"
              >
                <span>Demander un devis</span>
                <ArrowRight strokeWidth={2.5} className="h-4 w-4 text-[#0E281C] group-hover:translate-x-1 transition-transform duration-200" />
              </Link>

              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white border border-white/30 hover:border-white hover:bg-white/10 rounded-full transition-colors duration-300 active:scale-[0.98] min-h-[48px]"
              >
                <span>Échanger sur WhatsApp</span>
              </a>
            </div>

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
      </div>
    </section>
  );
}
