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
  | "graphite";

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
  | "etincelle";

/* ---------------------------------------------------------------- sections */

export type TimelineItem = {
  title: Text;
  org?: Text;
  period?: Text;
  place?: Text;
  body?: Text;
  tags?: string[];
  href?: string;
};

export type CardItem = {
  title: Text;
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

export type FigureItem = { label: Text; value: Text };

export type LinkItem = {
  label: string;
  value: Text;
  href?: string;
  /** Texte du bouton de copie, pour une adresse e-mail par exemple. */
  copy?: boolean;
};

export type Section =
  | { kind: "intro"; lead: Text; body?: Text; tags?: string[] }
  | { kind: "timeline"; title: string; items: TimelineItem[] }
  | { kind: "cards"; title: string; items: CardItem[] }
  | { kind: "gallery"; title: string; items: GalleryItem[] }
  | { kind: "figures"; title: string; items: FigureItem[] }
  | { kind: "links"; title: string; items: LinkItem[] }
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
  city: { name: string; latitude: number; longitude: number; timezone: string };
  dock: DockLink[];
};
