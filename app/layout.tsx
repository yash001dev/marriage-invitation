import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { wedding } from "@/config/wedding";
import "./globals.css";

const { couple, theme, share } = wedding;

/* the live address: from the config, else NEXT_PUBLIC_SITE_URL. When both are
   empty, Next.js falls back to Vercel's production address on its own. */
const siteUrl = share.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || "";

const shareImage = {
  url: share.image,
  width: share.imageWidth,
  height: share.imageHeight,
  alt: share.imageAlt,
  type: "image/jpeg",
};

export const metadata: Metadata = {
  // the page's own link is only written once the live address is known
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: "/" } } : {}),
  title: couple.browserTitle,
  description: share.description || couple.description,
  openGraph: {
    type: "website",
    ...(siteUrl ? { url: "/" } : {}),
    locale: "gu_IN",
    siteName: share.siteName,
    title: share.title,
    description: share.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: share.title,
    description: share.description,
    images: [shareImage],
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
