import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Formations pratiques",
  "Formations PROJEKTA en programmation et logique, frontend HTML/CSS/JavaScript, React et Next.js, et outils numériques et productivité.",
  "/formations",
);

export default function FormationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
