import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 06 — Laboratoire quantitatif. Les expériences sont rangées comme les
 * articles d'une boutique, et la mention de droite rappelle ce qu'elles sont :
 * des simulations. Une simulation n'est pas une performance.
 */
export const quant: AppDef = {
  slug: "quant",
  name: "Quant",
  tagline: "Modèles, simulations, risque",
  icon: "courbe",
  tint: "emeraude",
  tv: {
    headline: "Laboratoire quantitatif",
    blurb: "Mathématiques financières et expériences chiffrées.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("ce qui t'intéresse en finance quantitative, en une ou deux phrases"),
      tags: [
        "Processus stochastiques",
        "Optimisation de portefeuille",
        "Monte-Carlo",
        "Modélisation du risque",
      ],
    },
    {
      kind: "boutique",
      title: "Expériences",
      legende:
        "Tout ce qui figure ici est une simulation, et la mention de droite le répète à chaque ligne.",
      items: [
        {
          titre: todo("nom de l'expérience ou de la stratégie"),
          sousTitre: todo("source des données"),
          mention: "Simulation",
          statut: "en-cours",
          corps: todo(
            "hypothèses, méthode mathématique, frais pris en compte, validation, limites",
          ),
        },
      ],
    },
    {
      kind: "note",
      body: "Aucune performance de trading réelle n'est présentée sur ce site. Tout ce qui apparaîtra ici sera une simulation, et sera indiqué comme telle avec ses hypothèses.",
    },
  ],
};
