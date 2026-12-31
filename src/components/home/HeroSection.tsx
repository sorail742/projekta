import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

/**
 * Cycle 38 (animation, références de Sory : Active Theory, Lusion,
 * Rive adaptés) — la zone vide sombre en bas à droite du cadre hero
 * (constat répété du contrôle visuel en ligne) devient une carte
 * vivante : grand délai de réponse déjà présent dans le dépôt,
 * montée élastique après la mosaïque, anneau pulsant façon Rive,
 * gros bouton devis. État de repos visible, reduced-motion coupe tout.
 *
 * Cycle 33 (design) — légende du visuel principal sur pastille sombre
 * lisible (le blanc posé sur les zones claires de la photo était
 * partiellement noyé, constat du contrôle visuel en ligne), baseline,
 * preuves et légendes agrandies et très grasses. Textes inchangés.
 *
 * Cycle 17 (design) — hero en composition scindée.
 * Avant : fond photographique flou pleine largeur, moitié droite vide,
 * boutons d'action quasi invisibles pendant l'entrée en cascade.
 * Après : texte à gauche sur fond encre profond, grande mosaïque
 * d'images des domaines à droite (visuel principal + formation en
 * recouvrement), boutons lisibles dès l'arrivée comme le titre.
 * Les images sont des illustrations des domaines, pas des réalisations.
 */
