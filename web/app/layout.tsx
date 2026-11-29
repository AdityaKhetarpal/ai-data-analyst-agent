// The frame around every page: fonts, header with menu, footer with name and links
import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono"; // numbers, labels and SQL
import "./globals.css";
import Nav from "@/components/Nav";
import SiteMark from "@/components/SiteMark";
import { SpeedInsights } from "@vercel/speed-insights/next";

const SITE = "https://ai-data-analyst-agent-ten.vercel.app";
const ONE_LINER = "Ask business questions in plain English. A read-only AI agent writes the SQL, checks it, fixes its own errors and answers with a table and chart.";

// Title, description and preview used in search results and when the link is shared.
// The preview image is app/opengraph-image.tsx (and twitter-image.tsx); Next.js adds those tags itself.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "AI Data Analyst Agent",
  description: ONE_LINER,
  openGraph: { type: "website", url: SITE, siteName: "AI Data Analyst Agent", title: "AI Data Analyst Agent: plain-English questions, checked SQL answers", description: ONE_LINER },
  twitter: { card: "summary_large_image", title: "AI Data Analyst Agent", description: ONE_LINER },
};

// Structured data (JSON-LD) so search engines and AI assistants know what this site is and who built it
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AI Data Analyst Agent",
  url: "https://ai-data-analyst-agent-ten.vercel.app",
  description: ONE_LINER,
  author: {
    "@type": "Person",
    name: "Aditya Khetarpal",
    url: "https://adityakhetarpal.vercel.app",
    sameAs: ["https://github.com/AdityaKhetarpal", "https://www.linkedin.com/in/adityakhetarpal"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="site-name"><SiteMark />Data Analyst<span className="name-accent">Agent</span></Link>
            <Nav />
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <p className="footer-by">Built by <strong>Aditya Khetarpal</strong></p>
            <nav className="footer-links" aria-label="Aditya Khetarpal elsewhere">
              <a href="https://github.com/AdityaKhetarpal" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/adityakhetarpal" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/AdityaKhetarpal/ai-data-analyst-agent" target="_blank" rel="noreferrer">Source code</a>
            </nav>
          </div>
          <div className="wrap">
            <p className="footer-note">
              The shop and its data are generated sample data (fixed random seed), made for this project. The agent can only read the database, never change it.
            </p>
          </div>
        </footer>
        <SpeedInsights />
      </body>
    </html>
  );
}
