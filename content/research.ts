import type { AppDef } from "./types";
import { todo } from "./types";

export const research: AppDef = {
  slug: "recherche",
  name: "Recherche",
  tagline: todo("ton sujet de recherche en une phrase"),
  icon: "noeuds",
  tint: "violet",
  tv: {
    headline: todo("ton axe de recherche"),
    blurb: todo("ce que tu cherches à comprendre, et pourquoi"),
    figures: [
      { label: "Thème", value: todo("thème") },
      { label: "Publications", value: todo("nombre, ou « en cours »") },
    ],
  },
  sections: [
    { kind: "intro", lead: todo("la question qui t'occupe") },
    {
      kind: "cards",
      title: "Travaux",
      items: [
        {
          title: todo("titre du travail ou de l'article"),
          subtitle: todo("co-auteurs, laboratoire"),
          body: todo("en deux lignes : la question, la méthode, le résultat"),
          meta: todo("année"),
          href: undefined,
        },
        {
          title: todo("titre du travail ou de l'article"),
          subtitle: todo("co-auteurs, laboratoire"),
          body: todo("en deux lignes : la question, la méthode, le résultat"),
          meta: todo("année"),
        },
      ],
    },
    { kind: "note", body: todo("liens vers tes dépôts, posters ou slides") },
  ],
};
