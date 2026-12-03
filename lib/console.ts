import type { Etape } from "./demarrage";

/**
 * Les états de la console.
 *
 * Jusqu'ici l'appareil avait quatre morceaux d'état indépendants — l'étape du
 * démarrage, la veille, le menu HOME, le lancement — et l'écran s'en sortait
 * par des `z-index` : chaque voile décidait seul s'il devait se montrer, et
 * c'est l'empilement qui tranchait. Ça marchait tant que deux voiles ne se
 * disputaient pas la dalle. Ça ne marchait plus dès qu'on appuyait sur Veille
 * pendant le démarrage : l'appareil se mettait en veille sous le voile
 * d'allumage, et on ne le découvrait qu'à la fin de la séquence.
 *
 * Ici, un seul état, calculé à partir des morceaux, et une règle de priorité
 * écrite une fois. Les voiles ne décident plus rien : ils s'affichent dans
 * l'état qui est le leur, et nulle part ailleurs.
 */
export const ETATS = [
  // L'allumage, dans l'ordre. Ces cinq-là viennent de lib/demarrage.
  "eteint",
  "eveil",
  "marque",
  "controles",
  "salut",
  // L'usage.
  "menu",
  "place",
  "lancement",
  "app",
  // Ce qui se pose par-dessus l'usage.
  "home",
  "veille",
] as const;

export type Etat = (typeof ETATS)[number];

/** Les cinq états du démarrage, pour les distinguer des autres. */
export const estAllumage = (etat: Etat): boolean =>
  etat === "eteint" ||
  etat === "eveil" ||
  etat === "marque" ||
  etat === "controles" ||
  etat === "salut";

export type Morceaux = {
  demarrage: Etape;
  enVeille: boolean;
  menuHome: boolean;
  enLancement: boolean;
  slugOuvert: string | null;
  placeOuverte: boolean;
};

/**
 * L'état de la console, et l'ordre dans lequel les morceaux l'emportent.
 *
 * L'allumage passe avant tout : tant que la séquence joue, l'appareil n'est
 * pas encore à la disposition de qui que ce soit. La veille vient ensuite —
 * un écran éteint ne montre rien d'autre. Puis le menu HOME, qui se pose sur
 * ce qui tourne. Puis le lancement. Et au fond, l'app ouverte ou le menu.
 */
export function etatConsole(morceaux: Morceaux): Etat {
  if (morceaux.demarrage !== "menu") return morceaux.demarrage;
  if (morceaux.enVeille) return "veille";
  if (morceaux.menuHome) return "home";
  if (morceaux.enLancement) return "lancement";
  if (morceaux.placeOuverte && !morceaux.slugOuvert) return "place";
  return morceaux.slugOuvert ? "app" : "menu";
}

/**
 * Ce qui est permis depuis chaque état. La table n'est pas une décoration :
 * `permis` la lit avant d'accepter une commande, donc une transition absente
 * d'ici ne peut pas arriver.
 *
 * — `dormir` : le bouton Veille de la coque.
 * — `home` : le bouton HOME et la touche H.
 * — `ouvrir` : lancer une app.
 * — `naviguer` : la croix, le stick, les flèches, valider, revenir.
 * — `place` : ouvrir ou refermer la place.
 */
export type Commande = "dormir" | "home" | "ouvrir" | "naviguer" | "place";

const TABLE: Record<Etat, readonly Commande[]> = {
  // Pendant l'allumage, rien ne répond : la seule sortie est de sauter la
  // séquence, ce qui n'est pas une commande de la console mais sa fin.
  eteint: [],
  eveil: [],
  marque: [],
  controles: [],
  salut: [],

  menu: ["dormir", "home", "ouvrir", "naviguer", "place"],
  // Sur la place, on ouvre une app en touchant son jeton, et on en ressort.
  place: ["dormir", "home", "ouvrir", "place"],
  // Pendant le lancement l'app arrive : on ne la double pas d'une autre.
  lancement: ["dormir"],
  app: ["dormir", "home", "naviguer"],
  // Depuis le menu HOME on peut dormir, le refermer, ou ouvrir une récente.
  home: ["dormir", "home", "ouvrir"],
  // En veille, seul le réveil répond, et il passe par le même bouton.
  veille: ["dormir"],
};

export const permis = (etat: Etat, commande: Commande): boolean =>
  TABLE[etat].includes(commande);
