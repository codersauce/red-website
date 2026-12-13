import type { Metadata } from "next";
import { Archivo, DM_Mono } from "next/font/google";
import { headers } from "next/headers";
import { releaseVersion } from "./installers.generated";
import { canonicalOrigin, resolvePublicOrigin } from "./public-origin";
import { themeScript } from "./theme";
import "./globals.css";

// The homepage's faces. Archivo's width axis condenses headings like the homepage, at a calmer size.
const sans = Archivo({ variable: "--font-sans", subsets: ["latin"], axes: ["wdth"], fallback: ["Helvetica Neue", "Arial", "sans-serif"] });
const mono = DM_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"], fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"] });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const socialImage = `${resolvePublicOrigin(requestHeaders)}/og.png?v=5`;

  return {
    metadataBase: new URL(canonicalOrigin),
    title: "Red — A modal editor for terminal and desktop",
    description: "Run Red in your terminal or open Revide on your desktop. Edit with Vim or Helix keys, work with Git, and follow Codex or Claude Code in your editor.",
    alternates: { canonical: "/" },
    icons: { icon: "/media/launch/revide.svg", shortcut: "/media/launch/revide.svg" },
    other: { "theme-color": "#fdfcfb" },
    openGraph: {
      title: "Red — A modal editor for terminal and desktop",
      description: "Vim keys by default, Helix mode on demand, and an optional coding agent. Meet Revide, Red in a native window.",
      type: "website",
      images: [{ url: socialImage, width: 1200, height: 630, alt: "Red’s wordmark with sculpted terminal and Revide keycaps." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Red — A modal editor for terminal and desktop",
      description: "Try Red in your terminal or on your desktop with Revide.",
      images: [socialImage],
    },
  };
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Red",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "macOS, Linux, Windows",
  softwareVersion: releaseVersion.replace(/^v/, ""),
  url: canonicalOrigin,
  downloadUrl: "https://github.com/codersauce/red/releases/latest",
  license: "https://github.com/codersauce/red/blob/main/LICENSE",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "A modal editor for terminal and desktop with Vim and Helix keys, built-in Git, language servers, and optional coding agents. Built in Rust.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body className={`${sans.variable} ${mono.variable}`}>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </body>
  </html>;
}
