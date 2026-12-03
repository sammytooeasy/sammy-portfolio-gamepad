import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 10 — Album. Les photos réelles, à déposer dans /public/photos. Aucune
 * image n'est inventée ni générée : un emplacement sans image reste un
 * emplacement vide, et l'album dit combien il lui en manque.
 */
export const photos: AppDef = {
  slug: "photos",
  name: duo("Album", "Album"),
  tagline: duo("What actually happened", "Ce qui s'est vraiment passé"),
  icon: "paysage",
  tint: "ocean",
  tv: {
    headline: duo("Album", "Album"),
    blurb: duo("Events, contests, races.", "Événements, compétitions, courses."),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur ce que tu veux montrer ici"),
    },
    {
      kind: "gallery",
      title: duo("Film", "Pellicule"),
      items: [
        { caption: todo("légende : quoi, où, quand"), ratio: "paysage" },
        { caption: todo("légende"), ratio: "carre" },
        { caption: todo("légende"), ratio: "portrait" },
      ],
    },
    {
      kind: "note",
      body: duo(
        "Drop your images in /public/photos, then fill in `src` on the matching slot in content/photos.ts. Albums, chronological browsing and full screen will come next.",
        "Dépose tes images dans /public/photos, puis renseigne `src` sur l'emplacement correspondant dans content/photos.ts. Les albums, la navigation chronologique et le plein écran arriveront ensuite.",
      ),
    },
  ],
};
