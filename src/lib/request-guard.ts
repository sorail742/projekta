import { NextResponse } from "next/server";

/**
 * Garde-fous communs des formulaires (cycle 56, sécurité) :
 * même origine, type de contenu JSON, taille de corps bornée,
 * champs nettoyés et plafonnés avant tout envoi d'e-mail.
 */

const MAX_BODY_BYTES = 32 * 1024;

export type GuardedBody =
  | { ok: true; body: Record<string, unknown> }
  | { ok: false; response: NextResponse };

export async function readJsonBody(request: Request): Promise<GuardedBody> {
  // Rejet des envois depuis un autre site (l'en-tête Origin est toujours
  // présent sur les POST des navigateurs modernes).
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return {
          ok: false,
          response: NextResponse.json(
            { error: "Envoi refusé depuis une autre origine." },
            { status: 403 },
          ),
        };
      }
    } catch {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Envoi refusé." },
          { status: 403 },
        ),
      };
    }
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Format d'envoi non accepté." },
        { status: 415 },
      ),
    };
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Votre message est trop long." },
        { status: 413 },
      ),
    };
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Votre message est trop long." },
        { status: 413 },
      ),
    };
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("not an object");
    }
    return { ok: true, body: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Envoi illisible, veuillez réessayer." },
        { status: 400 },
      ),
    };
  }
}

/** Texte nettoyé et plafonné ; singleLine retire les retours à la ligne
 *  (protection contre l'injection d'en-têtes d'e-mail). */
export function cleanText(
  value: unknown,
  maxLength: number,
  singleLine = false,
): string {
  if (typeof value !== "string") return "";
  let text = value.replace(/\u0000/g, "").trim();
  if (singleLine) text = text.replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ");
  return text.slice(0, maxLength);
}

/** Liste de choix plafonnée : chaînes courtes uniquement, 20 maximum. */
export function cleanList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => cleanText(item, 120, true))
    .filter(Boolean)
    .slice(0, 20);
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
