import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ChevronDown,
  ClipboardList,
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
          <div className="mt-9 grid gap-3.5 sm:grid-cols-2">
            <a
              href={COMPANY_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-primary group inline-flex min-h-14 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-primary px-6 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover hover:shadow-[0_18px_44px_rgba(79,167,100,0.45)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              <span>Échanger sur WhatsApp</span>
            </a>
            <a
              href="#formulaire-contact"
              className="cta-fill cta-fill-ink group inline-flex min-h-14 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-ink px-6 py-4 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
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
              Image libre de droits, pas une réalisation PROJEKTA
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
            {/* Cycle 84 (design, directive anti repetition de Sory) :
                la carte WhatsApp sombre, copie du bouton du hero et
                du panneau suivant, devient le guide propre a cette
                page : quel canal choisir selon le besoin, en clair,
                lignes en cascade elastique facon Rive, aucun bouton
                repete, etat de repos visible, reduced-motion. */}
            <article className="group space-y-5 rounded-panel border-2 border-primary/50 bg-[#EAF6EE] p-6 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8">
            <Badge variant="accent" className="border-primary/40 bg-white text-sm font-extrabold text-ink">
              <MessageCircle aria-hidden="true" className="h-5 w-5 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
              Quel canal choisir ?
            </Badge>
            <h2 className="text-[1.7rem] font-extrabold leading-tight tracking-[-0.01em] text-ink sm:text-3xl">
              Le bon canal selon votre besoin
            </h2>
            <ul className="pole-pop-list space-y-3">
              <li className="flex items-start gap-4 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_10px_28px_rgba(79,167,100,0.4)]">
                  <MessageCircle aria-hidden="true" className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold leading-snug text-ink">WhatsApp, pour aller vite</span>
                  <span className="mt-1 block text-base font-medium leading-relaxed text-ink/85">Une question courte, un premier échange, une photo de votre besoin.</span>
                </span>
              </li>
              <li className="flex items-start gap-4 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-white shadow-card">
                  <ClipboardList aria-hidden="true" className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold leading-snug text-ink">Le formulaire, pour un projet</span>
                  <span className="mt-1 block text-base font-medium leading-relaxed text-ink/85">Décrivez le besoin en détail, nous étudions tout avant de répondre.</span>
                </span>
              </li>
              <li className="flex items-start gap-4 rounded-2xl border-2 border-ink/10 bg-white px-5 py-4 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-white shadow-[0_10px_28px_rgba(61,116,172,0.4)]">
                  <Mail aria-hidden="true" className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold leading-snug text-ink">L&apos;e-mail, pour l&apos;écrit</span>
                  <span className="mt-1 block text-base font-medium leading-relaxed text-ink/85">Demandes détaillées et documents à transmettre.</span>
                </span>
              </li>
            </ul>
          </article>
            </StaggerCard>

          <StaggerCard>
            {/* Cycle 105 (design, references de Sory : Active Theory,
                Lusion, Rive, logiques adaptees, aucun design copie).
                Avant, vu en ligne le 31 decembre 2026 : quatre
                petites cartes blanches identiques empilees sous le
                guide des canaux, chacune repetant en petit ce que
                le guide vient de dire. Apres : un seul grand panneau
                Coordonnees directes, mot geant en fond qui glisse au
                survol, les quatre coordonnees en grille deux par
                deux, valeurs en tres grandes ecritures touchables,
                phrases repetees retirees, icones elastiques facon
                Rive. Etat de repos visible, reduced-motion coupe
                tout, rien invente, aucun tiret decoratif. */}
            <article className="group relative overflow-hidden rounded-panel border-2 border-ink/15 bg-white p-6 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-6 select-none text-[5.5rem] font-extrabold leading-none tracking-tight text-ink/[0.05] transition-transform duration-700 ease-out group-hover:-translate-x-3 motion-reduce:transition-none"
              >
                Direct
              </span>
              <p className="relative flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                Coordonnées directes
              </p>
              <h2 className="relative mt-3 text-[1.9rem] font-extrabold leading-tight tracking-[-0.01em] text-ink sm:text-4xl">
                Écrivez, appelez, suivez
              </h2>
              <div className="relative mt-6 grid gap-3 sm:grid-cols-2">
                <div className="group/cell rounded-2xl border-2 border-primary/40 bg-[#EAF6EE] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_10px_28px_rgba(79,167,100,0.4)] transition-transform duration-300 group-hover/cell:-rotate-6 group-hover/cell:scale-110 motion-reduce:transition-none">
                    <Mail aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                    Adresse e-mail
                  </h3>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-1 inline-flex min-h-11 items-center break-all text-lg font-extrabold leading-snug text-ink underline-offset-4 transition hover:text-primary hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <div className="group/cell rounded-2xl border-2 border-secondary/40 bg-[#EAF2FA] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-white shadow-[0_10px_28px_rgba(61,116,172,0.4)] transition-transform duration-300 group-hover/cell:-rotate-6 group-hover/cell:scale-110 motion-reduce:transition-none">
                    <Phone aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                    Téléphone professionnel
                  </h3>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                    className="mt-1 inline-flex min-h-11 items-center text-xl font-extrabold leading-snug text-ink underline-offset-4 transition hover:text-primary hover:underline"
                  >
                    {COMPANY_INFO.phone}
                  </a>
                </div>
                <div className="group/cell rounded-2xl border-2 border-secondary/40 bg-[#EAF2FA] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-white shadow-[0_10px_28px_rgba(61,116,172,0.4)] transition-transform duration-300 group-hover/cell:-rotate-6 group-hover/cell:scale-110 motion-reduce:transition-none">
                    <MapPin aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                    Localisation &amp; Siège
                  </h3>
                  <p className="mt-1 flex min-h-11 items-center text-xl font-extrabold leading-snug text-ink">
                    {COMPANY_INFO.address.city},{' '}{COMPANY_INFO.address.country}
                  </p>
                  <p className="text-base font-medium leading-relaxed text-ink/85">
                    Interventions en Guinée, dans la sous-région et à distance avec l&apos;international.
                  </p>
                </div>
                {COMPANY_INFO.socialLinks.facebook && (
                  <div className="group/cell rounded-2xl border-2 border-primary/40 bg-[#EAF6EE] p-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-[0_10px_28px_rgba(79,167,100,0.4)] transition-transform duration-300 group-hover/cell:-rotate-6 group-hover/cell:scale-110 motion-reduce:transition-none">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-6 w-6"
                      >
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                      </svg>
                    </span>
                    <h3 className="mt-4 text-sm font-extrabold uppercase tracking-[0.14em] text-primary-700">
                      Réseaux Sociaux
                    </h3>
                    <a
                      href={COMPANY_INFO.socialLinks.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-lg font-extrabold leading-snug text-ink underline-offset-4 transition hover:text-secondary hover:underline"
                    >
                      Page Facebook officielle <span aria-hidden="true">↗</span>
                    </a>
                    <p className="text-base font-medium leading-relaxed text-ink/85">
                      Suivez nos actualités, publications et projets récents.
                    </p>
                  </div>
                )}
              </div>
            </article>
          </StaggerCard>

          <StaggerCard>
            <article className="group space-y-4 rounded-panel border-2 border-ink bg-ink p-6 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8">
              <h2 className="text-2xl font-extrabold leading-tight text-white sm:text-[1.7rem]">
                {RESPONSE_TIME_TEXT}
              </h2>
              <p className="text-[17px] font-medium leading-relaxed text-white/85">
                Décrivez votre besoin, nous étudions votre demande en toute confidentialité et nous revenons vers vous avec un devis gratuit, sans engagement.
              </p>
              <Link
                href="/devis"
                className="cta-fill cta-fill-white group inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-4 text-base font-extrabold text-ink transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
              >
                <span>Demander un devis gratuit</span>
              </Link>
            </article>
          </StaggerCard>
        </aside>
        </StaggerGrid>

        <ScrollReveal delay={0.1} className="lg:col-span-7">
          <ContactForm />
          <div className="mt-6 rounded-panel border-2 border-ink bg-ink p-6 text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8">
            <p className="flex items-center gap-3 text-base font-extrabold uppercase tracking-[0.18em] text-[#5EE089]">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
              Après votre message
            </p>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Voici la suite, étape par étape
            </h2>
            <ol className="pole-pop-list mt-6 grid gap-3 sm:grid-cols-3">
              <li className="rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                <span aria-hidden="true" className="text-4xl font-extrabold leading-none text-[#5EE089]">1</span>
                <p className="mt-3 text-lg font-extrabold leading-snug text-white">Écoute de vos besoins</p>
                <p className="mt-2 text-base font-medium leading-relaxed text-white/85">Prise de contact et compréhension de votre projet.</p>
              </li>
              <li className="rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                <span aria-hidden="true" className="text-4xl font-extrabold leading-none text-[#7AB4E8]">2</span>
                <p className="mt-3 text-lg font-extrabold leading-snug text-white">Proposition avec devis</p>
                <p className="mt-2 text-base font-medium leading-relaxed text-white/85">Analyse technique et proposition personnalisée.</p>
              </li>
              <li className="rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-5 shadow-card transition-transform duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 motion-reduce:transition-none">
                <span aria-hidden="true" className="text-4xl font-extrabold leading-none text-[#5EE089]">3</span>
                <p className="mt-3 text-lg font-extrabold leading-snug text-white">Conception validée avec vous</p>
                <p className="mt-2 text-base font-medium leading-relaxed text-white/85">Maquette présentée puis validée avant réalisation.</p>
              </li>
            </ol>
          </div>
        </ScrollReveal>
      </section>

      <section className="mx-auto mt-14 max-w-7xl border-t border-ink/10 px-4 pt-12 sm:px-6 lg:mt-16 lg:px-8">
        <ScrollReveal>
          <header className="mb-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="text-base font-extrabold uppercase tracking-[0.18em] text-primary-700">Questions fréquentes</span>
              <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-ink">
                Tout ce que vous devez savoir avant de nous contacter
              </h2>
              <p className="mt-5 max-w-[36rem] text-lg font-medium leading-relaxed text-ink/85">
                Les réponses aux questions que nos clients nous posent le plus souvent, avant même le premier échange.
              </p>
            </div>
            <div className="rounded-panel border-2 border-secondary/50 bg-[#EAF2FA] p-7 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:transition-none sm:p-8 lg:col-span-5">
              <p className="text-2xl font-extrabold leading-tight text-ink">
                Une question plus précise ?
              </p>
              <p className="mt-3 text-[17px] font-medium leading-relaxed text-ink/85">
                Votre question ne figure pas dans la liste ? Écrivez-nous directement, un interlocuteur dédié vous répond.
              </p>
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-cta-primary mt-6 inline-flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-primary px-7 py-4 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
              >
                <MessageCircle aria-hidden="true" className="h-5 w-5" />
                <span>Poser ma question sur WhatsApp</span>
              </a>
            </div>
          </header>
        </ScrollReveal>

        <StaggerGrid className="grid gap-3 md:grid-cols-2">
          {FAQS_DATA.map((faq) => (
            <StaggerCard key={faq.question} className="h-full">
            <details className="smooth-details group h-full rounded-card border-2 border-ink/15 bg-white px-6 shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:border-primary/60 hover:shadow-card-hover motion-reduce:transition-none">
              <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-3 py-4 text-lg font-extrabold leading-snug text-ink focus-visible:outline sm:text-xl">
                <span className="flex items-start gap-3.5">
                  <HelpCircle
                    aria-hidden="true"
                    className="mt-0.5 h-9 w-9 shrink-0 rounded-full bg-primary p-2 text-white shadow-[0_8px_22px_rgba(79,167,100,0.4)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  />
                  {faq.question}
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-10 w-10 shrink-0 rounded-full bg-ink p-2.5 text-white transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="pb-7 pl-12 text-[17px] font-medium leading-relaxed text-ink/85">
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
