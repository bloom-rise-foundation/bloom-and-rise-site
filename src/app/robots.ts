import type { MetadataRoute } from "next";
import { BASE, EXCLUDED } from "@/lib/routes";

export const dynamic = "force-static";

/** Generated like the sitemap: it follows the same site URL and the same excluded pages.
 *  Preview deployments (VERCEL_ENV=preview) ask crawlers to stay away entirely, so only the real domain is indexed. */
export default function robots(): MetadataRoute.Robots {
  const preview = process.env.VERCEL_ENV === "preview";
  // team portraits are of minors: image crawlers stay out of the photo files (the pages themselves stay indexed)
  const portraits = ["/team/*.jpg$", "/team/*.jpeg$", "/team/*.png$", "/team/*.webp$", "/team/*.avif$", "/_next/image"];
  return {
    rules: preview
      ? { userAgent: "*", disallow: "/" }
      : [
          { userAgent: "*", allow: "/", ...(EXCLUDED.length ? { disallow: EXCLUDED } : {}) },
          { userAgent: ["Googlebot-Image", "Bingbot", "Baiduspider-image"], disallow: portraits },
        ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
