-- Projekta, dashboard administrateur, phase 1 (30 décembre 2026)
-- Base PostgreSQL Neon dédiée à Projekta.
-- À lancer une fois dans la console SQL de Neon, ou avec psql.
-- Aucun secret dans ce fichier. Les identifiants admin vivent
-- uniquement dans les variables d'environnement du serveur.

BEGIN;

-- Contenus personnalisables du site (textes, réglages affichés).
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Actualités publiées depuis le dashboard (phase 3).
CREATE TABLE IF NOT EXISTS news_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT,
  body TEXT NOT NULL DEFAULT '',
  cover_image_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS news_posts_status_published_idx
  ON news_posts (status, published_at DESC);

-- Formations publiées depuis le dashboard (phases 3 et 4).
CREATE TABLE IF NOT EXISTS trainings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT,
  description TEXT NOT NULL DEFAULT '',
  level TEXT,
  duration_label TEXT,
  price_label TEXT,
  location_label TEXT,
  cover_image_url TEXT,
  registration_open BOOLEAN NOT NULL DEFAULT false,
  starts_at TIMESTAMPTZ,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS trainings_status_sort_idx
  ON trainings (status, sort_order, created_at DESC);

-- Preuves et réalisations publiées depuis le dashboard (phase 3).
CREATE TABLE IF NOT EXISTS showcases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  client_label TEXT,
  summary TEXT,
  body TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  link_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS showcases_status_sort_idx
  ON showcases (status, sort_order, created_at DESC);

-- Demandes reçues par le formulaire Contact (stockées dès la phase 1).
CREATE TABLE IF NOT EXISTS contact_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'read', 'done', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS contact_requests_status_created_idx
  ON contact_requests (status, created_at DESC);

-- Demandes reçues par le formulaire Devis (stockées dès la phase 1).
CREATE TABLE IF NOT EXISTS quote_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_type TEXT NOT NULL,
  project_nature TEXT,
  main_needs TEXT[] NOT NULL DEFAULT '{}',
  features TEXT[] NOT NULL DEFAULT '{}',
  estimated_budget TEXT,
  timeline TEXT,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  client_company TEXT,
  project_description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'read', 'done', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quote_requests_status_created_idx
  ON quote_requests (status, created_at DESC);

-- Inscriptions aux formations (phase 4).
CREATE TABLE IF NOT EXISTS training_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  training_id UUID NOT NULL REFERENCES trainings(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'confirmed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (training_id, email)
);
CREATE INDEX IF NOT EXISTS training_registrations_training_idx
  ON training_registrations (training_id, created_at DESC);

-- Visites du site, anonymisées (phase 5).
-- Aucune adresse IP en clair : visitor_hash est un hachage journalier
-- qui ne permet pas de retrouver la personne.
CREATE TABLE IF NOT EXISTS page_views (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  viewed_on DATE NOT NULL DEFAULT CURRENT_DATE,
  path TEXT NOT NULL,
  referrer_host TEXT,
  device_type TEXT,
  visitor_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS page_views_day_path_idx
  ON page_views (viewed_on DESC, path);

COMMIT;
