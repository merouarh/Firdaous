import type { MetadataRoute } from "next";

import { basePath } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Cabinet El-Firdaous", short_name: "El-Firdaous", start_url: `${basePath}/`, display: "browser", background_color: "#ffffff", theme_color: "#0876b5", icons: [{ src: `${basePath}/icon-512.png`, sizes: "512x512", type: "image/png" }] };
}
