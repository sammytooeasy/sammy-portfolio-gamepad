import type { MetadataRoute } from "next";
import { appSlugs } from "@/content/apps";
import { textes } from "@/content/textes";
import { chemin, LANGUES } from "@/lib/langue";
import { url } from "@/lib/site";

/**
 * Le plan du site, construit depuis /content : l'accueil, les quinze apps et
 * les textes longs, dans les deux langues.
 *
 * Chaque entrée déclare ses équivalents par `alternates.languages`. Sans ça,
 * un moteur voit deux pages qui disent la même chose et en choisit une au
 * hasard ; avec, il sait que ce sont les deux faces d'une seule page et sert
 * la bonne selon le lecteur.
 *
 * Rien n'est écrit à la main : ajouter une app ou un texte le fait apparaître
 * ici sans qu'on y pense.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const traduit = (construire: (langue: (typeof LANGUES)[number]) => string) =>
    Object.fromEntries(LANGUES.map((langue) => [langue, url(construire(langue))]));

  const accueil = LANGUES.map((langue) => ({
    url: url(chemin(langue)),
    priority: 1,
    alternates: { languages: traduit((autre) => chemin(autre)) },
  }));

  const apps = LANGUES.flatMap((langue) =>
    appSlugs.map((slug) => ({
      url: url(chemin(langue, slug)),
      priority: 0.8,
      alternates: { languages: traduit((autre) => chemin(autre, slug)) },
    })),
  );

  const articles = LANGUES.flatMap((langue) =>
    textes.map((texte) => ({
      url: url(`${chemin(langue, texte.app)}/${texte.slug}`),
      priority: 0.6,
      alternates: {
        languages: traduit((autre) => `${chemin(autre, texte.app)}/${texte.slug}`),
      },
    })),
  );

  return [...accueil, ...apps, ...articles];
}
