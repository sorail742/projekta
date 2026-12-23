import { COMPANY_INFO } from "@/data/company";

export function ContactFallbackLinks() {
  return (
    <div className="mt-6 rounded-panel border-2 border-ink/15 bg-white p-6 text-center shadow-card sm:p-7">
      <p className="text-lg font-extrabold leading-snug text-ink">Si le formulaire ne fonctionne pas, contactez nous directement</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <a
          className="inline-flex min-h-14 w-full items-center justify-center break-all rounded-full bg-ink px-5 py-3.5 text-base font-extrabold text-white shadow-card transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:shadow-card-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
          href={`mailto:${COMPANY_INFO.email}`}
        >
          {COMPANY_INFO.email}
        </a>
        <a
          className="hero-cta-primary inline-flex min-h-14 w-full items-center justify-center rounded-full bg-primary px-5 py-3.5 text-base font-extrabold text-white shadow-[0_12px_36px_rgba(79,167,100,0.35)] transition duration-300 [transition-timing-function:cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:bg-primary-hover active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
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
