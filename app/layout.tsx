import "@/app/globals.css";

import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";

import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Alpha Model High School | Karmanghat, Hyderabad",
    template: "%s | Alpha Model High School",
  },
  description:
    "Alpha Model High School, established in 1997, is an SSC Board school in Karmanghat, Hyderabad offering Nursery to Class X education. Life is what we make it.",
  keywords: [
    "Alpha Model High School",
    "school in Karmanghat",
    "SSC Board school Hyderabad",
    "Nursery to Class X",
    "school admissions Hyderabad",
  ],
  openGraph: {
    title: "Alpha Model High School",
    description:
      "Established 1997 · SSC Board · Nursery to Class X · Karmanghat, Hyderabad. Life is what we make it.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#26251c",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: site.name,
  slogan: site.tagline,
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Old Village, Karmanghat",
    addressLocality: "Hyderabad",
    postalCode: "500079",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  telephone: site.phone.replace(/\s/g, ""),
  email: site.email,
  openingHours: "Mo-Su 08:30-18:00",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <body className="min-h-screen bg-background font-sans text-foreground antialiased">
          <a
            href="#main"
            className="sr-only z-[60] rounded-none bg-primary p-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
          >
            Skip to content
          </a>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </body>
      </ThemeProvider>
    </html>
  );
}
