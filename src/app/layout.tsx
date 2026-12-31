import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const hostGrotesk = Host_Grotesk({ variable: "--font-host-grotesk", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#FAFAF8" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // GuideHand marks <html> once it takes over from the static hand.
    <html lang="en" id="top" className={hostGrotesk.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
