import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { ReadingProgressBar } from "@/components/layout/ReadingProgressBar";
import { PageTransition } from "@/components/layout/PageTransition";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { LivingShadows } from "@/components/common/LivingShadows";
import { COMPANY_INFO } from "@/data/company";
import {
  getAbsoluteUrl,
  SITE_URL,
  SOCIAL_IMAGE_HEIGHT,
  SOCIAL_IMAGE_PATH,
  SOCIAL_IMAGE_WIDTH,
} from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4FA764",
};

export const metadata: Metadata = {
  title: {
    default:
      "PROJEKTA Conakry | Développement web, mobile, design et formation en Guinée",
    template: "%s | PROJEKTA",
  },
  description:
    "PROJEKTA, entreprise numérique à Conakry : développement web et mobile, création graphique, gestion des réseaux sociaux, portfolios et formation informatique en Guinée et à l'international. Donnons vie à vos idées grâce au numérique.",
  keywords: [
    "PROJEKTA",
    "Développement web Guinée",
    "Création de site web Conakry",
    "Application mobile Guinée",
    "Création de logo Conakry",
    "Identité visuelle",
    "Agence digitale Guinée",
    "Formation informatique Conakry",
    "Portfolio professionnel",
    "Transformation numérique Afrique",
    "Gestion des réseaux sociaux Conakry",
    "Design graphique Guinée",
    "Entreprise numérique Conakry",
  ],
  authors: [{ name: "PROJEKTA" }],
  creator: "PROJEKTA",
  publisher: "PROJEKTA",
  icons: {
    icon: [
      { url: "/logo-icon.webp", type: "image/webp" },
      { url: "/logo-icon.png", type: "image/png" },
    ],
    apple: "/logo-icon.png",
    shortcut: "/favicon.ico",
  },
  formatDetection: {
    email: true,
    telephone: true,
  },
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: getAbsoluteUrl("/"),
  },
  openGraph: {
    title: "PROJEKTA | Innovation • Technology • Projects",
    description:
      "Accompagnement d'excellence dans le développement web et mobile, la création graphique, la communication digitale et la formation informatique.",
    url: getAbsoluteUrl("/"),
    siteName: "PROJEKTA",
    images: [
      {
        url: getAbsoluteUrl(SOCIAL_IMAGE_PATH),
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
    title: "PROJEKTA | Innovation • Technology • Projects",
    description:
      "Solutions numériques, développement web/mobile, graphisme et accompagnement en Guinée et à l'international.",
    images: [getAbsoluteUrl(SOCIAL_IMAGE_PATH)],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: "PROJEKTA",
        alternateName: "Projekta Conakry",
        slogan: COMPANY_INFO.slogan,
        url: SITE_URL,
        logo: `${SITE_URL}/logo-full.webp`,
        image: `${SITE_URL}/opengraph-image`,
        description: COMPANY_INFO.description,
        telephone: COMPANY_INFO.phone,
        email: COMPANY_INFO.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: COMPANY_INFO.address.city,
          addressCountry: "GN",
        },
        areaServed: [
          { "@type": "City", name: "Conakry" },
          { "@type": "Country", name: "Guinée" },
        ],
        knowsAbout: [
          "Développement web",
          "Développement mobile",
          "Création graphique et identité visuelle",
          "Gestion des réseaux sociaux",
          "Formation informatique",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services PROJEKTA",
          itemListElement: [
            "Développement web et mobile",
            "Création graphique et identité visuelle",
            "Portfolios et présence numérique",
            "Gestion des réseaux sociaux & communication digitale",
            "Formations et accompagnement informatique",
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
        sameAs: [
          COMPANY_INFO.socialLinks.facebook,
        ].filter(Boolean),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "PROJEKTA",
        alternateName: "Projekta Conakry",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "fr-FR",
      },
    ],
  };

  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${inter.variable} ${manrope.variable} min-h-screen flex flex-col bg-white text-ink font-sans antialiased selection:bg-primary-100 selection:text-ink`}>
        <LoadingScreen />
        <LivingShadows />
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
        >
          Aller au contenu principal
        </a>
        <ReadingProgressBar />
        <Navbar />
        <main
          id="contenu-principal"
          tabIndex={-1}
          className="flex-1 flex flex-col scroll-mt-24 outline-none"
        >
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
