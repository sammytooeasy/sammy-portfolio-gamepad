import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 03 — Laboratoire de mathématiques. Deux carnets : celui des notes et
 * celui des problèmes. Chaque page porte son numéro et sa source.
 */
export const maths: AppDef = {
  slug: "maths",
  name: duo("Maths", "Maths"),
  tagline: duo("Proofs, notes, problems", "Démonstrations, notes, problèmes"),
  icon: "sigma",
  tint: "indigo",
  tv: {
    headline: duo("Mathematics lab", "Laboratoire de mathématiques"),
    blurb: duo(
      "Notes and proofs, written by hand.",
      "Les notes et les démonstrations, écrites à la main.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu cherches à comprendre en mathématiques en ce moment"),
      tags: [
        duo("Probability", "Probabilités"),
        duo("Statistics", "Statistique"),
        duo("Linear algebra", "Algèbre linéaire"),
        duo("Real analysis", "Analyse réelle"),
        duo("Differential calculus", "Calcul différentiel"),
        duo("Optimisation", "Optimisation"),
      ],
    },
    {
      kind: "carnet",
      title: duo("Notebooks", "Carnets"),
      legende: duo("One page per topic worked on.", "Une page par sujet travaillé."),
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
      title: duo("Problems solved", "Problèmes résolus"),
      legende: duo(
        "The statement, where it comes from, and the idea behind the solution.",
        "L'énoncé, d'où il vient, et l'idée de la solution.",
      ),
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
      body: duo(
        "Formulas are typeset wherever /content puts them between dollars: $e^{i\\pi}+1=0$ inline, and on their own line $$\\int_{0}^{\\infty}e^{-x^{2}}\\,\\mathrm{d}x=\\frac{\\sqrt{\\pi}}{2}$$ Numbered statements and interactive visualisations are still to come.",
        "Les formules se composent partout où /content en met entre dollars : $e^{i\\pi}+1=0$ en ligne, et seules sur leur ligne $$\\int_{0}^{\\infty}e^{-x^{2}}\\,\\mathrm{d}x=\\frac{\\sqrt{\\pi}}{2}$$ La numérotation des énoncés et les visualisations interactives restent à faire.",
      ),
    },
  ],
};
