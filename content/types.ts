/**
 * Le contrat du contenu. Tout ce qui s'affiche sur le site vient de /content et
 * suit ces types : les composants ne contiennent aucun texte éditorial.
 */

/** Un texte que Sammy n'a pas encore écrit. Rendu en évidence sur le site. */
export type Todo = { readonly todo: string };

/**
 * Un texte dans les deux langues. `en` peut manquer : le site affiche alors
 * le français et le signale, comme il signale déjà les « à compléter ». Mieux
 * vaut une phrase française marquée « à traduire » qu'une page à trous.
 */
export type Duo = { readonly fr: string; readonly en?: string };

/**
 * Ce que /content peut mettre dans un champ de texte :
 *
 * — une chaîne nue, identique dans les deux langues : un nom propre, un
 *   chiffre, « Python » ;
 * — `duo("Back", "Retour")`, traduit ;
 * — `fr("…")`, écrit en français et pas encore traduit ;
 * — `todo("…")`, pas encore écrit du tout.
 */
export type Text = string | Duo | Todo;

/** Marque un texte comme à écrire : `todo("ton titre de poste")`. */
export const todo = (hint: string): Todo => ({ todo: hint });

/** Les deux versions d'un même texte : `duo("Research", "Recherche")`. */
export const duo = (en: string, fr: string): Duo => ({ en, fr });

/** Du français qui attend sa traduction : `fr("…")`. */
export const fr = (texte: string): Duo => ({ fr: texte });

export const isTodo = (value: Text): value is Todo =>
  typeof value === "object" && value !== null && "todo" in value;

export const isDuo = (value: Text): value is Duo =>
  typeof value === "object" && value !== null && "fr" in value;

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
  tags?: Text[];
  href?: string;
};

export type CardItem = {
  title: Text;
  statut?: Preuve;
  subtitle?: Text;
  body?: Text;
  meta?: Text;
  tags?: Text[];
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
  label: Text;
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
  label: Text;
  valeur: Text;
  icone?: IconKey;
  href?: string;
  statut?: Preuve;
};

export type FicheGroupe = { titre: Text; lignes: FicheLigne[] };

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
  nom: Text;
  detail: Text;
  /** Le seul réglage que cette page pilote vraiment. */
  interrupteur?: "son";
  /** Un volume réglable : les effets, ou l'ambiance. */
  curseur?: "effets" | "ambiance";
  /** Une action que la page déclenche, au lieu d'un état qu'elle retient. */
  action?: "demarrage";
  commande?: Text;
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
  tags?: Text[];
  href?: string;
  statut?: Preuve;
};

/** Une page de carnet : ce qui est écrit, d'où ça vient et quand. */
export type PageItem = {
  titre: Text;
  source?: Text;
  date?: Text;
  corps?: Text;
  tags?: Text[];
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
  | { kind: "intro"; lead: Text; body?: Text; tags?: Text[] }
  | { kind: "timeline"; title: Text; items: TimelineItem[] }
  | { kind: "cards"; title: Text; items: CardItem[] }
  | { kind: "gallery"; title: Text; items: GalleryItem[] }
  | { kind: "figures"; title: Text; items: FigureItem[] }
  | { kind: "links"; title: Text; items: LinkItem[] }
  | { kind: "fiche"; titre: Text; sousTitre?: Text; groupes: FicheGroupe[] }
  | { kind: "barres"; title: Text; legende?: Text; items: BarreItem[] }
  | { kind: "reglages"; title: Text; items: ReglageItem[] }
  | { kind: "boutique"; title: Text; legende?: Text; items: ArticleItem[] }
  | { kind: "carnet"; title: Text; legende?: Text; items: PageItem[] }
  | { kind: "vitrine"; title: Text; legende?: Text; items: SocleItem[] }
  | { kind: "etagere"; title: Text; legende?: Text; items: OuvrageItem[] }
  /**
   * La liste des textes longs de l'app. Elle n'a pas d'items : ils viennent
   * de content/textes.ts, pour qu'un texte ne soit jamais déclaré deux fois.
   */
  | { kind: "textes"; title: Text; legende?: Text }
  | { kind: "note"; body: Text }
  | { kind: "soon"; title: Text; body: Text };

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
  name: Text;
  /** Phrase courte, sous le titre de la fenêtre. */
  tagline: Text;
  icon: IconKey;
  tint: TintKey;
  /** Pastille sur l'icône, par exemple « bientôt ». */
  badge?: Text;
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
  independance: Text;
  city: { name: string; latitude: number; longitude: number; timezone: string };
  dock: DockLink[];
};
