import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    lang: "en",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F6F8F6",
    theme_color: "#14663A",
    categories: ["education"],
    icons: [
      { src: "/favicon.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
