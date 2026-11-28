import type { Metadata, Viewport } from "next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const site = "https://rahulpaul-07.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Rahul Paul · Product-minded engineer",
  description:
    "Rahul Paul: product-minded engineer with a software and security background. Case studies on what each product was for, the decisions behind it and how it was measured. Open to APM and engineering roles.",
  authors: [{ name: "Rahul Paul" }],
  openGraph: {
    title: "Rahul Paul · Product-minded engineer",
    description: "Product case studies backed by software and security engineering.",
    url: site,
    type: "website",
    images: [{ url: "/assets/og.png", width: 1200, height: 630, alt: "Rahul Paul" }],
  },
  twitter: { card: "summary_large_image", images: ["/assets/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>

      <body>{children}</body>
    </html>
  );
}
