import React from "react";
import Link from "next/link";

/**
 * Cycle 88 (design, accueil, directive anti répétition de Sory du
 * 23 décembre 2026) : le bandeau sous le hero ne recopie plus les
 * 5 titres des pôles, déjà lus dans les cartes services de la même
 * page et une troisième fois au pied de page, constaté en ligne le
 * 30 décembre 2026. Il montre à la place ce que le client reçoit
 * concrètement, 10 livrables tirés des prestations réelles du
 * dépôt, deux par pôle, chacun cliquable vers son ancre Services.
 * Références de Sory adaptées, jamais copiées : Active Theory et
 * Lusion pour les écritures massives pleines et en contour qui
 * alternent dans le défilé, Rive pour le soulèvement élastique au
 * survol. Pause au survol et au focus clavier ; en
 * prefers-reduced-motion, la liste devient statique et repliée
 * (voir .domain-marquee dans globals.css). La seconde copie est
 * décorative (aria-hidden, hors tabulation) : elle ne sert qu'à la
 * boucle sans couture du défilement. Aucun tiret décoratif, rien
 * d'inventé, marges gauche droite inchangées.
 */
const LIVRABLES = [
  { label: "Site vitrine sur mesure", href: "/services#dev-web-mobile" },
  { label: "Application mobile Android et iOS", href: "/services#dev-web-mobile" },
  { label: "Logo professionnel", href: "/services#graphisme-identite" },
  { label: "Charte graphique complète", href: "/services#graphisme-identite" },
  { label: "Portfolio personnel haut de gamme", href: "/services#portfolio-presence" },
  { label: "Page professionnelle personnalisée", href: "/services#portfolio-presence" },
  { label: "Calendrier de contenus réseaux sociaux", href: "/services#reseaux-sociaux-comm" },
  { label: "Visuels pour vos publications", href: "/services#reseaux-sociaux-comm" },
  { label: "Formation web par la pratique", href: "/services#formations-informatique" },
  { label: "Attestation de compétences", href: "/services#formations-informatique" },
];

function MarqueeCopy({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul
      aria-hidden={decorative || undefined}
      className={`domain-marquee-copy flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14${
        decorative ? " domain-marquee-copy-duplicate" : ""
      }`}
    >
      {LIVRABLES.map(({ label, href }, index) => (
        <li key={label} className="flex items-center gap-10 sm:gap-14">
          <Link
            href={href}
            tabIndex={decorative ? -1 : undefined}
            className={`whitespace-nowrap py-1 text-2xl font-extrabold tracking-tight transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 focus-visible:-translate-y-1 sm:text-4xl ${
              index % 2 === 0
                ? "text-white hover:text-[#5EE089] focus-visible:text-[#5EE089]"
                : "text-transparent [-webkit-text-stroke:1.5px_#5EE089] hover:text-[#5EE089] focus-visible:text-[#5EE089]"
            }`}
          >
            {label}
          </Link>
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-secondary-300"
          />
        </li>
      ))}
    </ul>
  );
}

export function DomainMarquee() {
  return (
    <section
      aria-label="Ce que nous pouvons construire pour vous"
      className="domain-marquee relative overflow-hidden border-y border-white/10 bg-primary-900 py-6"
    >
      <div className="domain-marquee-track flex w-max">
        <MarqueeCopy />
        <MarqueeCopy decorative />
      </div>
      {/* Cycle 70 : les libellés se fondent dans le vert du bandeau aux
          deux bords, au lieu du voile laiteux du masque qui délavait le fond entier vu en ligne le 23 décembre 2026. */}
      <span
        aria-hidden="true"
        className="domain-marquee-fade pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-primary-900 to-transparent sm:w-24"
      />
      <span
        aria-hidden="true"
        className="domain-marquee-fade pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-primary-900 to-transparent sm:w-24"
      />
    </section>
  );
}
