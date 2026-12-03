import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 07 — Centre des compétitions. La participation et le classement sont
 * deux choses différentes : la mention de droite porte le résultat, et elle
 * reste « Sans classement » tant qu'il n'y en a pas d'officiel.
 */
export const competitions: AppDef = {
  slug: "competitions",
  name: "Compétitions",
  tagline: "Concours, hackathons, datathons",
  icon: "podium",
  tint: "ambre",
  tv: {
    headline: "Centre des compétitions",
    blurb: "Ce à quoi j'ai participé, et ce que ça a donné.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu cherches dans les compétitions"),
    },
    {
      kind: "boutique",
      title: "Participations",
      legende:
        "Un classement n'est affiché que s'il est officiel et vérifiable ; sinon la ligne dit simplement qu'il n'y en a pas.",
      items: [
        {
          titre: todo("nom de la compétition"),
          sousTitre: todo("organisateur"),
          meta: todo("date"),
          mention: "Sans classement",
          statut: "prevu",
          corps: todo(
            "ton rôle exact dans l'équipe, l'approche, le classement obtenu s'il y en a un",
          ),
        },
      ],
    },
    {
      kind: "note",
      body: "Les filtres par année, catégorie et résultat arriveront quand il y aura assez d'entrées.",
    },
  ],
};
