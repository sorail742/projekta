import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  'À propos : entreprise numérique à Conakry',
  "Découvrez la mission, la vision, les valeurs et l'approche de PROJEKTA, entreprise numérique à Conakry, en Guinée : web, mobile, design, réseaux sociaux et formation.",
  '/a-propos',
  ['entreprise numérique Conakry', 'agence web Guinée', 'transformation numérique'],
);

export default function AProposLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
