import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 13 — Expériences. L'historique des missions, puis la fiche des
 * compétences. Une candidature n'est pas une expérience : seules les missions
 * réellement effectuées figurent dans l'historique.
 */
export const experiences: AppDef = {
  slug: "experiences",
  name: "Expériences",
  tagline: "Stages, recherche, missions",
  icon: "mallette",
  tint: "graphite",
  tv: {
    headline: "Expériences",
    blurb: "Ce que j'ai fait, pour qui, et ce que ça a produit.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur le type de mission que tu cherches"),
    },
    {
      kind: "timeline",
      title: "Historique",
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
      titre: "Compétences",
      sousTitre: "Le niveau annoncé est celui que je me donne, pas une certification.",
      groupes: [
        {
          titre: "Techniques",
          lignes: [
            { label: "Python", valeur: todo("à quel niveau tu te situes honnêtement"), icone: "terminal" },
            { label: "R", valeur: todo("à quel niveau tu te situes honnêtement"), icone: "terminal" },
            { label: "Économétrie", valeur: todo("à quel niveau"), icone: "courbe" },
          ],
        },
        {
          titre: "Langues",
          lignes: [
            { label: "Français", valeur: todo("langue maternelle ?") },
            { label: "Anglais", valeur: todo("niveau, et le test s'il existe vraiment") },
          ],
        },
      ],
    },
  ],
};
