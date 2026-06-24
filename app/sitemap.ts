import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const now = new Date();
  const routes = [
    "",
    "/history",
    "/daily-schedule",
    "/services-booking",
    "/media",
    "/donate",
    "/contact",
    "/privacy",
    "/terms"
  ];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route ? "monthly" : "daily",
    priority: route ? 0.7 : 1
  }));
}
