import type { Metadata } from "next";
import localFont from "next/font/local";
const display = localFont({
  src: [
    { path: "../public/fonts/display-0.ttf", weight: "400" },
    { path: "../public/fonts/display-1.ttf", weight: "500" },
    { path: "../public/fonts/display-2.ttf", weight: "600" },
    { path: "../public/fonts/display-3.ttf", weight: "700" },
    { path: "../public/fonts/display-4.ttf", weight: "800" },
  ],
  variable: "--font-display",
  display: "swap",
});
const mono = localFont({
  src: [
    { path: "../public/fonts/mono-0.ttf", weight: "400" },
    { path: "../public/fonts/mono-1.ttf", weight: "700" },
  ],
  variable: "--font-mono",
  display: "swap",
  preload: false,
});
const serif = localFont({
  src: [
    { path: "../public/fonts/serif-1.ttf", weight: "400" },
    { path: "../public/fonts/serif-2.ttf", weight: "600" },
    { path: "../public/fonts/serif-3.ttf", weight: "700" },
    { path: "../public/fonts/serif-0.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});
import Navigation from "@/components/Navigation";
import CommandPalette from "@/components/CommandPalette";
import MangaMotion from "@/components/MangaMotion";
import { themeScript } from "@/lib/theme";
import "./globals.css";
import "./manga.css";
import "./theme.css";
import "./agentic.css";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: "Syed Sameer Akmal | The Developer’s Manga",
    template: "%s | Syed Sameer Akmal",
  },
  description:
    "The portfolio of Syed Sameer Akmal. Agentic AI, generative AI, full-stack development and intelligent software systems. A manga-inspired developer portfolio, edition 2026.",
  openGraph: {
    title: "Syed Sameer Akmal | The Developer’s Manga",
    description:
      "Agentic AI, generative AI and full-stack engineering. Explore Syed Sameer Akmal’s projects and autonomous workflows.",
    images: ["/social-preview.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Sameer Akmal | The Developer’s Manga",
    description:
      "Agentic AI, generative AI and full-stack engineering. Explore Syed Sameer Akmal’s projects and autonomous workflows.",
    images: ["/social-preview.png"],
  },
  robots: { index: true, follow: true },
  ...(siteUrl ? { alternates: { canonical: siteUrl } } : {}),
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navigation />
        {children}
        <CommandPalette />
        <MangaMotion />
      </body>
    </html>
  );
}
