import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 03 — Laboratoire de mathématiques. Deux carnets : celui des notes et
 * celui des problèmes. Chaque page porte son numéro et sa source.
 */
export const maths: AppDef = {
  slug: "maths",
  name: "Maths",
  tagline: "Démonstrations, notes, problèmes",
  icon: "sigma",
  tint: "indigo",
  tv: {
    headline: "Laboratoire de mathématiques",
    blurb: "Les notes et les démonstrations, écrites à la main.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu cherches à comprendre en mathématiques en ce moment"),
      tags: [
        "Probabilités",
        "Statistique",
        "Algèbre linéaire",
        "Analyse réelle",
        "Calcul différentiel",
        "Optimisation",
      ],
    },
    {
      kind: "carnet",
      title: "Carnets",
      legende: "Une page par sujet travaillé.",
      items: [
        {
          titre: todo("titre du carnet, par exemple « Convergence en loi : trois preuves »"),
          source: todo("domaine"),
          corps: todo("de quoi il traite, et ce que tu y démontres"),
        },
      ],
    },
    {
      kind: "carnet",
      title: "Problèmes résolus",
      legende: "L'énoncé, d'où il vient, et l'idée de la solution.",
      items: [
        {
          titre: todo("énoncé court du problème"),
          source: todo("source : concours, livre, cours"),
          corps: todo("l'idée de la solution"),
        },
      ],
    },
    {
      kind: "note",
      body: "Le rendu des formules (KaTeX), la numérotation des énoncés et les visualisations interactives ne sont pas encore en place : c'est la prochaine couche de cette app.",
    },
  ],
};
