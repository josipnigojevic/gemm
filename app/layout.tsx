import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site";
import "@fontsource-variable/source-sans-3/wght.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Zbirka minerala",
    template: "%s – Zbirka minerala",
  },
  description: "Upoznajte 24 minerala, stijena i dragulja iz zbirke: od čega su građeni, kako nastaju i čemu služe.",
  openGraph: {
    title: "Zbirka minerala",
    description: "Sastav, nastanak i uporaba 24 minerala, stijena i dragulja.",
    url: "/",
    siteName: "Zbirka minerala",
    locale: "hr_HR",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Zbirka minerala: četiri uglačana primjerka iz zbirke" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zbirka minerala",
    description: "Sastav, nastanak i uporaba 24 minerala, stijena i dragulja.",
    images: ["/og.jpg"],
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
