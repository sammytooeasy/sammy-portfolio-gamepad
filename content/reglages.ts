import type { AppDef } from "./types";
import { duo } from "./types";

/**
 * App 15 — Réglages. Ce que le visiteur peut régler aujourd'hui, et ce qui
 * n'existe pas encore. Aucun réglage décoratif : si c'est listé comme
 * disponible, c'est que ça marche.
 */
export const reglages: AppDef = {
  slug: "reglages",
  name: duo("Settings", "Réglages"),
  tagline: duo("Sound, motion, display", "Son, mouvement, affichage"),
  icon: "engrenage",
  tint: "prune",
  tv: {
    headline: duo("Settings", "Réglages"),
    blurb: duo("The console's controls.", "Les commandes de la console."),
  },
  sections: [
    {
      kind: "intro",
      lead: duo(
        "The console's controls are on the shell, not in a menu.",
        "Les commandes de la console sont sur la coque, pas dans un menu.",
      ),
    },
    {
      kind: "reglages",
      title: duo("Available now", "Disponible maintenant"),
      items: [
        {
          nom: duo("Sound", "Son"),
          detail: duo(
            "Off by default, and the choice is remembered in the browser. The X button and the shell's SOUND button do the same thing.",
            "Coupé par défaut, et le choix est retenu dans le navigateur. Le bouton X et le bouton Son de la coque font la même chose.",
          ),
          interrupteur: "son",
        },
        {
          nom: duo("Effects volume", "Volume des effets"),
          detail: duo(
            "The blips: cursor, pages, opening, going back. Moving this plays one, so you hear what you are setting.",
            "Les bips : curseur, pages, ouverture, retour. Bouger le réglage en joue un, pour qu'on entende ce qu'on règle.",
          ),
          curseur: "effets",
        },
        {
          nom: duo("Ambience volume", "Volume de l'ambiance"),
          detail: duo(
            "A synthesised pad, with no melody and no loop. It follows the device: full on the menu, halved inside an app, silent in sleep.",
            "Une nappe synthétisée, sans mélodie ni boucle. Elle suit l'appareil : pleine sur le menu, à moitié dans une app, muette en veille.",
          ),
          curseur: "ambiance",
        },
        {
          nom: duo("Language", "Langue"),
          detail: duo(
            "English is the main language; French is the same site. The language is the first segment of the address, so every page can be shared in the language it was read in. Anything written in French and not translated yet is shown anyway, flagged.",
            "L'anglais est la langue principale ; le français est le même site. La langue est le premier segment de l'adresse, donc chaque page se partage dans la langue où on l'a lue. Ce qui est écrit en français sans être encore traduit s'affiche quand même, signalé.",
          ),
          commande: duo("HOME menu", "menu HOME"),
        },
        {
          nom: duo("Startup", "Démarrage"),
          detail: duo(
            "The power-on sequence, played once per tab. Any key skips it, and a direct link to an app only shows its opening.",
            "La séquence d'allumage, jouée une fois par onglet. N'importe quelle touche la saute, et un lien direct vers une app n'en montre que le début.",
          ),
          action: "demarrage",
        },
        {
          nom: duo("Reduced motion", "Mouvement réduit"),
          detail: duo(
            "Follows the operating system setting: the startup sequence does not play, and the tile cascade, the shell's sway and the opening zoom all stop.",
            "Suit le réglage du système d'exploitation : le démarrage ne se joue pas, et cascade des tuiles, balancement de la coque et zoom d'ouverture s'arrêtent tous.",
          ),
          commande: duo("system", "système"),
        },
        {
          nom: duo("Controller", "Manette"),
          detail: duo(
            "A physical controller drives the site: sticks and D-pad move, A opens, B goes back, X mutes, Y and the shoulders change page, the guide button opens the HOME menu. The on-screen buttons press down with the real ones. The HOME menu says which controller is detected.",
            "Une manette physique pilote le site : sticks et croix déplacent, A ouvre, B revient, X coupe le son, Y et les gâchettes changent de page, le bouton guide ouvre le menu HOME. Les boutons de la coque s'enfoncent avec les vrais. Le menu HOME dit quelle manette est détectée.",
          ),
          commande: duo("plug it in", "branche-la"),
        },
        {
          nom: duo("Sleep", "Veille"),
          detail: duo(
            "Turns the screen off; a click wakes it.",
            "Éteint la dalle, et un clic la rallume.",
          ),
          commande: duo("SLEEP button", "bouton Veille"),
        },
        {
          nom: duo("Theme", "Habillage"),
          detail: duo(
            "Night by default; « vitrine » is the same menu in a light skin.",
            "Nuit par défaut ; « vitrine » est le même menu en clair.",
          ),
          commande: "?piste=vitrine",
        },
      ],
    },
    {
      kind: "note",
      body: duo(
        "This site is an independent personal project. It has no connection with Nintendo, carries none of its trademarks and uses none of its assets: the shell, the icons, the pictograms and the blips are drawn or synthesised here. The details are in docs/assets.md.",
        "Ce site est un projet personnel indépendant. Il n'a aucun lien avec Nintendo, ne porte aucune de ses marques et n'utilise aucune de ses ressources : la coque, les icônes, les pictogrammes et les bips sont dessinés ou synthétisés ici. Le détail est dans docs/assets.md.",
      ),
    },
    {
      kind: "soon",
      title: duo("Not here yet", "Pas encore là"),
      body: duo(
        "Graphics quality, and switching the theme without going through the address: neither exists yet, so neither is shown as a dead button.",
        "Qualité graphique, habillage sans passer par l'adresse : ces réglages n'existent pas encore et ne sont donc pas affichés comme des boutons morts.",
      ),
    },
  ],
};
