import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/common/Badge";

interface LegalPageShellProps {
  badge: string;
  titleLines: [string, string];
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;
  otherPageHref: string;
  otherPageLabel: string;
  accent: "vert" | "bleu";
  sommaire: { id: string; label: string }[];
  children: React.ReactNode;
}

/**
 * Cycle 108 (animation, pages légales, références de Sory : Active
 * Theory, Lusion, Rive, logiques adaptées, aucun design copié).
 * Avant, vu en ligne le 31 décembre 2026 : les deux pages légales
 * étaient le même gabarit dupliqué depuis le cycle 40, cinq cartes
 * blanches identiques dans une colonne centrale étroite, de grandes
 * zones vides à gauche et à droite sur écran large, rien pour se
 * repérer dans les clauses. Après : chaque page a son accent propre
 * (vert pour les mentions, bleu pour la confidentialité), un grand
 * sommaire sombre collant à gauche avec les cinq clauses numérotées
 * et touchables, et les clauses en chapitres teintés vert et bleu en
 * alternance qui se soulèvent de façon élastique façon Rive au
 * survol. Le contenu juridique n'est pas touché, seuls le gabarit,
 * les ancres et l'échelle changent. État de repos visible,
 * prefers-reduced-motion coupe les animations, mobile empilé avec
 * sommaire en haut, aucun débordement.
 */
export function LegalPageShell({
  badge,
  titleLines,
  imageSrc,
  imageAlt,
  imageCaption,
  otherPageHref,
  otherPageLabel,
  accent,
  sommaire,
  children,
}: LegalPageShellProps) {
  const vert = accent === "vert";
  return (
    <div className="pb-14 pt-28 md:pb-16 md:pt-32">
      <div className="mx-auto mb-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0">
              <span
                className={`absolute inset-0 rounded-full motion-safe:animate-ping ${
                  vert ? "bg-primary/35" : "bg-secondary/35"
                }`}
              />
              <span
                className={`relative h-5 w-5 rounded-full ring-4 ${
                  vert
                    ? "bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-primary/15"
                    : "bg-gradient-to-br from-secondary-300 via-secondary to-primary shadow-[0_6px_18px_rgba(61,116,172,0.55)] ring-secondary/15"
                }`}
              />
            </span>
            <Badge variant="ink" className="mt-6">
              {badge}
            </Badge>
            <h1 className="mt-6 text-[clamp(2.9rem,6vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-ink [word-spacing:0.05em]">
              <span className="hero-line-mask">
                <span className="hero-line hero-line-1">{titleLines[0]}</span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line hero-line-2">{titleLines[1]}</span>
              </span>
            </h1>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/contact"
                className={`hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-extrabold text-white transition duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none ${
                  vert
                    ? "bg-primary shadow-[0_12px_36px_rgba(79,167,100,0.35)] hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)]"
                    : "bg-secondary shadow-[0_12px_36px_rgba(61,116,172,0.35)] hover:bg-secondary-hover hover:shadow-[0_18px_44px_rgba(61,116,172,0.45)]"
                }`}
              >
                <span>Nous contacter</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
              <Link
                href={otherPageHref}
                className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(7,21,28,0.35)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>{otherPageLabel}</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>

          <figure className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className={`absolute -inset-4 rounded-[2.25rem] blur-2xl ${
                vert ? "bg-primary/15" : "bg-secondary/15"
              }`}
            />
            <div className="photo-reveal relative aspect-[4/3] overflow-hidden rounded-panel bg-ink shadow-card">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent"
              />
              <p className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-black/60 px-4 py-2 text-[15px] font-bold text-white backdrop-blur-sm sm:left-5 sm:text-base">
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rounded-full ${vert ? "bg-primary" : "bg-secondary-300"}`}
                />
                {imageCaption}
              </p>
            </div>
          </figure>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <nav
            aria-label="Sommaire de la page"
            className={`self-start overflow-hidden rounded-panel p-6 text-white shadow-card sm:p-8 lg:sticky lg:top-32 lg:col-span-4 ${
              vert ? "bg-primary-900" : "bg-secondary-900"
            }`}
          >
            <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.14em] text-white/85">
              <span
                aria-hidden="true"
                className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                  vert ? "bg-[#5EE089]" : "bg-secondary-300"
                }`}
              />
              Sommaire
            </p>
            <ol className="mt-6 space-y-2">
              {sommaire.map((item, index) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="group flex min-h-12 items-center gap-4 rounded-2xl px-3 py-2 text-lg font-bold leading-snug text-white transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:translate-x-1 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 active:scale-[0.98] motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-extrabold text-white ring-2 ring-white/25 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 motion-reduce:transition-none ${
                        vert ? "bg-primary" : "bg-secondary"
                      }`}
                    >
                      {index + 1}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="lg:col-span-8">
            <div className="space-y-6 text-[17px] font-medium leading-[1.75] text-ink/80 sm:text-lg [&_a]:py-1.5 [&_a]:font-extrabold [&_a]:text-primary-700 [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_h2]:mb-5 [&_h2]:text-[clamp(1.55rem,3vw,2rem)] [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:pl-1 [&_section]:scroll-mt-32 [&_section]:rounded-panel [&_section]:border [&_section]:border-ink/[0.08] [&_section]:p-7 [&_section]:shadow-card [&_section]:transition [&_section]:duration-300 [&_section]:[transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] [&_section:nth-child(even)]:bg-secondary-50 [&_section:nth-child(odd)]:bg-primary-50 hover:[&_section]:-translate-y-1 hover:[&_section]:shadow-card-hover motion-reduce:[&_section]:transition-none sm:[&_section]:p-10 [&_strong]:font-extrabold [&_strong]:text-ink [&_ul]:mt-4">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
