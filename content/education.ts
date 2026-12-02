import type { AppDef } from "./types";
import { todo } from "./types";

export const education: AppDef = {
  slug: "etudes",
  name: "Études",
  tagline: todo("ton école et ton année, en une phrase"),
  icon: "toque",
  tint: "ambre",
  tv: {
    headline: todo("ton école actuelle"),
    blurb: todo("ce que tu y étudies"),
    figures: [
      { label: "École", value: todo("école") },
      { label: "Année", value: todo("année") },
    ],
  },
  sections: [
    { kind: "intro", lead: todo("une phrase sur ta formation") },
    {
      kind: "timeline",
      title: "Formation",
      items: [
        {
          title: todo("diplôme ou programme"),
          org: todo("établissement"),
          period: todo("année — année"),
          place: todo("ville, pays"),
          body: todo("matières principales, mention, projet de fin d'études"),
        },
        {
          title: todo("diplôme ou programme"),
          org: todo("établissement"),
          period: todo("année — année"),
          place: todo("ville, pays"),
        },
      ],
    },
    {
      kind: "cards",
      title: "Cours marquants",
      items: [
        { title: todo("intitulé du cours"), body: todo("ce que tu en as retenu") },
        { title: todo("intitulé du cours"), body: todo("ce que tu en as retenu") },
      ],
    },
  ],
};
