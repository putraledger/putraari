import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Spotlight } from "@/components/Spotlight";
import { site } from "@/content/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-tech",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://putraari.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.brand} · ${site.role}`,
    template: `%s · ${site.brand}`,
  },
  description: site.intro,
  keywords: [
    "portofolio",
    "full-stack developer",
    "flask",
    "fastapi",
    "react",
    "python",
    "Putra Ari",
    site.name,
  ],
  authors: [{ name: site.name, url: site.links.github }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: site.brand,
    title: `${site.brand} · ${site.role}`,
    description: site.intro,
    images: [{ url: "/og/default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.brand} · ${site.role}`,
    description: site.intro,
    images: ["/og/default.png"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080c" },
    { media: "(prefers-color-scheme: light)", color: "#f5f3ee" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.intro,
  url: siteUrl,
  sameAs: [site.links.github, site.links.youtube],
  knowsAbout: [
    "Python",
    "Flask",
    "FastAPI",
    "React",
    "SQL",
    "Simulated Annealing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${inter.variable} ${sora.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <a href="#main" className="skip-link">
          Lewati ke konten
        </a>
        <Spotlight />
        <div className="grain" aria-hidden="true" />
        <Nav />
        <main id="main" className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
