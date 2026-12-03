import type { AppDef } from "./types";
import { todo } from "./types";

/** App 12 — Bibliothèque. Les livres et les articles lus, avec les notes. */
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
      kind: "cards",
      title: "En cours et terminés",
      items: [
        {
          title: todo("titre du livre"),
          subtitle: todo("auteur"),
          meta: todo("statut : en cours, termine, abandonné"),
          body: todo("ce que tu en retiens"),
        },
      ],
    },
  ],
};
