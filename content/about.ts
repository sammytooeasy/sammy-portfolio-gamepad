import type { AppDef } from "./types";
import { todo } from "./types";

export const about: AppDef = {
  slug: "a-propos",
  name: "À propos",
  tagline: todo("une phrase qui te résume"),
  icon: "profil",
  tint: "ardoise",
  tv: {
    headline: todo("ton accroche, trois ou quatre mots"),
    blurb: todo("deux lignes sur ce que tu fais et ce que tu cherches"),
    figures: [
      { label: "Basé à", value: "Paris" },
      { label: "Domaine", value: todo("ton domaine") },
      { label: "Dispo", value: todo("ta dispo") },
    ],
  },
  sections: [
    {
      kind: "intro",
      lead: todo("qui tu es, en une phrase forte"),
      body: todo("un paragraphe : ton parcours, ce qui t'intéresse, ce que tu cherches"),
      tags: [],
    },
    {
      kind: "cards",
      title: "Ce que je fais",
      items: [
        { title: todo("compétence ou axe 1"), body: todo("une ligne d'explication") },
        { title: todo("compétence ou axe 2"), body: todo("une ligne d'explication") },
        { title: todo("compétence ou axe 3"), body: todo("une ligne d'explication") },
      ],
    },
    {
      kind: "figures",
      title: "En bref",
      items: [
        { label: "Langues", value: todo("français, anglais…") },
        { label: "Outils", value: todo("tes outils du quotidien") },
        { label: "En ce moment", value: todo("ce sur quoi tu passes tes soirées") },
      ],
    },
    { kind: "note", body: todo("une note de fin, ou supprime cette section") },
  ],
};
