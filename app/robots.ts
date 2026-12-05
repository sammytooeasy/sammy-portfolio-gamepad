import type { MetadataRoute } from "next";
import { url } from "@/lib/site";

/**
 * Rien à cacher : le site est entièrement public, et tout ce qu'il contient
 * est destiné à être lu. On se contente donc d'ouvrir et de dire où est le
 * plan, plutôt que d'écrire des interdictions qui n'interdiraient rien.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: url("/sitemap.xml"),
  };
}
