import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 09 — Notes personnelles. Un carnet daté : le numéro et la date en
 * marge, le texte en regard.
 */
export const notes: AppDef = {
  slug: "notes",
  name: duo("Notes", "Notes"),
  tagline: duo("Essays and notes", "Articles et réflexions"),
  icon: "plume",
  tint: "sable",
  tv: {
    headline: duo("Personal notes", "Notes personnelles"),
    blurb: duo(
      "What I write when something finally makes sense.",
      "Ce que j'écris quand je comprends quelque chose.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu écris ici"),
    },
    {
      kind: "carnet",
      title: duo("Texts", "Textes"),
      legende: duo("Oldest first.", "Du plus ancien au plus récent."),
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
      kind: "textes",
      title: duo("Long texts", "Textes longs"),
      legende: duo(
        "Written as .mdx files in content/textes/, one per language. Each one has its own address.",
        "Écrits en .mdx dans content/textes/, un par langue. Chacun a sa propre adresse.",
      ),
    },
    {
      kind: "note",
      body: duo(
        "Long texts are MDX now: headings, lists, quotes, code and formulas all work. Search, tags, reading time and a table of contents are still to come.",
        "Les textes longs sont en MDX : titres, listes, citations, code et formules marchent. La recherche, les étiquettes, le temps de lecture et le sommaire restent à faire.",
      ),
    },
  ],
};
