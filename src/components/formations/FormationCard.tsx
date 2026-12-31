import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import type { FormationItem } from "@/data/formations";

interface FormationCardProps {
  formation: FormationItem;
  index: number;
}

/* Cycle 42 (animation, références de Sory : Active Theory, Lusion,
   Rive — logiques adaptées, aucun design copié). Avant : cartes
   catalogue 100 % texte, écritures 12-14 px, bouton 48 px en petites
   capitales, aucune image. Après : grande image du domaine qui zoome
   doucement au survol, numéro plein géant, titres 28-32 px très gras,
   durée/format en gros, accordéons 56 px, bouton vert plein 56 px
   avec flèche élastique façon Rive. Images déjà hébergées dans le
   dépôt, illustrations honnêtes du domaine — jamais présentées comme
   une session PROJEKTA. */
/* Cycle 94 : légende propre à chaque parcours, plus jamais la même
   phrase répétée sur les quatre cartes. */
const FORMATION_IMAGES: Record<
  string,
  { src: string; alt: string; caption: string }
> = {
  "initiation-programmation": {
    src: "/images/apprendre-code-laptop.svg",
    alt: "Illustration : apprendre à coder sur un ordinateur portable, pas à pas",
    caption: "Illustration : premiers pas en code",
  },
  "dev-web-fondations": {
    src: "/images/dev-mobile-android.svg",
    alt: "Illustration : développement mobile, code sur ordinateur et téléphone à côté",
    caption: "Illustration : coder pour le mobile",
  },
  "web-moderne-react-next": {
    src: "/images/code-ruby-ecran.svg",
    alt: "Illustration : code d'une application web moderne en gros plan à l'écran",
    caption: "Illustration : application web moderne",
  },
  "outils-numeriques-bureautique": {
    src: "/images/bureau-productivite.svg",
    alt: "Illustration : bureau organisé avec ordinateur, dossier et outils de productivité",
    caption: "Illustration : bureau bien organisé",
  },
};

