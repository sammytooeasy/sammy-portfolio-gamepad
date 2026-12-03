import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 06 — Laboratoire quantitatif. Les expériences sont rangées comme les
 * articles d'une boutique, et la mention de droite rappelle ce qu'elles sont :
 * des simulations. Une simulation n'est pas une performance.
 */
export const quant: AppDef = {
  slug: "quant",
  name: duo("Quant", "Quant"),
  tagline: duo("Models, simulations, risk", "Modèles, simulations, risque"),
  icon: "courbe",
  tint: "emeraude",
  tv: {
    headline: duo("Quantitative lab", "Laboratoire quantitatif"),
    blurb: duo(
      "Financial mathematics and numerical experiments.",
      "Mathématiques financières et expériences chiffrées.",
    ),
  },
  sections: [
    {
      kind: "intro",
      lead: todo("ce qui t'intéresse en finance quantitative, en une ou deux phrases"),
      tags: [
        duo("Stochastic processes", "Processus stochastiques"),
        duo("Portfolio optimisation", "Optimisation de portefeuille"),
        "Monte-Carlo",
        duo("Risk modelling", "Modélisation du risque"),
      ],
    },
    {
      kind: "boutique",
      title: duo("Experiments", "Expériences"),
      legende: duo(
        "Everything listed here is a simulation, and the label on the right repeats it on every line.",
        "Tout ce qui figure ici est une simulation, et la mention de droite le répète à chaque ligne.",
      ),
      items: [
        {
          titre: todo("nom de l'expérience ou de la stratégie"),
          sousTitre: todo("source des données"),
          mention: duo("Simulation", "Simulation"),
          statut: "en-cours",
          corps: todo(
            "hypothèses, méthode mathématique, frais pris en compte, validation, limites",
          ),
        },
      ],
    },
    {
      kind: "note",
      body: duo(
        "No real trading performance is presented on this site. Anything that appears here will be a simulation, and will be labelled as one, with its assumptions.",
        "Aucune performance de trading réelle n'est présentée sur ce site. Tout ce qui apparaîtra ici sera une simulation, et sera indiqué comme telle avec ses hypothèses.",
      ),
    },
  ],
};
