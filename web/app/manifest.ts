// Web app manifest: name, colours and icon used when the site is saved to a phone's home screen
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AI Data Analyst Agent",
    short_name: "Data Agent",
    description: "Ask business questions in plain English. A read-only AI agent writes the SQL, checks it, fixes its own errors and answers with a table and chart.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e1424",
    icons: [{"src": "/icon.svg", "sizes": "any", "type": "image/svg+xml"}, {"src": "/apple-icon.png", "sizes": "180x180", "type": "image/png"}],
  };
}
