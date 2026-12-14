import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import { SoundProvider } from "@/components/audio/sound-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteCursor } from "@/components/motion/site-cursor";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { MoonBackdrop } from "@/components/visuals/moon-backdrop";
import { site } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const humane = localFont({
  src: "./fonts/HumaneV2-SemiBold.ttf",
  weight: "600",
  style: "normal",
  display: "swap",
  variable: "--font-humane",
  fallback: ["Arial Narrow", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Erster Mond — Creative technology & digital solutions",
    template: "%s — Erster Mond",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: "Erster Mond — Creative technology & digital solutions",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Erster Mond — Creative technology & digital solutions",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrument.variable} ${humane.variable}`}
    >
      <body>
        <SoundProvider>
          <SmoothScroll />
          <SiteCursor />
          <MoonBackdrop />
          <SiteHeader />
          <div aria-hidden="true" className="h-[var(--header-h)]" />
          <main id="main" className="site-main">
            {children}
          </main>
          <SiteFooter />
        </SoundProvider>
      </body>
    </html>
  );
}
