import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { MotionProvider } from "@/components/motion-provider";
import { PrefetchRoutes } from "@/components/prefetch";
import { acts } from "@/lib/acts";
import { site } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Hire MJ & Elvis Impersonators, Santa, Clowns & More | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Michael Jackson impersonator",
    "Elvis impersonator",
    "Santa for hire",
    "superhero party characters",
    "clowns for hire",
    "face painter",
    "balloon twister",
    "juggler",
    "magician for hire",
    "party entertainment company",
    "kids party entertainers",
    "corporate event entertainment",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — Tribute Artists, Santa, Superheroes & Party Entertainers`,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export const viewport: Viewport = {
  themeColor: "#09080b",
  colorScheme: "dark",
};

const business = {
  "@type": "EntertainmentBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  logo: `${site.url}/logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+1-732-770-3573",
    email: site.email,
    availableLanguage: "English",
  },
  knowsAbout: acts.map((a) => a.seoTitle.split(" — ")[0]),
  url: site.url,
  telephone: "+1-732-770-3573",
  email: site.email,
  description: site.description,
  slogan: site.tagline,
  image: `${site.url}${acts[0].hero.src}`,
  sameAs: site.socials.map((s) => s.href),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Entertainment",
    itemListElement: acts.map((a) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: a.name, url: `${site.url}/talent/${a.slug}`, description: a.intro },
    })),
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    business,
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#business` },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serif.variable}`}>
      <body className="grain min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <MotionProvider>
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
            >
              Skip to content
            </a>
            <PrefetchRoutes />
            <Header />
            <main id="main">{children}</main>
            <Footer />
          </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
