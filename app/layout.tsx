import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { site } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "SNP International School Siem Reap", template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: site.shortName, statusBarStyle: "default" },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  keywords: [
    "SNP International School", "SNP International School Siem Reap",
    "international school Siem Reap",
    "primary school Siem Reap", "secondary school Cambodia",
    "Grades 1 to 12 Cambodia", "school Prasat Bakong",
    "English school Cambodia", "Khmer school", "computer skills school",
    "children school Siem Reap", "book a school tour",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    // Contact lag fix: tab icon was the full 512px logo PNG (304KB) on
    // every first visit. Browser tab needs 64px; optimizer serves logo
    // untouched at 64px. Manifest keeps 512px for install prompt.
    icon: [{ url: "/_next/image?url=%2Ffavicon.png&w=64&q=75", type: "image/png", sizes: "64x64" }],
    shortcut: ["/_next/image?url=%2Ffavicon.png&w=64&q=75"],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: site.name,
    description: site.description,
    url: site.url,
    images: [{ url: "/images/home/cover-walk-school.webp", alt: "SNP International School Siem Reap students in uniform walking to school" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/images/home/cover-walk-school.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#14663A" };

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  preload: true,
  display: "swap",
  variable: "--font-inter",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&family=Google+Sans+Khmer+Loopless:opsz,wght@17..18,400..700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <JsonLd />
        <Header />
        <main>{children}</main>
        <Footer />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
