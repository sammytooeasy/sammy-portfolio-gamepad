import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 13 — Expériences. L'historique des missions, puis la fiche des
 * compétences. Une candidature n'est pas une expérience : seules les missions
 * réellement effectuées figurent dans l'historique.
 */
export const experiences: AppDef = {
  slug: "experiences",
  name: duo("Experience", "Expériences"),
  tagline: duo("Internships, research, assignments", "Stages, recherche, missions"),
  icon: "mallette",
  tint: "graphite",
  tv: {
    headline: duo("Experience", "Expériences"),
    blurb: duo(
      "What I did, for whom, and what came out of it.",
      "Ce que j'ai fait, pour qui, et ce que ça a produit.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur le type de mission que tu cherches"),
    },
    {
      kind: "timeline",
      title: duo("History", "Historique"),
      items: [
        {
          title: todo("intitulé du poste"),
          org: todo("entreprise ou laboratoire"),
          period: todo("mois année — mois année"),
          place: todo("ville, pays"),
          statut: "prevu",
          body: todo("tes responsabilités réelles, ce que tu as produit, et le résultat"),
        },
      ],
    },
    {
      kind: "fiche",
      titre: duo("Skills", "Compétences"),
      sousTitre: duo(
        "The level stated is the one I give myself, not a certification.",
        "Le niveau annoncé est celui que je me donne, pas une certification.",
      ),
      groupes: [
        {
          titre: duo("Technical", "Techniques"),
          lignes: [
            {
              label: "Python",
              valeur: todo("à quel niveau tu te situes honnêtement"),
              icone: "terminal",
            },
            {
              label: "R",
              valeur: todo("à quel niveau tu te situes honnêtement"),
              icone: "terminal",
            },
            {
              label: duo("Econometrics", "Économétrie"),
              valeur: todo("à quel niveau"),
              icone: "courbe",
            },
          ],
        },
        {
          titre: duo("Languages", "Langues"),
          lignes: [
            { label: duo("French", "Français"), valeur: todo("langue maternelle ?") },
            {
              label: duo("English", "Anglais"),
              valeur: todo("niveau, et le test s'il existe vraiment"),
            },
          ],
        },
      ],
    },
  ],
};
