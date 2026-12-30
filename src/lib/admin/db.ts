import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/**
 * Base PostgreSQL Neon du dashboard Projekta (phase 1).
 *
 * La chaîne de connexion vient uniquement de DATABASE_URL.
 * Sans elle, le site public fonctionne comme avant : les fonctions
 * ci-dessous répondent proprement « non connecté » sans planter.
 * Schéma : db/migrations/0001_dashboard_admin.sql
 */

let cachedClient: NeonQueryFunction<false, false> | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

function getSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) return null;
  if (!cachedClient) cachedClient = neon(url);
  return cachedClient;
}

export interface ContactRequestInput {
  name: string;
  email: string;
  phone: string;
  service: string;
  subject: string;
  message: string;
}

export interface QuoteRequestInput {
  serviceType: string;
  projectNature: string;
  mainNeeds: string[];
  features: string[];
  estimatedBudget: string;
  timeline: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  clientCompany: string;
  projectDescription: string;
}

/** Stocke une demande contact. Faux si base absente ou en échec. */
export async function storeContactRequest(
  input: ContactRequestInput,
): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  try {
    await sql`
      INSERT INTO contact_requests (name, email, phone, service, subject, message)
      VALUES (${input.name}, ${input.email}, ${input.phone || null},
              ${input.service || null}, ${input.subject || null}, ${input.message})
    `;
    return true;
  } catch {
    console.error("Stockage demande contact impossible (base Neon).");
    return false;
  }
}

/** Stocke une demande de devis. Faux si base absente ou en échec. */
export async function storeQuoteRequest(
  input: QuoteRequestInput,
): Promise<boolean> {
  const sql = getSql();
  if (!sql) return false;
  try {
    await sql`
      INSERT INTO quote_requests (
        service_type, project_nature, main_needs, features,
        estimated_budget, timeline, client_name, client_email,
        client_phone, client_company, project_description
      ) VALUES (
        ${input.serviceType}, ${input.projectNature || null},
        ${input.mainNeeds}, ${input.features},
        ${input.estimatedBudget || null}, ${input.timeline || null},
        ${input.clientName}, ${input.clientEmail},
        ${input.clientPhone || null}, ${input.clientCompany || null},
        ${input.projectDescription}
      )
    `;
    return true;
  } catch {
    console.error("Stockage demande de devis impossible (base Neon).");
    return false;
  }
}

export interface DashboardCounts {
  newsPublished: number;
  trainingsPublished: number;
  showcasesPublished: number;
  contactNew: number;
  quoteNew: number;
  registrations: number;
  pageViews30d: number;
}

export type DashboardCountsResult =
  | { state: "not_configured" }
  | { state: "unavailable" }
  | { state: "ready"; counts: DashboardCounts };

/**
 * Compteurs réels de la vue d'ensemble. Aucun chiffre inventé :
 * sans base ou sans tables, l'état est dit clairement au dashboard.
 */
export async function getDashboardCounts(): Promise<DashboardCountsResult> {
  const sql = getSql();
  if (!sql) return { state: "not_configured" };
  try {
    const rows = await sql`
      SELECT
        (SELECT count(*) FROM news_posts WHERE status = 'published') AS news_published,
        (SELECT count(*) FROM trainings WHERE status = 'published') AS trainings_published,
        (SELECT count(*) FROM showcases WHERE status = 'published') AS showcases_published,
        (SELECT count(*) FROM contact_requests WHERE status = 'new') AS contact_new,
        (SELECT count(*) FROM quote_requests WHERE status = 'new') AS quote_new,
        (SELECT count(*) FROM training_registrations WHERE status <> 'cancelled') AS registrations,
        (SELECT count(*) FROM page_views WHERE viewed_on >= CURRENT_DATE - INTERVAL '29 days') AS page_views_30d
    `;
    const row = rows[0] as Record<string, unknown>;
    const toNumber = (value: unknown) => Number(value ?? 0);
    return {
      state: "ready",
      counts: {
        newsPublished: toNumber(row.news_published),
        trainingsPublished: toNumber(row.trainings_published),
        showcasesPublished: toNumber(row.showcases_published),
        contactNew: toNumber(row.contact_new),
        quoteNew: toNumber(row.quote_new),
        registrations: toNumber(row.registrations),
        pageViews30d: toNumber(row.page_views_30d),
      },
    };
  } catch {
    console.error("Lecture des compteurs dashboard impossible (base Neon).");
    return { state: "unavailable" };
  }
}
