import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limiter";
import {
  cleanText,
  EMAIL_REGEX,
  readJsonBody,
} from "@/lib/request-guard";
import { sendNotificationEmail, DESTINATION_EMAIL } from "@/lib/mailer";
import { RESPONSE_TIME_TEXT } from "@/data/company";
import { storeContactRequest } from "@/lib/admin/db";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);

    // 1. Protection Anti-Bruteforce & Limitation de débit (5 requêtes max par 10 min)
    const rateCheck = checkRateLimit(`contact:${clientIp}`, 5, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error:
            "Trop de messages envoyés depuis votre connexion. Veuillez patienter quelques minutes avant de renouveler votre demande.",
        },
        { status: 429 }
      );
    }

    // 2. Même origine, JSON, taille bornée (cycle 56)
    const guarded = await readJsonBody(request);
    if (!guarded.ok) return guarded.response;
    const body = guarded.body;

    const name = cleanText(body.name, 120, true);
    const email = cleanText(body.email, 254, true).toLowerCase();
    const phone = cleanText(body.phone, 40, true);
    const service = cleanText(body.service, 120, true);
    const subject = cleanText(body.subject, 160, true);
    const message = cleanText(body.message, 5000);
    const honeypot = cleanText(body._gotcha, 200, true);

    // 3. Protection Anti-Spam (Honeypot) : si le champ caché est rempli, rejet silencieux
    if (honeypot.length > 0) {
      console.warn(`[Anti-Spam] Soumission bot bloquée depuis l'IP ${clientIp}`);
      return NextResponse.json(
        { success: true, message: "Votre message a été transmis avec succès." },
        { status: 200 }
      );
    }

    // 4. Validation stricte côté serveur
    if (name.length < 2) {
      return NextResponse.json(
        { error: "Veuillez renseigner votre nom complet (au moins 2 caractères)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Veuillez renseigner une adresse email valide." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Votre message est trop court (au moins 10 caractères requis)." },
        { status: 400 }
      );
    }

    // 5. Stockage dans Neon quand la base est connectée (phase 1
    // dashboard). Sans base, comportement actuel préservé.
    const stored = await storeContactRequest({
      name,
      email,
      phone,
      service,
      subject,
      message,
    });

    // 6. Envoi effectif vers l'e-mail professionnel
    const delivery = await sendNotificationEmail({
      subject: subject || `Demande Contact - ${service || "Général"}`,
      senderName: name,
      senderEmail: email,
      senderPhone: phone || undefined,
      content: message,
      metadata: {
        service: service || "Non spécifié",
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
          `Merci ! Votre message a bien été transmis à l'équipe PROJEKTA. ${RESPONSE_TIME_TEXT}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur serveur API Contact :", error);
    return NextResponse.json(
      { error: "Une erreur interne est survenue lors de l'enregistrement de votre message." },
      { status: 500 }
    );
  }
}
