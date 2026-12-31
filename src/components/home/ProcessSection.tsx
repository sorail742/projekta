import Link from "next/link";
import {
  ArrowRight,
  Code,
  Eye,
  FileCheck,
  GraduationCap,
  MessageSquare,
  Rocket,
  Search,
} from "lucide-react";
import { MaskedTitle } from "@/components/common/SectionHeader";
import { ScrollReveal, StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";

const STEPS = [
  {
    step: "01",
    title: "Prise de contact",
    icon: MessageSquare,
    description:
      "Premier échange via notre formulaire, WhatsApp ou par téléphone pour cerner les grandes lignes de votre demande.",
    outcome: "Les grandes lignes de votre demande sont cernées.",
  },
  {
    step: "02",
    title: "Compréhension du besoin",
    icon: Search,
    description:
      "Analyse approfondie de votre cible, de vos objectifs métiers, de votre identité et des fonctionnalités attendues.",
    outcome: "Votre cible, vos objectifs et les fonctionnalités attendues sont clarifiés.",
  },
  {
    step: "03",
    title: "Étude & Proposition",
    icon: FileCheck,
    description:
      "Élaboration d'une proposition technique détaillée accompagnée d'un devis transparent et d'un calendrier précis.",
    outcome: "Vous recevez une proposition détaillée, un devis transparent et un calendrier précis.",
  },
  {
    step: "04",
    title: "Réalisation du projet",
    icon: Code,
    description:
      "Phase active de design UI/UX et de développement, jalonnée de points d'avancement pour valider chaque étape.",
    outcome: "Vous validez chaque point d'avancement avant la suite.",
  },
  {
    step: "05",
    title: "Livraison & Accompagnement",
    icon: Rocket,
    description:
      "Mise en ligne, tests finaux, remise des livrables et formation pratique à la prise en main de vos outils.",
    outcome: "Votre solution est en ligne et vous savez utiliser vos outils.",
  },
];

export function ProcessSection() {
  return (
    <section className="border-b border-ink/10 bg-[#EEF5F0] py-section">
      <div className="mx-auto max-w-[94rem] px-4 sm:px-6 lg:px-8">
        {/* Cycle 64 (design, références de Sory : Active Theory,
            Lusion, Rive — logiques adaptées, aucun design copié) :
            le bas des cartes Méthode se ferme. Avant (vu en ligne
            le 23 décembre 2026) : environ 65 à 80 px de vide sous
            les pastilles, cartes inachevées. Après : un bloc teinté
            ancré en bas de chaque carte dit le résultat concret de
            l'étape, repris de sa description, pastilles juste
            au-dessus, soulèvement élastique au survol façon Rive.
            État de repos visible, reduced-motion coupe tout. */}
        {/* Cycle 34 (animation, références de Sory : Active Theory,
            Lusion, Rive — logiques adaptées, aucun design copié) :
            le processus devient un parcours vivant. Avant, vu sur le
            site en ligne le 22 décembre 2026 : étiquettes « Étape »
            de 10 px, titres de 14 px, descriptions pâles et ligne de
            liaison quasi invisible, la section la plus petite et la
            plus pâle de la page. Après : un filet de progression
            vert→bleu épais se dessine au défilement (amélioration
            progressive, état de repos visible), chaque étape est une
            grande carte qui se soulève au survol avec icône élastique
            façon Rive, numéro plein très gras, écritures 16 à 22 px,
            et un vrai gros bouton pour démarrer. Textes inchangés. */}
        {/* Cycle 67 (animation, références de Sory : Active Theory,
            Lusion, Rive, logiques adaptées, aucun design copié).
            Avant (vu en ligne le 23 décembre 2026, 1920 px) : grand
            rectangle blanc vide en haut à droite de l'en-tête Méthode,
            cartes étirées avec un double vide intérieur et bas
            désalignés. Après : une grande carte sombre « Votre
            parcours en un coup d'œil » remplit la droite, ses 5 étapes
            pop en cascade élastique façon Rive ; chaque carte se ferme
            par deux preuves concrètes reprises de sa description,
            titres et blocs résultat alignés à la même hauteur. État de
            repos visible, reduced-motion coupe tout. */}
        {/* Cycle 80 (design, références de Sory : Active Theory,
            Lusion, Rive, logiques adaptées, aucun design copié).
            Avant (vu en ligne le 23 décembre 2026) : trois points
            décoratifs répétés en bas des 5 cartes d'étape, encadré
            « À la fin de cette étape » au fond menthe très pâle et
            texte petit, preuves gris moyen, libellés du parcours
            petits. Après : fond de section teinté, cartes blanches
            pleines bordure nette et ombre portée, jauge de
            progression en 5 segments remplis jusqu'à l'étape,
            encadré résultat plein vert foncé ou bleu foncé texte
            blanc agrandi, preuves teintées franches, parcours en
            lignes plus grandes, gros bouton final avec délai réel.
            Trois points décoratifs retirés. État de repos visible,
            reduced-motion coupe tout, rien inventé. */}
        {/* Cycle 89 (animation, directive anti repetition de Sory,
            references Active Theory, Lusion, Rive adaptees, aucun
            design copie). Avant : chaque carte d'etape disait la
            meme chose trois fois, description, deux pastilles
            recopiees de la description, puis encadre resultat.
            Apres : les pastilles copiees disparaissent, la place
            va aux ecritures agrandies, titre 26 px, description
            et resultat 18 px, et la jauge de progression pop en
            cascade elastique facon Rive au survol, segment par
            segment. Etat de repos visible, reduced-motion coupe
            tout, rien invente. */}
        {/* Cycle 97 (design, références de Sory : Active Theory,
            Lusion, Rive, logiques adaptées, aucun design copié).
            Avant (vu en ligne le 31 décembre 2026 à 00h00 GMT,
            bureau 1920 px, cycle 96 déployé) : le titre de
            l'étape 05 se coupait en plein mot, « Accompagneme »
            puis « nt » sur la ligne suivante sans trait d'union,
            les titres 02 et 05 prenaient trois lignes contre deux
            pour les autres et les descriptions ne démarraient pas
            au même niveau, vides internes inégaux avant les
            encadrés résultat. Cause : cinq colonnes dès 1024 px
            avec des titres de 26 px dans des cartes trop étroites
            pour les mots longs du français. Après : la grille
            passe en trois colonnes aux largeurs intermédiaires et
            cinq seulement quand la place le permet vraiment, la
            dernière carte remplit la deuxième rangée, titres
            équilibrés qui ne coupent jamais un mot, hauteur de
            titre réservée identique pour les cinq cartes,
            descriptions et encadrés alignés. Textes inchangés,
            état de repos visible, rien inventé. */}
        <ScrollReveal>
          <div className="mb-10 grid items-stretch gap-8 lg:mb-14 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="inline-flex items-center gap-3 self-start rounded-full border-2 border-ink bg-ink px-5 py-2.5 shadow-card">
                <span className="h-2.5 w-2.5 rounded-full bg-[#5EE089]" />
                <span className="tagline-label text-base font-extrabold uppercase tracking-[0.16em] text-white">
                  Méthodologie de travail
                </span>
              </div>
              <MaskedTitle
                text="Un processus transparent en 5 étapes pour mener à bien votre projet"
                className="mt-6 text-[2.4rem] font-extrabold leading-[1.0] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]"
              />
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink-muted sm:text-xl">
                De la première idée jusqu&apos;au déploiement de votre solution,
                chaque étape est structurée avec rigueur et clarté.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-[#121212] p-7 text-white shadow-soft sm:p-8 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
              />
              <p className="relative text-base font-extrabold uppercase tracking-[0.16em] text-[#5EE089]">
                Vous gardez la main
              </p>
              {/* Cycle 85 (animation, directive anti repetition de
                  Sory) : ce panneau listait les 5 etapes juste au
                  dessus des 5 memes cartes. Il dit maintenant ce
                  que le client valide lui meme, en cascade elastique
                  facon Rive, contenu repris des etapes sans recopier
                  leurs titres. Etat de repos visible,
                  reduced-motion coupe tout, rien invente. */}
              <ul className="pole-pop-list relative mt-5 flex flex-col gap-3">
                {[
                  {
                    icon: FileCheck,
                    title: "Un prix et un calendrier avant de réaliser",
                    detail: "Proposition détaillée et devis transparent, rien ne démarre sans votre accord",
                    badge: "bg-[#2E7D46]",
                  },
                  {
                    icon: Eye,
                    title: "Vous voyez, vous validez, on avance",
                    detail: "Des points d'avancement réguliers, chaque étape validée par vous",
                    badge: "bg-[#3D74AC]",
                  },
                  {
                    icon: GraduationCap,
                    title: "Vous repartez autonome",
                    detail: "Formation pratique à la prise en main de vos outils à la livraison",
                    badge: "bg-[#2E7D46]",
                  },
                ].map(({ icon: Icon, title, detail, badge }) => (
                  <li
                    key={title}
                    className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/[0.12] px-5 py-4 transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-soft ${badge}`}
                    >
                      <Icon aria-hidden="true" strokeWidth={2} className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block text-xl font-extrabold leading-snug">{title}</span>
                      <span className="mt-1 block text-base font-medium leading-relaxed text-white/85">
                        {detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Fil conducteur : épais, en dégradé de marque, il se
              dessine de gauche à droite pendant le défilement. */}
          <div
            aria-hidden="true"
            className="process-progress absolute left-0 right-0 top-0 hidden h-1.5 origin-left rounded-full bg-gradient-to-r from-[#2E7D46] via-[#4FA764] to-[#3D74AC] lg:block"
          />
          <StaggerGrid
            as="ol"
            staggerDelay={0.12}
            className="grid gap-5 pt-2 md:grid-cols-2 lg:grid-cols-3 lg:pt-10 xl:grid-cols-5"
          >
            {STEPS.map(({ step, title, icon: Icon, description, outcome }, index) => (
              <StaggerCard
                as="li"
                key={step}
                className={`group relative flex flex-col rounded-3xl border-2 border-ink/15 bg-white p-7 shadow-[0_18px_40px_-18px_rgba(18,40,28,0.45)] transition-all duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_28px_52px_-20px_rgba(18,40,28,0.5)] sm:p-7 ${
                  index === STEPS.length - 1
                    ? "md:col-span-2 lg:col-span-2 xl:col-span-1"
                    : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-white shadow-soft transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${
                      index % 2 === 0 ? "bg-[#2E7D46]" : "bg-[#3D74AC]"
                    }`}
                  >
                    <Icon aria-hidden="true" className="h-8 w-8" strokeWidth={2} />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-5xl font-extrabold leading-none tracking-tight ${
                      index % 2 === 0 ? "text-[#2E7D46]" : "text-[#3D74AC]"
                    }`}
                  >
                    {step}
                  </span>
                </div>
                <span
                  className={`mt-6 inline-flex self-start rounded-full px-4 py-1.5 text-sm font-extrabold uppercase tracking-[0.14em] text-white ${
                    index % 2 === 0 ? "bg-[#2E7D46]" : "bg-[#3D74AC]"
                  }`}
                >
                  Étape {step} sur 05
                </span>
                <h3 className="mt-5 text-balance break-normal text-[26px] font-extrabold leading-tight tracking-tight text-ink [hyphens:none] md:min-h-[6.5rem] xl:min-h-[5.75rem] xl:text-[23px]">
                  {title}
                </h3>
                <p className="mt-4 text-lg font-medium leading-relaxed text-ink/85">
                  {description}
                </p>
                <div className="mt-auto pt-6">
                  <div aria-hidden="true" className="mb-4 flex gap-1.5">
                    {STEPS.map((segment, segmentIndex) => (
                      <span
                        key={segment.step}
                        style={{ transitionDelay: `${segmentIndex * 60}ms` }}
                        className={`h-2 flex-1 rounded-full transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-y-150 motion-reduce:transition-none ${
                          segmentIndex <= index
                            ? index % 2 === 0
                              ? "bg-[#2E7D46]"
                              : "bg-[#3D74AC]"
                            : "bg-ink/15"
                        }`}
                      />
                    ))}
                  </div>
                  <div className={`rounded-2xl px-5 py-5 text-white shadow-soft transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 xl:min-h-[11.5rem] ${index % 2 === 0 ? "bg-[#1E5B34]" : "bg-[#2C5A86]"}`}>
                    <p className={`text-sm font-extrabold uppercase tracking-[0.14em] ${index % 2 === 0 ? "text-[#BFF0CE]" : "text-[#CFE6F7]"}`}>
                      À la fin de cette étape
                    </p>
                    <p className="mt-2 text-lg font-bold leading-relaxed">
                      {outcome}
                    </p>
                  </div>
                </div>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
          <Link
            href="/devis"
            className="process-cta hero-cta-primary group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-[#5EE089] px-12 py-4 text-lg font-extrabold text-[#0E281C] shadow-[0_16px_36px_-12px_rgba(30,91,52,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6EE799] hover:shadow-[0_0_28px_rgba(94,224,137,0.45)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 active:translate-y-0 active:scale-[0.97] sm:w-auto"
          >
            <span>Démarrer mon projet</span>
            <ArrowRight
              aria-hidden="true"
              strokeWidth={2.5}
              className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
          {/* Cycle 83 (animation, directive anti repetition de Sory) :
              la pastille delai, deja dite dans le hero, devient la
              jauge propre a cette section : 5 segments qui pop en
              cascade elastique facon Rive, un par etape, etat de
              repos visible, reduced-motion coupe tout. */}
          <div className="inline-flex min-h-16 w-full flex-col items-center justify-center gap-2 rounded-[2rem] border-2 border-ink bg-white px-8 py-3 shadow-card sm:w-auto">
            <ul aria-hidden="true" className="pole-pop-list flex gap-1.5">
              {["bg-[#2E7D46]", "bg-[#3D74AC]", "bg-[#2E7D46]", "bg-[#3D74AC]", "bg-[#2E7D46]"].map(
                (segment, index) => (
                  <li
                    key={index}
                    className={`h-2.5 w-10 rounded-full ${segment}`}
                  />
                )
              )}
            </ul>
            <p className="text-base font-extrabold text-ink">
              5 étapes, un résultat concret à chaque étape
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
