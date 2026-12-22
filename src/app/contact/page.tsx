import {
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
      <header className="mx-auto mb-12 max-w-7xl px-4 sm:px-6 lg:mb-14 lg:px-8">
        <ScrollReveal className="max-w-3xl">
          <Badge variant="primary" className="mb-4">
            Échange & Prise de Contact
          </Badge>
          <h1 className="text-3xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
            Parlons de votre projet dès{" "}
            <span className="font-semibold">aujourd&apos;hui.</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            Une question, une idée ou un projet à lancer ? Remplissez notre formulaire ou contactez-nous directement sur WhatsApp pour un premier échange rapide.
          </p>
        </ScrollReveal>
      </header>

      <section
        aria-label="Coordonnées et formulaire de contact"
        className="mx-auto grid max-w-7xl items-start gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8"
      >
        <StaggerGrid className="lg:col-span-5">
          <aside className="space-y-4">
          <StaggerCard>
            <article className="space-y-4 rounded-panel border border-white/10 bg-ink p-6 text-white shadow-card sm:p-8">
            <Badge variant="accent" size="sm" className="border-white/10 bg-white/5 text-white">
              <MessageCircle aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
              Canal le plus rapide
            </Badge>
            <h2 className="text-xl font-light text-white">
              Discutez directement avec nous sur{" "}
              <span className="font-semibold text-primary">WhatsApp</span>
            </h2>
            <p className="text-sm leading-relaxed text-white/70">
              Échangez directement avec notre équipe. {RESPONSE_TIME_TEXT}
            </p>
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-primary-hover"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4" />
              <span>Démarrer une conversation WhatsApp</span>
            </a>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-soft">
              <Mail aria-hidden="true" className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="tagline-label text-[10px] text-ink-light">Adresse e-mail</h2>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-1 inline-flex min-h-11 items-center break-all text-sm font-semibold text-ink hover:text-primary"
              >
                {COMPANY_INFO.email}
              </a>
              <p className="text-xs text-ink-muted">{RESPONSE_TIME_TEXT}</p>
            </div>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-soft">
              <Phone aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="tagline-label text-[10px] text-ink-light">
                Téléphone professionnel
              </h2>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-ink hover:text-primary"
              >
                {COMPANY_INFO.phone}
              </a>
              <p className="text-xs text-ink-muted">
                Échanges directs et prise en charge rapide.
              </p>
            </div>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-soft">
              <MapPin aria-hidden="true" className="h-5 w-5" />
            </span>
            <div>
              <h2 className="tagline-label text-[10px] text-ink-light">
                Localisation & Siège
              </h2>
              <p className="mt-1 text-sm font-semibold text-ink">
                {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                Interventions en Guinée, dans la sous-région et à distance avec l&apos;international.
              </p>
            </div>
          </article>
            </StaggerCard>

          {COMPANY_INFO.socialLinks.facebook && (
            <StaggerCard>
            <article className="flex items-start gap-4 rounded-card border border-ink/[0.06] bg-surface-muted p-5 sm:p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-soft">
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
                <h2 className="tagline-label text-[10px] text-ink-light">
                  Réseaux Sociaux
                </h2>
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-ink hover:text-secondary"
                >
                  Page Facebook officielle <span aria-hidden="true">↗</span>
                </a>
                <p className="text-xs text-ink-muted">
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
          <h2 className="mt-2 text-2xl font-light text-ink sm:text-3xl">
            Tout ce que vous devez savoir avant de{" "}
            <span className="font-semibold">nous contacter</span>
          </h2>
          </header>
        </ScrollReveal>

        <StaggerGrid className="grid gap-3 md:grid-cols-2">
          {FAQS_DATA.slice(0, 4).map((faq) => (
            <StaggerCard key={faq.question} className="h-full">
            <details className="smooth-details group h-full rounded-card border border-ink/[0.06] bg-surface-muted px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink focus-visible:outline">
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
              <p className="pb-5 pl-6.5 text-sm leading-relaxed text-ink-muted">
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
