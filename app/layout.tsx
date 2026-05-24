import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akshay Kadakol — Salesforce & AI Engineer",
  description: "Salesforce Developer & AI Engineer with 4+ years experience. Apex, LWC, Agentforce, AWS, RAG, and LLM integrations. Based in Dallas, TX.",
  keywords: ["Salesforce Developer", "AI Engineer", "Agentforce", "LWC", "Apex", "AWS", "RAG", "Dallas"],
  openGraph: {
    title: "Akshay Kadakol — Salesforce & AI Engineer",
    description: "Building the future of Salesforce with AI",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
