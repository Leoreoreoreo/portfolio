import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { site } from "./data/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://leo-zhang.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Leo Zhang — Software Engineer",
  description: site.tagline,
  keywords: [
    "Leo Zhang",
    "Software Engineer",
    "C#",
    ".NET",
    "ASP.NET Core",
    "Blazor",
    "Python",
    "automation",
    "full-stack",
    "London",
  ],
  authors: [{ name: "Leo Zhang", url: "https://github.com/Leoreoreoreo" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Leo Zhang",
    title: "Leo Zhang — Software Engineer",
    description: site.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: "Leo Zhang — Software Engineer",
    description: site.tagline,
  },
};

// Set the theme before first paint to avoid a flash on load, and mark JS as available
// (so scroll-reveal hiding only applies when JS can reveal it). localStorage → system → dark.
const themeInit = `(function(){var d=document.documentElement;try{d.classList.add('js');}catch(e){}try{var q=null;try{q=new URLSearchParams(location.search).get('theme');}catch(e){}var t=(q==='light'||q==='dark')?q:localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark';}d.dataset.theme=t;}catch(e){d.dataset.theme='dark';}})();`;

// Structured data so search engines understand who this is.
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Leo Zhang",
  jobTitle: "Software Engineer",
  url: siteUrl,
  email: "jinluezhang@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "London", addressCountry: "GB" },
  sameAs: ["https://github.com/Leoreoreoreo", "https://www.linkedin.com/in/leozhang668"],
  knowsAbout: ["C#", ".NET", "ASP.NET Core", "Blazor", "Python", "Automation", "Whisper.net", "AWS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
