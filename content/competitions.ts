import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 07 — Centre des competitions. Concours, hackathons, datathons. La
 * participation et le classement sont deux choses differentes, et le statut
 * de chaque entree le dit.
 */
export const competitions: AppDef = {
  slug: "competitions",
  name: "Compétitions",
  tagline: "Concours, hackathons, datathons",
  icon: "podium",
  tint: "ambre",
  tv: {
    headline: "Centre des competitions",
    blurb: "Ce à quoi j'ai participé, et ce que ça a donné.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu cherches dans les competitions"),
    },
    {
      kind: "cards",
      title: "Participations",
      items: [
        {
          title: todo("nom de la compétition"),
          subtitle: todo("organisateur"),
          meta: todo("date"),
          statut: "prevu",
          body: todo("ton rôle exact dans l'equipe, l'approche, le classement obtenu s'il y en a un"),
        },
      ],
    },
    {
      kind: "note",
      body: "Les filtres par année, catégorie et résultat arriveront quand il y aura assez d'entrées. Un classement n'est affiche que s'il est officiel et vérifiable.",
    },
  ],
};
