import type { Metadata } from "next";
import { Inter, Noto_Serif_Gurmukhi } from "next/font/google";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HideOnAdmin } from "@/components/chrome-guard";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const gurmukhi = Noto_Serif_Gurmukhi({
  subsets: ["gurmukhi"],
  variable: "--font-gurmukhi",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Gurdwara Charan Kanwal Sahib, Jalandhar",
  description:
    "Website for Gurdwara Shri Charan Kanwal Sahib in Basti Sheikh, Jalandhar City, related to Sri Guru Hargobind Sahib Ji.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "Gurdwara Charan Kanwal Sahib, Jalandhar",
    description:
      "A peaceful digital home for sangat, visitors, daily Hukamnama, events, bookings, and seva in Basti Sheikh, Jalandhar City.",
    images: ["/images/homepage-concept.png"]
  }
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Structured data describing the asthaan, so search engines understand the
// site as a single place of worship with its key sections linked together.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PlaceOfWorship",
  name: "Gurdwara Charan Kanwal Sahib",
  description:
    "Historic Sikh Gurdwara in Basti Sheikh, Jalandhar City, related to Sri Guru Hargobind Sahib Ji and the devotion of Sheikh Darvesh.",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jalandhar City",
    addressRegion: "Punjab",
    addressCountry: "IN",
    streetAddress: "Basti Sheikh"
  },
  hasMap: `${siteUrl}/contact`,
  potentialAction: {
    "@type": "ReserveAction",
    target: `${siteUrl}/services-booking`
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${gurmukhi.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <HideOnAdmin>
            <SiteHeader />
          </HideOnAdmin>
          {children}
          <HideOnAdmin>
            <SiteFooter />
          </HideOnAdmin>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
