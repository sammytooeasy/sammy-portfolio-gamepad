import type { AppDef } from "./types";
import { todo } from "./types";

export const sport: AppDef = {
  slug: "sport",
  name: "Sport",
  tagline: todo("ta discipline, en une phrase"),
  icon: "chrono",
  tint: "citron",
  tv: {
    headline: todo("ta discipline"),
    blurb: todo("ce que le sport t'apporte, en une ligne"),
    figures: [
      { label: "Discipline", value: todo("discipline") },
      { label: "Record", value: todo("ton record") },
      { label: "Club", value: todo("club") },
    ],
  },
  sections: [
    { kind: "intro", lead: todo("une phrase sur ta pratique") },
    {
      kind: "figures",
      title: "Records personnels",
      items: [
        { label: todo("épreuve"), value: todo("temps ou marque") },
        { label: todo("épreuve"), value: todo("temps ou marque") },
        { label: todo("épreuve"), value: todo("temps ou marque") },
      ],
    },
    {
      kind: "timeline",
      title: "Saisons",
      items: [
        {
          title: todo("saison ou objectif"),
          period: todo("année"),
          body: todo("comment ça s'est passé"),
        },
      ],
    },
  ],
};
