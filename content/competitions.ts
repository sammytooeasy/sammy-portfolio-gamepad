import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 07 — Centre des compétitions. La participation et le classement sont
 * deux choses différentes : la mention de droite porte le résultat, et elle
 * reste « Sans classement » tant qu'il n'y en a pas d'officiel.
 */
export const competitions: AppDef = {
  slug: "competitions",
  name: duo("Contests", "Compétitions"),
  tagline: duo("Contests, hackathons, datathons", "Concours, hackathons, datathons"),
  icon: "podium",
  tint: "ambre",
  tv: {
    headline: duo("Competition centre", "Centre des compétitions"),
    blurb: duo(
      "What I took part in, and what came of it.",
      "Ce à quoi j'ai participé, et ce que ça a donné.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu cherches dans les compétitions"),
    },
    {
      kind: "boutique",
      title: duo("Entries", "Participations"),
      legende: duo(
        "A ranking is shown only when it is official and checkable; otherwise the line simply says there is none.",
        "Un classement n'est affiché que s'il est officiel et vérifiable ; sinon la ligne dit simplement qu'il n'y en a pas.",
      ),
      items: [
        {
          titre: todo("nom de la compétition"),
          sousTitre: todo("organisateur"),
          meta: todo("date"),
          mention: duo("No ranking", "Sans classement"),
          statut: "prevu",
          corps: todo(
            "ton rôle exact dans l'équipe, l'approche, le classement obtenu s'il y en a un",
          ),
        },
      ],
    },
    {
      kind: "note",
      body: duo(
        "Filters by year, category and result will come once there are enough entries.",
        "Les filtres par année, catégorie et résultat arriveront quand il y aura assez d'entrées.",
      ),
    },
  ],
};
