import { COMPANY_INFO } from "@/data/company";

export function ContactFallbackLinks() {
  return (
    <div className="mt-5 rounded-card border border-ink/[0.06] bg-surface-muted p-5 text-center text-sm text-ink-muted">
      <p>Si le formulaire ne fonctionne pas, contactez-nous directement :</p>
      <div className="mt-3 flex flex-col justify-center gap-2 sm:flex-row sm:gap-5">
        <a
          className="inline-flex min-h-11 items-center justify-center font-semibold text-primary hover:underline"
          href={`mailto:${COMPANY_INFO.email}`}
        >
          {COMPANY_INFO.email}
        </a>
        <a
          className="inline-flex min-h-11 items-center justify-center font-semibold text-primary hover:underline"
          href={COMPANY_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}
