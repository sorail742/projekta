import { getPageMetadata } from "@/lib/page-metadata";

export const metadata = getPageMetadata(
  "Services numériques",
  "Découvrez les services de l'équipe PROJEKTA : développement web et mobile, identité visuelle, présence numérique, communication digitale et formations pratiques.",
  "/services",
);

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
