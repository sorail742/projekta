import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SERVICES_DATA, type ServiceItem } from "@/data/services";

/* Cycle 107 (design, page Services, references de Sory : Active
   Theory, Lusion, Rive, logiques adaptees, aucun design copie).
   Avant, vu en ligne le 31 decembre 2026 : les poles 02 a 05
   etaient quatre compositions identiques sur fond blanc, meme
   liste a coches, meme bouton, seul le cote de l'image changeait.
   Apres : chaque pole devient un grand chapitre teinte vert ou
   bleu en alternance, numero geant en fond qui glisse au survol,
   prestations en cartes blanches pleines, detail en cartes
   blanches aussi, accent propre a chaque chapitre. Etat de repos
   visible, reduced-motion coupe tout, mobile empile image en haut
   puis texte, aucun debordement. */
function PrestationsList({
  items,
  dark = false,
  accentClass = "text-primary",
  cards = false,
}: {
  items: string[];
  dark?: boolean;
  accentClass?: string;
  cards?: boolean;
}) {
  return (
    <ul
      className={`grid text-[17px] font-medium leading-relaxed sm:grid-cols-2 ${
        cards ? "gap-3" : "gap-x-8 gap-y-3"
      } ${dark ? "text-white/85" : "text-ink-muted"}`}
    >
      {items.map((item) => (
        <li
          key={item}
          className={
            cards
              ? "flex items-start gap-2.5 rounded-2xl border border-ink/[0.06] bg-white/90 px-4 py-3.5 font-semibold text-ink shadow-[0_6px_20px_rgba(24,24,24,0.06)] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none"
              : "flex items-start gap-2.5"
          }
        >
          <Check
            aria-hidden="true"
            strokeWidth={2.4}
            className={`mt-1 h-5 w-5 shrink-0 ${accentClass}`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailBlock({
  title,
  items,
  dotClass = "bg-primary",
}: {
  title: string;
  items: string[];
  dotClass?: string;
}) {
  return (
    <section className="rounded-card border border-ink/[0.06] bg-white/90 p-5 shadow-[0_6px_20px_rgba(24,24,24,0.06)]">
      <h3 className="mb-3 text-[17px] font-extrabold text-ink">{title}</h3>
      <ul className="space-y-2.5 text-base font-medium leading-relaxed text-ink/80">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span
              aria-hidden="true"
              className={`mt-2.5 h-2 w-2 shrink-0 rounded-full ${dotClass}`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PoleDetails({
  service,
  dotClass = "bg-primary",
  chevronClass = "bg-[#5EE089] text-[#0E281C]",
}: {
  service: ServiceItem;
  dotClass?: string;
  chevronClass?: string;
}) {
  return (
    <details className="smooth-details group mt-7">
      {/* Cycle 73 (animation, references de Sory : Active Theory, Lusion,
          Rive, logiques adaptees) : le bouton detail pale devient une
          grande pilule pleine encre tres visible, chevron dans un cercle
          vert qui pivote de facon elastique facon Rive a l'ouverture,
          soulevement au survol, etat de repos visible, reduced-motion
          coupe les transitions via les regles globales. */}
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 rounded-full bg-ink py-2 pl-7 pr-2 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:bg-primary-800 active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-4 focus-visible:outline-primary/50 motion-reduce:transition-none">
        <span>{POLE_DETAIL[service.id]}</span>
        <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-open:rotate-180 motion-reduce:transition-none ${chevronClass}`}>
          <ChevronDown className="h-5 w-5" strokeWidth={2.6} />
        </span>
      </summary>
      <div className="grid gap-4 pb-2 pt-4 sm:grid-cols-2">
        <DetailBlock title="Autres prestations" items={service.prestations.slice(4)} dotClass={dotClass} />
        <DetailBlock title="Public concerné" items={service.targetAudience} dotClass={dotClass} />
        <DetailBlock title="Atouts clés" items={service.benefits} dotClass={dotClass} />
        <DetailBlock title="Livrables inclus" items={service.deliverables} dotClass={dotClass} />
      </div>
    </details>
  );
}

/* Illustrations de domaine des pôles 02 à 05 : images déjà présentes dans
   public/, jamais présentées comme des réalisations clientes.
   Cycle 70 (design, références de Sory : Active Theory, Lusion, Rive,
   logiques adaptées) : point focal par image après contrôle en ligne
   du 23 décembre 2026, la tête du pôle 03 était hors cadre, le sujet
   du pôle 02 perdu sous un mur vide, l'arrière de tête du pôle 04
   écrasait la caméra. Visages entiers, sujets centrés. */
const POLE_VISUALS: Record<string, { src: string; alt: string; position: string }> = {
  "graphisme-identite": {
    src: "/images/graphisme-professionnelle.svg",
    alt: "Graphiste africaine à son ordinateur portable dans un espace clair, illustration du domaine",
    position: "object-[center_68%]",
  },
  "portfolio-presence": {
    src: "/images/presence-en-ligne-telephone.svg",
    alt: "Jeune femme africaine souriante avec son téléphone, symbole d'une présence en ligne",
    position: "object-[center_25%]",
  },
  "reseaux-sociaux-comm": {
    src: "/images/creation-video-camera.svg",
    alt: "Cadreur africain derrière une caméra professionnelle en tournage pour créer des contenus vidéo",
    position: "object-[center_30%]",
  },
  "formations-informatique": {
    src: "/images/formation-eleves-portable.svg",
    alt: "Deux jeunes élèves africains souriants devant un ordinateur portable en formation",
    position: "object-[center_18%]",
  },
};

/* Cycle 87 (animation, directive anti repetition de Sory) : chaque
   pole a son propre libelle d'action et de detail, au lieu du meme
   bouton recopie 5 fois et du meme detail recopie 4 fois. */
const POLE_CTA: Record<string, string> = {
  "dev-web-mobile": "Construire mon site ou mon app",
  "graphisme-identite": "Créer mon identité visuelle",
  "portfolio-presence": "Créer mon portfolio",
  "reseaux-sociaux-comm": "Faire grandir mes réseaux",
  "formations-informatique": "Choisir ma formation",
};

const POLE_DETAIL: Record<string, string> = {
  "graphisme-identite": "Tout le détail : identité visuelle",
  "portfolio-presence": "Tout le détail : portfolio et présence",
  "reseaux-sociaux-comm": "Tout le détail : réseaux sociaux",
  "formations-informatique": "Tout le détail : formations",
};

/* Guide par besoin propre a la page Services : la question du visiteur
   mene au bon pole, sans recopier les titres detailles en dessous. */
const BESOINS = [
  {
    question: "Un site ou une application à construire ?",
    href: "#dev-web-mobile",
    cardClass: "bg-primary-800",
  },
  {
    question: "Une image de marque à créer ?",
    href: "#graphisme-identite",
    cardClass: "bg-secondary-800",
  },
  {
    question: "Un portfolio qui vous représente ?",
    href: "#portfolio-presence",
    cardClass: "bg-ink",
  },
  {
    question: "Des réseaux sociaux à faire vivre ?",
    href: "#reseaux-sociaux-comm",
    cardClass: "bg-primary-800",
  },
  {
    question: "Des compétences à acquérir ?",
    href: "#formations-informatique",
    cardClass: "bg-secondary-800",
  },
];

export default function ServicesPage() {
  const [featured, ...poles] = SERVICES_DATA;

  return (
    <div className="pb-14 pt-28 md:pb-16 md:pt-32">
      {/* En-tête éditorial : filet vert, grand titre d'une pièce, sommaire numéroté */}
      <header className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
        <span aria-hidden="true" className="relative inline-flex h-5 w-5 shrink-0"><span className="absolute inset-0 rounded-full bg-primary/35 motion-safe:animate-ping" /><span className="relative h-5 w-5 rounded-full bg-gradient-to-br from-[#5EE089] via-primary to-secondary shadow-[0_6px_18px_rgba(79,167,100,0.55)] ring-4 ring-primary/15" /></span>
        <p className="mt-6 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
          Catalogue des prestations
        </p>
        <h1 className="mt-4 max-w-5xl text-[clamp(2.9rem,5vw,4.8rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
          <span className="hero-line-mask"><span className="hero-line hero-line-1">5 pôles d&apos;expertise</span></span>
          <span className="hero-line-mask"><span className="hero-line hero-line-2">pour tous vos défis</span></span>
          <span className="hero-line-mask"><span className="hero-line hero-line-3">numériques.</span></span>
        </h1>
        <p className="mt-6 text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
          De l&apos;ingénierie web à la création visuelle en passant par le
          community management et la formation, découvrez nos solutions
          d&apos;accompagnement complètes et sur mesure.
        </p>
        </div>
        <figure className="group relative aspect-[4/3] overflow-hidden rounded-panel shadow-card lg:col-span-5 lg:aspect-[4/5]">
          <Image
            src="/images/atelier-professionnelles.svg"
            alt="Atelier numérique : des professionnelles africaines travaillent sur leurs ordinateurs"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-[58%_center] transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <figcaption className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-full bg-ink/85 px-5 py-3 text-base font-bold text-white shadow-card backdrop-blur-sm sm:right-auto sm:bottom-7 sm:left-7 sm:px-6 sm:text-lg">
            <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" />
            Cinq expertises, un seul partenaire
          </figcaption>
        </figure>
        </div>

        {/* Cycle 87 (animation, directive anti repetition de Sory) :
            l'acces rapide recopiait les 5 titres et numeros des poles
            detailles juste en dessous (controle en ligne du
            30 decembre 2026). Il devient le guide par besoin propre a
            Services : 5 questions du visiteur en tuiles pleines aux
            couleurs de la marque, cascade elastique facon Rive,
            fleche qui avance au survol, etat de repos visible,
            reduced-motion coupe tout. */}
        <nav aria-label="Trouver le pôle selon votre besoin" className="mt-12">
          <p className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-tight tracking-[-0.02em] text-ink">
            Votre besoin, le bon pôle
          </p>
          <ul className="pole-pop-list mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BESOINS.map(({ question, href, cardClass }) => (
              <li key={href} className="h-full">
                <a
                  href={href}
                  className={`group flex h-full min-h-28 flex-col justify-between gap-4 rounded-panel p-5 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 active:scale-[0.98] motion-reduce:transition-none ${cardClass}`}
                >
                  <span className="text-[19px] font-extrabold leading-snug">
                    {question}
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    strokeWidth={2.6}
                    className="h-6 w-6 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-2 motion-reduce:transition-none"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Pôle vedette : grand panneau sombre, grande image dominante */}
      <section
        aria-label="Nos pôles de services"
        className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:mt-16 lg:px-8"
      >
        <ScrollReveal>
          <article
            id={featured.id}
            className="group grid scroll-mt-32 overflow-hidden rounded-panel bg-ink text-white shadow-card lg:grid-cols-12"
          >
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
              <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.14em] text-primary">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
                Pôle {featured.number}
              </p>
              <h2 className="mt-5 text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-white">
                {featured.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg font-medium leading-relaxed text-white/85">
                {featured.fullDescription}
              </p>
              <div className="mt-7">
                <PrestationsList items={featured.prestations} dark />
              </div>
              <div className="mt-9">
                <Link
                  href={`/devis?service=${featured.id}`}
                  aria-label={`Demander un accompagnement pour ${featured.title}`}
                  className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-3 max-w-full text-center rounded-full bg-primary px-6 sm:px-9 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.4)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-600 active:translate-y-0 active:scale-[0.97]"
                >
                  <span>{POLE_CTA[featured.id]}</span>
                  <ArrowRight aria-hidden="true" strokeWidth={2.4} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </div>
            <figure className="relative min-h-[300px] overflow-hidden sm:min-h-[380px] lg:col-span-6 lg:min-h-[560px]">
              <Image
                src="/dev_web_et_mobile.webp"
                alt="Développeur travaillant sur un ordinateur portable et un grand écran, avec une tablette et un téléphone posés sur le bureau"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent"
              />
              <figcaption className="absolute bottom-5 left-6 flex items-center gap-3 text-base font-bold text-white">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                Développement web et mobile : illustration du domaine
              </figcaption>
            </figure>
          </article>
        </ScrollReveal>

        {/* Pôles 02 à 05 : compositions éditoriales alternées, grande image
            dominante d'un côté, contenu de l'autre, comme le pôle vedette. */}
        <div className="mt-10 space-y-10">
          {poles.map((service, index) => {
            const visual = POLE_VISUALS[service.id];
            const imageFirst = index % 2 === 0;
            const blue = index % 2 === 1;
            return (
              <ScrollReveal key={service.id}>
                <article
                  id={service.id}
                  className={`group relative grid scroll-mt-32 items-start gap-8 overflow-hidden rounded-panel border-2 p-5 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10 ${
                    blue
                      ? "border-secondary/25 bg-gradient-to-br from-secondary-100/80 via-white to-secondary-50"
                      : "border-primary/25 bg-gradient-to-br from-primary-100/80 via-white to-primary-50"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-8 right-2 select-none text-[9rem] font-extrabold leading-none tracking-[-0.04em] transition-transform duration-700 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-3 motion-reduce:transition-none sm:text-[12rem] lg:-top-12 ${
                      blue ? "text-secondary/[0.13]" : "text-primary/[0.15]"
                    }`}
                  >
                    {service.number}
                  </span>
                  <figure
                    className={`relative z-10 aspect-[4/3] overflow-hidden rounded-panel shadow-card lg:sticky lg:top-32 lg:col-span-5 lg:aspect-auto lg:h-[540px] ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={`object-cover ${visual.position} transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-6 top-5 text-7xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] lg:text-8xl"
                    >
                      {service.number}
                    </span>
                    <figcaption className="absolute bottom-5 left-6 right-6 flex items-center gap-3 text-base font-bold text-white">
                      <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                      <span>
                        {service.title} : illustration du domaine
                      </span>
                    </figcaption>
                  </figure>
                  <div
                    className={`relative z-10 lg:col-span-7 lg:pt-2 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <p
                      className={`flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.14em] ${
                        blue ? "text-secondary-700" : "text-primary-700"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2.5 w-2.5 rounded-full ${
                          blue ? "bg-secondary" : "bg-primary"
                        }`}
                      />
                      Pôle {service.number}
                    </p>
                    <h2 className="mt-5 max-w-2xl text-[clamp(2.2rem,4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink">
                      {service.title}
                    </h2>
                    <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-ink/80">
                      {service.fullDescription}
                    </p>
                    <div className="mt-7">
                      <PrestationsList
                        items={service.prestations.slice(0, 4)}
                        cards
                        accentClass={blue ? "text-secondary" : "text-primary"}
                      />
                    </div>
                    <PoleDetails
                      service={service}
                      dotClass={blue ? "bg-secondary" : "bg-primary"}
                      chevronClass={
                        blue
                          ? "bg-[#A0C4E6] text-[#132336]"
                          : "bg-[#5EE089] text-[#0E281C]"
                      }
                    />
                    <Link
                      href={`/devis?service=${service.id}`}
                      aria-label={`Demander un accompagnement pour ${service.title}`}
                      className="cta-fill cta-fill-ink group/link mt-9 inline-flex min-h-14 items-center justify-center gap-3 max-w-full text-center rounded-full border-2 border-ink bg-white px-6 sm:px-9 py-4 text-base font-extrabold text-ink shadow-card transition-[transform,color] duration-300 hover:-translate-y-0.5 hover:text-white active:scale-[0.97]"
                    >
                      <span>{POLE_CTA[service.id]}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="h-5 w-5 transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      <section data-hide-floating-actions className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:mt-14 lg:px-8">
        {/* Cycle 73 (animation, references de Sory : Active Theory, Lusion,
            Rive, logiques adaptees) : le bloc final sombre etait vide au
            centre et sous le bouton (controle en ligne du 23 decembre
            2026). Il se remplit avec les 3 etapes reelles du devis deja
            dans le depot, cartes translucides egales qui pop en cascade
            elastique facon Rive (pole-pop-list), bouton principal plein
            tres contraste et secondaire blanc plein, etat de repos
            visible, reduced-motion coupe tout. */}
        <div className="grid gap-10 rounded-panel bg-ink p-8 text-white shadow-card sm:p-12 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="text-base font-extrabold uppercase tracking-[0.18em] text-[#5EE089]">
              Votre projet sur mesure
            </span>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-tight text-white">
              Une idée à modéliser ou un défi spécifique ?
            </h2>
            <p className="mt-4 max-w-xl text-[17px] font-medium leading-relaxed text-white/85">
              Consultez nos experts pour une séance de cadrage sans engagement et obtenez un devis précis adapté à votre feuille de route.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/devis"
                className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#5EE089] px-9 py-4 text-base font-extrabold text-[#0E281C] shadow-[0_12px_36px_rgba(94,224,137,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50"
              >
                <span>Demander un devis</span>
                <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <Link
                href="/realisations"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-white px-9 py-4 text-base font-extrabold text-ink shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-primary-100 active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/50"
              >
                <span>Voir nos réalisations</span>
                <ArrowUpRight aria-hidden="true" strokeWidth={2.4} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </div>
          <ol className="pole-pop-list grid content-center gap-3.5">
            {[
              ["01", "Vous décrivez votre besoin", "En quelques minutes, sur la page devis."],
              ["02", "Nous étudions votre projet", "Analyse de votre besoin et proposition adaptée, en toute confidentialité."],
              ["03", "Vous recevez votre devis", "Devis personnalisé, gratuit et sans engagement."],
            ].map(([num, titre, texte]) => (
              <li key={num} className="group/etape flex items-start gap-4 rounded-2xl border border-white/12 bg-white/[0.06] px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none">
                <span aria-hidden="true" className="text-3xl font-extrabold leading-none tracking-[-0.02em] text-[#5EE089] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/etape:scale-110 motion-reduce:transition-none">
                  {num}
                </span>
                <span>
                  <span className="block text-base font-extrabold leading-snug text-white">{titre}</span>
                  <span className="mt-1 block text-[15px] font-semibold leading-snug text-white/80">{texte}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
