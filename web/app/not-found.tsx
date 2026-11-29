// Shown for any address that doesn't exist: says so plainly and lists every page
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found · AI Data Analyst Agent" };

export default function NotFound() {
  return (
    <section className="hero hero-small"><div className="wrap">
      <p className="eyebrow-chip">404</p>
      <h1>Page not found.</h1>
      <p className="lead">This address doesn&apos;t exist. The page may have moved, or the link has a typo. Every page on the site:</p>
      <ul>
          <li><Link href="/">Ask</Link>: Ask a business question; see the SQL, the answer, a table and a chart</li>
          <li><Link href="/playground">SQL playground</Link>: Run your own SQL on the sample shop database in the browser</li>
          <li><Link href="/results">Test results</Link>: Execution accuracy on 40 business questions, by difficulty, with every miss explained</li>
          <li><Link href="/how-it-works">How it works</Link>: The 8 steps: read-only database, schema grounding, prompt, SQL checks, self-correction and testing</li>
      </ul>
    </div></section>
  );
}
