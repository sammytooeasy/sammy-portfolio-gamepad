import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 01 — Profil. La fiche d'identité du système : la vignette et les
 * rubriques à gauche, le parcours et les centres d'intérêt en vis-à-vis.
 */
export const profil: AppDef = {
  slug: "profil",
  name: "Profil",
  tagline: "Qui tient la manette",
  icon: "mii",
  tint: "cobalt",
  coque: "fiche",
  tv: {
    headline: "Sammy Touil",
    blurb: "Étudiant français en économie et gestion, venu d'une CPGE ECG.",
  },
  sections: [
    {
      kind: "fiche",
      titre: "Sammy Touil",
      sousTitre: "Étudiant en économie et gestion",
      groupes: [
        {
          titre: "Identité",
          lignes: [
            { label: "Nom", valeur: "Sammy Touil", icone: "mii" },
            {
              label: "Formation",
              valeur: "Licence Économie et Gestion",
              icone: "toque",
              statut: "declare",
            },
            {
              label: "Avant",
              valeur: "CPGE ECG, maths et économie",
              icone: "frise",
              statut: "declare",
            },
            { label: "Ville", valeur: todo("la ville où tu étudies") },
          ],
        },
        {
          titre: "Travaux",
          lignes: [
            {
              label: "Recherche",
              valeur: "Économétrie du comportement électoral",
              icone: "noeuds",
              statut: "en-cours",
            },
            { label: "Code", valeur: "Python, R", icone: "terminal" },
            { label: "Course", valeur: "Demi-fond et fond", icone: "chrono", statut: "declare" },
          ],
        },
        {
          titre: "Liens",
          lignes: [
            {
              label: "GitHub",
              valeur: "github.com/sammytooeasy",
              icone: "terminal",
              href: "https://github.com/sammytooeasy",
            },
            { label: "CV", valeur: todo("dépose le PDF dans /public et mets le lien ici") },
          ],
        },
      ],
    },
    {
      kind: "intro",
      lead: "Je travaille les mathématiques, l'informatique, l'économie et la finance quantitative.",
      body: "Ce site est le carnet de ce que j'apprends et de ce que je construis. Ce qui n'y est pas encore écrit est marqué comme tel, et rien n'y est présenté comme acquis avant de l'être.",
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
          body: todo("ce que tu y suis : matières principales, spécialisation visée"),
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
        { title: "Probabilités", subtitle: "Théorie et modèles" },
        { title: "Statistique mathématique", subtitle: "Estimation, tests" },
        { title: "Algèbre linéaire" },
        { title: "Analyse réelle" },
        { title: "Optimisation" },
        { title: "Économétrie" },
        { title: "Économie computationnelle" },
        { title: "Apprentissage automatique" },
        { title: "Finance quantitative" },
        { title: "Modélisation mathématique" },
      ],
    },
  ],
};
