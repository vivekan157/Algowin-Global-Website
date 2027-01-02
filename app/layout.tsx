import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { menu } from "@/content/nav";
import { siteUrl } from "@/content/site";
import { versions } from "@/content/themes";
import "./globals.css";

// Manrope for headlines and names, Inter for everything else (app/styles/text.css)
const font = Inter({ subsets: ["latin"], variable: "--font-site" });
const headFont = Manrope({ subsets: ["latin"], variable: "--font-head" });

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
  // shortcut: one share picture for every page. A page that needs its own sets openGraph.images.
  openGraph: {
    type: "website",
    siteName: "Algowin",
    // a JPG: WhatsApp and LinkedIn do not show every newer format
    images: { url: "/images/share.jpg", width: 1200, height: 630 },
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // the script below may change data-theme before React starts
    <html
      lang="en"
      data-theme={versions[0].theme}
      className={`${font.variable} ${headFont.variable}`}
      // named here, or React would hide it: the picture of the window that fades in a page change (template.tsx)
      style={{ viewTransitionName: "root" }}
      suppressHydrationWarning
    >
      <body>
        {/* the colour version chosen on the home page, set before the first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{const t=localStorage.getItem("theme");if(/^(${versions.map((v) => v.theme).join("|")})$/.test(t))document.documentElement.dataset.theme=t}catch{}`,
          }}
        />
        <Nav menu={menu} />
        <main id="app" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        {/* no JavaScript: show what waits for the scroll reveal */}
        <noscript>
          <style>{`.rv,.rise{opacity:1!important;transform:none!important}.w>span{transform:none!important}.wipe,.sv-pic .slot,.sv-pics article>div{clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
