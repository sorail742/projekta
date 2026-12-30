#!/usr/bin/env node
/**
 * Génère le hachage scrypt du mot de passe administrateur Projekta.
 *
 * Usage, dans un terminal, depuis la racine du dépôt :
 *   node scripts/hash-admin-password.mjs
 * Le mot de passe est demandé au clavier, jamais passé en argument
 * (un argument resterait dans l'historique du terminal).
 * Copiez la ligne produite dans la variable ADMIN_PASSWORD_HASH
 * sur Vercel. Ne la mettez jamais dans le code ni dans Git.
 */
import { randomBytes, scrypt } from "node:crypto";
import { createInterface } from "node:readline";

const rl = createInterface({ input: process.stdin, output: process.stderr });
rl.question("Mot de passe administrateur choisi : ", (password) => {
  rl.close();
  if (!password || password.length < 12) {
    console.error(
      "Mot de passe trop court : choisissez au moins 12 caractères, avec lettres, chiffres et un symbole.",
    );
    process.exit(1);
  }
  const N = 2 ** 15;
  const r = 8;
  const p = 1;
  const salt = randomBytes(16);
  scrypt(
    password,
    salt,
    64,
    { N, r, p, maxmem: 256 * 1024 * 1024 },
    (error, derivedKey) => {
      if (error) {
        console.error("Échec du hachage :", error.message);
        process.exit(1);
      }
      const hash = [
        "scrypt",
        N,
        r,
        p,
        salt.toString("base64"),
        derivedKey.toString("base64"),
      ].join("$");
      console.error(
        "Copiez cette valeur dans ADMIN_PASSWORD_HASH sur Vercel, puis fermez ce terminal :",
      );
      console.log(hash);
    },
  );
});
