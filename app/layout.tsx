import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { MetaPixel } from "@/components/pixel";
import { pixelId, publicConfig } from "@/lib/config";
import { formatMoney } from "@/lib/pricing";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "../assets/fonts/DejaVuSans.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/DejaVuSans-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "../assets/fonts/DejaVuSerif.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/DejaVuSerif-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Bible Hero Cards", template: "%s · Bible Hero Cards" },
  description: "A personalized Bible-hero trading card and eight scripture blessings. A keepsake gift for a child.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const price = formatMoney(publicConfig().cardPriceCents);
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable}`}>
        <MetaPixel pixelId={pixelId()} />
        <div className="shell">
          <header className="topbar">
            <Link className="brand" href="/">
              <span className="mark" aria-hidden="true">†</span>
              Bible Hero Cards
            </Link>
            <span className="price-pill">{price}</span>
          </header>
          {children}
          <footer className="site-footer">
            <Link href="/privacy">Privacy</Link>
            <Link href="/privacy/delete">Delete my data</Link>
            <span>Verses from the King James Version.</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
