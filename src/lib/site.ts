const OFFICIAL_SITE_URL = "https://projekta-neon.vercel.app";
export const SOCIAL_IMAGE_PATH = "/logo-full-whitebg.webp";
export const SOCIAL_IMAGE_WIDTH = 1254;
export const SOCIAL_IMAGE_HEIGHT = 464;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || OFFICIAL_SITE_URL
).replace(/\/$/, "");

export function getAbsoluteUrl(path: string = ""): string {
  if (!path || path === "/") return SITE_URL;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}
