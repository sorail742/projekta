import Image from "next/image";
import {
  ArrowDown,
  ChevronDown,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import {
  ScrollReveal,
  StaggerCard,
  StaggerGrid,
} from "@/components/common/ScrollReveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFallbackLinks } from "@/components/contact/ContactFallbackLinks";
import { COMPANY_INFO, RESPONSE_TIME_TEXT } from "@/data/company";
import { FAQS_DATA } from "@/data/faqs";

export default function ContactPage() {
  return (
    <div className="pb-24 pt-36 md:pb-32 md:pt-44">
      {/* Cycle 23 (design) — Contact en couverture éditoriale, références
          de Sory du 22 décembre au soir (écritures et boutons qui
          ressortent, niveau Active Theory / Lusion / Rive adapté).
          Avant : en-tête 100 % texte, titre léger, aucun visuel.
          Après : titre énorme et gras à gauche, grande image des
          domaines à droite, deux boutons très visibles dès l'arrivée.
          L'image est une illustration du domaine, pas une réalisation. */}
      <header className="mx-auto mb-14 grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:mb-20 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <ScrollReveal className="lg:col-span-6">
          <Badge variant="primary" className="mb-6">
            Échange & Prise de Contact
          </Badge>
          <h1 className="text-[clamp(2.9rem,6vw,5.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
            <span className="block">Parlons de</span>
            <span className="block">votre projet</span>
            <span className="block">dès aujourd&apos;hui.</span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-ink-muted sm:text-xl">
            Une question, une idée ou un projet à lancer ? Remplissez notre formulaire ou contactez-nous directement sur WhatsApp pour un premier échange rapide.
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-bold text-white transition duration-200 hover:bg-primary-hover active:scale-[0.98]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              <span>Échanger sur WhatsApp</span>
            </a>
            <a
              href="#formulaire-contact"
              className="group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border-2 border-ink/15 px-8 py-4 text-base font-bold text-ink transition duration-200 hover:border-ink/50 active:scale-[0.98]"
            >
              <span>Remplir le formulaire</span>
              <ArrowDown
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-6">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full rounded-panel border border-primary/40 sm:-right-5 sm:-top-5"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/10 sm:aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src="/developpement-digital-defis.jpg"
                alt="Personne travaillant sur un ordinateur portable, entourée d'icônes de commerce et de services en ligne"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-base font-bold text-white sm:p-7 sm:text-lg">
                <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary" />
                Présence numérique et services en ligne
              </figcaption>
            </div>
            <p className="mt-5 text-right text-xs text-ink-light">
              Illustration de nos domaines d&apos;intervention
            </p>
          </figure>
        </ScrollReveal>
      </header>

      <section
        id="formulaire-contact"
        aria-label="Coordonnées et formulaire de contact"
        className="mx-auto grid max-w-7xl scroll-mt-32 items-start gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8"
      >
        <StaggerGrid className="lg:col-span-5">
          <aside className="space-y-4">
          <StaggerCard>
            <article className="space-y-4 rounded-panel border border-white/10 bg-ink p-6 text-white shadow-card sm:p-8">
            <Badge variant="accent" size="sm" className="border-white/10 bg-white/5 text-white">
              <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
              Canal le plus rapide
            </Badge>
            <h2 className="text-2xl font-bold leading-tight text-white sm:text-[1.75rem]">
              Discutez directement avec nous sur{" "}
              <span className="text-primary">WhatsApp</span>
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              Échangez directement avec notre équipe. {RESPONSE_TIME_TEXT}
            </p>
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-4 text-base font-bold text-white transition duration-200 hover:bg-primary-hover active:scale-[0.98]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              <span>Démarrer une conversation WhatsApp</span>
            </a>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-soft">
              <Mail aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="tagline-label text-[11px] text-ink-light">Adresse e-mail</h2>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-1 inline-flex min-h-11 items-center break-all text-base font-bold text-ink hover:text-primary sm:text-lg"
              >
                {COMPANY_INFO.email}
              </a>
              <p className="text-sm text-ink-muted">{RESPONSE_TIME_TEXT}</p>
            </div>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-soft">
              <Phone aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="tagline-label text-[11px] text-ink-light">
                Téléphone professionnel
              </h2>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                className="mt-1 inline-flex min-h-11 items-center text-base font-bold text-ink hover:text-primary sm:text-lg"
              >
                {COMPANY_INFO.phone}
              </a>
              <p className="text-sm text-ink-muted">
                Échanges directs et prise en charge rapide.
              </p>
            </div>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-soft">
              <MapPin aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="tagline-label text-[11px] text-ink-light">
                Localisation & Siège
              </h2>
              <p className="mt-1 text-base font-bold text-ink sm:text-lg">
                {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                Interventions en Guinée, dans la sous-région et à distance avec l&apos;international.
              </p>
            </div>
          </article>
            </StaggerCard>

          {COMPANY_INFO.socialLinks.facebook && (
            <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-soft">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </span>
              <div>
                <h2 className="tagline-label text-[11px] text-ink-light">
                  Réseaux Sociaux
                </h2>
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-base font-bold text-ink hover:text-secondary sm:text-lg"
                >
                  Page Facebook officielle <span aria-hidden="true">↗</span>
                </a>
                <p className="text-sm text-ink-muted">
                  Suivez nos actualités, publications et projets récents.
                </p>
              </div>
            </article>
            </StaggerCard>
          )}
        </aside>
        </StaggerGrid>

        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
          <ContactFallbackLinks />
        </ScrollReveal>
      </section>

      <section className="mx-auto mt-16 max-w-5xl border-t border-ink/10 px-4 pt-12 sm:px-6 lg:mt-20 lg:px-8">
        <ScrollReveal>
          <header className="mx-auto mb-8 max-w-2xl text-center">
          <span className="tagline-label text-xs text-primary">Questions fréquentes</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Tout ce que vous devez savoir avant de nous contacter
          </h2>
          </header>
        </ScrollReveal>

        <StaggerGrid className="grid gap-3 md:grid-cols-2">
          {FAQS_DATA.slice(0, 4).map((faq) => (
            <StaggerCard key={faq.question} className="h-full">
            <details className="smooth-details group h-full rounded-card border border-ink/[0.06] bg-surface-muted px-5">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 py-2 text-base font-bold text-ink focus-visible:outline sm:text-lg">
                <span className="flex items-start gap-2.5">
                  <HelpCircle
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  />
                  {faq.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 pl-6.5 text-base leading-relaxed text-ink-muted">
                {faq.answer}
              </p>
            </details>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}
