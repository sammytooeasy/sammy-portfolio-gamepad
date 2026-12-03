import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * La racine n'a pas de langue : on envoie sur l'anglais, qui est la langue
   * principale. Redirection temporaire, pour pouvoir changer d'avis sans que
   * les navigateurs l'aient mise en cache pour toujours.
   */
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
