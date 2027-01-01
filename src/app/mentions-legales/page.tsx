import React from "react";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { COMPANY_INFO } from "@/data/company";
import { LEGAL_INFO } from "@/data/legal";
import { SITE_URL } from "@/lib/site";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Mentions légales",
  "Consultez les informations légales et les coordonnées de contact du site PROJEKTA.",
  "/mentions-legales",
);

export default function MentionsLegalesPage() {
  const legalDetails = [
    { label: "Forme juridique", value: LEGAL_INFO.legalForm },
    { label: "Capital social", value: LEGAL_INFO.shareCapital },
    {
      label: "Numéro d'immatriculation / RCCM / NIF",
      value: LEGAL_INFO.registrationNumber,
    },
    { label: "Adresse physique du siège", value: LEGAL_INFO.officeAddress },
    {
      label: "Directeur de la publication",
      value: LEGAL_INFO.publicationDirector,
    },
  ].flatMap(({ label, value }) => {
    const normalizedValue = value?.trim();
    return normalizedValue ? [{ label, value: normalizedValue }] : [];
  });

  return (
    <LegalPageShell
      badge="Cadre Réglementaire"
      titleLines={["Mentions", "Légales"]}
      imageSrc="/images/securite-code-vert.svg"
      imageAlt="Professionnelle africaine travaillant sur son ordinateur dans un bureau lumineux"
      imageCaption="Illustration : sécurité numérique"
      otherPageHref="/politique-de-confidentialite"
      otherPageLabel="Politique de confidentialité"
      accent="vert"
      sommaire={[
        { id: "editeur", label: "Éditeur de la plateforme" },
        { id: "hebergement", label: "Hébergement" },
        { id: "propriete-intellectuelle", label: "Propriété intellectuelle" },
        { id: "responsabilite", label: "Responsabilité et liens" },
        { id: "droit-applicable", label: "Droit applicable" },
      ]}
    >
          <section id="editeur">
            <h2>
              1. Éditeur de la plateforme
            </h2>
            <p>
              Le site web officiel accessible à l&apos;adresse{" "}
              <strong>{SITE_URL}</strong> est édité par l&apos;entité{" "}
              <strong>PROJEKTA</strong>, spécialisée dans les services numériques, le développement web et mobile, la création graphique, l&apos;audiovisuel et la formation.
            </p>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Dénomination sociale :</strong> PROJEKTA
              </li>
              {legalDetails.map(({ label, value }) => (
                <li key={label}>
                  <strong>{label} :</strong> {value}
                </li>
              ))}
              <li>
                <strong>Contact électronique :</strong>{" "}
                <a href={`mailto:${COMPANY_INFO.email}`}>
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <strong>Téléphone / WhatsApp professionnel :</strong>{" "}
                <a href={`tel:${COMPANY_INFO.phone}`}>
                  {COMPANY_INFO.phone}
                </a>
              </li>
            </ul>
          </section>

          <section id="hebergement">
            <h2>
              2. Hébergement
            </h2>
            <p>
              Le site web est hébergé par une infrastructure Cloud sécurisée, certifiée conforme aux protocoles HTTPS (SSL/TLS) :
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Hébergeur :</strong> Vercel Inc.
              </li>
              <li>
                <strong>Adresse de l&apos;hébergeur :</strong> 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
              </li>
              <li>
                <strong>Site web de l&apos;hébergeur :</strong>{" "}
                <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">
                  https://vercel.com
                </a>
              </li>
            </ul>
          </section>

          <section id="propriete-intellectuelle">
            <h2>
              3. Propriété intellectuelle
            </h2>
            <p>
              Tous les éléments constitutifs du présent site (textes, graphismes, logos, typographies, icônes, animations, structure arborescente et code source) sont la propriété exclusive de PROJEKTA ou font l&apos;objet d&apos;une licence d&apos;exploitation régulière.
            </p>
            <p>
              Toute reproduction, représentation, modification, publication ou adaptation totale ou partielle de ces éléments, quel que soit le moyen ou le procédé utilisé, est strictement interdite sans autorisation écrite préalable de PROJEKTA.
            </p>
          </section>

          <section id="responsabilite">
            <h2>
              4. Responsabilité & Liens hypertextes
            </h2>
            <p>
              PROJEKTA met tout en œuvre pour diffuser des informations précises et actualisées. Néanmoins, PROJEKTA ne saurait être tenue responsable des éventuelles omissions ou inexactitudes dans les contenus proposés, ni de l&apos;indisponibilité momentanée des services pour des raisons techniques ou de maintenance.
            </p>
            <p>
              Les liens hypertextes éventuellement mis en place en direction d&apos;autres sites ne sauraient engager la responsabilité de PROJEKTA quant aux contenus de ces sites tiers.
            </p>
          </section>

          <section id="droit-applicable">
            <h2>
              5. Droit applicable et juridiction compétente
            </h2>
            <p>
              Tout litige en relation avec l&apos;utilisation du site PROJEKTA est soumis au droit en vigueur en République de Guinée. En cas de contestation, les tribunaux compétents de Conakry seront seuls compétents, après tentative préalable de règlement à l&apos;amiable.
            </p>
          </section>
    </LegalPageShell>
  );
}
