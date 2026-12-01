import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Demande de devis",
  "Décrivez votre projet à PROJEKTA afin de recevoir une proposition adaptée à vos besoins.",
  "/devis",
);

export default function DevisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
