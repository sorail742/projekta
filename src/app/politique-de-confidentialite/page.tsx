import React from "react";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { COMPANY_INFO } from "@/data/company";
import { LEGAL_INFO } from "@/data/legal";
import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Politique de confidentialité",
  "Découvrez comment PROJEKTA utilise et protège les données transmises par les visiteurs de son site.",
  "/politique-de-confidentialite",
);

export default function PolitiqueConfidentialitePage() {
  const privacyDetails = [
    {
      label: "Responsable du traitement",
      value: LEGAL_INFO.dataController,
    },
    {
      label: "Adresse postale de correspondance",
      value: LEGAL_INFO.privacyCorrespondenceAddress,
    },
  ].flatMap(({ label, value }) => {
    const normalizedValue = value?.trim();
    return normalizedValue ? [{ label, value: normalizedValue }] : [];
  });

  return (
    <LegalPageShell
      badge="Protection des Données"
      titleLines={["Politique de", "Confidentialité"]}
      imageSrc="/images/securite-interface.svg"
      imageAlt="Jeune professionnelle africaine ouvrant son ordinateur portable près d'une fenêtre lumineuse"
      imageCaption="Illustration : protection des données"
      otherPageHref="/mentions-legales"
      otherPageLabel="Mentions légales"
      accent="bleu"
      sommaire={[
        { id: "responsable", label: "Responsable du traitement" },
        { id: "donnees-collectees", label: "Données collectées" },
        { id: "finalites", label: "Finalité des traitements" },
        { id: "conservation", label: "Conservation et sécurité" },
        { id: "vos-droits", label: "Vos droits" },
      ]}
    >
          <section id="responsable">
            <h2>
              1. Responsable du traitement des données
            </h2>
            <p>
              Les données à caractère personnel recueillies sur le site sont traitées sous la responsabilité de l&apos;entité <strong>PROJEKTA</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              {privacyDetails.map(({ label, value }) => (
                <li key={label}>
                  <strong>{label} :</strong> {value}
                </li>
              ))}
              <li>
                <strong>Adresse électronique dédiée :</strong>{" "}
                <a href={`mailto:${COMPANY_INFO.email}`}>
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </section>

          <section id="donnees-collectees">
            <h2>
              2. Données collectées et modalités de recueil
            </h2>
            <p>
              Dans le cadre de l&apos;utilisation de notre site web vitrine, PROJEKTA peut être amenée à recueillir certaines données personnelles transmises volontairement par les utilisateurs (nom, prénom, adresse e-mail, numéro de téléphone, entreprise, détails et contraintes du projet) notamment via :
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Le formulaire de contact général.</li>
              <li>Le formulaire de demande de devis personnalisé.</li>
              <li>Les échanges directs par WhatsApp ou par messagerie électronique.</li>
            </ul>
          </section>

          <section id="finalites">
            <h2>
              3. Finalité et base légale des traitements
            </h2>
            <p>Les données collectées sont strictement destinées aux finalités suivantes :</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Répondre aux sollicitations, questions et demandes d&apos;informations techniques ou commerciales.</li>
              <li>Établir et transmettre des devis clairs et des propositions personnalisées adaptées aux besoins formulés.</li>
              <li>Gérer la relation client et le suivi des missions engagées.</li>
            </ul>
            <p>
              <strong>Principe de non-cession :</strong> PROJEKTA ne commercialise, ne loue, ni ne transfère aucune donnée personnelle à des fins de prospection publicitaire tierce.
            </p>
          </section>

          <section id="conservation">
            <h2>
              4. Durée de conservation et sécurité
            </h2>
            <p>
              Les données sont conservées pendant la durée strictement nécessaire au traitement de la demande commerciale ou pour une durée maximale de trois ans après le dernier échange en l&apos;absence de conclusion de contrat.
            </p>
            <p>
              Des mesures techniques et organisationnelles conformes aux standards de sécurité (chiffrement SSL/TLS, limitation des débits contre les abus automatisés, validation des entrées) sont mises en œuvre pour préserver la confidentialité et l&apos;intégrité de vos informations.
            </p>
          </section>

          <section id="vos-droits">
            <h2>
              5. Droits des utilisateurs et modalités d&apos;exercice
            </h2>
            <p>
              Conformément aux réglementations relatives à la protection des données personnelles, vous disposez d&apos;un droit d&apos;accès, de rectification, de mise à jour, d&apos;opposition et de suppression des données vous concernant.
            </p>
            <p>
              Pour exercer vos droits ou pour toute question relative au traitement de vos données personnelles, vous pouvez adresser votre demande par courrier électronique à :{" "}
              <a href={`mailto:${COMPANY_INFO.email}`}>
                {COMPANY_INFO.email}
              </a>
            </p>
            {LEGAL_INFO.privacyCorrespondenceAddress?.trim() && (
              <p>
                Vous pouvez également adresser votre demande à l&apos;adresse de correspondance suivante :{" "}
                {LEGAL_INFO.privacyCorrespondenceAddress.trim()}
              </p>
            )}
          </section>
    </LegalPageShell>
  );
}
