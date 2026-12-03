/**
 * Le contrat du contenu. Tout ce qui s'affiche sur le site vient de /content et
 * suit ces types : les composants ne contiennent aucun texte éditorial.
 */

/** Un texte que Sammy n'a pas encore écrit. Rendu en évidence sur le site. */
export type Todo = { readonly todo: string };

/** Soit un texte définitif, soit un « à compléter ». */
export type Text = string | Todo;

/** Marque un texte comme à écrire : `todo("ton titre de poste")`. */
export const todo = (hint: string): Todo => ({ todo: hint });

export const isTodo = (value: Text): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

export type TintKey =
  | "ardoise"
  | "cobalt"
  | "violet"
  | "menthe"
  | "ambre"
  | "corail"
  | "citron"
  | "ocean"
  | "rose"
  | "graphite"
  | "indigo"
  | "emeraude"
  | "brique"
  | "sable"
  | "prune";

export type IconKey =
  | "profil"
  | "blocs"
  | "noeuds"
  | "frise"
  | "toque"
  | "podium"
  | "chrono"
  | "paysage"
  | "enveloppe"
  | "etincelle"
  | "mii"
  | "sigma"
  | "terminal"
  | "courbe"
  | "plume"
  | "trophee"
  | "livre"
  | "mallette"
  | "engrenage";

/**
 * D'où vient une information, et où elle en est. Le site l'affiche sur chaque
 * entrée concernée : rien ne doit laisser croire qu'un résultat est officiel
 * quand il est simplement rapporté par Sammy, ni qu'un projet est publié
 * quand il est en cours.
 */
export type Preuve = "verifie" | "declare" | "en-cours" | "prevu";

/* ---------------------------------------------------------------- sections */

export type TimelineItem = {
  title: Text;
  statut?: Preuve;
  org?: Text;
  period?: Text;
  place?: Text;
  body?: Text;
  tags?: string[];
  href?: string;
};

export type CardItem = {
  title: Text;
  statut?: Preuve;
  subtitle?: Text;
  body?: Text;
  meta?: Text;
  tags?: string[];
  href?: string;
};

export type GalleryItem = {
  caption: Text;
  /** Chemin dans /public, ou rien : le cadre reste vide et le dit. */
  src?: string;
  alt?: string;
  ratio?: "carre" | "portrait" | "paysage";
};

export type FigureItem = { label: Text; value: Text; statut?: Preuve };

export type LinkItem = {
  label: string;
  value: Text;
  href?: string;
  /** Texte du bouton de copie, pour une adresse e-mail par exemple. */
  copy?: boolean;
};

/**
 * Une ligne de fiche d'identité : un libellé à gauche, une valeur à droite,
 * comme les fiches du système.
 */
export type FicheLigne = {
  label: string;
  valeur: Text;
  icone?: IconKey;
  href?: string;
  statut?: Preuve;
};

export type FicheGroupe = { titre: string; lignes: FicheLigne[] };

/**
 * Une barre du relevé d'activité. `valeur` et `max` tracent la barre,
 * `affiche` est ce qu'on lit au bout : les deux peuvent différer, par exemple
 * une barre à l'allure moyenne et un temps affiché.
 */
export type BarreItem = {
  label: Text;
  valeur: number;
  max: number;
  affiche: string;
  statut?: Preuve;
};

/**
 * Une ligne de réglage. `commande` dit où se trouve la vraie commande quand
 * elle n'est pas ici : aucune bascule décorative sur ce site.
 */
export type ReglageItem = {
  nom: string;
  detail: Text;
  /** Le seul réglage que cette page pilote vraiment. */
  interrupteur?: "son";
  /** Une action que la page déclenche, au lieu d'un état qu'elle retient. */
  action?: "demarrage";
  commande?: string;
};

/**
 * Une entrée de boutique : un logiciel, une expérience, une participation.
 * `mention` occupe la place où une boutique met le prix — ici ce qu'on peut
 * en faire aujourd'hui : « Voir le dépôt », « En cours », « Pas de classement ».
 */
