import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import type { ReactNode } from "react";

import { WhatsAppFloatingButton } from "@/components/contact/WhatsAppFloatingButton";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { CookieBar } from "@/components/ui/CookieBar";
import { Footer } from "@/components/layouts/Footer";
import { Navigation } from "@/components/layouts/Navigation";
import { ArticleDialogProvider } from "@/contexts/ArticleDialogContext";
import { ContactDialogProvider } from "@/contexts/ContactDialogContext";
import { SettingsProvider } from "@/contexts/SettingsContext";
import { SITE } from "@/constants";
import { getSiteSettings } from "@/lib/settings";
import { areaServedNL } from "@/lib/seo";
import { dmSans, playfair } from "@/lib/fonts";
import type { SiteSettings } from "@/types";

import "./globals.css";

const ContactDialog = dynamic(
  () => import("@/components/contact/ContactDialog").then((m) => m.ContactDialog),
);

const ArticleDialog = dynamic(
  () => import("@/components/journal/ArticleDialog").then((m) => m.ArticleDialog),
);

const SITE_URL = SITE.url;
const SITE_NAME = SITE.name;
const SERVICE_NAME = "Website laten maken";
const CONTACT_EMAIL = SITE.email;
const CONTACT_PHONE = SITE.phone;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE.title,
    template: "%s | Websitebouwer Studio",
  },
  description: SITE.description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Webdesign & Webdevelopment",
  keywords: [
    "website laten maken",
    "professionele website laten maken",
    "website bouwer studio",
    "webdesign nederland",
    "website ontwerp",
    "website ontwikkeling",
    "zakelijke website",
    "responsive website",
    "SEO website nederland",
    "next.js website",
    "wordpress website laten maken",
    "maatwerk website",
    "website redesign",
    "website studio nederland",
    "Websitebouwer Studio",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE.title,
    description: SITE.description,
    locale: "nl_NL",
    images: [
      {
        url: "/images/company-img.png",
        width: 1200,
        height: 800,
        alt: "Websitebouwer Studio — Premium Website Design & Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/images/company-img.png"],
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
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon/favicon.ico?v=6", sizes: "any" },
      { url: "/favicon/favicon-16x16.png?v=6", type: "image/png", sizes: "16x16" },
      { url: "/favicon/favicon-32x32.png?v=6", type: "image/png", sizes: "32x32" },
      { url: "/favicon/favicon-48x48.png?v=6", type: "image/png", sizes: "48x48" },
      { url: "/favicon/android-chrome-192x192.png?v=6", type: "image/png", sizes: "192x192" },
      { url: "/favicon/android-chrome-512x512.png?v=6", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon/favicon.ico?v=6"],
    apple: [
      { url: "/favicon/apple-touch-icon-152x152.png?v=6", type: "image/png", sizes: "152x152" },
      { url: "/favicon/apple-touch-icon-167x167.png?v=6", type: "image/png", sizes: "167x167" },
      { url: "/favicon/apple-touch-icon.png?v=6", type: "image/png", sizes: "180x180" },
    ],
  },
  other: {
    "msapplication-TileColor": SITE.themeColor,
    "msapplication-TileImage": "/favicon/mstile-144x144.png?v=6",
    "msapplication-config": "/browserconfig.xml",
  },
  verification: {
    google: "Ha4pJWV0Op481WwkMHQVdCANF1YrhDU23lXBnrjXoN4",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

/**
 * Used when no real social links are configured in the database yet. Kept in
 * sync with DEFAULT_SOCIAL_LINKS in lib/settings.ts — only real, working
 * profiles, so we never emit broken `sameAs` URLs.
 */
const FALLBACK_SAME_AS = [
  "https://www.instagram.com/websitebouwerstudio",
  "https://x.com/websitebouwerstudio",
  "https://www.linkedin.com/company/websitebouwerstudio",
];

/** Builds the Organization JSON-LD from dynamic settings (email, phone, socials). */
function buildOrganizationJsonLd(settings: SiteSettings) {
  const sameAs = settings.socialLinks
    .map((link) => link.href)
    .filter((href) => href.startsWith("http"));

  // Phone is optional (online-only/national): omit `telephone` entirely when no
  // valid number is configured, rather than emitting an empty/placeholder value.
  const phone = settings.phone || CONTACT_PHONE;
  const contactPoint = (contactType: string) => ({
    "@type": "ContactPoint",
    contactType,
    email: settings.email || CONTACT_EMAIL,
    ...(phone ? { telephone: phone } : {}),
    availableLanguage: ["Dutch", "English"],
    areaServed: "NL",
  });

  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["Websitebouwer Studio", "Website laten maken", "Website Bouwer Studio"],
    legalName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/company-img.png`,
    image: `${SITE_URL}/images/company-img.png`,
    description:
      "Websitebouwer Studio ontwerpt en bouwt premium websites voor bedrijven en ondernemers in Nederland. Modern design, sterke SEO, Next.js & WordPress — gericht op conversie en digitale groei.",
    slogan: "Premium website design & development voor bedrijven en ondernemers in Nederland.",
    priceRange: "€€",
    sameAs: sameAs.length > 0 ? sameAs : FALLBACK_SAME_AS,
    knowsAbout: [
      "Website laten maken",
      "Professionele website laten maken",
      "WordPress website laten maken",
      "Next.js website laten maken",
      "Webshop laten maken",
      "Landingspagina laten maken",
      "Webdesign",
      "Website ontwikkeling",
      "Website studio",
      "SEO",
      "Website onderhoud",
      "UI UX design",
      "Website optimalisatie",
    ],
    areaServed: areaServedNL(),
    address: {
      "@type": "PostalAddress",
      addressCountry: "NL",
    },
    contactPoint: [contactPoint("customer support"), contactPoint("sales")],
  };
}

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service-website-laten-maken`,
  name: SERVICE_NAME,
  serviceType: "Website laten maken",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: areaServedNL(),
  description:
    "Website laten maken voor bedrijven en ondernemers in Nederland. Professionele, moderne en conversiegerichte websites met premium design, sterke SEO en technisch excellente Next.js & WordPress development.",
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: "Website Bouwer Studio",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "nl-NL",
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default async function RootLayout({ children }: RootLayoutProps) {
  const settings = await getSiteSettings();
  const organizationJsonLd = buildOrganizationJsonLd(settings);

  return (
    <html lang="nl" className={`${playfair.variable} ${dmSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(SERVICE_JSON_LD),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(WEBSITE_JSON_LD),
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#top" className="sr-only focus:not-sr-only">
          Direct naar inhoud
        </a>
        <SettingsProvider settings={settings}>
          <ContactDialogProvider>
            <ArticleDialogProvider>
              <Navigation />
              {children}
              <Footer />
              <CookieBar />
              <WhatsAppFloatingButton />
              <BackToTopButton />
              <ContactDialog />
              <ArticleDialog />
            </ArticleDialogProvider>
          </ContactDialogProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
