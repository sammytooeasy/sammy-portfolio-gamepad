import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 09 — Notes personnelles. Un carnet daté : le numéro et la date en
 * marge, le texte en regard.
 */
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
      kind: "carnet",
      title: "Textes",
      legende: "Du plus ancien au plus récent.",
      items: [
        {
          titre: todo("titre du texte"),
          date: todo("date"),
          source: todo("catégorie : économie, mathématiques, lecture…"),
          corps: todo("le résumé en deux lignes"),
        },
      ],
    },
    {
      kind: "note",
      body: "La recherche, les étiquettes, le temps de lecture, le sommaire, les formules et la coloration du code arriveront avec le passage des textes en MDX.",
    },
  ],
};
