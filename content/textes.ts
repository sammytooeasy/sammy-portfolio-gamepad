import { duo, type Text } from "./types";

/**
 * Les textes longs.
 *
 * Tout le reste du contenu tient dans des objets typés, et c'est très bien
 * pour une ligne de fiche ou une légende. Un article de trois pages, non : on
 * ne l'écrit pas entre guillemets, avec des `\n` et des retours à la ligne
 * échappés. Ceux-là sont donc des fichiers `.mdx`, un par langue, rangés dans
 * `content/textes/` — donc toujours dans /content, la règle tient.
 *
 * Les formules y marchent comme ailleurs, entre dollars.
 *
 * Ce fichier ne contient que les **métadonnées** : titre, résumé, date, app.
 * Les `.mdx` eux-mêmes sont importés à part, dans `textes/contenus.ts`, et
 * seule la page de texte les charge. C'est ce qui permet à ce registre d'être
 * lu par la suite de tests, qui tourne dans Node et ne sait pas compiler du
 * MDX — et au rendu d'une app de lister ses textes sans embarquer leur
 * contenu.
 */
export type Texte = {
  slug: string;
  /** L'app à laquelle il appartient : son adresse en découle. */
  app: "notes" | "maths";
  titre: Text;
  resume: Text;
  date: Text;
  /** Vrai pour le gabarit livré avec le site, qui n'est pas de Sammy. */
  gabarit?: boolean;
};

export const textes: Texte[] = [
  {
    slug: "comment-ecrire",
    app: "notes",
    titre: duo("How to write a text here", "Comment écrire un texte ici"),
    resume: duo(
      "The template shipped with the site: where texts live, what Markdown and formulas you can use, and what stays true here as elsewhere.",
      "Le gabarit livré avec le site : où vivent les textes, quel Markdown et quelles formules on peut écrire, et ce qui reste vrai ici comme ailleurs.",
    ),
    date: duo("Template", "Gabarit"),
    gabarit: true,
  },
];

export const textesDe = (app: string): Texte[] => textes.filter((texte) => texte.app === app);

export const texteParSlug = (app: string, slug: string): Texte | undefined =>
  textes.find((texte) => texte.app === app && texte.slug === slug);
