"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { COMPANY_INFO, RESPONSE_TIME_TEXT } from "@/data/company";

const PROJECT_NATURES = [
  "Création d'un nouveau projet (de zéro)",
  "Refonte / Modernisation d'une solution existante",
  "Maintenance & Évolution technique",
  "Conseil stratégique & accompagnement",
];

const FEATURES_LIST = [
  "Site responsive mobile/tablette/PC",
  "Boutique e-commerce & catalogue produits",
  "Commande & redirection WhatsApp",
  "Formulaires avancés & devis interactifs",
  "Identité visuelle complète (Logo, Charte, Polices)",
  "Cartes de visite & flyers prêts pour impression",
  "Portfolio professionnel avec galerie filtrable",
  "Gestion et calendrier pour réseaux sociaux",
  "Optimisation du référencement naturel (SEO)",
  "Espace d'administration simple (gestion des textes)",
  "Formation à la prise en main",
];

const BUDGET_RANGES = [
  "Projet initial / Démarrage",
  "Projet standard",
  "Projet avancé / Sur-mesure",
  "Budget à définir selon les recommandations techniques",
];

const TIMELINES = [
  "Urgent (moins de 10 jours)",
  "Sous 1 mois",
  "Sous 2 à 3 mois",
  "Simple étude préalable / Pas d'urgence immédiate",
];

interface DevisFormProps {
  initialServiceId?: string;
}

/* Cycle 54 (animation, page Devis, références de Sory : Active Theory,
   Lusion, Rive — logiques adaptées, aucun design copié) : la grille des
   5 domaines laissait une 6e case vide (vu en ligne, directive Sory
   « aucun espace vide ») et la sélection était statique. Après : la
   6e case devient une carte « Autre besoin » pleine encre qui ouvre
   WhatsApp, chaque carte domaine réagit comme un ressort (soulèvement,
   numéro qui grandit et pivote, balayage lumineux vert→bleu au survol,
   coche qui pop en élastique à la sélection). Textes des domaines,
   options et logique d'envoi inchangés, rien inventé. */
/* Cycle 41 (design, page Devis, références de Sory : Active Theory,
   Lusion, Rive — logiques adaptées, aucun design copié) : le
   configurateur, vu pâle sur le site en ligne (cartes blanches à
   bordures grises, sélection à peine visible, titres d'étapes sages),
   passe au niveau du hero. Numéros d'étapes pleins en dégradé
   vert→bleu, titres massifs, cartes choisies en encre pleine avec
   coche verte très visible, champs bordés nets, bouton d'envoi
   64 px. Textes, options et logique d'envoi inchangés. */
function StepTitle({ number, children }: { number: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4">
      <span
        aria-hidden="true"
        className="bg-gradient-to-br from-primary to-[#2563EB] bg-clip-text text-5xl font-extrabold leading-none tracking-tight text-transparent sm:text-6xl"
      >
        {number}
      </span>
      <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
        {children}
      </h3>
    </div>
  );
}

const FIELD_CLASS =
  "min-h-16 w-full rounded-2xl border-2 border-ink/20 bg-white px-5 py-3.5 text-base font-semibold text-ink transition-all placeholder:font-medium placeholder:text-ink-light focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/25";

