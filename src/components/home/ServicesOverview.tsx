import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Code2, PackageCheck } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ServicePoleCard } from "@/components/services/ServicePoleCard";
import { SERVICES_DATA } from "@/data/services";
import { StaggerCard, StaggerGrid } from "@/components/common/ScrollReveal";

/**
 * Cycle 91 (animation, accueil sans répétition, directive de Sory
 * du 23 décembre, références Active Theory, Lusion, Rive adaptées).
 * Avant, vu en ligne le 30 décembre 2026 : le même bouton
 * « En savoir plus » fermait les cinq cartes des pôles sans dire
 * sa destination, et les listes du pôle 01 restaient petites face
 * au titre de section géant. Après : le pôle 01 reçoit son propre
 * libellé « Voir nos sites et applications » comme chaque autre
 * pôle le sien, titre et listes agrandis, cascade élastique façon
 * Rive déjà en place conservée. État de repos visible,
 * reduced-motion coupe tout, marges gauche droite inchangées,
 * rien inventé.
 *
 * Cycle 72 (design, références de Sory : Active Theory, Lusion,
 * Rive, logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 23 décembre 2026, bureau 1920 px) : environ 140 à 150 px de noir
 * totalement vide dans la grande carte Pôle 01, entre les atouts
 * clés et le bouton aligné en bas, la carte étant étirée à la
 * hauteur du Pôle 02 voisin. Après : le vide devient un bloc
 * « Ce que vous recevez » avec les 4 livrables réels du pôle déjà
 * présents dans les données du dépôt, en cartes translucides égales
 * qui se soulèvent au survol de façon élastique façon Rive, écritures
 * pleines et lisibles. État de repos visible, reduced-motion coupe
 * tout, rien inventé, aucun tiret décoratif.
 *
 * Cycle 71 (animation, références de Sory : Active Theory, Lusion,
 * Rive, logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 23 décembre 2026) : la carte sommaire 05, seule pleine largeur sous
 * les cartes 01 à 04, laissait environ 60 pour cent de vide entre son
 * titre et sa flèche rejetée à l'extrême droite. Après : le sommaire
 * devient une grille équilibrée de 6 cartes égales, les 5 pôles plus
 * une carte sombre « Un projet en tête » qui mène au devis et pop en
 * cascade élastique façon Rive à la suite des pôles. État de repos
 * visible, reduced-motion coupe tout, rien inventé.
 *
 * Cycle 69 (animation, références de Sory : Active Theory, Lusion,
 * Rive, logiques adaptées, aucun design copié). Avant (vu en ligne le
 * 23 décembre 2026) : grand blanc vide sous le paragraphe de
 * l'en-tête Pôles, colonne de texte inachevée face à la grande photo.
 * Après : un sommaire vivant des 5 pôles remplit la colonne, chaque
 * pôle en carte blanche pleine numérotée qui pop en cascade élastique
 * façon Rive et mène à sa section de la page Services. État de repos
 * visible, reduced-motion coupe tout, rien inventé.
 *
 * Cycle 32 (animation) — les expertises deviennent des panneaux vivants.
 * Avant : « En savoir plus » en petites capitales de 12 px sans fond,
 * numéros quasi invisibles, survol presque imperceptible (constat du
 * site en ligne le 22 décembre 2026 ; les 5 titres de section y sont
 * de nouveau visibles après la fusion des cycles 28 à 30).
 * Après : la grande photo se pose en douceur au défilement, sa légende
 * passe sur pastille sombre lisible, chaque carte se soulève avec un
 * filet vert→bleu qui se dessine, l'icône réagit de façon élastique,
 * les écritures grandissent et « En savoir plus » devient un vrai
 * bouton de 56 px qui se remplit, flèche dans un cercle qui avance.
 * État de repos visible partout, reduced-motion coupe les mouvements.
 *
 * Cycle 61 (animation, références de Sory : Active Theory, Lusion,
 * Rive — logiques adaptées, aucun design copié) : la grande carte
 * noire du pôle 01 se remplit et devient vivante. Avant (vu en ligne
 * le 23 décembre 2026) : environ 200 px de noir vide sous les
 * 6 prestations, bouton limité à la moitié gauche, tiers inférieur
 * de la carte vide, grand 01 pâle. Après : les 8 prestations réelles
 * du dépôt (applications mobiles et maintenance ajoutées) et les
 * 4 atouts clés réels en cartes translucides remplissent la carte,
 * chaque ligne pop en cascade élastique façon Rive quand la section
 * entre à l'écran, bouton vert pleine largeur, 01 plein avec halo.
 * État de repos visible, reduced-motion coupe tout, rien d'inventé.
 *
 * Cycle 19 (design) — les 5 pôles en composition bento asymétrique.
 * Avant : cinq cartes blanches identiques en grille 3 + 2, avec un trou
 * vide en bas à droite sur bureau et aucun pôle mis en avant.
 * Après : le pôle 01 (développement web et mobile, le cœur de métier)
 * devient un grand panneau sombre sur les deux tiers de la largeur, les
 * pôles 02 à 05 ferment la grille sans trou (4 + 2 puis 2 + 2 + 2 sur
 * six colonnes). Même contenu, mêmes liens, aucune information ajoutée.
 */
