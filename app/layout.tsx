import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { MetaPixel } from "@/components/pixel";
import { pixelId, publicConfig } from "@/lib/config";
import { formatMoney } from "@/lib/pricing";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "../assets/fonts/Nunito-Regular.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/Nunito-Bold.ttf", weight: "700", style: "normal" },
    { path: "../assets/fonts/Nunito-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const display = localFont({
  src: [{ path: "../assets/fonts/FrauncesDisplay-Bold.ttf", weight: "700", style: "normal" }],
  variable: "--font-display",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "../assets/fonts/FrauncesText-Regular.ttf", weight: "400", style: "normal" },
    { path: "../assets/fonts/FrauncesText-Italic.ttf", weight: "400", style: "italic" },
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
      <body className={`${sans.variable} ${display.variable} ${serif.variable}`}>
        <MetaPixel pixelId={pixelId()} />
        <div className="shell">
          <p className="ribbon">King James verses, printed on a card they can keep.</p>
          <header className="masthead">
            <Link className="brand" href="/">
              <span className="brand-mark" aria-hidden="true" />
              <span>
                <span className="brand-name">Bible Hero Cards</span>
                <span className="brand-sub">A small press for children</span>
              </span>
            </Link>
            <p className="mast-price">
              <span>One card</span>
              <strong>{price}</strong>
            </p>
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