export function DevisForm({ initialServiceId = "" }: DevisFormProps) {
  const initialService =
    SERVICES_DATA.find((s) => s.id === initialServiceId)?.title ||
    SERVICES_DATA[0].title;

  const [formData, setFormData] = useState({
    serviceType: initialService,
    projectNature: PROJECT_NATURES[0],
    mainNeeds: [] as string[],
    features: [] as string[],
    estimatedBudget: BUDGET_RANGES[3],
    timeline: TIMELINES[1],
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    clientCompany: "",
    projectDescription: "",
  });

  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [invalidField, setInvalidField] = useState<string | null>(null);

  const toggleFeature = (feature: string) => {
    setFormData((prev) => {
      const exists = prev.features.includes(feature);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((f) => f !== feature)
          : [...prev.features, feature],
      };
    });
  };

  // Erreur claire : message annonce, champ fautif marque et focus ramene dessus
  const failValidation = (fieldId: string, message: string) => {
    setStatus("error");
    setErrorMessage(message);
    setInvalidField(fieldId);
    document.getElementById(fieldId)?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setInvalidField(null);

    // Validation stricte côté client, dans l'ordre des champs du formulaire
    if (!formData.clientName.trim() || formData.clientName.trim().length < 2) {
      failValidation(
        "clientName",
        "Veuillez renseigner votre nom complet (au moins 2 caractères).",
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.clientEmail.trim() || !emailRegex.test(formData.clientEmail.trim())) {
      failValidation("clientEmail", "Veuillez renseigner une adresse email valide.");
      return;
    }

    if (!formData.clientPhone.trim()) {
      failValidation(
        "clientPhone",
        "Veuillez renseigner votre numéro de téléphone ou WhatsApp.",
      );
      return;
    }

    if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 10) {
      failValidation(
        "projectDescription",
        "Veuillez décrire votre projet (au moins 10 caractères).",
      );
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          _gotcha: honeypot,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setHoneypot("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Une erreur est survenue lors de l'envoi.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Impossible de joindre le serveur. Veuillez vérifier votre connexion.");
    }
  };

  return (
    <div className="rounded-[2rem] border-2 border-ink/10 bg-white p-7 shadow-card-hover sm:p-12">
      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="py-16 text-center space-y-4 animate-in fade-in"
        >
          <div className="h-20 w-20 rounded-full bg-primary-50 text-primary mx-auto flex items-center justify-center border border-primary/20">
            <CheckCircle2 className="h-11 w-11" />
          </div>
          <h3 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Demande de devis enregistrée avec <span className="text-primary">succès !</span>
          </h3>
          <p className="text-ink-muted text-lg max-w-lg mx-auto leading-relaxed">
            Merci de faire confiance à PROJEKTA. Notre équipe analyse vos spécifications et vous transmettra une estimation personnalisée. {RESPONSE_TIME_TEXT}
          </p>
          <div className="pt-6 flex justify-center gap-4">
            <button
              onClick={() => {
                setStatus("idle");
                setFormData({
                  serviceType: SERVICES_DATA[0].title,
                  projectNature: PROJECT_NATURES[0],
                  mainNeeds: [],
                  features: [],
                  estimatedBudget: BUDGET_RANGES[3],
                  timeline: TIMELINES[1],
                  clientName: "",
                  clientEmail: "",
                  clientPhone: "",
                  clientCompany: "",
                  projectDescription: "",
                });
              }}
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-ink px-8 py-4 text-base font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-primary active:translate-y-0 active:scale-[0.97]"
            >
              Soumettre une autre demande
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-busy={status === "loading"}
          onInput={(e) => {
            if ((e.target as HTMLElement).id === invalidField) {
              setInvalidField(null);
            }
          }}
          className="space-y-12"
        >
          {/* Protection anti-spam honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="_devis_gotcha">Ne pas renseigner ce champ</label>
            <input
              type="text"
              id="_devis_gotcha"
              name="_gotcha"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {status === "error" && (
            <div
              id="devis-form-error"
              role="alert"
              className="flex items-start gap-3 rounded-2xl border-2 border-secondary bg-secondary-50 p-5 text-base font-bold text-ink"
            >
              <AlertCircle aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-secondary" strokeWidth={2.5} />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Étape 1 : Domaine de service */}
          <div className="space-y-5">
            <StepTitle number="1">
              Sélectionnez le domaine principal de votre projet{" "}
              <span className="text-primary">*</span>
            </StepTitle>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES_DATA.map((srv) => {
                const isSelected = formData.serviceType === srv.title;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, serviceType: srv.title }))
                    }
                    aria-pressed={isSelected}
                    className={`group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-3xl border-2 p-6 text-left transition-all duration-300 hover:-translate-y-1.5 active:scale-[0.97] ${
                      isSelected
                        ? "-translate-y-1 border-ink bg-ink text-white shadow-card-hover"
                        : "border-ink/15 bg-white text-ink hover:-translate-y-1 hover:border-primary hover:shadow-card"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary/15 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full motion-reduce:transition-none"
                    />
                    <span className="relative flex items-start justify-between gap-3">
                      <span
                        className={`bg-gradient-to-br from-primary to-[#2563EB] bg-clip-text text-4xl font-extrabold leading-none text-transparent transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-125 motion-reduce:transform-none ${
                          isSelected ? "scale-110" : ""
                        }`}
                      >
                        {srv.number}
                      </span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="flex h-9 w-9 shrink-0 animate-[check-pop_0.45s_cubic-bezier(0.34,1.8,0.64,1)_both] items-center justify-center rounded-full bg-primary text-lg font-extrabold text-white shadow-[0_10px_24px_rgba(79,167,100,0.55)] motion-reduce:animate-none"
                        >
                          ✓
                        </span>
                      )}
                    </span>
                    <span className="relative mt-4 text-lg font-extrabold leading-snug">
                      {srv.title}
                    </span>
                  </button>
                );
              })}
              {/* 6e case : plus de vide, une vraie porte de sortie */}
              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-3xl border-2 border-ink bg-ink p-6 text-left text-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover active:scale-[0.97]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#5EE089]/25 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full motion-reduce:transition-none"
                />
                <span className="relative flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#5EE089] text-[#0E281C] transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none">
                    <MessageCircle aria-hidden="true" strokeWidth={2.5} className="h-7 w-7" />
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={2.5}
                    className="h-7 w-7 text-[#5EE089] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transform-none"
                  />
                </span>
                <span className="relative mt-4">
                  <span className="block text-lg font-extrabold leading-snug">
                    Autre besoin, ou pas encore sûr ?
                  </span>
                  <span className="mt-1 block text-base font-semibold leading-snug text-white/85">
                    Écrivez-nous sur WhatsApp, on vous oriente.
                  </span>
                </span>
              </a>
            </div>
          </div>

          {/* Étape 2 : Nature du projet */}
          <div className="space-y-5">
            <StepTitle number="2">Nature de votre projet</StepTitle>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {PROJECT_NATURES.map((nature, idx) => (
                <label
                  key={idx}
                  className={`flex min-h-16 cursor-pointer items-center gap-4 rounded-3xl border-2 p-5 text-base font-bold transition-all duration-300 sm:text-lg ${
                    formData.projectNature === nature
                      ? "-translate-y-0.5 border-ink bg-ink text-white shadow-card-hover"
                      : "border-ink/15 bg-white text-ink hover:-translate-y-0.5 hover:border-primary hover:shadow-card"
                  }`}
                >
                  <input
                    type="radio"
                    name="projectNature"
                    checked={formData.projectNature === nature}
                    onChange={() =>
                      setFormData((prev) => ({ ...prev, projectNature: nature }))
                    }
                    className="h-6 w-6 shrink-0 accent-primary"
                  />
                  <span>{nature}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Étape 3 : Fonctionnalités & besoins souhaités */}
          <div className="space-y-5">
            <StepTitle number="3">
              Besoins & fonctionnalités clés souhaitées (cochez ce qui s&apos;applique)
            </StepTitle>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES_LIST.map((feat, idx) => {
                const checked = formData.features.includes(feat);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    aria-pressed={checked}
                    className={`flex min-h-16 items-center gap-3.5 rounded-3xl border-2 p-5 text-left text-base font-bold leading-snug transition-all duration-300 active:scale-[0.98] ${
                      checked
                        ? "-translate-y-0.5 border-ink bg-ink text-white shadow-card-hover"
                        : "border-ink/15 bg-white text-ink hover:-translate-y-0.5 hover:border-primary hover:shadow-card"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 text-base font-extrabold ${
                        checked
                          ? "border-primary bg-primary text-white"
                          : "border-ink/30 bg-white text-transparent"
                      }`}
                    >
                      {checked ? "✓" : ""}
                    </span>
                    <span>{feat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Étape 4 : Délais et Budget indicatif */}
          <div className="space-y-5">
            <StepTitle number="4">Délai cible et budget estimatif</StepTitle>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2.5">
              <label className="block text-lg font-extrabold text-ink">
                Délai cible de livraison
              </label>
              <select
                value={formData.timeline}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, timeline: e.target.value }))
                }
                className={FIELD_CLASS}
              >
                {TIMELINES.map((t, idx) => (
                  <option key={idx} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5">
              <label className="block text-lg font-extrabold text-ink">
                Fourchette budgétaire estimative (Facultatif)
              </label>
              <select
                value={formData.estimatedBudget}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    estimatedBudget: e.target.value,
                  }))
                }
                className={FIELD_CLASS}
              >
                {BUDGET_RANGES.map((b, idx) => (
                  <option key={idx} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            </div>
          </div>

          {/* Étape 5 : Coordonnées du demandeur */}
          <div className="space-y-5 border-t-2 border-ink/10 pt-10">
            <StepTitle number="5">Vos coordonnées de contact</StepTitle>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="space-y-2.5">
                <label
                  htmlFor="clientName"
                  className="block text-lg font-extrabold text-ink"
                >
                  Votre nom complet <span className="text-primary">*</span>
                </label>
                <input
                  id="clientName"
                  name="clientName"
                  autoComplete="name"
                  aria-invalid={invalidField === "clientName"}
                  aria-describedby={
                    invalidField === "clientName"
                      ? "devis-form-error"
                      : undefined
                  }
                  type="text"
                  required
                  value={formData.clientName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      clientName: e.target.value,
                    }))
                  }
                  placeholder="Mamadou Barry"
                  className={FIELD_CLASS}
                />
              </div>

              <div className="space-y-2.5">
                <label
                  htmlFor="clientEmail"
                  className="block text-lg font-extrabold text-ink"
                >
                  Adresse e-mail <span className="text-primary">*</span>
                </label>
                <input
                  id="clientEmail"
                  name="clientEmail"
                  autoComplete="email"
                  aria-invalid={invalidField === "clientEmail"}
                  aria-describedby={
                    invalidField === "clientEmail"
                      ? "devis-form-error"
                      : undefined
                  }
                  type="email"
                  required
                  value={formData.clientEmail}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      clientEmail: e.target.value,
                    }))
                  }
                  placeholder="nom@entreprise.com"
                  className={FIELD_CLASS}
                />
              </div>

              <div className="space-y-2.5">
                <label
                  htmlFor="clientPhone"
                  className="block text-lg font-extrabold text-ink"
                >
                  Téléphone / WhatsApp <span className="text-primary">*</span>
                </label>
                <input
                  id="clientPhone"
                  name="clientPhone"
                  autoComplete="tel"
                  aria-invalid={invalidField === "clientPhone"}
                  aria-describedby={
                    invalidField === "clientPhone"
                      ? "devis-form-error"
                      : undefined
                  }
                  type="tel"
                  required
                  value={formData.clientPhone}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      clientPhone: e.target.value,
                    }))
                  }
                  placeholder="+224 6XX XX XX XX"
                  className={FIELD_CLASS}
                />
              </div>

              <div className="space-y-2.5">
                <label
                  htmlFor="clientCompany"
                  className="block text-lg font-extrabold text-ink"
                >
                  Nom de l&apos;entreprise ou organisation (Optionnel)
                </label>
                <input
                  id="clientCompany"
                  name="clientCompany"
                  autoComplete="organization"
                  type="text"
                  value={formData.clientCompany}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      clientCompany: e.target.value,
                    }))
                  }
                  placeholder="Ex. Sahel Commerce SARL"
                  className={FIELD_CLASS}
                />
              </div>
            </div>
          </div>

          {/* Étape 6 : Description détaillée */}
          <div className="space-y-5">
            <StepTitle number="6">
              <label htmlFor="projectDescription">
                Description de votre projet & attentes spécifiques{" "}
                <span className="text-primary">*</span>
              </label>
            </StepTitle>
            <textarea
              id="projectDescription"
              name="projectDescription"
              aria-invalid={invalidField === "projectDescription"}
              aria-describedby={
                invalidField === "projectDescription"
                  ? "devis-form-error"
                  : undefined
              }
              rows={5}
              required
              value={formData.projectDescription}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  projectDescription: e.target.value,
                }))
              }
              placeholder="Expliquez-nous l'objectif du projet, votre secteur d'activité, vos inspirations ou les fonctionnalités indispensables..."
              className={FIELD_CLASS}
            />
          </div>

          {/* Bouton de soumission */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="hero-cta-primary group inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-extrabold text-white shadow-[0_14px_40px_rgba(79,167,100,0.4)] transition duration-300 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_20px_48px_rgba(79,167,100,0.5)] active:translate-y-0 active:scale-[0.98] disabled:opacity-50"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-6 w-6 animate-spin" />
                  <span>Traitement de votre devis...</span>
                </>
              ) : (
                <>
                  <span>Soumettre ma demande de devis gratuite</span>
                  <Send
                    aria-hidden="true"
                    strokeWidth={2.5}
                    className="h-6 w-6 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
            <p className="mt-5 text-center text-base font-bold text-ink">
              Sans engagement. Vos informations restent strictement confidentielles.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
