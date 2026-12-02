import type { AppDef } from "./types";
import { todo } from "./types";

export const competitions: AppDef = {
  slug: "competitions",
  name: "Compétitions",
  tagline: todo("hackathons, concours, classements"),
  icon: "podium",
  tint: "corail",
  tv: {
    headline: todo("ta meilleure performance"),
    blurb: todo("une ligne sur ce que tu vas chercher en compétition"),
    figures: [
      { label: "Participations", value: todo("nombre") },
      { label: "Meilleur résultat", value: todo("résultat") },
    ],
  },
  sections: [
    { kind: "intro", lead: todo("pourquoi tu fais des compétitions") },
    {
      kind: "cards",
      title: "Résultats",
      items: [
        {
          title: todo("nom de la compétition"),
          subtitle: todo("organisateur, lieu"),
          body: todo("ce que tu as présenté"),
          meta: todo("rang et année"),
          href: undefined,
        },
        {
          title: todo("nom de la compétition"),
          subtitle: todo("organisateur, lieu"),
          body: todo("ce que tu as présenté"),
          meta: todo("rang et année"),
        },
      ],
    },
  ],
};
