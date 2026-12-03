import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 12 — Bibliothèque. Une étagère : une tranche par ouvrage, dont la
 * couleur dit où en est la lecture.
 */
export const lectures: AppDef = {
  slug: "lectures",
  name: "Lectures",
  tagline: "Livres, manuels, articles",
  icon: "livre",
  tint: "brique",
  tv: {
    headline: "Bibliothèque",
    blurb: "Ce que je lis et ce que j'en retiens.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ta façon de lire et de prendre des notes"),
    },
    {
      kind: "etagere",
      title: "L'étagère",
      legende: "La couleur de la tranche dit où en est la lecture.",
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
