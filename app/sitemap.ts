import type { MetadataRoute } from "next";
import { cities } from "@/lib/cities";
import { neighborhoods } from "@/lib/neighborhoods";
import { site } from "@/lib/site";

const paths = [
  "/",
  "/dog-boarding-douglasville",
  ...cities.map((city) => `/${city.slug}`),
  "/dog-daycare-douglasville",
  "/atlanta-transportation",
  ...neighborhoods.map((area) => `/${area.slug}`),
  "/pricing",
  "/where-they-sleep",
  "/about-us",
  "/photo-gallery",
  "/contact-us",
  "/service-areas",
  "/now-hiring-dog-trainer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
