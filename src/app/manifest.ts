import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Cabinet El-Firdaous", short_name: "El-Firdaous", start_url: "/", display: "browser", background_color: "#ffffff", theme_color: "#0876b5", icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }] };
}
