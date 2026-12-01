import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Réalisations PROJEKTA",
  "Consultez les réalisations numériques de PROJEKTA publiées avec autorisation.",
  "/realisations",
);

export default function RealisationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
