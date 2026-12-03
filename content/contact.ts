import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 14 — Contact. La même fiche que celles du système, avec uniquement
 * des adresses réelles : rien n'est inventé, et une case vide reste vide.
 */
export const contact: AppDef = {
  slug: "contact",
  name: duo("Contact", "Contact"),
  tagline: duo("Where to reach me", "Où me joindre"),
  icon: "enveloppe",
  tint: "rose",
  coque: "fiche",
  tv: {
    headline: duo("Contact", "Contact"),
    blurb: duo(
      "GitHub, and the rest once it has been filled in.",
      "GitHub, et le reste quand tu l'auras renseigné.",
    ),
  },
  sections: [
    {
      kind: "fiche",
      titre: "Sammy Touil",
      sousTitre: duo(
        "GitHub is simplest for code, e-mail for everything else.",
        "Le plus simple reste GitHub pour le code, l'e-mail pour tout le reste.",
      ),
      groupes: [
        {
          titre: duo("Addresses", "Adresses"),
          lignes: [
            {
              label: "GitHub",
              valeur: "github.com/sammytooeasy",
              icone: "terminal",
              href: "https://github.com/sammytooeasy",
            },
            {
              label: "LinkedIn",
              valeur: todo("colle l'URL de ton profil"),
              icone: "mii",
            },
            {
              label: duo("E-mail", "E-mail"),
              valeur: todo("choisis l'adresse que tu veux afficher publiquement"),
              icone: "enveloppe",
            },
            {
              label: "CV",
              valeur: todo("dépose le PDF dans /public et mets le lien ici"),
              icone: "livre",
            },
          ],
        },
      ],
    },
    {
      kind: "note",
      body: duo(
        "An empty address stays on screen and is flagged, here as on the bottom row of the home screen: better to see that something is missing than to believe everything is there.",
        "Une adresse vide reste affichée et signalée, ici comme sur la rangée du bas de l'accueil : mieux vaut voir qu'il manque quelque chose que de croire que tout est là.",
      ),
    },
  ],
};
