import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Script from "next/script";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/metadata";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fontClassName = [geistSans.variable, geistMono.variable, "h-full antialiased"].join(" ");

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: "HANDLY | Services, Businesses and Products Near You", template: "%s | HANDLY" },
  description: "Discover service providers, local businesses and products on HANDLY. A Nigerian-first marketplace with nearby discovery and escrow-supported transactions for eligible activity, and more services planned in stages.",
  applicationName: "HANDLY",
  keywords: [
    "HANDLY", "service providers in Nigeria", "find services near me",
    "local businesses Nigeria", "online marketplace Nigeria",
    "list products online", "local product sellers",
    "nearby business discovery", "escrow-supported marketplace"
  ],
  authors: [{ name: "HANDLY" }],
  creator: "HANDLY",
  publisher: "HANDLY",
  alternates: { canonical: "/" },
  openGraph: {
    title: "HANDLY | Services, Businesses and Products Near You",
    description: "Discover service providers, local businesses and products on HANDLY.",
    url: siteConfig.url,
    type: "website",
    locale: "en_NG",
    siteName: "HANDLY",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "HANDLY marketplace" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "HANDLY | Services, Businesses and Products Near You",
    description: "Discover service providers, local businesses and products on HANDLY.",
    images: ["/opengraph-image"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 }
  },
  icons: { icon: "/favicon.ico" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const analyticsSrc = "https://www.googletagmanager.com/gtag/js?id=" + process.env.NEXT_PUBLIC_GA_ID;
  const analyticsConfig = "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '" + process.env.NEXT_PUBLIC_GA_ID + "');";
  return (
    <html lang="en-NG" className={fontClassName}>
      <head>
        <Script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationSchema()) }} />
        <Script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebsiteSchema()) }} />
        {process.env.NEXT_PUBLIC_GA_ID ? <>
          <Script strategy="afterInteractive" src={analyticsSrc} />
          <Script id="ga-script" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: analyticsConfig }} />
        </> : null}
      </head>
      <body className="min-h-full flex flex-col bg-white"><Navigation /><main className="flex-1">{children}</main><Footer /></body>
    </html>
  );
}
