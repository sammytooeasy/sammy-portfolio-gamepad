import type { AppDef } from "./types";
import { todo } from "./types";

export const photos: AppDef = {
  slug: "photos",
  name: "Photos",
  tagline: todo("ce que tu photographies"),
  icon: "paysage",
  tint: "ocean",
  tv: {
    headline: todo("titre de ta galerie"),
    blurb: todo("une ligne sur ce que tu cherches en photo"),
  },
  sections: [
    { kind: "intro", lead: todo("une phrase d'introduction à la galerie") },
    {
      kind: "gallery",
      title: "Galerie",
      items: [
        // Dépose tes images dans /public/photos puis renseigne `src`.
        { caption: todo("légende"), src: undefined, alt: "", ratio: "paysage" },
        { caption: todo("légende"), src: undefined, alt: "", ratio: "carre" },
        { caption: todo("légende"), src: undefined, alt: "", ratio: "portrait" },
        { caption: todo("légende"), src: undefined, alt: "", ratio: "carre" },
        { caption: todo("légende"), src: undefined, alt: "", ratio: "paysage" },
        { caption: todo("légende"), src: undefined, alt: "", ratio: "portrait" },
      ],
    },
  ],
};
