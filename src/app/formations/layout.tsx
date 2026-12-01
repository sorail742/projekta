import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Formations pratiques",
  "Découvrez les formations informatiques et numériques proposées par PROJEKTA pour différents niveaux.",
  "/formations",
);

export default function FormationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
