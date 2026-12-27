import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { menu } from "@/content/nav";
import { siteUrl } from "@/content/site";
import "./globals.css";

const font = Inter({ subsets: ["latin"], variable: "--font-site" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Telecom, GIS, BIM and AI Solutions | Algowin",
    template: "%s | Algowin",
  },
  description:
    "One engineering team for telecom, GIS, BIM and AI solutions, from first survey to as-built.",
  // "./" makes each page its own canonical address
  alternates: { canonical: "./" },
  // shortcut: one share picture for every page. Add openGraph.images per page when the real photos arrive.
  openGraph: {
    type: "website",
    siteName: "Algowin",
    images: "/images/home-demo.jpg",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="midnight" className={font.variable}>
      <body>
        <Nav menu={menu} />
        <main id="app" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {/* no JavaScript: show what waits for the scroll reveal */}
        <noscript>
          <style>{`.rv,.rise{opacity:1!important;transform:none!important}.wipe,.sv-pic .slot{clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
