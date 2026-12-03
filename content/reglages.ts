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
      kind: "reglages",
      title: "Disponible maintenant",
      items: [
        {
          nom: "Son",
          detail:
            "Coupé par défaut, et le choix est retenu dans le navigateur. Le bouton X et le bouton Son de la coque font la même chose.",
          interrupteur: "son",
        },
        {
          nom: "Démarrage",
          detail:
            "La séquence d'allumage, jouée une fois par onglet. N'importe quelle touche la saute, et un lien direct vers une app n'en montre que le début.",
          action: "demarrage",
        },
        {
          nom: "Mouvement réduit",
          detail:
            "Suit le réglage du système d'exploitation : le démarrage ne se joue pas, et cascade des tuiles, balancement de la coque et zoom d'ouverture s'arrêtent tous.",
          commande: "système",
        },
        {
          nom: "Veille",
          detail: "Éteint la dalle, et un clic la rallume.",
          commande: "bouton Veille",
        },
        {
          nom: "Habillage",
          detail: "Nuit par défaut ; « vitrine » est le même menu en clair.",
          commande: "?piste=vitrine",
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
      body: "Volumes séparés pour la musique et les effets, choix de la langue, qualité graphique, habillage sans passer par l'adresse : ces réglages n'existent pas encore et ne sont donc pas affichés comme des boutons morts.",
    },
  ],
};
