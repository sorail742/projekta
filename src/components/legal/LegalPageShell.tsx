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
  children: React.ReactNode;
}

/**
 * Cycle 40 (animation, références de Sory : Active Theory, Lusion, Rive —
 * logiques adaptées, aucun design copié) : les deux pages légales, seules
 * restées à l'ancien gabarit (titre fin ~40 px, corps petit et pâle, ni
 * image ni bouton ni mouvement, vu sur le site en ligne le 22 décembre),
 * passent au même niveau que le reste du site. Titre massif révélé ligne
 * par ligne sous masque, grande image qui se dévoile, gros boutons pleins
 * 56 px avec flèche élastique façon Rive, sections en grandes cartes qui
 * se soulèvent au survol, corps 17-18 px très lisible. Le contenu
 * juridique des pages n'est pas touché : seuls le gabarit et l'échelle
 * typographique changent. État de repos visible, prefers-reduced-motion
 * coupe les animations via globals.css.
 */
export function LegalPageShell({
  badge,
  titleLines,
  imageSrc,
  imageAlt,
  imageCaption,
  otherPageHref,
  otherPageLabel,
  children,
}: LegalPageShellProps) {
  return (
    <div className="pb-14 pt-28 md:pb-16 md:pt-32">
      {/* En-tête éditorial : titre massif à gauche, grande image à droite */}
      <div className="mx-auto mb-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0"><span className="absolute inset-0 rounded-full bg-primary/35 motion-safe:animate-ping" /><span className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-4 ring-primary/15" /></span>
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
                className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97]"
              >
                <span>Nous contacter</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href={otherPageHref}
                className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(7,21,28,0.35)] active:translate-y-0 active:scale-[0.97]"
              >
                <span>{otherPageLabel}</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={2.5}
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>

          <figure className="lg:col-span-5">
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
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
                {imageCaption}
              </p>
            </div>
          </figure>
        </div>
      </div>

      {/* Corps juridique inchangé, échelle typographique au niveau du site */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-6 text-[17px] font-medium leading-[1.75] text-ink/80 sm:text-lg [&_a]:font-extrabold [&_a]:text-primary-700 [&_a]:py-1.5 [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_h2]:mb-5 [&_h2]:text-[clamp(1.55rem,3vw,2rem)] [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_li]:pl-1 [&_section]:rounded-panel [&_section]:border [&_section]:border-ink/[0.08] [&_section]:bg-white [&_section]:p-7 [&_section]:shadow-card [&_section]:transition [&_section]:duration-300 hover:[&_section]:-translate-y-1 hover:[&_section]:shadow-card-hover sm:[&_section]:p-10 [&_strong]:font-extrabold [&_strong]:text-ink [&_ul]:mt-4">
          {children}
        </div>
      </div>
    </div>
  );
}
