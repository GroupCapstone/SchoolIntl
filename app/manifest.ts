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
    // Optimizer icons: raw 512px logo PNG is 304KB and Chrome fetches
    // manifest icon on first visit for install check, competing with
    // load/scroll. Same logo untouched, 512px served at 100KB.
    icons: [
      { src: "/_next/image?url=%2Ffavicon.png&w=256&q=75", sizes: "256x256", type: "image/png", purpose: "any" },
      { src: "/_next/image?url=%2Ffavicon.png&w=512&q=75", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