export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#07151C] pb-14 pt-28 text-white sm:pt-32 lg:pb-16 lg:pt-36">
      {/* Ambiance : halos vert et bleu très discrets, palette du logo */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-primary/15 blur-3xl" />
        <div className="absolute -bottom-48 -left-40 h-[28rem] w-[28rem] rounded-full bg-secondary/15 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Colonne texte */}
        <div className="flex max-w-[40rem] flex-col space-y-8 text-left sm:space-y-9 lg:col-span-6">
          <div className="hero-enter hero-enter-1 flex items-center gap-4">
            <span aria-hidden="true" className="hero-rule h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" />
            <span className="tagline-label text-xs font-extrabold uppercase tracking-[0.05em] text-white min-[400px]:text-[13px] min-[400px]:tracking-[0.22em] sm:text-sm">
              INNOVATION · TECHNOLOGY · PROJECTS
            </span>
          </div>

          {/* Cycle 24 (animation, références de Sory du 22 décembre au
              soir : Active Theory, Lusion, Rive adaptés) : le titre se
              révèle ligne par ligne sous masque, comme les studios de
              référence — chaque ligne monte dans son cadre en 0,75 s,
              décalée de 90 ms. Le texte est dans le DOM dès le départ,
              transform uniquement, reduced-motion = titre immédiat. */}
          <h1
            aria-label="Donnons vie à vos idées grâce au numérique."
            className="text-[clamp(3rem,5.6vw,5.1rem)] font-extrabold leading-[1.0] tracking-[-0.035em] text-white"
          >
            <span aria-hidden="true" className="hero-line-mask">
              <span className="hero-line hero-line-1">Donnons vie</span>
            </span>
            <span aria-hidden="true" className="hero-line-mask">
              <span className="hero-line hero-line-2">à vos idées</span>
            </span>
            <span aria-hidden="true" className="hero-line-mask">
              <span className="hero-line hero-line-3">grâce au numérique.</span>
            </span>
          </h1>

          <p className="hero-enter hero-enter-2 max-w-[36rem] text-lg font-medium leading-[1.7] text-white/90 sm:text-xl">
            {COMPANY_INFO.description}
          </p>

          {/* Actions lisibles dès l'arrivée : pas d'entrée en fondu sur les boutons */}
          <div className="flex flex-col items-stretch gap-3.5 pt-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/devis"
              className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#5EE089] px-9 py-4 text-base font-bold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_18px_44px_rgba(94,224,137,0.45)] active:translate-y-0 active:scale-[0.97]"
            >
              <span>Demander un devis</span>
              <ArrowRight
                strokeWidth={2.5}
                className="h-5 w-5 text-[#0E281C] transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>

            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border-2 border-white bg-white px-9 py-4 text-base font-extrabold text-[#0E281C] shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-[#5EE089] hover:bg-[#5EE089] hover:shadow-[0_18px_44px_rgba(94,224,137,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/60 active:translate-y-0 active:scale-[0.97]"
            >
              <span>Échanger sur WhatsApp</span>
            </a>
          </div>

          <div className="hero-enter hero-enter-4 grid grid-cols-1 gap-4 border-t border-white/15 pt-7 text-[15px] font-semibold text-white/95 sm:grid-cols-3 sm:gap-0">
            <div className="flex items-center gap-2.5 sm:pr-5">
              <CheckCircle2 strokeWidth={1.8} className="h-5 w-5 shrink-0 text-[#5EE089]" />
              <span>Accompagnement dédié</span>
            </div>
            <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:px-5">
              <ShieldCheck strokeWidth={1.8} className="h-5 w-5 shrink-0 text-[#7AB4E8]" />
              <span>Technologies modernes</span>
            </div>
            <div className="flex items-center gap-2.5 sm:border-l sm:border-white/10 sm:pl-5">
              <Sparkles strokeWidth={1.8} className="h-5 w-5 shrink-0 text-[#5EE089]" />
              <span>Orientation résultats</span>
            </div>
          </div>
        </div>

        {/* Mosaïque d'images des domaines, très visible.
            Cycle 18 : entrée chorégraphiée — le visuel principal se
            dévoile par le bas pendant que l'image se pose en douceur,
            le visuel formation monte en recouvrement, puis le badge
            Conakry arrive. Titre et boutons restent immédiats. */}
        <div className="relative lg:col-span-6">
          {/* Cadre décalé aux couleurs du logo, derrière le visuel principal */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 h-full w-full rounded-panel border border-primary/40 sm:-right-5 sm:-top-5"
          />
          <figure className="relative">
            <div className="hero-mosaic-main relative aspect-[4/3] overflow-hidden rounded-panel shadow-card ring-1 ring-white/15 sm:aspect-[16/11]">
              <Image
                src="/images/ia-robot-hero.svg"
                alt="Robot humanoïde blanc devant un réseau lumineux bleu, illustration de l'intelligence artificielle"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="hero-mosaic-img object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#07151C]/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 pb-20 sm:p-7 sm:pb-24">
                <span className="inline-flex max-w-full items-center gap-3 rounded-full bg-[#07151C]/90 px-5 py-3 text-base font-extrabold text-white shadow-card ring-1 ring-white/25 backdrop-blur-sm sm:text-lg">
                  <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" />
                  Intelligence artificielle et numérique
                </span>
              </figcaption>
            </div>

            {/* Ancrage local, informations déjà présentes dans le dépôt */}
            <p className="hero-mosaic-badge absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#07151C]/90 px-4 py-2 text-sm font-bold text-white ring-1 ring-white/25 sm:right-5 sm:top-5">
              <MapPin aria-hidden="true" className="h-4 w-4 text-[#5EE089]" />
              {`${COMPANY_INFO.address.city}, ${COMPANY_INFO.address.country}`}
            </p>
          </figure>

          {/* Bas du cadre : formation à gauche, carte réponse à droite.
              Avant le cycle 38, le quart bas-droit restait un grand vide
              sombre sans contenu. */}
          <div className="relative z-10 -mt-12 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-stretch sm:gap-6">
          <figure className="hero-mosaic-card ml-4 w-[62%] shrink-0 sm:ml-8 sm:w-[46%]">
            <div className="relative aspect-[16/10] overflow-hidden rounded-card shadow-card ring-1 ring-white/20">
              <Image
                src="/images/formation-jeunes-laptop.svg"
                alt="Jeune élève africaine concentrée devant un ordinateur en classe lumineuse"
                fill
                sizes="(max-width: 1024px) 58vw, 24vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center gap-3 text-base font-extrabold text-white sm:text-lg">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#7AB4E8]" />
              Formations et accompagnement
            </figcaption>
          </figure>

          <div className="hero-response-card group flex flex-1 flex-col justify-between gap-4 rounded-card bg-white p-6 text-[#07151C] shadow-card ring-1 ring-white/40 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <p className="whitespace-nowrap text-[clamp(2.4rem,3.4vw,3.4rem)] font-extrabold leading-none tracking-tight">
                24–48<span className="text-[#2E7D46]"> h</span>
              </p>
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#5EE089] text-[#0E281C]">
                <span aria-hidden="true" className="hero-response-pulse absolute inset-0 rounded-full bg-[#5EE089]" />
                <Clock aria-hidden="true" strokeWidth={2.2} className="relative h-7 w-7 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              </span>
            </div>
            {/* Cycle 100 : le délai, déjà en très grand au dessus,
                n'est plus répété en phrase dans la même carte. */}
            <p className="text-lg font-extrabold leading-snug">
              Première réponse à votre message ou votre demande de
              devis, les jours ouvrés.
            </p>
            {/* Cycle 85 (animation, directive anti repetition de
                Sory) : ce bouton recopait le Demander un devis du
                meme hero. La carte delai propose maintenant l'appel
                direct, le canal qui manquait a cet ecran. */}
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s/g, "")}`}
              className="hero-cta-primary inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#07151C] px-6 py-3.5 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:bg-[#0E281C] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
            >
              <Phone aria-hidden="true" strokeWidth={2.4} className="h-5 w-5 text-[#5EE089] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
              <span>Appeler le {COMPANY_INFO.phone}</span>
            </a>
          </div>
          </div>

          {/* Cycle 99 : ligne « Illustrations : … » retirée, elle
              répétait les deux légendes de la mosaïque juste au
              dessus. Chaque visuel garde sa propre légende. */}
        </div>
      </div>
    </section>
  );
}
