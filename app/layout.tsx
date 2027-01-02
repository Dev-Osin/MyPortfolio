import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aminebouaouda.me"),
  title: "DEV OSIN — CyberSecurity, Software Engineering & Full-Stack Developer | Marrakech",
  description:
    "Portfolio of DEV OSIN,Cybersecurity specialist, Software Engineer, and Full-Stack Developer based in Marrakech, Morocco. Focused on hardened APIs, threat modeling, Linux infrastructure, and resilient web systems. Open to PFE opportunities from February 2027.",
  keywords: [
    "DEV OSIN",
    "CyberSecurity",
    "Software Engineering",
    "Full-Stack Developer",
    "Marrakech",
    "Apache Spark",
    "Apache Kafka",
    "Hadoop",
    "Power BI",
    "RAG",
    "LLM Agents",
    "Python",
    "Microsoft Azure",
    "Machine Learning",
  ],
  authors: [{ name: "DEV OSIN" }],
  creator: "DEV OSIN",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: "https://www.aminebouaouda.me",
    title: "DEV OSIN — Data Science, Data Engineering & AI",
    description:
      "Cybersecurity specialist, Software Engineer, and Full-Stack Developer based in Marrakech, Morocco. Focused on hardened APIs, threat modeling, Linux infrastructure, and resilient web systems. Open to PFE opportunities from February 2027.",
    siteName: "DEV OSIN",
    images: [
      {
        url: "/avatar.jpg",
        alt: "DEV OSIN",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "DEV OSIN — Data Science, Data Engineering & AI",
    description:
      "Deployed Data & AI systems: Text-to-SQL agent, PFE Radar on Azure, legal RAG, VLM extraction, TalentScope Power BI. Open to a 6-month PFE internship from February 2027.",
    images: ["/avatar.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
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
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <div className="grid-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
