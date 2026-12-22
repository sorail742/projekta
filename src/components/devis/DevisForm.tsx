"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { RESPONSE_TIME_TEXT } from "@/data/company";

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
    <div className="bg-white rounded-3xl p-7 sm:p-12 shadow-card border border-ink/[0.08]">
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
              className="inline-flex min-h-14 items-center justify-center px-8 py-4 text-base font-bold text-ink bg-surface-muted hover:bg-primary hover:text-white rounded-full transition-colors border-2 border-ink/10 active:scale-[0.98]"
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
          className="space-y-9"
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
              className="p-5 rounded-2xl bg-ink/5 border border-ink/20 text-ink text-base font-medium flex items-start gap-3"
            >
              <AlertCircle aria-hidden="true" className="h-6 w-6 shrink-0 text-secondary mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Étape 1 : Domaine de service */}
          <div className="space-y-3.5">
            <label className="block text-lg font-bold tracking-tight text-ink sm:text-xl">
              1. Sélectionnez le domaine principal de votre projet{" "}
              <span className="text-primary">*</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SERVICES_DATA.map((srv) => {
                const isSelected = formData.serviceType === srv.title;
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, serviceType: srv.title }))
                    }
                    className={`min-h-[104px] p-5 rounded-2xl border-2 text-left transition-all duration-200 flex flex-col justify-between active:scale-[0.99] ${
                      isSelected
                        ? "border-primary bg-primary-50/60 ring-1 ring-primary/40 text-ink shadow-soft"
                        : "border-ink/[0.08] hover:border-ink/20 hover:bg-surface-muted text-ink-muted"
                    }`}
                  >
                    <span className="text-sm font-extrabold text-primary mb-2">
                      {srv.number}
                    </span>
                    <span className="text-base font-bold leading-snug text-ink">
                      {srv.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Étape 2 : Nature du projet */}
          <div className="space-y-3.5">
            <label className="block text-lg font-bold tracking-tight text-ink sm:text-xl">
              2. Nature de votre projet
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROJECT_NATURES.map((nature, idx) => (
                <label
                  key={idx}
                  className={`flex min-h-14 items-center gap-3.5 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-200 text-[15px] sm:text-base ${
                    formData.projectNature === nature
                      ? "border-primary bg-primary-50/40 font-medium text-ink shadow-soft"
                      : "border-ink/[0.08] hover:bg-surface-muted text-ink-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="projectNature"
                    checked={formData.projectNature === nature}
                    onChange={() =>
                      setFormData((prev) => ({ ...prev, projectNature: nature }))
                    }
                    className="h-5 w-5 shrink-0 accent-primary"
                  />
                  <span>{nature}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Étape 3 : Fonctionnalités & besoins souhaités */}
          <div className="space-y-3.5">
            <label className="block text-lg font-bold tracking-tight text-ink sm:text-xl">
              3. Besoins & fonctionnalités clés souhaitées (cochez ce qui s&apos;applique)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {FEATURES_LIST.map((feat, idx) => {
                const checked = formData.features.includes(feat);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`flex min-h-14 items-center gap-3 p-4 rounded-2xl border-2 text-left text-[15px] leading-snug transition-all duration-200 active:scale-[0.99] ${
                      checked
                        ? "border-primary bg-primary-50/50 text-ink font-medium shadow-soft"
                        : "border-ink/[0.08] hover:bg-surface-muted text-ink-muted"
                    }`}
                  >
                    <span
                      className={`h-6 w-6 rounded-md flex items-center justify-center shrink-0 border-2 text-sm ${
                        checked
                          ? "bg-primary border-primary text-white font-bold"
                          : "border-ink/20 bg-white"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-base font-bold text-ink">
                Délai cible de livraison
              </label>
              <select
                value={formData.timeline}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, timeline: e.target.value }))
                }
                className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {TIMELINES.map((t, idx) => (
                  <option key={idx} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-base font-bold text-ink">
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
                className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                {BUDGET_RANGES.map((b, idx) => (
                  <option key={idx} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Étape 5 : Coordonnées du demandeur */}
          <div className="space-y-4 pt-4 border-t border-ink/[0.06]">
            <h4 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
              4. Vos coordonnées de contact
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="clientName"
                  className="block text-base font-bold text-ink"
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
                  className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="clientEmail"
                  className="block text-base font-bold text-ink"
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
                  className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="clientPhone"
                  className="block text-base font-bold text-ink"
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
                  className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="clientCompany"
                  className="block text-base font-bold text-ink"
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
                  className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>
          </div>

          {/* Étape 6 : Description détaillée */}
          <div className="space-y-1.5">
            <label
              htmlFor="projectDescription"
              className="block text-base font-bold text-ink"
            >
              Description de votre projet & attentes spécifiques{" "}
              <span className="text-primary">*</span>
            </label>
            <textarea
              id="projectDescription"
              name="projectDescription"
              aria-invalid={invalidField === "projectDescription"}
              aria-describedby={
                invalidField === "projectDescription"
                  ? "devis-form-error"
                  : undefined
              }
              rows={4}
              required
              value={formData.projectDescription}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  projectDescription: e.target.value,
                }))
              }
              placeholder="Expliquez-nous l'objectif du projet, votre secteur d'activité, vos inspirations ou les fonctionnalités indispensables..."
              className="min-h-14 w-full rounded-2xl border border-ink/10 bg-surface-muted px-5 py-3.5 text-base text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {/* Bouton de soumission */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="group w-full inline-flex min-h-14 items-center justify-center gap-3 px-8 py-4 text-base font-bold text-white bg-primary hover:bg-primary-hover rounded-full shadow-soft hover:shadow-card disabled:opacity-50 transition-all duration-200 active:scale-[0.99]"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Traitement de votre devis...</span>
                </>
              ) : (
                <>
                  <span>Soumettre ma demande de devis gratuite</span>
                  <Send className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </>
              )}
            </button>
            <p className="mt-4 text-center text-[15px] text-ink-muted">
              Sans engagement. Vos informations restent strictement confidentielles.
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
