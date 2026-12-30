/**
 * Session administrateur Projekta (phase 1 dashboard).
 *
 * Jeton signé HMAC SHA-256 avec SESSION_SECRET, stocké dans un cookie
 * httpOnly. Ce fichier n'utilise que WebCrypto : il fonctionne dans le
 * middleware (edge) comme dans les composants serveur.
 * Aucun secret n'est écrit dans le code, tout vient de l'environnement.
 */

export const ADMIN_SESSION_COOKIE = "projekta_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 8 * 60 * 60; // 8 heures

const SECRET_PATH_PATTERN = /^[a-z0-9][a-z0-9-]{7,63}$/;

/**
 * Adresse cachée de connexion, choisie par l'administrateur et réglée
 * uniquement dans les variables d'environnement (dépôt public).
 * Retourne null si elle est absente ou invalide : l'administration
 * reste alors inaccessible, comme si elle n'existait pas.
 */
export function getAdminSecretPath(): string | null {
  const raw = process.env.ADMIN_SECRET_PATH?.trim().toLowerCase() ?? "";
  if (!SECRET_PATH_PATTERN.test(raw)) return null;
  return raw;
}

export function isAdminSecretPath(slug: string): boolean {
  const secretPath = getAdminSecretPath();
  return secretPath !== null && slug === secretPath;
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded + "=".repeat((4 - (padded.length % 4)) % 4));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

interface SessionPayload {
  v: 1;
  iat: number;
  exp: number;
}

export async function createAdminSessionToken(): Promise<string | null> {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    v: 1,
    iat: now,
    exp: now + ADMIN_SESSION_MAX_AGE_SECONDS,
  };
  const payloadPart = base64UrlEncode(
    new TextEncoder().encode(JSON.stringify(payload)),
  );
  const key = await hmacKey(secret);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payloadPart),
  );
  return `${payloadPart}.${base64UrlEncode(new Uint8Array(signature))}`;
}

export async function verifyAdminSessionToken(
  token: string | undefined | null,
): Promise<boolean> {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32 || !token) return false;
  const [payloadPart, signaturePart, ...rest] = token.split(".");
  if (!payloadPart || !signaturePart || rest.length > 0) return false;
  const signature = base64UrlDecode(signaturePart);
  const payloadBytes = base64UrlDecode(payloadPart);
  if (!signature || !payloadBytes) return false;
  const key = await hmacKey(secret);
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    signature as BufferSource,
    new TextEncoder().encode(payloadPart),
  );
  if (!valid) return false;
  try {
    const payload = JSON.parse(
      new TextDecoder().decode(payloadBytes),
    ) as SessionPayload;
    const now = Math.floor(Date.now() / 1000);
    return payload.v === 1 && payload.exp > now && payload.iat <= now + 60;
  } catch {
    return false;
  }
}
