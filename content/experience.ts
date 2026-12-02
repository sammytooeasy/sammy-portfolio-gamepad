import type { AppDef } from "./types";
import { todo } from "./types";

export const experience: AppDef = {
  slug: "experiences",
  name: "Expériences",
  tagline: todo("où tu as travaillé, en une phrase"),
  icon: "frise",
  tint: "menthe",
  tv: {
    headline: todo("titre de ta frise professionnelle"),
    blurb: todo("ce que tu cherches aujourd'hui"),
    figures: [
      { label: "Postes", value: todo("nombre") },
      { label: "Actuel", value: todo("poste actuel") },
    ],
  },
  sections: [
    { kind: "intro", lead: todo("une phrase sur ton parcours professionnel") },
    {
      kind: "timeline",
      title: "Parcours",
      items: [
        {
          title: todo("intitulé du poste"),
          org: todo("entreprise ou laboratoire"),
          period: todo("mois année — mois année"),
          place: todo("ville, pays"),
          body: todo("ce que tu y as fait, et ce que ça a donné"),
          tags: [],
        },
        {
          title: todo("intitulé du poste"),
          org: todo("entreprise ou laboratoire"),
          period: todo("mois année — mois année"),
          place: todo("ville, pays"),
          body: todo("ce que tu y as fait, et ce que ça a donné"),
        },
        {
          title: todo("intitulé du poste"),
          org: todo("entreprise ou laboratoire"),
          period: todo("mois année — mois année"),
          place: todo("ville, pays"),
        },
      ],
    },
  ],
};
