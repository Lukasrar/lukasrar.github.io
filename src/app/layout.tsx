import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { dictionaries } from "@/data/i18n";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: dictionaries.en.meta.title,
    template: "%s — Lukas Ribeiro",
  },
  description: dictionaries.en.meta.description,
  keywords: [
    "Senior Software Engineer",
    "Engenheiro de Software Sênior",
    "Frontend Engineer",
    "Fullstack",
    "React",
    "TypeScript",
    "Next.js",
    "NestJS",
    "AI Engineering",
    "Remote",
  ],
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  jobTitle: "Senior Software Engineer",
  url: site.url,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Uberlândia",
    addressRegion: "MG",
    addressCountry: "BR",
  },
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: [
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "NestJS",
    "Frontend Architecture",
    "Design Systems",
    "AI Engineering",
    "RAG",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        {/* Reveal animations must never gate content when JS is unavailable. */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        {/* Cloudflare Web Analytics — cookieless visit counts. */}
        <Script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "ed5a252d9142479f9da1e371da0a26c5"}'
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
