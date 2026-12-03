import type { Metadata } from "next";
import {
  getAbsoluteUrl,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_PATH,
  SOCIAL_IMAGE_WIDTH,
} from "@/lib/site";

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
