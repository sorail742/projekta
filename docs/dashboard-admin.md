# Dashboard administrateur Projekta

Guide d'installation de la phase 1 : base PostgreSQL Neon, connexion
admin cachée et sécurisée, vue d'ensemble protégée.
Phases suivantes : demandes reçues, contenus sans code, inscriptions
aux formations, visites détaillées.

## Principe de sécurité

Le dépôt est public. Donc :

- l'adresse cachée de connexion n'est écrite nulle part dans le code,
  elle vient de la variable `ADMIN_SECRET_PATH` ;
- le mot de passe n'existe qu'en hachage scrypt dans
  `ADMIN_PASSWORD_HASH`, jamais en clair ;
- la session est un cookie httpOnly signé avec `SESSION_SECRET`,
  valable 8 heures ;
- aucun lien public ne mène à la connexion, la page porte `noindex`
  et n'est ni dans le sitemap ni dans robots.txt (l'écrire dans
  robots.txt révélerait l'adresse) ;
- toute autre adresse répond 404, comme une page qui n'existe pas ;
- les tentatives de connexion sont limitées, 5 essais par 15 minutes
  et par connexion. Limite honnête : ce compteur vit en mémoire du
  serveur, il repart à zéro à chaque redéploiement.

L'adresse cachée seule ne protège rien : c'est le mot de passe fort
et la session signée qui protègent le dashboard.

## Étape 1 : relier le projet Neon Projekta

Projet Neon choisi par l'administrateur le 30 décembre 2026 :

- projet : `still-resonance-31273870`
- organisation : `org-shy-pine-95496748`
- région : `aws-eu-central-1`
- branche de base de données : branche de production par défaut du
  projet

Projet vérifié en lecture par l'API Neon le 30 décembre 2026.
La clé API est stockée en entrée sécurisée et n'est pas lisible :
aucune commande d'initialisation ne la réutilise. La chaîne de
connexion sera réglée dans Vercel par l'administrateur, après
rotation de tout secret ayant circulé en clair.

Ce sont des identifiants publics de projet, pas des secrets.
La liaison suit le guide officiel Neon :
https://neon.com/get-started/prompt.md
Note honnête : ce guide demande un identifiant d'agent parmi une
liste fermée où Muse ne figure pas. Aucun identifiant n'a été
inventé ; la liaison se fait avec la clé API Neon de
l'administrateur, fournie par entrée sécurisée, jamais dans Git.

Le projet Neon dispose aussi d'un stockage compatible S3 : il
servira en phase contenus pour héberger les images publiées depuis
le dashboard. Ses clés vivent uniquement dans les variables
d'environnement du serveur, jamais dans le code ni dans Git.

1. Dans le projet Neon ci-dessus, copiez la chaîne de connexion
   PostgreSQL (bouton Connect). Elle ressemble à
   `postgresql://utilisateur:motdepasse@hote/base?sslmode=require`.
2. Gardez-la secrète : elle va uniquement dans `DATABASE_URL`
   sur Vercel et dans le fichier `.env` local hors dépôt, jamais
   dans le code, jamais dans Git, jamais en clair dans une
   conversation.

## Étape 2 : créer les tables

Dans la console SQL de Neon, collez tout le contenu du fichier
`db/migrations/0001_dashboard_admin.sql` et lancez-le une fois.
Il crée les tables : réglages du site, actualités, formations,
preuves, demandes Contact, demandes Devis, inscriptions, visites.

## Étape 3 : choisir l'adresse cachée et le mot de passe

- Adresse cachée : inventez un mot de passe d'adresse, lettres
  minuscules, chiffres et tirets, 8 à 64 caractères, impossible à
  deviner. Exemple de forme seulement, n'utilisez pas celui-ci :
  `espace-xxxx-xxxx`. Votre connexion sera alors
  `https://projekta-neon.vercel.app/votre-adresse-cachee`.
- Mot de passe admin : au moins 12 caractères, lettres, chiffres et
  un symbole. Générez son hachage sur votre machine, dans le dossier
  du dépôt :

  ```text
  node scripts/hash-admin-password.mjs
  ```

  Le script demande le mot de passe au clavier et affiche le hachage
  à copier. Fermez le terminal après la copie.
- Secret de session : générez une longue valeur aléatoire, par
  exemple avec `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

## Étape 4 : régler les variables sur Vercel

Dans le projet Vercel du site, Settings, Environment Variables,
ajoutez pour Production (et Preview si vous voulez tester) :

| Variable | Valeur |
| --- | --- |
| `DATABASE_URL` | chaîne de connexion Neon de l'étape 1 |
| `ADMIN_EMAIL` | votre e-mail administrateur |
| `ADMIN_PASSWORD_HASH` | hachage produit à l'étape 3 |
| `ADMIN_SECRET_PATH` | adresse cachée choisie à l'étape 3 |
| `SESSION_SECRET` | longue valeur aléatoire de l'étape 3 |

Puis redéployez le site. Sans ces variables, le site public
fonctionne comme avant et l'administration reste inaccessible.

## Étape 5 : vérifier

1. Ouvrez votre adresse cachée : la page de connexion s'affiche.
2. Mauvais mot de passe : refus avec message clair.
3. Bon e-mail et bon mot de passe : le dashboard s'ouvre avec les
   compteurs réels de la base.
4. Bouton Se déconnecter : retour à la connexion, dashboard fermé.
5. Envoyez un message test par le formulaire Contact : il est
   stocké dans la table `contact_requests` et le compteur du
   dashboard augmente. Même chose pour un devis test.

## Comportement des formulaires

Quand `DATABASE_URL` est réglée, chaque demande Contact et Devis
valide est stockée dans Neon, et l'e-mail de notification part en
plus si `RESEND_API_KEY` est réglée. Sans base, le comportement
actuel est préservé : l'e-mail reste le seul canal.
