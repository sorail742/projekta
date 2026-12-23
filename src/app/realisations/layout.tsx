import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  'Réalisations numériques',
  'Les réalisations numériques de PROJEKTA, entreprise de développement web, mobile et design à Conakry, publiées avec autorisation.',
  '/realisations',
  ['réalisations web Guinée', 'portfolio développement', 'projets numériques Conakry'],
);

export default function RealisationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
