import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 02 — Bibliothèque de recherche. La fiche de l'étude d'abord, comme un
 * système affiche la fiche d'un document, puis le carnet rubrique par
 * rubrique. Rien n'est présenté comme publié tant que ça ne l'est pas.
 */
export const recherche: AppDef = {
  slug: "recherche",
  name: duo("Research", "Recherche"),
  tagline: duo("Work in progress and methods", "Travaux en cours et méthodes"),
  icon: "noeuds",
  tint: "violet",
  coque: "fiche",
  tv: {
    headline: duo("Research library", "Bibliothèque de recherche"),
    blurb: duo(
      "An independent econometrics project, in progress.",
      "Un projet indépendant en économétrie, en cours.",
    ),
  },
  sections: [
    {
      kind: "fiche",
      titre: duo(
        "Econometrics of electoral behaviour",
        "Économétrie du comportement électoral",
      ),
      sousTitre:
        "Economic Dynamics, Social Unrest, and Electoral Behavior in France: An Econometric and Computational Approach",
      groupes: [
        {
          titre: duo("The study", "L'étude"),
          lignes: [
            {
              label: duo("Status", "Statut"),
              valeur: duo("In progress, unpublished", "En cours, non publiée"),
              statut: "en-cours",
            },
            {
              label: duo("Method", "Méthode"),
              valeur: duo(
                "Poisson count models, $P(Y=k)=\\dfrac{\\lambda^{k}e^{-\\lambda}}{k!}$",
                "Modèles de comptage de Poisson, $P(Y=k)=\\dfrac{\\lambda^{k}e^{-\\lambda}}{k!}$",
              ),
              icone: "sigma",
              statut: "en-cours",
            },
            { label: duo("Tools", "Outils"), valeur: "Python, R", icone: "terminal" },
            { label: duo("Field", "Terrain"), valeur: "France" },
            {
              label: duo("Period covered", "Période couverte"),
              valeur: todo("les années que couvrent tes données"),
            },
          ],
        },
        {
          titre: duo("Dissemination", "Diffusion"),
          lignes: [
            {
              label: duo("Preprint", "Pré-publication"),
              valeur: todo(
                "aucune pour l'instant — n'ajoute un lien SSRN ou arXiv que s'il existe vraiment",
              ),
            },
            {
              label: duo("Code repository", "Dépôt de code"),
              valeur: todo("lien GitHub quand le dépôt sera public"),
            },
            {
              label: duo("Supervision", "Encadrement"),
              valeur: todo("personne pour l'instant, ou le nom si ça change"),
            },
          ],
        },
      ],
    },
    {
      kind: "intro",
      lead: duo(
        "Independent research project, in progress.",
        "Projet de recherche indépendant, en cours.",
      ),
      body: duo(
        "No manuscript has been submitted or published to date. What follows is the working notebook, not a paper.",
        "Aucun manuscrit n'est soumis ni publié à ce jour. Ce qui suit est le carnet du travail, pas un article.",
      ),
      tags: [
        duo("Econometrics", "Économétrie"),
        duo("Count models", "Modèles de comptage"),
        "Python",
        "R",
        "France",
      ],
    },
    {
      kind: "carnet",
      title: duo("The notebook", "Le carnet"),
      legende: duo(
        "Six sections, in the order they get filled in.",
        "Six rubriques, dans l'ordre où elles se remplissent.",
      ),
      items: [
        {
          titre: duo("Research question", "Question de recherche"),
          statut: "en-cours",
          corps: todo("formule en une ou deux phrases la question exacte que tu poses"),
        },
        {
          titre: duo("Literature review", "Revue de littérature"),
          statut: "en-cours",
          corps: todo("les travaux dont tu pars, et ce qu'ils laissent ouvert"),
        },
        {
          titre: duo("Econometric methodology", "Méthodologie économétrique"),
          source: duo("Poisson count models", "Modèles de comptage de Poisson"),
          statut: "en-cours",
          corps: todo(
            "spécification, variables, traitement de la surdispersion, tests. Les formules s'écrivent entre dollars : $\\mathbb{E}[Y\\mid X]=\\lambda$",
          ),
        },
        {
          titre: duo("Implementation", "Mise en œuvre"),
          source: duo("Python and R", "Python et R"),
          statut: "en-cours",
          corps: todo("bibliothèques utilisées, organisation du code, reproductibilité"),
        },
        {
          titre: duo("Data", "Données"),
          statut: "en-cours",
          corps: todo("sources exactes, période couverte, maille géographique, licences"),
        },
        {
          titre: duo("Limitations", "Limites"),
          statut: "en-cours",
          corps: todo("ce que la méthode ne permet pas de conclure"),
        },
      ],
    },
    {
      kind: "note",
      body: duo(
        "Figures and the bibliography will be added here as they come. The PDF viewer and the BibTeX export are still to be built.",
        "Les figures et la bibliographie s'ajouteront ici au fur et à mesure. Le visualiseur de PDF et l'export BibTeX restent à construire.",
      ),
    },
  ],
};
