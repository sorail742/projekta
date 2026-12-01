import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Contacter PROJEKTA",
  "Contactez PROJEKTA par téléphone, e-mail ou WhatsApp pour parler de votre besoin numérique.",
  "/contact",
);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
