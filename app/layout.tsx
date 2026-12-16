import type { Metadata } from "next";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const SITE_URL = "https://corenovait.com.au";
const SITE_NAME = "CoreNovaIT";
const SITE_DESCRIPTION =
  "CoreNovaIT is a web, app, design, and AI-integration agency for businesses, with white-label services for other agencies.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CoreNovaIT — Build. Design. Grow. Automate.",
    template: "%s — CoreNovaIT",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "web development agency",
    "app development agency",
    "AI integration agency",
    "graphic design agency",
    "digital marketing agency",
    "white-label web development",
    "CoreNovaIT",
  ],
  authors: [{ name: SITE_NAME }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
            { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    // "./" resolves against each page's own URL, so /services is canonical to
    // /services (a fixed "/" here would mark every page a duplicate of the homepage)
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "CoreNovaIT — Build. Design. Grow. Automate.",
    description: SITE_DESCRIPTION,
    locale: "en_AU",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "CoreNovaIT — web, app, design, and AI-integration agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoreNovaIT — Build. Design. Grow. Automate.",
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  description: SITE_DESCRIPTION,
};

const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#010101", color: "#fffbf1", fontFamily: "system-ui, Arial, sans-serif" }}>
        {/* Structured data: helps Google associate the logo/brand with this site */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_JSON_LD) }}
        />
        <GoogleAnalytics />
        <main>{children}</main>
      </body>
    </html>
  );
}
