import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "À propos de PROJEKTA",
  "Découvrez la mission, la vision, les valeurs et l'approche de PROJEKTA en Guinée.",
  "/a-propos",
);

export default function AProposLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
