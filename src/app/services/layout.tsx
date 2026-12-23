import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  'Services numériques à Conakry : web, mobile, design, réseaux sociaux',
  'PROJEKTA à Conakry : développement web et mobile, création graphique et identité visuelle, présence numérique, gestion des réseaux sociaux et formations informatiques en Guinée.',
  '/services',
  ['développement web Conakry', 'développement mobile Guinée', 'création de site web', 'design graphique', 'identité visuelle', 'gestion des réseaux sociaux', 'agence digitale Guinée'],
);

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
