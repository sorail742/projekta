"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { COMPANY_INFO, RESPONSE_TIME_TEXT } from "@/data/company";

const SERVICES_OPTIONS = [
  "Développement web et mobile",
  "Création graphique et identité visuelle",
  "Portfolios et présence numérique",
  "Gestion des réseaux sociaux et communication digitale",
  "Formations et accompagnement informatique",
  "Autre demande / Collaboration",
];

interface ContactFormProps {
  initialService?: string;
}

export function ContactForm({ initialService = "" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService || SERVICES_OPTIONS[0],
    subject: "",
    message: "",
  });

  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    // Validation stricte côté client
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setStatus("error");
      setErrorMessage("Veuillez renseigner votre nom complet (au moins 2 caractères).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setStatus("error");
      setErrorMessage("Veuillez renseigner une adresse email valide.");
      return;
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setStatus("error");
      setErrorMessage("Votre message est trop court (au moins 10 caractères requis).");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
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
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: SERVICES_OPTIONS[0],
          subject: "",
          message: "",
        });
        setHoneypot("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Une erreur est survenue lors de l'envoi.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Impossible de joindre le serveur. Vérifiez votre connexion.");
    }
  };

  return (
    <div className="rounded-panel border border-ink/[0.08] bg-white p-6 shadow-card sm:p-9">
      {status === "success" ? (
        <div role="status" aria-live="polite" className="space-y-4 py-12 text-center">
          <div className="h-14 w-14 rounded-full bg-primary-50 text-primary mx-auto flex items-center justify-center border border-primary/20">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="text-xl font-light text-ink">
            Votre message a bien été <span className="font-semibold text-primary">envoyé !</span>
          </h3>
          <p className="text-sm text-ink-muted max-w-md mx-auto leading-relaxed font-normal">
            Merci de contacter PROJEKTA. Notre équipe a bien reçu votre message. {RESPONSE_TIME_TEXT}
          </p>
          <div className="pt-4">
            <button
              onClick={() => setStatus("idle")}
              className="min-h-12 rounded-full border border-ink/[0.08] bg-surface-muted px-6 text-xs font-semibold uppercase tracking-wider text-ink transition-colors hover:bg-primary hover:text-white"
            >
              Envoyer un autre message
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-busy={status === "loading"}
          aria-describedby={status === "error" ? "form-error" : undefined}
          className="space-y-6"
        >
          {/* Protection anti-spam honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="_gotcha">Champ anti-robot</label>
            <input
              type="text"
              id="_gotcha"
              name="_gotcha"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {status === "error" && (
            <div
              id="form-error"
              role="alert"
              aria-live="assertive"
              className="flex items-start gap-2.5 rounded-2xl border border-ink/20 bg-ink/5 p-4 text-xs text-ink sm:text-sm"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-secondary" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Nom complet */}
            <div className="space-y-1.5">
              <label
                htmlFor="name"
                className="tagline-label text-[10px] text-ink block font-semibold"
              >
                Nom complet <span className="text-primary">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex. Mamadou Diallo"
                autoComplete="name"
                className="min-h-12 w-full rounded-2xl border border-ink/[0.08] bg-surface-muted px-4 py-3 text-sm font-normal text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="tagline-label text-[10px] text-ink block font-semibold"
              >
                Adresse e-mail <span className="text-primary">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="nom@exemple.com"
                autoComplete="email"
                className="min-h-12 w-full rounded-2xl border border-ink/[0.08] bg-surface-muted px-4 py-3 text-sm font-normal text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Téléphone */}
            <div className="space-y-1.5">
              <label
                htmlFor="phone"
                className="tagline-label text-[10px] text-ink block font-semibold"
              >
                Numéro de téléphone
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+224 6XX XX XX XX"
                autoComplete="tel"
                className="min-h-12 w-full rounded-2xl border border-ink/[0.08] bg-surface-muted px-4 py-3 text-sm font-normal text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Service recherché */}
            <div className="space-y-1.5">
              <label
                htmlFor="service"
                className="tagline-label text-[10px] text-ink block font-semibold"
              >
                Service recherché
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="min-h-12 w-full rounded-2xl border border-ink/[0.08] bg-surface-muted px-4 py-3 text-sm font-normal text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {SERVICES_OPTIONS.map((srv, idx) => (
                  <option key={idx} value={srv}>
                    {srv}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Objet de la demande */}
          <div className="space-y-1.5">
            <label
              htmlFor="subject"
              className="tagline-label text-[10px] text-ink block font-semibold"
            >
              Objet de la demande
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Ex. Création de site web pour notre nouveau restaurant"
              className="min-h-12 w-full rounded-2xl border border-ink/[0.08] bg-surface-muted px-4 py-3 text-sm font-normal text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          {/* Description du projet */}
          <div className="space-y-1.5">
            <label
              htmlFor="message"
              className="tagline-label text-[10px] text-ink block font-semibold"
            >
              Description de votre projet ou question <span className="text-primary">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Décrivez vos besoins, vos idées, vos délais souhaités ou posez vos questions..."
              className="min-h-[140px] w-full rounded-2xl border border-ink/[0.08] bg-surface-muted px-4 py-3 text-sm font-normal text-ink transition-all focus:border-primary focus:bg-white focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-8 text-xs font-semibold uppercase tracking-wider text-white shadow-soft transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Envoi en cours...</span>
              </>
            ) : (
              <>
                <span>Envoyer ma demande</span>
                <Send className="h-3.5 w-3.5" />
              </>
            )}
          </button>
          <div className="pt-4 border-t border-ink/[0.06] text-center text-xs text-ink-muted space-y-2">
            <p>En cas de difficulté avec le formulaire, contactez-nous directement :</p>
            <div className="flex flex-col sm:flex-row justify-center gap-2 sm:gap-5">
              <a className="text-primary hover:underline" href={`mailto:${COMPANY_INFO.email}`}>
                {COMPANY_INFO.email}
              </a>
              <a
                className="text-primary hover:underline"
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
