import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 10 — Album. Les photos réelles, a déposer dans /public/photos. Aucune
 * image n'est inventée ni générée.
 */
export const photos: AppDef = {
  slug: "photos",
  name: "Album",
  tagline: "Ce qui s'est vraiment passe",
  icon: "paysage",
  tint: "ocean",
  tv: {
    headline: "Album",
    blurb: "Événements, competitions, courses.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu veux montrer ici"),
    },
    {
      kind: "gallery",
      title: "Photos",
      items: [
        { caption: todo("légende : quoi, où, quand"), ratio: "paysage" },
        { caption: todo("légende"), ratio: "carre" },
        { caption: todo("légende"), ratio: "portrait" },
      ],
    },
    {
      kind: "note",
      body: "Dépose tes images dans /public/photos, puis renseigné `src` dans content/photos.ts. Les albums, la navigation chronologique et le plein écran arriveront ensuite.",
    },
  ],
};
