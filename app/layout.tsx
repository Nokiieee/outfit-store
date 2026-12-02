import type { Metadata } from "next";
import { Martian_Mono, Mona_Sans } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

// Mona Sans for words. Its width axis gives the condensed print look.
const monaSans = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Martian Mono only for numbers and data: counts, prices, sizes.
const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: {
    default: "Wearly: clothes for developers",
    template: "%s · Wearly",
  },
  description:
    "Clothes printed with programmer in-jokes. A portfolio project: nothing is for sale and no real payments are taken.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${monaSans.variable} ${martianMono.variable}`}>
      <body>
        <div className="sheet">
          <div className="sprockets sprockets-left" aria-hidden="true" />
          <div className="print-area bars">
            <SiteHeader />
            <main id="main" className="page-body">
              {children}
            </main>
            <SiteFooter />
          </div>
          <div className="sprockets sprockets-right" aria-hidden="true" />
        </div>
      </body>
    </html>
  );
}
