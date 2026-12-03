import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 02 — Bibliothèque de recherche. La fiche de l'étude d'abord, comme un
 * système affiche la fiche d'un document, puis le carnet rubrique par
 * rubrique. Rien n'est présenté comme publié tant que ça ne l'est pas.
 */
export const recherche: AppDef = {
  slug: "recherche",
  name: "Recherche",
  tagline: "Travaux en cours et méthodes",
  icon: "noeuds",
  tint: "violet",
  coque: "fiche",
  tv: {
    headline: "Bibliothèque de recherche",
    blurb: "Un projet indépendant en économétrie, en cours.",
  },
  sections: [
    {
      kind: "fiche",
      titre: "Économétrie du comportement électoral",
      sousTitre:
        "Economic Dynamics, Social Unrest, and Electoral Behavior in France: An Econometric and Computational Approach",
      groupes: [
        {
          titre: "L'étude",
          lignes: [
            { label: "Statut", valeur: "En cours, non publiée", statut: "en-cours" },
            {
              label: "Méthode",
              valeur: "Modèles de comptage de Poisson",
              icone: "sigma",
              statut: "en-cours",
            },
            { label: "Outils", valeur: "Python, R", icone: "terminal" },
            { label: "Terrain", valeur: "France" },
            { label: "Période couverte", valeur: todo("les années que couvrent tes données") },
          ],
        },
        {
          titre: "Diffusion",
          lignes: [
            {
              label: "Pré-publication",
              valeur: todo(
                "aucune pour l'instant — n'ajoute un lien SSRN ou arXiv que s'il existe vraiment",
              ),
            },
            { label: "Dépôt de code", valeur: todo("lien GitHub quand le dépôt sera public") },
            { label: "Encadrement", valeur: todo("personne pour l'instant, ou le nom si ça change") },
          ],
        },
      ],
    },
    {
      kind: "intro",
      lead: "Projet de recherche indépendant, en cours.",
      body: "Aucun manuscrit n'est soumis ni publié à ce jour. Ce qui suit est le carnet du travail, pas un article.",
      tags: ["Économétrie", "Modèles de comptage", "Python", "R", "France"],
    },
    {
      kind: "carnet",
      title: "Le carnet",
      legende: "Six rubriques, dans l'ordre où elles se remplissent.",
      items: [
        {
          titre: "Question de recherche",
          statut: "en-cours",
          corps: todo("formule en une ou deux phrases la question exacte que tu poses"),
        },
        {
          titre: "Revue de littérature",
          statut: "en-cours",
          corps: todo("les travaux dont tu pars, et ce qu'ils laissent ouvert"),
        },
        {
          titre: "Méthodologie économétrique",
          source: "Modèles de comptage de Poisson",
          statut: "en-cours",
          corps: todo("spécification, variables, traitement de la surdispersion, tests"),
        },
        {
          titre: "Mise en œuvre",
          source: "Python et R",
          statut: "en-cours",
          corps: todo("bibliothèques utilisées, organisation du code, reproductibilité"),
        },
        {
          titre: "Données",
          statut: "en-cours",
          corps: todo("sources exactes, période couverte, maille géographique, licences"),
        },
        {
          titre: "Limites",
          statut: "en-cours",
          corps: todo("ce que la méthode ne permet pas de conclure"),
        },
      ],
    },
    {
      kind: "note",
      body: "Les figures et la bibliographie s'ajouteront ici au fur et à mesure. Le visualiseur de PDF et l'export BibTeX restent à construire.",
    },
  ],
};
