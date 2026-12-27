import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { wedding } from "@/config/wedding";
import "./globals.css";

const { couple, theme, share } = wedding;

/* the confirmed public address, from the config only. While it is empty no
   canonical link, og:url or preview image is written: Next.js would otherwise
   fill in a localhost or private preview address. */
const siteUrl = share.siteUrl;

const shareImage = {
  url: share.image,
  width: share.imageWidth,
  height: share.imageHeight,
  alt: share.imageAlt,
  type: "image/jpeg",
};

const shareImages = siteUrl ? { images: [shareImage] } : {};

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: couple.browserTitle,
  description: share.description,
  openGraph: {
    type: "website",
    ...(siteUrl ? { url: "/" } : {}),
    locale: "gu_IN",
    siteName: share.siteName,
    title: share.title,
    description: share.description,
    ...shareImages,
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title: share.title,
    description: share.description,
    ...shareImages,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: theme.ink,
};

/* colours from config/wedding.ts override the stylesheet defaults */
const themeVars = {
  "--gold": theme.gold,
  "--light-gold": theme.lightGold,
  "--deep-rose": theme.deepRose,
  "--rose": theme.rose,
  "--cream": theme.cream,
  "--ink": theme.ink,
  "--reveal": `${theme.revealSpeed}s`,
} as CSSProperties;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // browser extensions (e.g. Scribe) add attributes to <html> before React
    // loads; this silences that mismatch for this one tag only
    <html lang="gu" style={themeVars} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Noto+Serif+Devanagari:wght@400;600&family=Rasa:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
