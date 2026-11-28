import type { Metadata, Viewport } from "next";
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
  themeColor: "#03070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Loaded at runtime so the build never needs network access */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Inter+Tight:wght@500;600;700&family=Martian+Mono:wdth,wght@75..112.5,300..700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
