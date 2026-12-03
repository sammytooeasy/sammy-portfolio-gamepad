import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 05 — Atelier de développement. Les projets sont rangés comme les
 * logiciels d'une boutique : ce que c'est, et ce qu'on peut en faire
 * aujourd'hui. Un projet qui ne se visite pas encore le dit.
 */
export const code: AppDef = {
  slug: "code",
  name: duo("Code", "Code"),
  tagline: duo("Software projects and algorithms", "Projets logiciels et algorithmes"),
  icon: "terminal",
  tint: "ardoise",
  tv: {
    headline: duo("Development workshop", "Atelier de développement"),
    blurb: duo("What I write, and why.", "Ce que j'écris, et pourquoi."),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ta façon de programmer et ce que tu cherches à faire"),
      tags: ["Python", "R"],
    },
    {
      kind: "boutique",
      title: duo("Projects", "Projets"),
      legende: duo(
        "The label on the right says what can be visited, not what is promised.",
        "La mention de droite dit ce qui est visitable, pas ce qui est promis.",
      ),
      items: [
        {
          titre: todo("nom du projet"),
          sousTitre: todo("le problème qu'il résout"),
          meta: todo("année"),
          mention: duo("In progress", "En cours"),
          statut: "en-cours",
          corps: todo("ta contribution, l'approche technique, les résultats, les limites"),
        },
      ],
    },
    {
      kind: "boutique",
      title: duo("Repositories", "Dépôts"),
      items: [
        {
          titre: "GitHub",
          sousTitre: "github.com/sammytooeasy",
          mention: duo("Open", "Ouvrir"),
          href: "https://github.com/sammytooeasy",
        },
      ],
    },
    {
      kind: "note",
      body: duo(
        "Pulling public GitHub repositories in automatically, and interactive demos, are not wired up yet.",
        "La reprise automatique des dépôts publics GitHub et les démonstrations interactives ne sont pas encore branchées.",
      ),
    },
  ],
};
