import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 01 — Profil. La fiche d'identité du système : la vignette et les
 * rubriques à gauche, le parcours et les centres d'intérêt en vis-à-vis.
 */
export const profil: AppDef = {
  slug: "profil",
  name: duo("Profile", "Profil"),
  tagline: duo("Who holds the controller", "Qui tient la manette"),
  icon: "mii",
  tint: "cobalt",
  coque: "fiche",
  tv: {
    headline: "Sammy Touil",
    blurb: duo(
      "French student in economics and management, out of a CPGE preparatory class.",
      "Étudiant français en économie et gestion, venu d'une CPGE ECG.",
    ),
  },
  sections: [
    {
      kind: "fiche",
      titre: "Sammy Touil",
      sousTitre: duo(
        "Student in economics and management",
        "Étudiant en économie et gestion",
      ),
      groupes: [
        {
          titre: duo("Identity", "Identité"),
          lignes: [
            { label: duo("Name", "Nom"), valeur: "Sammy Touil", icone: "mii" },
            {
              label: duo("Course", "Formation"),
              valeur: duo("BSc in Economics and Management", "Licence Économie et Gestion"),
              icone: "toque",
              statut: "declare",
            },
            {
              label: duo("Before that", "Avant"),
              valeur: duo(
                "CPGE ECG, mathematics and economics",
                "CPGE ECG, maths et économie",
              ),
              icone: "frise",
              statut: "declare",
            },
            { label: duo("City", "Ville"), valeur: todo("la ville où tu étudies") },
          ],
        },
        {
          titre: duo("Work", "Travaux"),
          lignes: [
            {
              label: duo("Research", "Recherche"),
              valeur: duo(
                "Econometrics of electoral behaviour",
                "Économétrie du comportement électoral",
              ),
              icone: "noeuds",
              statut: "en-cours",
            },
            { label: duo("Code", "Code"), valeur: "Python, R", icone: "terminal" },
            {
              label: duo("Running", "Course"),
              valeur: duo("Middle distance and distance", "Demi-fond et fond"),
              icone: "chrono",
              statut: "declare",
            },
          ],
        },
        {
          titre: duo("Links", "Liens"),
          lignes: [
            {
              label: "GitHub",
              valeur: "github.com/sammytooeasy",
              icone: "terminal",
              href: "https://github.com/sammytooeasy",
            },
            {
              label: "CV",
              valeur: todo("dépose le PDF dans /public et mets le lien ici"),
            },
          ],
        },
      ],
    },
    {
      kind: "intro",
      lead: duo(
        "I work on mathematics, computer science, economics and quantitative finance.",
        "Je travaille les mathématiques, l'informatique, l'économie et la finance quantitative.",
      ),
      body: duo(
        "This site is the notebook of what I am learning and building. What is not written yet is marked as such, and nothing is presented as settled before it is.",
        "Ce site est le carnet de ce que j'apprends et de ce que je construis. Ce qui n'y est pas encore écrit est marqué comme tel, et rien n'y est présenté comme acquis avant de l'être.",
      ),
      tags: [
        duo("Mathematics", "Mathématiques"),
        duo("Computer science", "Informatique"),
        duo("Economics", "Économie"),
        duo("Quantitative finance", "Finance quantitative"),
      ],
    },
    {
      kind: "timeline",
      title: duo("Track", "Parcours"),
      items: [
        {
          title: duo("BSc in Economics and Management", "Licence Économie et Gestion"),
          statut: "declare",
          org: todo("l'université"),
          period: todo("années, par exemple 2026 — 2029"),
          body: todo("ce que tu y suis : matières principales, spécialisation visée"),
        },
        {
          title: duo(
            "CPGE ECG, mathematics and economics",
            "CPGE ECG, mathématiques et économie",
          ),
          statut: "declare",
          org: todo("le lycée"),
          period: todo("années, par exemple 2024 — 2026"),
          body: todo("ce que tu retiens de ces deux années"),
        },
      ],
    },
    {
      kind: "cards",
      title: duo("What I work on", "Ce que je travaille"),
      items: [
        {
          title: duo("Probability", "Probabilités"),
          subtitle: duo("Theory and models", "Théorie et modèles"),
        },
        {
          title: duo("Mathematical statistics", "Statistique mathématique"),
          subtitle: duo("Estimation, testing", "Estimation, tests"),
        },
        { title: duo("Linear algebra", "Algèbre linéaire") },
        { title: duo("Real analysis", "Analyse réelle") },
        { title: duo("Optimisation", "Optimisation") },
        { title: duo("Econometrics", "Économétrie") },
        { title: duo("Computational economics", "Économie computationnelle") },
        { title: duo("Machine learning", "Apprentissage automatique") },
        { title: duo("Quantitative finance", "Finance quantitative") },
        { title: duo("Mathematical modelling", "Modélisation mathématique") },
      ],
    },
  ],
};
