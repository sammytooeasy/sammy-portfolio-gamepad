import type { AppDef } from "./types";
import { todo } from "./types";

export const sammygpt: AppDef = {
  slug: "sammygpt",
  name: "SammyGPT",
  tagline: "Bientôt",
  icon: "etincelle",
  tint: "graphite",
  badge: "bientôt",
  tv: {
    headline: "SammyGPT",
    blurb: todo("ce que fera l'assistant quand il sera là"),
  },
  sections: [
    {
      kind: "soon",
      title: "Bientôt",
      body: todo("décris en deux lignes ce que l'assistant répondra, et quand"),
    },
  ],
};
