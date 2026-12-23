import type { MetadataRoute } from "next";

/** Manifeste web (cycle 56) : identité PROJEKTA claire pour les navigateurs. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PROJEKTA : Innovation • Technology • Projects",
    short_name: "PROJEKTA",
    description:
      "PROJEKTA, entreprise numérique à Conakry : développement web et mobile, design, réseaux sociaux et formation informatique en Guinée.",
    lang: "fr-FR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07151C",
    theme_color: "#4FA764",
    icons: [
      {
        src: "/logo-icon.png",
        sizes: "484x484",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo-icon.webp",
        sizes: "484x484",
        type: "image/webp",
        purpose: "any",
      },
    ],
  };
}
