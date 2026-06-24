import type { Metadata } from "next";
import { Inter, Noto_Serif_Gurmukhi } from "next/font/google";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { LanguageProvider } from "@/components/language-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  title: "Gurdwara Charan Kanwal Sahib Patshahi Chhevin, Jalandhar",
  description:
    "Website for Gurdwara Charan Kanwal Sahib Patshahi Chhevin in Basti Sheikh, Jalandhar City, related to Sri Guru Hargobind Sahib Ji.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "Gurdwara Charan Kanwal Sahib Patshahi Chhevin, Jalandhar",
    description:
      "A peaceful digital home for sangat, visitors, daily Hukamnama, events, bookings, and seva in Basti Sheikh, Jalandhar City.",
    images: ["/images/homepage-concept.png"]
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
        <LanguageProvider>
          <SmoothScrollProvider>
            <SiteHeader />
            {children}
            <SiteFooter />
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
