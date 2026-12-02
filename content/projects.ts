import type { AppDef } from "./types";
import { todo } from "./types";

export const projects: AppDef = {
  slug: "projets",
  name: "Projets",
  tagline: todo("ce que tu construis, en une phrase"),
  icon: "blocs",
  tint: "cobalt",
  tv: {
    headline: todo("titre de la vitrine projets"),
    blurb: todo("une ou deux lignes sur ta façon de construire"),
    figures: [
      { label: "Projets", value: todo("nombre") },
      { label: "Principal", value: todo("le projet dont tu es le plus fier") },
    ],
  },
  sections: [
    { kind: "intro", lead: todo("ce qui relie tes projets") },
    {
      kind: "cards",
      title: "Sélection",
      items: [
        {
          title: todo("nom du projet"),
          subtitle: todo("une ligne : à quoi ça sert"),
          body: todo("le problème, ce que tu as construit, le résultat"),
          meta: todo("année"),
          tags: [],
          href: undefined,
        },
        {
          title: todo("nom du projet"),
          subtitle: todo("une ligne : à quoi ça sert"),
          body: todo("le problème, ce que tu as construit, le résultat"),
          meta: todo("année"),
        },
        {
          title: todo("nom du projet"),
          subtitle: todo("une ligne : à quoi ça sert"),
          body: todo("le problème, ce que tu as construit, le résultat"),
          meta: todo("année"),
        },
      ],
    },
  ],
};
