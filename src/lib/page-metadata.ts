import type { Metadata } from "next";
import { getAbsoluteUrl, SOCIAL_IMAGE_PATH } from "@/lib/site";

export function getPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonicalUrl = getAbsoluteUrl(path);
  const imageUrl = getAbsoluteUrl(SOCIAL_IMAGE_PATH);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${title} | PROJEKTA`,
      description,
      url: canonicalUrl,
      siteName: "PROJEKTA",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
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
