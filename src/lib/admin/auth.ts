import { scrypt, timingSafeEqual } from "node:crypto";

/**
 * Vérification des identifiants administrateur (phase 1 dashboard).
 *
 * L'e-mail admin et le hachage du mot de passe viennent uniquement des
 * variables d'environnement ADMIN_EMAIL et ADMIN_PASSWORD_HASH.
 * Format du hachage, produit par scripts/hash-admin-password.mjs :
 * scrypt$N$r$p$selBase64$hachageBase64
 * Le mot de passe en clair n'existe nulle part dans le code ni la base.
 */

const MAX_SCRYPT_N = 2 ** 20;

function scryptAsync(
  password: string,
  salt: Buffer,
  keyLength: number,
  params: { N: number; r: number; p: number },
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(
      password,
      salt,
      keyLength,
      { ...params, maxmem: 256 * 1024 * 1024 },
      (error, derivedKey) => {
        if (error) reject(error);
        else resolve(derivedKey);
      },
    );
  });
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_EMAIL?.trim() &&
      process.env.ADMIN_PASSWORD_HASH?.trim() &&
      process.env.SESSION_SECRET &&
      process.env.SESSION_SECRET.length >= 32,
  );
}

async function verifyPasswordHash(
  password: string,
  storedHash: string,
): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (
    !Number.isInteger(N) ||
    N < 2 ** 14 ||
    N > MAX_SCRYPT_N ||
    (N & (N - 1)) !== 0 ||
    !Number.isInteger(r) ||
    r < 1 ||
    r > 32 ||
    !Number.isInteger(p) ||
    p < 1 ||
    p > 16
  ) {
    return false;
  }
  const salt = Buffer.from(parts[4], "base64");
  const expected = Buffer.from(parts[5], "base64");
  if (salt.length < 16 || expected.length < 32 || expected.length > 128) {
    return false;
  }
  const derived = await scryptAsync(password, salt, expected.length, {
    N,
    r,
    p,
  });
  return timingSafeEqual(derived, expected);
}

function safeEqualText(a: string, b: string): boolean {
  const bufferA = Buffer.from(a);
  const bufferB = Buffer.from(b);
  if (bufferA.length !== bufferB.length) {
    timingSafeEqual(bufferA, bufferA);
    return false;
  }
  return timingSafeEqual(bufferA, bufferB);
}

/**
 * Vrai seulement si l'e-mail et le mot de passe correspondent aux
 * réglages de l'environnement. Le calcul scrypt tourne dans tous les
 * cas pour ne pas révéler si c'est l'e-mail ou le mot de passe qui
 * est faux.
 */
export async function verifyAdminCredentials(
  email: string,
  password: string,
): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
  const storedHash = process.env.ADMIN_PASSWORD_HASH?.trim() ?? "";
  if (!adminEmail || !storedHash || password.length > 256) {
    await scryptAsync(password.slice(0, 256), Buffer.alloc(16, 7), 64, {
      N: 2 ** 15,
      r: 8,
      p: 1,
    }).catch(() => undefined);
    return false;
  }
  const emailOk = safeEqualText(email.trim().toLowerCase(), adminEmail);
  const passwordOk = await verifyPasswordHash(password, storedHash).catch(
    () => false,
  );
  return emailOk && passwordOk;
}
