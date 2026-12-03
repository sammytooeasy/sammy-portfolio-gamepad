import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 05 — Atelier de développement. Les projets sont rangés comme les
 * logiciels d'une boutique : ce que c'est, et ce qu'on peut en faire
 * aujourd'hui. Un projet qui ne se visite pas encore le dit.
 */
export const code: AppDef = {
  slug: "code",
  name: "Code",
  tagline: "Projets logiciels et algorithmes",
  icon: "terminal",
  tint: "ardoise",
  tv: {
    headline: "Atelier de développement",
    blurb: "Ce que j'écris, et pourquoi.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ta façon de programmer et ce que tu cherches à faire"),
      tags: ["Python", "R"],
    },
    {
      kind: "boutique",
      title: "Projets",
      legende: "La mention de droite dit ce qui est visitable, pas ce qui est promis.",
      items: [
        {
          titre: todo("nom du projet"),
          sousTitre: todo("le problème qu'il résout"),
          meta: todo("année"),
          mention: "En cours",
          statut: "en-cours",
          corps: todo("ta contribution, l'approche technique, les résultats, les limites"),
        },
      ],
    },
    {
      kind: "boutique",
      title: "Dépôts",
      items: [
        {
          titre: "GitHub",
          sousTitre: "github.com/sammytooeasy",
          mention: "Ouvrir",
          href: "https://github.com/sammytooeasy",
        },
      ],
    },
    {
      kind: "note",
      body: "La reprise automatique des dépôts publics GitHub et les démonstrations interactives ne sont pas encore branchées.",
    },
  ],
};
