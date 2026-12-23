import React from "react";
import Link from "next/link";
import { SERVICES_DATA } from "@/data/services";

/**
 * Cycle 20 : bandeau défilant des 5 domaines, juste sous le hero.
 * But énonçable : montrer l'étendue des pôles dès la sortie du hero,
 * en mouvement lent et continu, chaque domaine cliquable vers son
 * ancre sur la page Services. Pause au survol et au focus clavier ;
 * en prefers-reduced-motion, la liste devient statique et repliée
 * (voir .domain-marquee dans globals.css). La seconde copie est
 * décorative (aria-hidden, hors tabulation) : elle ne sert qu'à la
 * boucle sans couture du défilement.
 */
function MarqueeCopy({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul
      aria-hidden={decorative || undefined}
      className={`domain-marquee-copy flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14${
        decorative ? " domain-marquee-copy-duplicate" : ""
      }`}
    >
      {SERVICES_DATA.map((service) => (
        <li key={service.id} className="flex items-center gap-10 sm:gap-14">
          <Link
            href={`/services#${service.id}`}
            tabIndex={decorative ? -1 : undefined}
            className="group flex items-baseline gap-3 whitespace-nowrap py-1"
          >
            <span
              aria-hidden="true"
              className="text-sm font-extrabold tracking-widest text-[#5EE089]"
            >
              {service.number}
            </span>
            <span className="text-xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:text-primary-200 group-focus-visible:text-primary-200 sm:text-2xl">
              {service.title}
            </span>
          </Link>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-300"
          />
        </li>
      ))}
    </ul>
  );
}

export function DomainMarquee() {
  return (
    <section
      aria-label="Nos domaines d'expertise"
      className="domain-marquee relative overflow-hidden border-y border-white/10 bg-primary-900 py-5"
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
