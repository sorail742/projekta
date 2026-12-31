import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  Code2,
  GraduationCap,
  Palette,
  Share2,
  Sparkles,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

interface ServicePoleCardProps {
  service: ServiceItem;
  detailed?: boolean;
}

function getServiceIcon(name: string) {
  const className = "h-7 w-7";
  switch (name) {
    case "Code2":
      return <Code2 aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "Palette":
      return <Palette aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "Briefcase":
      return <Briefcase aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "Share2":
      return <Share2 aria-hidden="true" className={className} strokeWidth={1.8} />;
    case "GraduationCap":
      return <GraduationCap aria-hidden="true" className={className} strokeWidth={1.8} />;
    default:
      return <Sparkles aria-hidden="true" className={className} strokeWidth={1.8} />;
  }
}

function ItemList({ items }: { items: string[] }) {
  return (
    <ul className="pole-pop-list space-y-3.5 text-[17px] font-semibold leading-relaxed text-ink">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* Cycle 91 (animation, accueil sans répétition, directive de Sory
   du 23 décembre, références Active Theory, Lusion, Rive adaptées).
   Avant, vu en ligne le 30 décembre 2026 : les cartes des pôles
   02 à 05 répétaient les mêmes surtitres « Prestations clés » et
   « Atouts clés » huit fois, listes petites et pâles, vide blanc
   sous les atouts, et le même bouton « En savoir plus » sur les
   cinq cartes. Après : surtitres répétés retirés, prestations en
   grandes lignes pleines qui pop en cascade élastique façon Rive
   (pole-pop-list), écritures agrandies partout pour remplir la
   carte, chaque pôle reçoit son propre libellé de bouton qui dit
   sa destination. État de repos visible, reduced-motion coupe
   tout, marges gauche droite inchangées, rien inventé. */
const POLE_ACTION_LABELS: Record<string, string> = {
  "dev-web-mobile": "Voir nos sites et applications",
  "graphisme-identite": "Voir notre création graphique",
  "portfolio-presence": "Voir nos portfolios",
  "reseaux-sociaux-comm": "Voir nos réseaux sociaux",
  "formations-informatique": "Voir nos formations",
};


/* Cycle 64 (design, références de Sory : Active Theory, Lusion,
   Rive — logiques adaptées, aucun design copié) : les cartes des
   pôles 02 à 05 de l'accueil se remplissent. Avant (vu en ligne le
   23 décembre 2026) : environ 150 px de blanc vide dans la carte
   Pôle 02, alignée sur la grande carte Pôle 01, entre la dernière
   prestation et le bouton. Après : les 2 premiers atouts clés réels
   du dépôt en cartes teintées à coche verte, qui pop en cascade
   élastique façon Rive (pole-benefits du cycle 61), écritures
   pleines, bouton toujours ancré en bas. État de repos visible,
   reduced-motion coupe tout, rien d'inventé.
   Cycle 50 (design, références de Sory : Active Theory, Lusion, Rive —
   logiques adaptées, aucun design copié) : les pôles 02 à 05 de
   l'accueil deviennent des cartes éditoriales illustrées. Avant :
   aucune image, titre de 22 px écrasé par le numéro de 60 px, bouton
   contour fin façon champ de formulaire (constat du site en ligne le
   23 décembre 2026). Après : grande image dominante en tête de carte
   qui se dévoile et zoome au survol, pastille « Pôle 02 » sombre,
   légende honnête « Illustration du domaine », titre de 28 px très
   gras, écritures de 16-17 px et bouton noir plein de 56 px qui se
   remplit de vert vif au survol, flèche élastique façon Rive.
   Images déjà hébergées dans public/ (photos libres CC0 des cycles
   25 et images du dépôt), jamais présentées comme des réalisations.
   État de repos visible, reduced-motion coupe les mouvements. */
/* Cycle 70 : point focal par image, les visages restent entiers dans
   le cadre 16/10 (la photo portrait des réseaux sociaux montrait le
   torse, celle des formations rognait le sommet des têtes). */
/* Cycle 94 : légende propre à chaque pôle, plus jamais la même
   phrase répétée sur les cinq cartes. */
const POLE_VISUALS: Record<
  string,
  { src: string; alt: string; position: string; caption: string }
> = {
  "dev-web-mobile": {
    src: "/images/code-ecran-sombre.svg",
    alt: "Mains d'un développeur africain écrivant du code sur un ordinateur portable",
    position: "object-center",
    caption: "Le code en cours d'écriture",
  },
  "graphisme-identite": {
    src: "/images/espace-travail-design.svg",
    alt: "Espace de travail soigné avec un grand écran, une tablette graphique, une lampe et une plante sur un bureau en bois",
    position: "object-center",
    caption: "Un espace de travail de designer",
  },
  "portfolio-presence": {
    src: "/images/design-site-ecran.svg",
            alt: "Maquettes de pages web affichées sur un grand écran de bureau",
    position: "object-[center_35%]",
    caption: "Des maquettes de pages web",
  },
  "reseaux-sociaux-comm": {
    src: "/images/reseaux-sociaux-mobile.svg",
            alt: "Jeune professionnel africain souriant avec son téléphone, illustration des réseaux sociaux",
    position: "object-[center_40%]",
    caption: "Le mobile au cœur de la communication",
  },
  "formations-informatique": {
    src: "/images/formation-apprentissage.svg",
            alt: "Jeunes apprenants concentrés devant un ordinateur, en train d'apprendre l'informatique ensemble",
    position: "object-[center_15%]",
    caption: "Apprendre l'informatique ensemble",
  },
};

export function ServicePoleCard({
  service,
  detailed = false,
}: ServicePoleCardProps) {
  const visual = POLE_VISUALS[service.id];
  const visiblePrestations = service.prestations.slice(0, detailed ? 4 : 3);
  const remainingPrestations = service.prestations.slice(detailed ? 4 : 3);

  return (
    <article
      id={detailed ? service.id : undefined}
      className="group relative flex h-full flex-col overflow-hidden scroll-mt-32 rounded-card border border-ink/10 bg-white shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 focus-within:-translate-y-2"
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-secondary transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
      />
      {visual && (
        <figure className="relative aspect-[16/10] shrink-0 overflow-hidden">
          <Image
            src={visual.src}
            alt={visual.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover ${visual.position} transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.06]`}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent"
          />
          <span className="absolute left-5 top-5 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-ink/90 px-4 text-base font-extrabold text-white shadow-card backdrop-blur-sm">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#5EE089]" />
            Pôle {service.number}
          </span>
          <span className="caption-pop absolute bottom-5 left-5 inline-flex max-w-[calc(100%-2.5rem)] items-center gap-2.5 rounded-3xl bg-[#07151C]/92 px-4 py-2.5 text-[15px] font-extrabold leading-snug text-white shadow-card ring-1 ring-white/25 backdrop-blur-sm sm:rounded-full sm:text-base">
            <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5EE089] text-[#0E281C] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 [&>svg]:h-5 [&>svg]:w-5">
              {getServiceIcon(service.iconName)}
            </span>
            {visual.caption}
          </span>
        </figure>
      )}

      <div className="flex flex-1 flex-col p-7 sm:p-8">
      <h2 className="text-[2rem] font-extrabold leading-[1.12] tracking-tight text-ink">
        {service.title}
      </h2>
      <p className="mt-4 text-[17px] font-medium leading-relaxed text-ink/80 sm:text-lg">
        {detailed ? service.fullDescription : service.shortDescription}
      </p>

      <div className="mt-6 border-t-2 border-ink/10 pt-5">
        <ItemList items={visiblePrestations} />
      </div>

      {!detailed && (
        <div className="mt-6">
          <ul className="pole-benefits grid gap-3">
            {service.benefits.slice(0, 2).map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-primary-50 px-5 py-4 text-base font-semibold leading-relaxed text-ink transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-white"
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {detailed && (
        <details className="smooth-details group mt-4 border-t border-ink/[0.06] pt-4">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 text-base font-bold text-ink focus-visible:outline">
            <span>Tout le détail du pôle</span>
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="space-y-5 pb-2 pt-3">
            {remainingPrestations.length > 0 && (
              <section>
                <h3 className="mb-2 text-base font-bold text-ink">
                  Autres prestations
                </h3>
                <ItemList items={remainingPrestations} />
              </section>
            )}
            <section>
              <h3 className="mb-2 text-base font-bold text-ink">
                Public concerné
              </h3>
              <ItemList items={service.targetAudience} />
            </section>
            <section>
              <h3 className="mb-2 text-base font-bold text-ink">Atouts clés</h3>
              <ItemList items={service.benefits} />
            </section>
            <section>
              <h3 className="mb-2 text-base font-bold text-ink">
                Livrables inclus
              </h3>
              <ItemList items={service.deliverables} />
            </section>
          </div>
        </details>
      )}

      <div className="mt-auto pt-6">
        <Link
          href={
            detailed
              ? `/devis?service=${service.id}`
              : `/services#${service.id}`
          }
          aria-label={
            detailed
              ? `Demander un accompagnement pour ${service.title}`
              : `En savoir plus sur notre offre ${service.title}`
          }
          className="cta-fill cta-fill-green group/link flex min-h-14 w-full items-center justify-between gap-3 rounded-full bg-ink px-6 text-[17px] font-extrabold text-white shadow-card transition-[transform,color] duration-300 hover:-translate-y-0.5 hover:text-[#0E281C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40"
        >
          <span>{detailed ? "Demander un accompagnement" : (POLE_ACTION_LABELS[service.id] ?? "En savoir plus")}</span>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5EE089] text-[#0E281C] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:translate-x-1.5 group-hover/link:scale-110"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
          </span>
        </Link>
      </div>
      </div>
    </article>
  );
}
