import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 01 — Profil. L'équivalent du créateur d'avatar de la console : qui est
 * Sammy, d'où il vient, ce qui l'intéresse.
 */
export const profil: AppDef = {
  slug: "profil",
  name: "Profil",
  tagline: "Qui tient la manette",
  icon: "mii",
  tint: "cobalt",
  tv: {
    headline: "Sammy Touil",
    blurb: "Étudiant français en économie et gestion, venu d'une CPGE ECG.",
  },
  sections: [
    {
      kind: "intro",
      lead: "Sammy Touil — étudiant en économie et gestion, après une CPGE ECG mathématiques et économie.",
      body: "Je travaille les mathématiques, l'informatique, l'économie et la finance quantitative. Ce site est le carnet de ce que j'apprends et de ce que je construis.",
      tags: ["Mathématiques", "Informatique", "Économie", "Finance quantitative"],
    },
    {
      kind: "timeline",
      title: "Parcours",
      items: [
        {
          title: "Licence Économie et Gestion",
          statut: "declare",
          org: todo("l'université"),
          period: todo("années, par exemple 2026 — 2029"),
          body: todo("ce que tu y suis : matières principales, spécialisation visee"),
        },
        {
          title: "CPGE ECG, mathématiques et économie",
          statut: "declare",
          org: todo("le lycée"),
          period: todo("années, par exemple 2024 — 2026"),
          body: todo("ce que tu retiens de ces deux années"),
        },
      ],
    },
    {
      kind: "cards",
      title: "Ce que je travaille",
      items: [
        { title: "Probabilités", subtitle: "Theorie et modèles" },
        { title: "Statistique mathematique", subtitle: "Estimation, tests" },
        { title: "Algèbre linéaire" },
        { title: "Analyse réelle" },
        { title: "Optimisation" },
        { title: "Économétrie" },
        { title: "Économie computationnelle" },
        { title: "Apprentissage automatique" },
        { title: "Finance quantitative" },
        { title: "Modélisation mathematique" },
      ],
    },
    {
      kind: "note",
      body: todo("ton CV en PDF : dépose-le dans /public et renseigné le lien ici"),
    },
  ],
};
