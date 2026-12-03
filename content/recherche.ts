import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 02 — Bibliothèque de recherche. Les travaux scientifiques, avec leur
 * statut reel de publication : rien n'est présenté comme publié tant qu'il ne
 * l'est pas.
 */
export const recherche: AppDef = {
  slug: "recherche",
  name: "Recherche",
  tagline: "Travaux en cours et methodes",
  icon: "noeuds",
  tint: "violet",
  tv: {
    headline: "Bibliothèque de recherche",
    blurb: "Un projet indépendant en économétrie, en cours.",
  },
  sections: [
    {
      kind: "intro",
      lead: "Economic Dynamics, Social Unrest, and Electoral Behavior in France: An Econometric and Computational Approach.",
      body: "Projet de recherche indépendant, en cours. Aucun manuscrit n'est soumis ni publié à ce jour.",
      tags: ["Économétrie", "Modèles de comptage", "Python", "R", "France"],
    },
    {
      kind: "cards",
      title: "Le projet",
      items: [
        {
          title: "Question de recherche",
          statut: "en-cours",
          body: todo("formule en une ou deux phrases la question exacte que tu poses"),
        },
        {
          title: "Revue de litterature",
          statut: "en-cours",
          body: todo("les travaux dont tu pars, et ce qu'ils laissent ouvert"),
        },
        {
          title: "Méthodologie econometrique",
          statut: "en-cours",
          subtitle: "Modèles de comptage de Poisson",
          body: todo("spécification, variables, traitement de la surdispersion, tests"),
        },
        {
          title: "Mise en œuvre",
          statut: "en-cours",
          subtitle: "Python et R",
          body: todo("bibliothèques utilisees, organisation du code, reproductibilité"),
        },
        {
          title: "Données",
          statut: "en-cours",
          body: todo("sources exactes, période couverte, maille géographique, licences"),
        },
        {
          title: "Limites",
          statut: "en-cours",
          body: todo("ce que la méthode ne permet pas de conclure"),
        },
      ],
    },
    {
      kind: "figures",
      title: "État d'avancement",
      items: [
        { label: "Statut", value: "En cours, non publie", statut: "en-cours" },
        {
          label: "Pré-publication",
          value: todo("aucune pour l'instant — n'ajoute un lien SSRN ou arXiv que s'il existe vraiment"),
        },
        { label: "Dépôt de code", value: todo("lien GitHub quand le dépôt sera public") },
      ],
    },
    {
      kind: "note",
      body: "Les figures, le carnet de recherche et la bibliographie s'ajouteront ici au fur et à mesure. Le visualiseur de PDF et l'export BibTeX restent à construire.",
    },
  ],
};
