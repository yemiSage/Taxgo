import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Outfit } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Header } from "@/components/site/header";
import { LIVE_SITE } from "@/lib/links";
import "./globals.css";

// No Arial stand-in here: it would take the ₦ sign before the naira font could.
const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  variable: "--font-outfit",
  adjustFontFallback: false,
});

// The optical size axis makes large titles tighter, as they are in Figma.
const bricolage = Bricolage_Grotesque({
  axes: ["opsz"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  adjustFontFallback: false,
});

// Outfit has no ₦ sign. This 1 KB file holds only that sign, from Noto Sans.
const naira = localFont({
  src: "./fonts/naira.woff2",
  weight: "400 700",
  variable: "--font-naira",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20A6" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(LIVE_SITE),
  title: { default: "Tax GO: Your books, done by asking", template: "%s | Tax GO" },
  description:
    "A suite of apps for invoicing, accounting, payroll, stock and more, all on the same books, with an AI assistant that prepares each entry for you to confirm.",
  openGraph: { siteName: "Tax GO", type: "website", locale: "en" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      // Lets Next.js jump, not glide, to the top when the page changes.
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${naira.variable} ${bricolage.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-full focus:bg-brand-9 focus:px-5 focus:py-2 focus:text-b3 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
