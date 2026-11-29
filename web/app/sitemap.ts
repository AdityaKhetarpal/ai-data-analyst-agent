// sitemap.xml: every page of the site, so search engines can find them all
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const SITE = "https://ai-data-analyst-agent-ten.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/playground",
    "/results",
    "/how-it-works",
  ];
  return paths.map((path) => ({ url: `${SITE}${path === "/" ? "" : path}`, changeFrequency: "monthly", priority: path === "/" ? 1 : 0.7 }));
}
