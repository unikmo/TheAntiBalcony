import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/contact", "/api/contact", "/admin", "/api/admin"] }],
    sitemap: "https://thepopmoment.com/sitemap.xml",
  };
}