export type ArticleItem = {
  titre: Text;
  sousTitre?: Text;
  mention?: Text;
  meta?: Text;
  corps?: Text;
  tags?: string[];
  href?: string;
  statut?: Preuve;
};

/** Une page de carnet : ce qui est écrit, d'où ça vient et quand. */
export type PageItem = {
  titre: Text;
  source?: Text;
  date?: Text;
  corps?: Text;
  tags?: string[];
  statut?: Preuve;
};

/**
 * Un emplacement de la vitrine. Un socle dont le titre est encore un
 * `todo(...)` se dessine vide : une vitrine qui n'a rien à montrer doit se
 * voir comme telle, pas se remplir de cadres en attente.
 */
export type SocleItem = {
  titre: Text;
  decerne?: Text;
  date?: Text;
  /** Le justificatif. Sans lui, la distinction n'a rien à faire ici. */
  preuve?: Text;
  href?: string;
  statut?: Preuve;
};

/** Où en est une lecture. La tranche du livre en prend la couleur. */
export type EtatLecture = "en-cours" | "termine" | "a-lire" | "abandonne";

export type OuvrageItem = {
  titre: Text;
  auteur?: Text;
  etat?: EtatLecture;
  note?: Text;
  statut?: Preuve;
};

export type Section =
  | { kind: "intro"; lead: Text; body?: Text; tags?: string[] }
  | { kind: "timeline"; title: string; items: TimelineItem[] }
  | { kind: "cards"; title: string; items: CardItem[] }
  | { kind: "gallery"; title: string; items: GalleryItem[] }
  | { kind: "figures"; title: string; items: FigureItem[] }
  | { kind: "links"; title: string; items: LinkItem[] }
  | { kind: "fiche"; titre: Text; sousTitre?: Text; groupes: FicheGroupe[] }
  | { kind: "barres"; title: string; legende?: string; items: BarreItem[] }
  | { kind: "reglages"; title: string; items: ReglageItem[] }
  | { kind: "boutique"; title: string; legende?: string; items: ArticleItem[] }
  | { kind: "carnet"; title: string; legende?: string; items: PageItem[] }
  | { kind: "vitrine"; title: string; legende?: string; items: SocleItem[] }
  | { kind: "etagere"; title: string; legende?: string; items: OuvrageItem[] }
  | { kind: "note"; body: Text }
  | { kind: "soon"; title: string; body: Text };

/* -------------------------------------------------------------------- apps */

/** Ce que la TV affiche quand l'app est sélectionnée ou ouverte. */
export type TvCard = {
  headline: Text;
  blurb: Text;
  figures?: FigureItem[];
};

export type AppDef = {
  /** Fin de l'URL : /projets, /recherche… */
  slug: string;
  /** Étiquette sous l'icône et titre de la fenêtre. */
  name: string;
  /** Phrase courte, sous le titre de la fenêtre. */
  tagline: Text;
  icon: IconKey;
  tint: TintKey;
  /** Pastille sur l'icône, par exemple « bientôt ». */
  badge?: string;
  /**
   * La disposition du contenu. « fiche » met la carte d'identité en vis-à-vis
   * du reste, comme les fiches du système ; « liste » est la disposition par
   * défaut, en panneaux empilés.
   */
  coque?: "liste" | "fiche";
  tv: TvCard;
  sections: Section[];
};

/* ------------------------------------------------------------------ profil */

export type DockLink = {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email";
};

export type Profile = {
  firstName: string;
  /** Mot géant et très pâle derrière l'appareil. */
  backdrop: string;
  deviceName: string;
  title: Text;
  email: string;
  /**
   * La mention affichée à l'allumage et sous l'appareil. Le site s'inspire
   * d'une console du commerce sans en reprendre le moindre élément : il le dit
   * lui-même, au même endroit qu'une console affiche ses mentions légales.
   */
  independance: string;
  city: { name: string; latitude: number; longitude: number; timezone: string };
  dock: DockLink[];
};
