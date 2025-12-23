import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RailQuery - AI-Powered Indian Railway Enquiry | Live Train Status, PNR, Schedule",
  description: "Ask anything about Indian Railways in natural language. Get live train status, PNR status, train schedules, delay analysis and more. Powered by AI.",
  keywords: [
    "Indian Railways",
    "train tracking",
    "live train status",
    "PNR status",
    "train schedule",
    "rail enquiry",
    "NTES",
    "train running status",
    "Indian train enquiry",
    "RailQuery"
  ],
  authors: [{ name: "RailQuery" }],
  creator: "RailQuery",
  publisher: "RailQuery",
  openGraph: {
    title: "RailQuery - AI-Powered Indian Railway Enquiry",
    description: "Ask anything about Indian Railways. Live train status, PNR, schedules & more.",
    url: "https://railquery.in",
    siteName: "RailQuery",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RailQuery - AI Railway Enquiry",
    description: "Ask anything about Indian Railways in natural language.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://railquery.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#f97316" />
        <meta name="google-site-verification" content="your-verification-code" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
