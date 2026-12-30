import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import {
  cleanList,
  cleanText,
  EMAIL_REGEX,
  readJsonBody,
} from "@/lib/request-guard";
import { sendNotificationEmail, DESTINATION_EMAIL } from "@/lib/mailer";
import { RESPONSE_TIME_TEXT } from "@/data/company";
import { storeQuoteRequest } from "@/lib/admin/db";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);

    // 1. Limitation de débit (5 soumissions max par 10 min par IP)
    const rateCheck = checkRateLimit(`devis:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error:
            "Trop de demandes de devis soumises depuis votre connexion. Veuillez patienter avant de renouveler l'opération.",
        },
        { status: 429 }
      );
    }

    // 2. Même origine, JSON, taille bornée (cycle 56)
    const guarded = await readJsonBody(request);
    if (!guarded.ok) return guarded.response;
    const body = guarded.body;

    const serviceType = cleanText(body.serviceType, 120, true);
    const projectNature = cleanText(body.projectNature, 120, true);
    const mainNeeds = cleanList(body.mainNeeds);
    const features = cleanList(body.features);
    const estimatedBudget = cleanText(body.estimatedBudget, 80, true);
    const timeline = cleanText(body.timeline, 80, true);
    const clientName = cleanText(body.clientName, 120, true);
    const clientEmail = cleanText(body.clientEmail, 254, true).toLowerCase();
    const clientPhone = cleanText(body.clientPhone, 40, true);
    const clientCompany = cleanText(body.clientCompany, 160, true);
    const projectDescription = cleanText(body.projectDescription, 5000);
    const honeypot = cleanText(body._gotcha, 200, true);

    // 3. Protection Anti-Spam (Honeypot)
    if (honeypot.length > 0) {
      console.warn(`[Anti-Spam] Devis bot bloqué depuis l'IP ${clientIp}`);
      return NextResponse.json(
        { success: true, message: "Demande de devis enregistrée." },
        { status: 200 }
      );
    }

    // 4. Validation stricte côté serveur
    if (clientName.length < 2) {
      return NextResponse.json(
        { error: "Veuillez renseigner votre nom complet (au moins 2 caractères)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(clientEmail)) {
      return NextResponse.json(
        { error: "Veuillez renseigner une adresse email valide." },
        { status: 400 }
      );
    }

    if (!serviceType) {
      return NextResponse.json(
        { error: "Veuillez sélectionner le type de service concerné." },
        { status: 400 }
      );
    }

    if (projectDescription.length < 10) {
      return NextResponse.json(
        { error: "Veuillez décrire brièvement votre projet (au moins 10 caractères)." },
        { status: 400 }
      );
    }

    const quoteDetails = `
Demande de Devis PROJEKTA
=========================
Client : ${clientName}
Organisation / Entreprise : ${clientCompany || "Non précisé"}
Email : ${clientEmail}
Téléphone : ${clientPhone || "Non précisé"}

Pôle de service : ${serviceType}
Nature du projet : ${projectNature || "Non précisé"}
Budget indicatif : ${estimatedBudget || "À discuter"}
Délai souhaité : ${timeline || "Dès que possible"}

Besoins sélectionnés :
${mainNeeds.length ? mainNeeds.map((n) => `- ${n}`).join("\n") : "Aucun spécifié"}

Fonctionnalités souhaitées :
${features.length ? features.map((f) => `- ${f}`).join("\n") : "Aucune spécifiée"}

Description du projet :
${projectDescription}
    `.trim();

    // 5. Stockage dans Neon quand la base est connectée (phase 1
    // dashboard). Sans base, comportement actuel préservé.
    const stored = await storeQuoteRequest({
      serviceType,
      projectNature,
      mainNeeds,
      features,
      estimatedBudget,
      timeline,
      clientName,
      clientEmail,
      clientPhone,
      clientCompany,
      projectDescription,
    });

    // 6. Envoi effectif vers l'e-mail professionnel
    const delivery = await sendNotificationEmail({
      subject: `Demande de Devis - ${serviceType}`,
      senderName: clientName,
      senderEmail: clientEmail,
      senderPhone: clientPhone || undefined,
      content: quoteDetails,
      metadata: {
        serviceType,
        estimatedBudget,
        timeline,
        company: clientCompany || "Particulier",
        ip: clientIp,
        destination: DESTINATION_EMAIL,
        date: new Date().toISOString(),
      },
    });

    if (!delivery.success && !stored) {
      return NextResponse.json(
        { error: "Le service d'e-mail est momentanément indisponible. Veuillez réessayer plus tard." },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message:
          `Votre demande de devis a été transmise avec succès à PROJEKTA ! Notre équipe analysera votre projet et vous fera parvenir une proposition personnalisée. ${RESPONSE_TIME_TEXT}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur serveur API Devis :", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de l'enregistrement de votre demande." },
      { status: 500 }
    );
  }
}
