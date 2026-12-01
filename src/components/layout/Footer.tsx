import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { COMPANY_INFO } from "@/data/company";
import { SERVICES_DATA } from "@/data/services";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer data-hide-floating-actions className="bg-[#1A1A1A] text-white/80 border-t border-white/[0.08] pt-20 lg:pt-24 pb-12 relative overflow-hidden">
      {/* Halo très subtil en arrière-plan */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Colonne 1 : Marque & Identité (span 4 cols sur grand écran) */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            {/* Logo officiel PROJEKTA horizontal adapté au fond sombre */}
            <div>
              <Logo variant="footer" size="md" />
            </div>

            <p className="text-white/80 text-sm leading-relaxed max-w-sm font-normal">
              {COMPANY_INFO.description}
            </p>

            <div className="pt-1">
              <span className="tagline-label text-primary text-[11px] font-semibold tracking-[0.22em] uppercase">
                {COMPANY_INFO.baseline}
              </span>
            </div>

            <div className="flex flex-col space-y-1 text-xs text-white/70 pt-1">
              <span className="font-semibold text-white/95 uppercase tracking-wider">
                Zone d&apos;intervention :
              </span>
              <span>{COMPANY_INFO.address.label}</span>
            </div>

            {/* Réseaux sociaux en icônes (taille tactile optimale 48x48px pour 100% SEO & A11y) */}
            <div className="flex items-center gap-3 pt-2">
              {COMPANY_INFO.socialLinks.facebook && (
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Page Facebook officielle PROJEKTA"
                  className="h-12 w-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-secondary hover:bg-secondary/20 transition-all duration-200 active:scale-95 shrink-0"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                  </svg>
                </a>
              )}
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Discussion WhatsApp officielle PROJEKTA"
                className="h-12 w-12 rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white/80 hover:text-white hover:border-primary hover:bg-primary/20 transition-all duration-200 active:scale-95 shrink-0"
              >
                <MessageCircle strokeWidth={1.5} className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Colonne 2 : Navigation Rapide (span 2 cols) */}
          <div className="lg:col-span-2 flex flex-col space-y-4">
            <h3 className="tagline-label text-white tracking-widest text-xs font-semibold uppercase">
              Navigation
            </h3>
            <ul className="flex flex-col space-y-0.5 text-sm text-white/90">
              <li>
                <Link href="/" className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/services" className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200">
                  Nos Services
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/formations" className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200">
                  Formations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Pôles d'expertise (span 3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="tagline-label text-white tracking-widest text-xs font-semibold uppercase">
              Nos 5 Expertises
            </h3>
            <ul className="flex flex-col space-y-0.5 text-sm text-white/90">
              {SERVICES_DATA.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="py-2.5 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200 line-clamp-1"
                  >
                    {service.number}. {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Coordonnées & Devis direct (span 3 cols) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h3 className="tagline-label text-white tracking-widest text-xs font-semibold uppercase">
              Contact Direct
            </h3>
            <ul className="flex flex-col space-y-1 text-sm text-white/90">
              <li className="flex items-start gap-2.5 py-1">
                <MapPin strokeWidth={1.5} className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone strokeWidth={1.5} className="h-4 w-4 text-primary shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="py-2 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail strokeWidth={1.5} className="h-4 w-4 text-primary shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="py-2 px-1 min-h-[44px] flex items-center hover:text-white transition-colors duration-200 break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/devis"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-white/10 hover:bg-primary border border-white/15 hover:border-primary px-6 py-3 min-h-[48px] rounded-full transition-all duration-200 active:scale-[0.98] group"
              >
                <span>Demander un devis</span>
                <ArrowUpRight strokeWidth={1.5} className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </div>

        {/* Ligne inférieure de Copyright et Mentions légales avec zones tactiles optimales (min-h 48px) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <p>© {currentYear} PROJEKTA. Tous droits réservés.</p>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/mentions-legales"
              className="py-3 px-3 min-h-[48px] inline-flex items-center hover:text-white transition-colors duration-200"
            >
              Mentions légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="py-3 px-3 min-h-[48px] inline-flex items-center hover:text-white transition-colors duration-200"
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
