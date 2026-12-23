import type { Metadata } from "next";
import {
  getAbsoluteUrl,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_PATH,
  SOCIAL_IMAGE_WIDTH,
} from "@/lib/site";

/**
 * Métadonnées uniques par page (cycle 56) : titre et description propres,
 * mots-clés des activités, canonique, Open Graph, Twitter, robots.
 * Le gabarit du layout racine ajoute « | PROJEKTA » au titre.
 */
export function getPageMetadata(
  title: string,
  description: string,
  path: string,
  keywords: string[] = [],
): Metadata {
  const canonicalUrl = getAbsoluteUrl(path);
  const imageUrl = getAbsoluteUrl(SOCIAL_IMAGE_PATH);

  return {
    title,
    description,
    keywords: ["PROJEKTA", "Conakry", "Guinée", ...keywords],
    authors: [{ name: "PROJEKTA" }],
    creator: "PROJEKTA",
    publisher: "PROJEKTA",
    category: "technology",
    alternates: {
      canonical: canonicalUrl,
      languages: { "fr-FR": canonicalUrl },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title: `${title} | PROJEKTA`,
      description,
      url: canonicalUrl,
      siteName: "PROJEKTA",
      images: [
        {
          url: imageUrl,
          width: SOCIAL_IMAGE_WIDTH,
          height: SOCIAL_IMAGE_HEIGHT,
          alt: "PROJEKTA | Innovation • Technology • Projects",
        },
      ],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | PROJEKTA`,
      description,
      images: [imageUrl],
    },
  };
}
