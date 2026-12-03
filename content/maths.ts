import type { AppDef } from "./types";
import { todo } from "./types";

/** App 03 — Laboratoire de mathématiques. Démonstrations, notes et problèmes. */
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
        "Calcul differentiel",
        "Optimisation",
      ],
    },
    {
      kind: "cards",
      title: "Carnets",
      items: [
        {
          title: todo("titre du carnet, par exemple « Convergence en loi : trois preuves »"),
          subtitle: todo("domaine"),
          body: todo("de quoi il traite, et ce que tu y demontres"),
        },
      ],
    },
    {
      kind: "cards",
      title: "Problemes résolus",
      items: [
        {
          title: todo("énoncé court du problème"),
          meta: todo("source : concours, livre, cours"),
          body: todo("l'idee de la solution"),
        },
      ],
    },
    {
      kind: "note",
      body: "Le rendu des formules (KaTeX), la numerotation des énoncés et les visualisations interactives ne sont pas encore en place : c'est la prochaine couche de cette app.",
    },
  ],
};
