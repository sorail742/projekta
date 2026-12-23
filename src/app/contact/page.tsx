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
    <div className="pb-14 pt-28 md:pb-16 md:pt-32">
      {/* Cycle 23 (design) — Contact en couverture éditoriale, références
          de Sory du 22 décembre au soir (écritures et boutons qui
          ressortent, niveau Active Theory / Lusion / Rive adapté).
          Avant : en-tête 100 % texte, titre léger, aucun visuel.
          Après : titre énorme et gras à gauche, grande image des
          domaines à droite, deux boutons très visibles dès l'arrivée.
          L'image est une illustration du domaine, pas une réalisation. */}
      <header className="mx-auto mb-10 grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:mb-12 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <ScrollReveal className="lg:col-span-6">
          <span aria-hidden="true" className="pastilles-vivantes"><span className="pastille pastille-verte" /><span className="pastille pastille-bleue" /><span className="pastille pastille-encre" /></span>
          <p className="mt-6 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
            Échange &amp; Prise de Contact
          </p>
          <h1 className="mt-4 text-[clamp(2.9rem,6vw,5.2rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
            <span className="hero-line-mask"><span className="hero-line hero-line-1">Parlons de</span></span>
            <span className="hero-line-mask"><span className="hero-line hero-line-2">votre projet</span></span>
            <span className="hero-line-mask"><span className="hero-line hero-line-3">dès aujourd&apos;hui.</span></span>
          </h1>
          <p className="mt-7 max-w-[34rem] text-lg font-medium leading-relaxed text-ink/80 sm:text-xl">
            Une question, une idée ou un projet à lancer ? Remplissez notre formulaire ou contactez-nous directement sur WhatsApp pour un premier échange rapide.
          </p>
          <div className="mt-9 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-primary group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-primary px-9 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              <span>Échanger sur WhatsApp</span>
            </a>
            <a
              href="#formulaire-contact"
              className="cta-fill cta-fill-ink group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-ink px-9 py-4 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97]"
            >
              <span>Remplir le formulaire</span>
              <ArrowDown
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-1"
              />
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="lg:col-span-6">
          <figure className="group relative">
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 h-full w-full rounded-panel border border-primary/40 sm:-right-5 sm:-top-5"
            />
            <div className="relative aspect-[4/3] overflow-hidden rounded-panel shadow-card ring-1 ring-ink/10 sm:aspect-[16/10] lg:aspect-[4/3]">
              <Image
                src="/images/support-client-casque.svg"
                alt="Conseillers africains avec casque audio répondant aux clients devant leurs ordinateurs"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="photo-reveal object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-5 text-base font-extrabold text-white sm:p-7 sm:text-lg">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                Présence numérique et services en ligne
              </figcaption>
            </div>
            <p className="mt-5 text-right text-sm font-semibold text-ink/70">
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
            <article className="group space-y-5 rounded-panel border-2 border-ink bg-ink p-6 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover sm:p-8">
            <Badge variant="accent" className="border-white/15 bg-white/10 text-sm font-extrabold text-white">
              <MessageCircle aria-hidden="true" className="h-5 w-5 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
              Canal le plus rapide
            </Badge>
            <h2 className="text-[1.7rem] font-extrabold leading-tight tracking-[-0.01em] text-white sm:text-3xl">
              Discutez directement avec nous sur{" "}
              <span className="text-primary">WhatsApp</span>
            </h2>
            <p className="text-[17px] font-medium leading-relaxed text-white/85">
              Échangez directement avec notre équipe. {RESPONSE_TIME_TEXT}
            </p>
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-primary inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover active:translate-y-0 active:scale-[0.97]"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              <span>Démarrer une conversation WhatsApp</span>
            </a>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="group flex items-start gap-4 rounded-card border-2 border-ink/10 bg-surface-muted p-5 transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-card sm:p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-card transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <Mail aria-hidden="true" className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">Adresse e-mail</h2>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="mt-1 inline-flex min-h-11 items-center break-all text-base font-extrabold text-ink underline-offset-4 transition hover:text-primary hover:underline sm:text-lg"
              >
                {COMPANY_INFO.email}
              </a>
              <p className="mt-1 text-[15px] font-medium text-ink/70">{RESPONSE_TIME_TEXT}</p>
            </div>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="group flex items-start gap-4 rounded-card border-2 border-ink/10 bg-surface-muted p-5 transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-card sm:p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-card transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <Phone aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                Téléphone professionnel
              </h2>
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                className="mt-1 inline-flex min-h-11 items-center text-base font-extrabold text-ink underline-offset-4 transition hover:text-primary hover:underline sm:text-lg"
              >
                {COMPANY_INFO.phone}
              </a>
              <p className="mt-1 text-[15px] font-medium text-ink/70">
                Échanges directs et prise en charge rapide.
              </p>
            </div>
          </article>
            </StaggerCard>

          <StaggerCard>
            <article className="group flex items-start gap-4 rounded-card border-2 border-ink/10 bg-surface-muted p-5 transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-card sm:p-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-card transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <MapPin aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                Localisation & Siège
              </h2>
              <p className="mt-1 text-base font-extrabold text-ink sm:text-lg">
                {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
              </p>
              <p className="mt-1 text-[15px] font-medium leading-relaxed text-ink/70">
                Interventions en Guinée, dans la sous-région et à distance avec l&apos;international.
              </p>
            </div>
          </article>
            </StaggerCard>

          {COMPANY_INFO.socialLinks.facebook && (
            <StaggerCard>
            <article className="group flex items-start gap-4 rounded-card border-2 border-ink/10 bg-surface-muted p-5 transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:border-ink/25 hover:shadow-card sm:p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-secondary shadow-card transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-6 w-6"
                >
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
              </span>
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                  Réseaux Sociaux
                </h2>
                <a
                  href={COMPANY_INFO.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-base font-extrabold text-ink underline-offset-4 transition hover:text-secondary hover:underline sm:text-lg"
                >
                  Page Facebook officielle <span aria-hidden="true">↗</span>
                </a>
                <p className="mt-1 text-[15px] font-medium text-ink/70">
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

      <section className="mx-auto mt-14 max-w-7xl border-t border-ink/10 px-4 pt-12 sm:px-6 lg:mt-16 lg:px-8">
        <ScrollReveal>
          <header className="mb-10 max-w-4xl">
          <span className="text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">Questions fréquentes</span>
          <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-ink">
            Tout ce que vous devez savoir avant de nous contacter
          </h2>
          </header>
        </ScrollReveal>

        <StaggerGrid className="grid gap-3 md:grid-cols-2">
          {FAQS_DATA.slice(0, 4).map((faq) => (
            <StaggerCard key={faq.question} className="h-full">
            <details className="smooth-details group h-full rounded-card border-2 border-ink/10 bg-surface-muted px-6 transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:border-ink/25 hover:shadow-card">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 py-3 text-base font-extrabold text-ink focus-visible:outline sm:text-lg">
                <span className="flex items-start gap-2.5">
                  <HelpCircle
                    aria-hidden="true"
                    className="mt-0.5 h-6 w-6 shrink-0 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  />
                  {faq.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-6 w-6 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-6 pl-9 text-[17px] font-medium leading-relaxed text-ink/80">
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
