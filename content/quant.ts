import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 06 — Laboratoire quantitatif. Modèles financiers et simulations. Une
 * simulation n'est pas une performance : les deux ne sont jamais confondues
 * ici.
 */
export const quant: AppDef = {
  slug: "quant",
  name: "Quant",
  tagline: "Modèles, simulations, risque",
  icon: "courbe",
  tint: "emeraude",
  tv: {
    headline: "Laboratoire quantitatif",
    blurb: "Mathématiques financières et experiences chiffrees.",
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
      kind: "cards",
      title: "Expériences",
      items: [
        {
          title: todo("nom de l'experience ou de la stratégie"),
          subtitle: todo("source des données"),
          statut: "en-cours",
          body: todo("hypothèses, méthode mathematique, frais pris en compte, validation, limites"),
        },
      ],
    },
    {
      kind: "note",
      body: "Aucune performance de trading réelle n'est présentée sur ce site. Tout ce qui apparaitra ici sera une simulation, et sera indiqué comme telle avec ses hypothèses.",
    },
  ],
};
