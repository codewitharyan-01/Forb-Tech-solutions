import { MetadataRoute } from "next";
import { siteConfig } from "@/content/siteConfig";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ForbTech Solutions",
    short_name: "ForbTech",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#eef3fb",
    theme_color: "#0071e3",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
