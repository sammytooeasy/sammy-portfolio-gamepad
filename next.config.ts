import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Les textes longs de /content sont des fichiers .mdx. */
  pageExtensions: ["ts", "tsx", "mdx"],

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

/**
 * Les mathématiques sont lues **avant** le JSX.
 *
 * Sans ça, MDX voit `\mathbb{E}` et croit que `{E}` est une expression à
 * évaluer : il refuse de construire. `remark-math` reconnaît les dollars au
 * moment de l'analyse, `rehype-katex` les compose, et le JSX n'en voit jamais
 * les accolades. La sortie est en MathML, comme pour les formules du reste du
 * contenu : pas de feuille de style, pas de polices à charger.
 *
 * Les greffons sont nommés par leur chaîne, et non importés : Turbopack doit
 * pouvoir les sérialiser pour les passer à ses processus de construction.
 */
const avecMDX = createMDX({
  options: {
    remarkPlugins: [["remark-math", {}]],
    rehypePlugins: [["rehype-katex", { output: "mathml" }]],
  },
});

export default avecMDX(nextConfig);
