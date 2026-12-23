import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  'Demande de devis gratuit : site web, application, design',
  'Décrivez votre projet à PROJEKTA à Conakry et recevez une proposition adaptée : site web, application mobile, identité visuelle, réseaux sociaux ou formation.',
  '/devis',
  ['devis site web Conakry', 'prix création site web Guinée', 'devis application mobile', 'devis logo'],
);

export default function DevisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
