import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 14 — Contact. Uniquement des adresses réelles : rien n'est inventé, et
 * une case vide reste vide.
 */
export const contact: AppDef = {
  slug: "contact",
  name: "Contact",
  tagline: "Où me joindre",
  icon: "enveloppe",
  tint: "rose",
  tv: {
    headline: "Contact",
    blurb: "GitHub, et le reste quand tu l'auras renseigné.",
  },
  sections: [
    {
      kind: "intro",
      lead: "Le plus simple reste GitHub pour le code, et l'e-mail pour tout le reste.",
    },
    {
      kind: "links",
      title: "Liens",
      items: [
        { label: "GitHub", value: "github.com/sammytooeasy", href: "https://github.com/sammytooeasy" },
        { label: "LinkedIn", value: todo("colle l'URL de ton profil") },
        {
          label: "E-mail",
          value: todo("choisis l'adresse que tu veux afficher publiquement"),
          copy: true,
        },
        { label: "CV", value: todo("dépose le PDF dans /public et mets le lien ici") },
      ],
    },
  ],
};
