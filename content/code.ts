import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 05 — Atelier de développement. Les projets logiciels, chacun avec son
 * problème, sa méthode et ses limites.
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
      kind: "cards",
      title: "Projets",
      items: [
        {
          title: todo("nom du projet"),
          subtitle: todo("le problème qu'il résout"),
          meta: todo("année"),
          statut: "en-cours",
          body: todo("ta contribution, l'approche technique, les résultats, les limites"),
        },
      ],
    },
    {
      kind: "links",
      title: "Dépôts",
      items: [
        { label: "GitHub", value: "github.com/sammytooeasy", href: "https://github.com/sammytooeasy" },
      ],
    },
    {
      kind: "note",
      body: "La reprise automatique des depots publics GitHub et les démonstrations interactives ne sont pas encore branchées.",
    },
  ],
};
