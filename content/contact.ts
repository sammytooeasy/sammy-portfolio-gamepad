import type { AppDef } from "./types";
import { todo } from "./types";

export const contact: AppDef = {
  slug: "contact",
  name: "Contact",
  tagline: todo("comment et pourquoi te joindre"),
  icon: "enveloppe",
  tint: "rose",
  tv: {
    headline: todo("ton appel à écrire"),
    blurb: todo("le type de message qui t'intéresse"),
  },
  sections: [
    { kind: "intro", lead: todo("dis en une phrase ce pour quoi on peut t'écrire") },
    {
      kind: "links",
      title: "Me joindre",
      items: [
        { label: "E-mail", value: todo("ton adresse publique"), copy: true },
        { label: "GitHub", value: "github.com/sammytooeasy", href: "https://github.com/sammytooeasy" },
        { label: "LinkedIn", value: todo("l'URL de ton profil") },
        { label: "Ville", value: "Paris, France" },
      ],
    },
    { kind: "note", body: todo("délai de réponse habituel, ou ce que tu cherches en ce moment") },
  ],
};
