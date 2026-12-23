import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  'Formations informatiques à Conakry',
  'Formations PROJEKTA à Conakry : programmation et logique, frontend HTML/CSS/JavaScript, React et Next.js, outils numériques et productivité.',
  '/formations',
  ['formation informatique Conakry', 'formation programmation Guinée', 'apprendre le développement web', 'formation React', 'formation bureautique'],
);

export default function FormationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