export function FormationCard({ formation, index }: FormationCardProps) {
  const image = FORMATION_IMAGES[formation.id];
  const number = String(index + 1).padStart(2, "0");
  /* Cycle 106 (animation, references de Sory : Active Theory,
     Lusion, Rive, logiques adaptees, aucun design copie). Avant,
     vu en ligne le 31 decembre 2026 : les quatre cartes du
     catalogue etaient identiques, image toujours a gauche, meme
     zoom sage partout. Apres : zigzag editorial, une carte sur
     deux inverse image et texte sur bureau, accent vert puis
     bleu en alternance, numero geant en fond qui glisse au
     survol, image qui se redresse en elasticite facon Rive dans
     le sens de sa carte. Mobile inchange dans l'ordre, image en
     haut, etat de repos visible, reduced-motion coupe tout. */
  const reversed = index % 2 === 1;

  return (
    <article
      id={formation.id}
      className="group relative scroll-mt-32 overflow-hidden rounded-panel border-2 border-ink/[0.08] bg-white shadow-soft transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-ink/20 hover:shadow-card motion-reduce:transition-none"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 z-10 h-1.5 ${
          reversed ? "bg-secondary" : "bg-primary"
        }`}
      />
      <div
        className={`grid ${
          reversed
            ? "lg:grid-cols-[1fr_minmax(300px,380px)]"
            : "lg:grid-cols-[minmax(300px,380px)_1fr]"
        }`}
      >
        {image && (
          <figure
            className={`relative min-h-64 overflow-hidden lg:min-h-full ${
              reversed ? "lg:order-2" : ""
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className={`object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                reversed
                  ? "group-hover:-rotate-1 group-hover:scale-[1.07]"
                  : "group-hover:rotate-1 group-hover:scale-[1.07]"
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute left-5 top-5 rounded-full px-4 py-2 text-2xl font-extrabold tracking-tight text-white shadow-card backdrop-blur-sm transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                reversed
                  ? "bg-secondary/90 group-hover:-rotate-6 group-hover:scale-110"
                  : "bg-primary/90 group-hover:rotate-6 group-hover:scale-110"
              }`}
            >
              {number}
            </span>
            <figcaption className="caption-pop absolute bottom-5 left-5 max-w-[calc(100%-2.5rem)] rounded-3xl bg-ink/85 px-4 py-2 text-sm font-bold leading-snug text-white backdrop-blur-sm transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 motion-reduce:transition-none sm:rounded-full">
              {image.caption}
            </figcaption>
          </figure>
        )}

        <div
          className={`relative overflow-hidden p-6 sm:p-9 ${
            reversed ? "lg:order-1" : ""
          }`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-8 select-none text-[9rem] font-extrabold leading-none tracking-tight transition-transform duration-700 ease-out motion-reduce:transition-none ${
              reversed
                ? "-left-3 text-secondary/[0.07] group-hover:translate-x-3"
                : "-right-3 text-primary/[0.07] group-hover:-translate-x-3"
            }`}
          >
            {number}
          </span>
          <div className="relative">
          <header>
            <div className="flex flex-wrap gap-2.5">
              <Badge variant="primary">{formation.level}</Badge>
              <Badge variant="accent">{formation.badge}</Badge>
            </div>
            <h2 className="mt-5 text-[clamp(1.7rem,2.6vw,2.1rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-ink">
              {formation.title}
            </h2>
            <p className="mt-3 max-w-3xl text-[17px] leading-[1.65] text-ink/75 sm:text-lg">
              {formation.shortDescription}
            </p>
          </header>

          <dl className="mt-6 grid gap-4 border-y-2 border-ink/[0.08] py-5 sm:grid-cols-2">
            <div className="flex items-center gap-3.5">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none ${
                  reversed ? "bg-secondary" : "bg-primary"
                }`}
              >
                <Clock aria-hidden="true" className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <div>
                <dt className="text-sm font-extrabold uppercase tracking-wide text-ink/60">
                  Durée
                </dt>
                <dd className="text-[17px] font-extrabold text-ink">
                  {formation.duration}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-6 group-hover:scale-110 motion-reduce:transition-none ${
                  reversed ? "bg-primary" : "bg-secondary"
                }`}
              >
                <MapPin aria-hidden="true" className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <div>
                <dt className="text-sm font-extrabold uppercase tracking-wide text-ink/60">
                  Format
                </dt>
                <dd className="text-[17px] font-extrabold text-ink">
                  {formation.format}
                </dd>
              </div>
            </div>
          </dl>

          <details className="smooth-details group/details border-b-2 border-ink/[0.08]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-extrabold text-ink focus-visible:outline sm:text-[17px]">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 group-hover/details:scale-110">
                  <BookOpen aria-hidden="true" className="h-5 w-5" strokeWidth={2.5} />
                </span>
                Programme et objectifs
              </span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={3}
                className="h-6 w-6 shrink-0 text-primary transition-transform duration-300 group-open/details:rotate-180"
              />
            </summary>
            <div className="space-y-6 pb-6 pt-2">
              <section>
                <h3 className="mb-3 text-lg font-extrabold text-ink">
                  Objectifs pédagogiques
                </h3>
                <ul className="grid gap-2.5 text-base leading-relaxed text-ink/75 sm:grid-cols-2">
                  {formation.learningGoals.map((goal) => (
                    <li key={goal} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="mb-3 text-lg font-extrabold text-ink">
                  Programme indicatif
                </h3>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {formation.curriculum.map((item) => (
                    <div
                      key={item.module}
                      className="rounded-card border-2 border-ink/[0.07] bg-surface-muted p-5 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40"
                    >
                      <h4 className="text-base font-extrabold leading-snug text-ink">
                        {item.module}
                      </h4>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-card border-2 border-primary/30 bg-primary-50/70 p-5">
                <h3 className="text-lg font-extrabold text-ink">
                  Projet pratique de fin de cursus
                </h3>
                <p className="mt-1.5 text-base leading-relaxed text-ink/75">
                  {formation.finalProject}
                </p>
              </section>
            </div>
          </details>

          <details className="smooth-details group/details border-b-2 border-ink/[0.08]">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-extrabold text-ink focus-visible:outline sm:text-[17px]">
              <span>Public, prérequis et détails</span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={3}
                className="h-6 w-6 shrink-0 text-primary transition-transform duration-300 group-open/details:rotate-180"
              />
            </summary>
            <div className="space-y-5 pb-6 pt-2">
              <p className="text-base leading-[1.7] text-ink/75">
                {formation.longDescription}
              </p>
              <section>
                <h3 className="mb-2.5 text-lg font-extrabold text-ink">
                  Public concerné
                </h3>
                <ul className="space-y-2.5 text-base leading-relaxed text-ink/75">
                  {formation.targetAudience.map((target) => (
                    <li key={target} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                      <span>{target}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h3 className="mb-1.5 text-lg font-extrabold text-ink">
                  Prérequis
                </h3>
                <p className="text-base leading-[1.7] text-ink/75">
                  {formation.prerequisites}
                </p>
              </section>
            </div>
          </details>

          <Link
            href={`/contact?subject=${encodeURIComponent(
              `Renseignements sur la formation : ${formation.title}`
            )}`}
            className="hero-cta-primary group/cta mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-primary px-9 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-600 active:translate-y-0 active:scale-[0.97] sm:w-auto"
          >
            <span>Demander des informations</span>
            <ArrowRight
              aria-hidden="true"
              strokeWidth={2.5}
              className="h-5 w-5 transition-transform duration-300 group-hover/cta:translate-x-1.5"
            />
          </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
