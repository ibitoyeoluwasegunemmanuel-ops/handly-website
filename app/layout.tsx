import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Script from "next/script";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/schema";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
 title: "HANDLY | A Connected Service & Opportunity Ecosystem",
 description: "HANDLY connects customers, skilled professionals, businesses and partners. Find services, offer your skills and build opportunities across Nigeria.",
 keywords: "HANDLY, Nigeria services marketplace, skilled professionals, service providers, business directory, partnerships, hire workers",
 authors: [{ name: "HANDLY" }],
 openGraph: {
  title: "HANDLY | A Connected Service & Opportunity Ecosystem",
  description: "Connect with customers, skilled professionals, businesses and partners through HANDLY.",
  url: "https://handly.africa",
  type: "website",
  locale: "en_NG",
  siteName: "HANDLY",
  images: [{ url: "https://handly.africa/og-image.png", width: 1200, height: 630, alt: "HANDLY — a connected service and opportunity ecosystem" }],
 },
 twitter: {
  card: "summary_large_image",
  title: "HANDLY | A Connected Service & Opportunity Ecosystem",
  description: "Find services, offer your skills and build opportunities with HANDLY.",
  creator: "@handlyafrica",
  images: ["https://handly.africa/og-image.png"],
 },
 robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
 icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return (
  <html lang="en" className={geistSans.variable + " " + geistMono.variable + " h-full antialiased"}>
   <head>
    <Script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getOrganizationSchema()) }} />
    <Script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebsiteSchema()) }} />
    {process.env.NEXT_PUBLIC_GA_ID && (
     <>
      <Script strategy="afterInteractive" src={"https://www.googletagmanager.com/gtag/js?id=" + process.env.NEXT_PUBLIC_GA_ID} />
      <Script id="ga-script" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '" + process.env.NEXT_PUBLIC_GA_ID + "');" }} />
     </>
    )}
   </head>
   <body className="min-h-full flex flex-col bg-white">
    <Navigation />
    <main className="flex-1">{children}</main>
    <Footer />
   </body>
  </html>
 );
}
