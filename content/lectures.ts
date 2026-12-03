import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 12 — Bibliothèque. Une étagère : une tranche par ouvrage, dont la
 * couleur dit où en est la lecture.
 */
export const lectures: AppDef = {
  slug: "lectures",
  name: duo("Reading", "Lectures"),
  tagline: duo("Books, textbooks, papers", "Livres, manuels, articles"),
  icon: "livre",
  tint: "brique",
  tv: {
    headline: duo("Library", "Bibliothèque"),
    blurb: duo(
      "What I read, and what I take from it.",
      "Ce que je lis et ce que j'en retiens.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ta façon de lire et de prendre des notes"),
    },
    {
      kind: "etagere",
      title: duo("The shelf", "L'étagère"),
      legende: duo(
        "The colour of the spine says how far along the reading is.",
        "La couleur de la tranche dit où en est la lecture.",
      ),
      items: [
        {
          titre: todo("titre du livre"),
          auteur: todo("auteur"),
          etat: "en-cours",
          note: todo("ce que tu en retiens"),
        },
        {
          titre: todo("un livre terminé"),
          auteur: todo("auteur"),
          etat: "termine",
        },
        {
          titre: todo("un livre que tu veux lire"),
          auteur: todo("auteur"),
          etat: "a-lire",
        },
      ],
    },
  ],
};
