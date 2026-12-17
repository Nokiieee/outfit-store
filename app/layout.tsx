import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Wearly: clothes for developers",
    template: "%s · Wearly",
  },
  description:
    "T-shirts, hoodies and caps for people who write code. A portfolio project: nothing is for sale and no real payments are taken.",
};

// Every page shares this: the font and the page title. The frame around
// a page comes from its group's layout: app/(store) has the header and
// footer, and app/(auth) has only the wordmark.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={monaSans.variable}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
