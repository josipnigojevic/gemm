import type { Metadata } from "next";
import type { Viewport } from "next";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Zbirka minerala",
    template: "%s – Zbirka minerala",
  },
  description: "Upoznajte 24 minerala, stijene i dragulja kroz priče o njihovu nastanku, sastavu i uporabi.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Zbirka minerala",
    description: "24 priče zapisane u kamenu — sastav, nastanak i uporaba minerala, stijena i dragulja.",
    url: "/",
    siteName: "Zbirka minerala",
    locale: "hr_HR",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Zbirka minerala — 24 priče zapisane u kamenu" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zbirka minerala",
    description: "24 priče zapisane u kamenu.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f0e8",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hr">
      <body>{children}</body>
    </html>
  );
}
