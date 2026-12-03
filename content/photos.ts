import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 10 — Album. Les photos réelles, à déposer dans /public/photos. Aucune
 * image n'est inventée ni générée : un emplacement sans image reste un
 * emplacement vide, et l'album dit combien il lui en manque.
 */
export const photos: AppDef = {
  slug: "photos",
  name: "Album",
  tagline: "Ce qui s'est vraiment passé",
  icon: "paysage",
  tint: "ocean",
  tv: {
    headline: "Album",
    blurb: "Événements, compétitions, courses.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu veux montrer ici"),
    },
    {
      kind: "gallery",
      title: "Pellicule",
      items: [
        { caption: todo("légende : quoi, où, quand"), ratio: "paysage" },
        { caption: todo("légende"), ratio: "carre" },
        { caption: todo("légende"), ratio: "portrait" },
      ],
    },
    {
      kind: "note",
      body: "Dépose tes images dans /public/photos, puis renseigne `src` sur l'emplacement correspondant dans content/photos.ts. Les albums, la navigation chronologique et le plein écran arriveront ensuite.",
    },
  ],
};
