import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 04 — Relevé d'activité. Les résultats académiques, présentés tels
 * quels : les notes de concours ci-dessous sont rapportées par Sammy et ne
 * sont accompagnées d'aucun document officiel sur ce site.
 */
export const parcours: AppDef = {
  slug: "parcours",
  name: duo("Record", "Relevé"),
  tagline: duo("Academic results and milestones", "Résultats et jalons académiques"),
  icon: "frise",
  tint: "menthe",
  tv: {
    headline: duo("Activity record", "Relevé d'activité"),
    blurb: duo(
      "Entrance-exam results and university track.",
      "Résultats de concours et parcours universitaire.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: duo(
        "Results in the mathematics papers of the BCE 2026 entrance exams.",
        "Résultats aux épreuves de mathématiques de la BCE 2026.",
      ),
      body: duo(
        "Marks reported by me. No official transcript is published on this site to back them up.",
        "Notes rapportées par mes soins. Elles ne sont accompagnées d'aucun relevé officiel sur ce site.",
      ),
    },
    {
      kind: "barres",
      title: duo("BCE 2026 — mathematics", "BCE 2026 — mathématiques"),
      legende: duo(
        "Bars out of 20. Marks reported by me, with no official transcript on this site.",
        "Barres sur 20. Notes rapportées par mes soins, sans relevé officiel sur ce site.",
      ),
      items: [
        {
          label: duo("emlyon — Mathematics", "emlyon — Mathématiques"),
          valeur: 16.49,
          max: 20,
          affiche: "16,49",
          statut: "declare",
        },
        {
          label: duo("EDHEC — Mathematics", "EDHEC — Mathématiques"),
          valeur: 15.1,
          max: 20,
          affiche: "15,10",
          statut: "declare",
        },
        {
          label: duo("ESSEC — Applied maths II", "ESSEC — Maths appliquées II"),
          valeur: 14.33,
          max: 20,
          affiche: "14,33",
          statut: "declare",
        },
        {
          label: duo("ESSEC — Applied maths I", "ESSEC — Maths appliquées I"),
          valeur: 13,
          max: 20,
          affiche: "13,00",
          statut: "declare",
        },
      ],
    },
    {
      kind: "timeline",
      title: duo("Schooling", "Scolarité"),
      items: [
        {
          title: duo(
            "BSc in Economics and Management",
            "Licence Économie et Gestion",
          ),
          statut: "declare",
          org: todo("l'université"),
          period: todo("années"),
          body: todo("unités d'enseignement principales"),
        },
        {
          title: duo(
            "CPGE ECG, mathematics and economics (French undergraduate preparatory class)",
            "CPGE ECG, mathématiques et économie",
          ),
          statut: "declare",
          org: todo("le lycée"),
          period: todo("années"),
        },
        {
          title: duo("French Baccalauréat", "Baccalauréat"),
          statut: "declare",
          org: todo("le lycée"),
          period: todo("année"),
          body: todo("spécialités et mention, si tu veux les afficher"),
        },
      ],
    },
    {
      kind: "cards",
      title: duo("Certifications", "Certifications"),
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
      body: duo(
        "Charts tracking results over time will land here. Official documents will only be published once personal details have been redacted.",
        "Les graphiques d'évolution des résultats arriveront ici. Les documents officiels ne seront publiés qu'après avoir été caviardés des informations personnelles.",
      ),
    },
  ],
};
