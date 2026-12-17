import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Mono, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/content/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteUrl = siteConfig.url.replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Génesis Montaje Industrial | Montaje eléctrico, mecánico y metalmecánico",
    template: "%s | Génesis Montaje Industrial",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "montaje industrial Chile",
    "montaje eléctrico Santiago",
    "montaje mecánico",
    "piping industrial",
    "metalmecánica",
    "estanques de acero inoxidable",
    "automatización industrial",
    "escaneo 3D industrial",
    "Schmersal Chile",
    "Rockwell Automation",
    "Génesis Montaje Industrial",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: siteUrl,
    siteName: siteConfig.name,
    title: "Génesis Montaje Industrial | Tecnología que impulsa tu Industria",
    description: siteConfig.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Génesis Montaje Industrial — montaje eléctrico, mecánico y metalmecánico",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Génesis Montaje Industrial | Tecnología que impulsa tu Industria",
    description: siteConfig.description,
    images: ["/og.jpg"],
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
  category: "engineering",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081625",
  colorScheme: "light",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#organization`,
  name: siteConfig.name,
  alternateName: "Génesis Montaje Industrial",
  url: siteUrl,
  logo: `${siteUrl}/images/brand/logo-dark.png`,
  image: `${siteUrl}/images/hero/hero-main.jpg`,
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  foundingDate: "2001-06",
  email: siteConfig.email,
  telephone: "+56 2 2359 4487",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Departamental 637",
    addressLocality: "San Miguel",
    addressRegion: "Región Metropolitana",
    addressCountry: "CL",
  },
  areaServed: {
    "@type": "Country",
    name: "Chile",
  },
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 80,
  },
  knowsAbout: [
    "Montaje eléctrico",
    "Montaje mecánico",
    "Piping industrial",
    "Metalmecánica",
    "Automatización industrial",
    "Escaneo 3D",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${barlow.variable} ${plexMono.variable}`}>
      <body>
        <ScrollProgress />
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-[100] -translate-y-24 bg-amber-500 px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-navy-950 transition-transform focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main id="contenido" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
