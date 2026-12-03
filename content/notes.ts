import type { AppDef } from "./types";
import { todo } from "./types";

/** App 09 — Notes personnelles. Les textes : articles, analyses, réflexions. */
export const notes: AppDef = {
  slug: "notes",
  name: "Notes",
  tagline: "Articles et réflexions",
  icon: "plume",
  tint: "sable",
  tv: {
    headline: "Notes personnelles",
    blurb: "Ce que j'écris quand je comprends quelque chose.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu écris ici"),
    },
    {
      kind: "cards",
      title: "Textes",
      items: [
        {
          title: todo("titre du texte"),
          meta: todo("date"),
          subtitle: todo("catégorie : économie, mathématiques, lecture…"),
          body: todo("le résumé en deux lignes"),
        },
      ],
    },
    {
      kind: "note",
      body: "La recherche, les étiquettes, le temps de lecture, le sommaire, les formules et la coloration du code arriveront avec le passage des textes en MDX.",
    },
  ],
};
