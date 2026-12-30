import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import {
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/common/ScrollReveal";
import { FormationCard } from "@/components/formations/FormationCard";
import { FORMATIONS_DATA, NEXT_FORMATION_SESSION } from "@/data/formations";

const LEARNING_PILLARS = [
  {
    title: "Axé sur la pratique",
    description:
      "Moins de théorie abstraite, plus de code et de mini projets concrets dès la première séance.",
    icon: Target,
    cardClass: "bg-primary-800",
    iconClass: "text-primary-800",
  },
  {
    title: "Petits effectifs",
    description:
      "Des groupes réduits pour permettre un suivi personnalisé et répondre à toutes vos questions.",
    icon: Users,
    cardClass: "bg-secondary-800",
    iconClass: "text-secondary-800",
  },
  {
    title: "Projet Portfolio inclus",
    description:
      "Chaque apprenant repart avec un livrable tangible qu'il peut valoriser sur son CV ou profil LinkedIn.",
    icon: Sparkles,
    cardClass: "bg-ink",
    iconClass: "text-ink",
  },
];

export default function FormationsPage() {
  const hasNextSession = Boolean(
    NEXT_FORMATION_SESSION.date ||
      NEXT_FORMATION_SESSION.place ||
      NEXT_FORMATION_SESSION.price
  );

  return (
    <div className="pb-14 pt-28 md:pb-16 md:pt-32">
      {/* Cycle 25 (design, demande de Sory du 22 décembre au soir :
          télécharger de bonnes images et les inclure). Avant : page
          100 % texte, grand vide à droite du titre, aucune image.
          Après : en-tête éditorial scindé, titre très grand et gras,
          boutons grands et visibles, grande photo téléchargée libre
          de droits (CC0, voir légende) qui se dévoile en douceur. */}
      <header className="mx-auto mb-10 grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:mb-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <ScrollReveal>
          <Badge variant="primary" className="mb-5">
            Pôle Formation & Mentoring
          </Badge>
          <h1 className="text-[clamp(2.9rem,5vw,4.6rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-ink">
            <span className="hero-line-mask">
              <span className="hero-line hero-line-1">Apprenez le numérique</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line-2">par la pratique</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line hero-line-3">et le projet.</span>
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-[1.7] text-ink-muted sm:text-xl">
            PROJEKTA propose des initiations et formations adaptées aux débutants, étudiants et professionnels souhaitant acquérir des compétences concrètes en informatique et développement web.
          </p>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="#catalogue"
              className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-9 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-600 hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97]"
            >
              <span>Voir les formations</span>
              <ArrowRight
                strokeWidth={2.5}
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5"
              />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-ink px-9 py-4 text-base font-extrabold text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-primary active:translate-y-0 active:scale-[0.97]"
            >
              <span>Contacter l&apos;équipe</span>
            </Link>
          </div>
          {/* Cycle 74 (design, references de Sory : Active Theory,
              Lusion, Rive, logiques adaptees) : le hero Formations
              laissait un grand vide sous les boutons face a la grande
              image (controle en ligne du 23 decembre 2026). Trois
              informations reelles du depot en cartes egales ferment
              la colonne, gros chiffres et ecritures pleines, cascade
              elastique facon Rive (pole-pop-list), etat de repos
              visible, reduced-motion coupe tout. */}
          <ul className="pole-pop-list mt-9 grid grid-cols-3 gap-3">
            {[
              ["4", "parcours au catalogue"],
              ["Conakry", "présentiel et en ligne"],
              ["1 projet", "portfolio à la clé"],
            ].map(([chiffre, libelle]) => (
              <li
                key={libelle}
                className="rounded-2xl border-2 border-ink/[0.07] bg-surface-muted px-4 py-4 shadow-soft transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:border-primary/40 hover:bg-white hover:shadow-card motion-reduce:transition-none"
              >
                <span className="block text-2xl font-extrabold leading-none tracking-tight text-ink sm:text-3xl">
                  {chiffre}
                </span>
                <span className="mt-2 block text-sm font-bold leading-snug text-ink/70">
                  {libelle}
                </span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
        <ScrollReveal>
          <figure>
            <div className="photo-reveal relative aspect-[4/3] overflow-hidden rounded-panel border border-ink/[0.08] shadow-card">
              <Image
                src="/images/formation-salle-informatique.svg"
                alt="Jeune femme concentrée devant un ordinateur dans une salle de formation informatique"
                fill
                priority
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-[15px] font-medium leading-relaxed text-ink/75 sm:text-base">
              <span className="font-extrabold text-ink">
                Apprendre en pratiquant, ensemble.
              </span>{" "}
              Illustration libre de droits de l&apos;apprentissage de
              l&apos;informatique en Afrique de l&apos;Ouest, pas une photo
              d&apos;une session PROJEKTA.
            </figcaption>
          </figure>
        </ScrollReveal>
      </header>

      {/* Cycle 86 (design, directive anti repetition de Sory) : les
          3 piliers etaient des cartes pales sans titre de section
          (controle en ligne du 30 decembre 2026). Ils deviennent une
          section titree en 3 cartes pleines aux couleurs de la
          marque, chacune sa couleur, ecritures blanches grandes,
          soulevement elastique facon Rive, etat de repos visible,
          reduced-motion coupe tout. */}
      <section
        aria-label="Notre façon d'enseigner"
        className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <h2 className="text-[clamp(2.6rem,5vw,4.4rem)] font-extrabold leading-[1.0] tracking-[-0.02em] text-ink">
            Notre façon d&apos;enseigner
          </h2>
        </ScrollReveal>
        <StaggerGrid className="mt-8 grid gap-4 md:grid-cols-3">
          {LEARNING_PILLARS.map(
            ({ title, description, icon: Icon, cardClass, iconClass }) => (
              <StaggerCard key={title} className="h-full">
                <article
                  aria-label={title}
                  className={`group flex h-full flex-col items-start gap-5 rounded-panel p-7 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 motion-reduce:transition-none sm:p-8 ${cardClass}`}
                >
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none ${iconClass}`}
                  >
                    <Icon aria-hidden="true" strokeWidth={2.5} className="h-7 w-7" />
                  </span>
                  <div>
                    <h3 className="text-[26px] font-extrabold leading-tight">
                      {title}
                    </h3>
                    <p className="mt-3 text-[17px] font-medium leading-[1.65] text-white/90">
                      {description}
                    </p>
                  </div>
                </article>
              </StaggerCard>
            )
          )}
        </StaggerGrid>
      </section>

      <section
        id="catalogue"
        aria-label="Catalogue des formations"
        className="mx-auto grid max-w-7xl scroll-mt-32 gap-6 px-4 sm:px-6 lg:px-8"
      >
        <ScrollReveal>
          <div className="mb-2 mt-6 grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
            <h2 className="text-[clamp(2.6rem,5vw,4.4rem)] font-extrabold leading-[1.0] tracking-[-0.02em] text-ink lg:col-span-7">
              Quatre parcours,
              <br />
              un projet à la clé.
            </h2>
            <div className="lg:col-span-5 lg:pb-2">
              {/* Cycle 86 (design, directive anti repetition de Sory) :
                  cette introduction recopiait mot pour mot la carte
                  "Axé sur la pratique" juste au dessus. Elle devient le
                  guide propre au catalogue : choisir selon son niveau,
                  niveaux reels des 4 parcours du depot. */}
              <p className="text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
                Débutant complet, déjà à l&apos;aise sur le web ou
                entrepreneur : chaque parcours indique son niveau, sa durée
                et son format, pour choisir sans deviner.
              </p>
              <ul className="pole-pop-list mt-5 flex flex-wrap gap-2.5">
                {[
                  "2 parcours débutant",
                  "1 parcours intermédiaire",
                  "1 parcours tous niveaux",
                ].map((niveau) => (
                  <li
                    key={niveau}
                    className="rounded-full bg-ink px-5 py-2.5 text-base font-extrabold text-white shadow-card"
                  >
                    {niveau}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
        {FORMATIONS_DATA.map((formation, index) => (
          <ScrollReveal key={formation.id} amount={0.08}>
            <FormationCard formation={formation} index={index} />
          </ScrollReveal>
        ))}
      </section>

      <ScrollReveal>
      <section data-hide-floating-actions className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:mt-16 lg:px-8">
        {/* Cycle 74 (design, references de Sory : Active Theory,
            Lusion, Rive, logiques adaptees) : le bloc final sombre
            Formations etait vide sur toute sa moitie droite (controle
            en ligne du 23 decembre 2026). Il se remplit avec les
            3 etapes reelles de l'inscription deja dans le texte du
            depot, cartes translucides egales qui pop en cascade
            elastique facon Rive (pole-pop-list), boutons pleins tres
            contrastes, etat de repos visible, reduced-motion coupe
            tout, rien d'invente. */}
        <div className="grid gap-10 rounded-panel bg-ink p-7 shadow-card sm:p-12 lg:grid-cols-2 lg:gap-14 lg:p-14">
          <div>
          <h2 className="text-[clamp(2.4rem,4.5vw,3.8rem)] font-extrabold leading-[1.02] tracking-tight text-white">
            Modalités d&apos;inscription et{" "}
            sessions à venir
          </h2>
          <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-white/85 sm:text-lg">
            Les sessions de formation sont organisées par cohortes régulières en présentiel à Conakry et en sessions interactives en ligne. Contactez notre équipe pour connaître les dates de la prochaine rentrée et réserver votre place.
          </p>

          {hasNextSession && (
            <div className="mx-auto mt-6 max-w-xl rounded-card border border-primary/20 bg-primary-50/60 p-5 text-left">
              <h3 className="text-sm font-semibold text-ink">Prochaine session</h3>
              <dl className="mt-3 grid gap-3 text-sm text-ink-muted sm:grid-cols-3">
                {NEXT_FORMATION_SESSION.date && (
                  <div>
                    <dt className="font-semibold text-ink">Date</dt>
                    <dd>{NEXT_FORMATION_SESSION.date}</dd>
                  </div>
                )}
                {NEXT_FORMATION_SESSION.place && (
                  <div>
                    <dt className="font-semibold text-ink">Lieu</dt>
                    <dd>{NEXT_FORMATION_SESSION.place}</dd>
                  </div>
                )}
                {NEXT_FORMATION_SESSION.price && (
                  <div>
                    <dt className="font-semibold text-ink">Prix</dt>
                    <dd>{NEXT_FORMATION_SESSION.price}</dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <Link
            href="/contact"
            className="hero-cta-primary group mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-9 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.4)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-600 active:translate-y-0 active:scale-[0.97]"
          >
            <span>Contacter l&apos;équipe formations</span>
            <ArrowRight aria-hidden="true" strokeWidth={2.5} className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
          </div>
          <ol className="pole-pop-list grid content-center gap-3.5">
            {[
              ["01", "Vous contactez l'équipe", "Indiquez le parcours qui vous intéresse."],
              ["02", "Vous choisissez votre format", "Présentiel à Conakry ou sessions interactives en ligne."],
              ["03", "Vous réservez votre place", "Dates de la prochaine rentrée communiquées par l'équipe."],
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
      </ScrollReveal>
    </div>
  );
}
