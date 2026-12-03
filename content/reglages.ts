import type { AppDef } from "./types";

/**
 * App 15 — Réglages. Ce que le visiteur peut regler aujourd'hui, et ce qui
 * n'existe pas encore. Aucun réglage décoratif : si c'est listé comme
 * disponible, c'est que ça marche.
 */
export const reglages: AppDef = {
  slug: "reglages",
  name: "Réglages",
  tagline: "Son, mouvement, affichage",
  icon: "engrenage",
  tint: "prune",
  tv: {
    headline: "Réglages",
    blurb: "Les commandes de la console.",
  },
  sections: [
    {
      kind: "intro",
      lead: "Les commandes de la console sont sur la coque, pas dans un menu.",
    },
    {
      kind: "figures",
      title: "Disponible maintenant",
      items: [
        {
          label: "Son",
          value:
            "Bouton X, bouton Son de la coque, ou le bouton rond de la dalle. Coupé par défaut, le choix est retenu dans le navigateur.",
          statut: "verifie",
        },
        {
          label: "Mouvement reduit",
          value: "Suit le réglage du système d'exploitation. Aucune bascule à faire ici.",
          statut: "verifie",
        },
        {
          label: "Veille",
          value: "Le bouton d'alimentation de la coque éteint la dalle.",
          statut: "verifie",
        },
      ],
    },
    {
      kind: "note",
      body: "Ce site est un projet personnel indépendant. Il n'a aucun lien avec Nintendo, ne porte aucune de ses marques et n'utilise aucune de ses ressources : la coque, les icônes, les pictogrammes et les bips sont dessinés ou synthétisés ici. Le détail est dans docs/assets.md.",
    },
    {
      kind: "soon",
      title: "Pas encore là",
      body: "Volumes séparés pour la musique et les effets, choix de la langue, qualité graphique, rejouer l'animation de démarrage : ces réglages n'existent pas encore et ne sont donc pas affichés comme des boutons morts.",
    },
  ],
};
