import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  'Contact à Conakry : téléphone, e-mail, WhatsApp',
  'Contactez PROJEKTA à Conakry par téléphone, e-mail ou WhatsApp pour parler de votre projet web, mobile, design, réseaux sociaux ou formation.',
  '/contact',
  ['contact agence web Conakry', 'devis site web Guinée', 'WhatsApp PROJEKTA'],
);

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
