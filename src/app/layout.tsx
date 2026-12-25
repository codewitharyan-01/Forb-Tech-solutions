import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AmbientGlassCanvas } from "@/components/ui/AmbientGlassCanvas";
import { siteConfig } from "@/content/siteConfig";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "ForbTech | Web Development & Google Business SEO in Gujarat",
    template: "%s | ForbTech",
  },
  description:
    "Fast, budget-friendly website development, Google Business Profile ranking, and WhatsApp stores for small businesses in Gujarat. Delivered in 7 days.",
  keywords: [
    "Website Development Ahmedabad",
    "Website Development Gujarat",
    "Google Business Profile Setup Gujarat",
    "Local SEO Gujarat",
    "Web Design Gandhinagar",
    "Small Business Website India",
    "WhatsApp Ordering Website",
  ],
  authors: [{ name: "Aryan", url: siteConfig.siteUrl }],
  creator: "Aryan",
  publisher: "ForbTech",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  openGraph: {
    title: "ForbTech | High-Speed Digital Solutions for Gujarat Businesses",
    description:
      "Turn local visitors into paying customers. Fast business websites, Google Maps #1 rankings, and WhatsApp-ready stores with 100% code ownership.",
    url: siteConfig.siteUrl,
    siteName: "ForbTech",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ForbTech | Web Development in Gujarat",
    description: "Budget-friendly websites and Google Maps ranking for local businesses.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eef3fb",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ForbTech",
  url: `${siteConfig.siteUrl}/`,
  logo: `${siteConfig.siteUrl}/logo.png`,
  email: "forbteck@gmail.com",
  telephone: "+919023668571",
  description:
    "Website development, app development, Google Business Profile setup and IT services for businesses in Gujarat.",
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.addressLocality,
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "State",
    name: "Gujarat",
  },
  founder: {
    "@type": "Person",
    name: "Aryan",
  },
  sameAs: [
    "https://www.linkedin.com/in/aryan-forbtech",
    "https://instagram.com/forbtech",
    "https://maps.google.com/?cid=forbtech",
    "https://youtube.com/@forbtech",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className="min-h-screen antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[999] focus:px-4 focus:py-2 focus:bg-[#0d1220] focus:text-white focus:rounded-full focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        <AmbientGlassCanvas />

        <ThemeProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
