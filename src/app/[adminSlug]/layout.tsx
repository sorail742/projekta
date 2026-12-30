import type { Metadata } from "next";

/**
 * Espace administration Projekta : jamais référencé, jamais lié
 * depuis le site public. L'adresse réelle vient de l'environnement.
 */
export const metadata: Metadata = {
  title: "Administration",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="admin-shell fixed inset-0 z-[100] overflow-y-auto bg-surface-muted text-ink">
      {children}
    </div>
  );
}
