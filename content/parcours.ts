import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 04 — Relevé d'activité. Les résultats académiques, présentés tels
 * quels : les notes de concours ci-dessous sont rapportées par Sammy et ne
 * sont accompagnées d'aucun document officiel sur ce site.
 */
export const parcours: AppDef = {
  slug: "parcours",
  name: "Relevé",
  tagline: "Résultats et jalons académiques",
  icon: "frise",
  tint: "menthe",
  tv: {
    headline: "Relevé d'activité",
    blurb: "Résultats de concours et parcours universitaire.",
  },
  sections: [
    {
      kind: "intro",
      lead: "Résultats aux épreuves de mathématiques de la BCE 2026.",
      body: "Notes rapportées par mes soins. Elles ne sont accompagnées d'aucun relevé officiel sur ce site.",
    },
    {
      kind: "barres",
      title: "BCE 2026 — mathématiques",
      legende: "Barres sur 20. Notes rapportées par mes soins, sans relevé officiel sur ce site.",
      items: [
        { label: "emlyon — Mathématiques", valeur: 16.49, max: 20, affiche: "16,49", statut: "declare" },
        { label: "EDHEC — Mathématiques", valeur: 15.1, max: 20, affiche: "15,10", statut: "declare" },
        { label: "ESSEC — Maths appliquées II", valeur: 14.33, max: 20, affiche: "14,33", statut: "declare" },
        { label: "ESSEC — Maths appliquées I", valeur: 13, max: 20, affiche: "13,00", statut: "declare" },
      ],
    },
    {
      kind: "timeline",
      title: "Scolarité",
      items: [
        {
          title: "Licence Économie et Gestion",
          statut: "declare",
          org: todo("l'université"),
          period: todo("années"),
          body: todo("unites d'enseignement principales"),
        },
        {
          title: "CPGE ECG, mathématiques et économie",
          statut: "declare",
          org: todo("le lycée"),
          period: todo("années"),
        },
        {
          title: "Baccalauréat",
          statut: "declare",
          org: todo("le lycée"),
          period: todo("année"),
          body: todo("spécialités et mention, si tu veux les afficher"),
        },
      ],
    },
    {
      kind: "cards",
      title: "Certifications",
      items: [
        {
          title: todo("intitulé de la certification"),
          subtitle: todo("organisme"),
          meta: todo("date"),
          statut: "declare",
        },
      ],
    },
    {
      kind: "note",
      body: "Les graphiques d'évolution des résultats arriveront ici. Les documents officiels ne seront publies qu'après avoir été caviardés des informations personnelles.",
    },
  ],
};
