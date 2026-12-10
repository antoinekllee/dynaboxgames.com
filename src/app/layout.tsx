import type { Metadata, Viewport } from "next";
import { Albert_Sans, Raleway } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

// Fallback for Avenir Heavy on devices that don't have it installed, so it is
// not preloaded: browsers only fetch it when they actually need it.
const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
  weight: "800",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  verification: { google: site.googleSiteVerification },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#343444",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${raleway.variable} ${albertSans.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
