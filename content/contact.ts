import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 14 — Contact. La même fiche que celles du système, avec uniquement
 * des adresses réelles : rien n'est inventé, et une case vide reste vide.
 */
export const contact: AppDef = {
  slug: "contact",
  name: "Contact",
  tagline: "Où me joindre",
  icon: "enveloppe",
  tint: "rose",
  coque: "fiche",
  tv: {
    headline: "Contact",
    blurb: "GitHub, et le reste quand tu l'auras renseigné.",
  },
  sections: [
    {
      kind: "fiche",
      titre: "Sammy Touil",
      sousTitre: "Le plus simple reste GitHub pour le code, l'e-mail pour tout le reste.",
      groupes: [
        {
          titre: "Adresses",
          lignes: [
            {
              label: "GitHub",
              valeur: "github.com/sammytooeasy",
              icone: "terminal",
              href: "https://github.com/sammytooeasy",
            },
            { label: "LinkedIn", valeur: todo("colle l'URL de ton profil"), icone: "mii" },
            {
              label: "E-mail",
              valeur: todo("choisis l'adresse que tu veux afficher publiquement"),
              icone: "enveloppe",
            },
            { label: "CV", valeur: todo("dépose le PDF dans /public et mets le lien ici"), icone: "livre" },
          ],
        },
      ],
    },
    {
      kind: "note",
      body: "Une adresse vide reste affichée et signalée, ici comme sur la rangée du bas de l'accueil : mieux vaut voir qu'il manque quelque chose que de croire que tout est là.",
    },
  ],
};