export function ServicesOverview() {
  const [featured, ...others] = SERVICES_DATA.slice(0, 5);

  return (
    <section className="py-section border-b border-ink/5 bg-surface-muted">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid items-center gap-8 lg:mb-16 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col lg:col-span-6">
            <SectionHeader
              badge="Domaines d'expertise"
              title="Nos 5 pôles de compétences numériques"
              subtitle="Découvrez nos expertises complètes pensées pour répondre à chacun de vos défis, de la conception logicielle à la communication de marque."
              align="left"
              layout="stack"
              className="mb-0"
            />
            <nav aria-label="Par où commencer selon votre besoin" className="mt-8">
              {/* Cycle 85 (animation, directive anti repetition de
                  Sory) : le sommaire recopiait les 5 titres juste au
                  dessus des 5 memes cartes, apres le bandeau sous le
                  hero. Il devient le guide propre a la section : le
                  besoin du visiteur d'abord, en cascade elastique
                  facon Rive, chaque ligne mene au pole concerne sur
                  la page Services. Etat de repos visible,
                  reduced-motion coupe tout, rien invente. */}
              <p className="text-base font-extrabold uppercase tracking-[0.16em] text-primary-700">
                Par où commencer ?
              </p>
              <ul className="pole-pop-list mt-4 grid gap-3">
                {[
                  {
                    need: "Vendre ou présenter votre activité en ligne",
                    detail: "Site, boutique ou application, on construit l'outil",
                    href: "/services#dev-web-mobile",
                    badge: "bg-[#2E7D46]",
                  },
                  {
                    need: "Être reconnu et inspirer confiance",
                    detail: "Logo, identité et présence qui vous ressemblent",
                    href: "/services#graphisme-identite",
                    badge: "bg-[#3D74AC]",
                  },
                  {
                    need: "Faire grandir votre audience",
                    detail: "Contenus et réseaux sociaux qui font rayonner la marque",
                    href: "/services#reseaux-sociaux-comm",
                    badge: "bg-[#2E7D46]",
                  },
                  {
                    need: "Monter en compétences, vous ou votre équipe",
                    detail: "Formations pratiques, du premier pas au code",
                    href: "/formations",
                    badge: "bg-[#3D74AC]",
                  },
                ].map(({ need, detail, href, badge }) => (
                  <li key={need}>
                    <Link
                      href={href}
                      className="group flex min-h-14 items-center gap-4 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 active:scale-[0.98] motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-soft transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 ${badge}`}
                      >
                        <Check aria-hidden="true" strokeWidth={2.6} className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-lg font-extrabold leading-snug text-ink">
                          {need}
                        </span>
                        <span className="mt-0.5 block text-base font-medium leading-snug text-ink/80">
                          {detail}
                        </span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={2.5}
                        className="ml-auto h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-panel shadow-card sm:aspect-[16/10] lg:col-span-6">
            <Image
              src="/images/donnees-tableau-bord.svg"
              alt="Professionnelle africaine travaillant sur son ordinateur portable au bureau lumineux"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="expertise-photo object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
            />
            <figcaption className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-full bg-ink/85 px-5 py-3 text-base font-bold text-white shadow-card backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1 sm:right-auto sm:bottom-7 sm:left-7 sm:px-6 sm:text-lg">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" />
              Présence numérique et services en ligne
            </figcaption>
          </figure>
        </div>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          <StaggerCard className="h-full sm:col-span-2 lg:col-span-4">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-card bg-ink p-7 text-white shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 focus-within:-translate-y-1.5 sm:p-9">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#5EE089] to-secondary transition-transform duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1 select-none bg-gradient-to-br from-[#5EE089] to-secondary bg-clip-text text-[8rem] font-extrabold leading-none tracking-tight text-transparent drop-shadow-[0_10px_36px_rgba(94,224,137,0.45)] transition-transform duration-500 group-hover:-translate-y-1 sm:text-[10rem]"
              >
                {featured.number}
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl"
              />

              <div className="relative flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-primary/20 text-[#5EE089] transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-3 group-hover:scale-110">
                  <Code2 aria-hidden="true" className="h-7 w-7" strokeWidth={1.8} />
                </span>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#5EE089]" aria-hidden="true" />
                <span className="text-[13px] font-extrabold uppercase tracking-[0.18em] text-[#5EE089]">
                  Pôle {featured.number} · Cœur de métier
                </span>
              </div>

              <h3 className="relative mt-6 max-w-md text-4xl font-extrabold leading-tight tracking-tight sm:text-[2.75rem]">
                {featured.title}
              </h3>
              <p className="relative mt-4 max-w-xl text-[17px] leading-relaxed text-white/85 sm:text-xl">
                {featured.shortDescription}
              </p>

              <ul className="pole-pop-list relative mt-7 grid gap-x-8 gap-y-4 border-t border-white/15 pt-6 text-base font-semibold leading-relaxed text-white sm:grid-cols-2 sm:text-[17px]">
                {featured.prestations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#5EE089]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-7">
                <h4 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.16em] text-[#5EE089]">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#5EE089] to-secondary" />
                  Atouts clés
                </h4>
                <ul className="pole-benefits mt-4 grid gap-3 sm:grid-cols-2">
                  {featured.benefits.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.07] px-5 py-4 text-[15px] font-semibold leading-relaxed text-white transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5EE089] text-[#0E281C]"
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-7">
                <h4 className="flex items-center gap-3 text-sm font-extrabold uppercase tracking-[0.16em] text-[#5EE089]">
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#5EE089] to-secondary" />
                  Ce que vous recevez
                </h4>
                <ul className="pole-benefits mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {featured.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/12 bg-white/[0.07] px-4 py-3.5 text-[15px] font-semibold leading-relaxed text-white transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1"
                    >
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-white"
                      >
                        <PackageCheck className="h-4 w-4" strokeWidth={2.4} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-auto pt-8">
                <Link
                  href={`/services#${featured.id}`}
                  aria-label={`En savoir plus sur notre offre ${featured.title}`}
                  className="hero-cta-primary group/link flex min-h-14 w-full items-center justify-between gap-3 rounded-full bg-[#5EE089] px-6 text-[17px] font-extrabold text-[#0E281C] shadow-soft transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#5EE089]/50 sm:px-7"
                >
                  <span>Voir nos sites et applications</span>
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] group-hover/link:translate-x-1.5"
                  >
                    <ArrowRight className="h-5 w-5" strokeWidth={2.2} />
                  </span>
                </Link>
              </div>
            </article>
          </StaggerCard>

          {others.map((service) => (
            <StaggerCard key={service.id} className="h-full lg:col-span-2">
              <ServicePoleCard service={service} />
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
