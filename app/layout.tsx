import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Aurum | High-Converting Websites, Ads & Automated Growth Engines",
  description:
    "Aurum builds bespoke digital experiences backed by powerful backend CRMs, automated bookings, and scalable conversion infrastructure for modern businesses.",
  keywords: [
    "conversion infrastructure",
    "high-converting websites",
    "paid acquisition",
    "CRM automation",
    "booking systems",
    "growth engine",
  ],
  authors: [{ name: "Aurum" }],
  openGraph: {
    title: "Aurum | High-Converting Websites, Ads & Automated Growth Engines",
    description:
      "Bespoke digital experiences backed by powerful backend CRMs, automated bookings, and scalable conversion infrastructure.",
    type: "website",
    locale: "en_US",
    siteName: "Aurum",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurum | Automated Growth Engines",
    description:
      "High-converting websites, paid acquisition, and automated backend systems for modern businesses.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#07090E",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
