import { isTodo, type Text, type Todo } from "@/content/types";

/**
 * Les deux langues du site. L'anglais est la langue principale : c'est vers
 * lui que `/` redirige.
 *
 * La langue est dans l'adresse — `/en/profil`, `/fr/profil` — et non dans un
 * réglage caché : chaque page est partageable dans la langue où on l'a lue, et
 * les deux versions sont pré-rendues et indexables.
 *
 * Ce module ne contient que des fonctions pures : il est lu aussi bien par le
 * serveur, pour les métadonnées, que par les composants.
 */
export const LANGUES = ["en", "fr"] as const;

export type Langue = (typeof LANGUES)[number];

export const LANGUE_PAR_DEFAUT: Langue = "en";

export function estLangue(valeur: string): valeur is Langue {
  return (LANGUES as readonly string[]).includes(valeur);
}

/** L'autre langue, pour le bouton qui bascule. */
export const autreLangue = (langue: Langue): Langue => (langue === "en" ? "fr" : "en");

/** L'adresse d'une app, ou de l'accueil quand le slug manque. */
export function chemin(langue: Langue, slug?: string | null): string {
  return slug ? `/${langue}/${slug}` : `/${langue}`;
}

/**
 * La même page dans l'autre langue. On ne remplace que le premier segment :
 * l'app ouverte, et la piste demandée dans la requête, suivent le lecteur.
 */
export function cheminAutreLangue(adresse: string, requete = ""): string {
  const segments = adresse.split("/").filter(Boolean);
  const reste = estLangue(segments[0] ?? "") ? segments.slice(1) : segments;
  const cible = autreLangue(langueDuChemin(adresse));
  return `/${[cible, ...reste].join("/")}${requete}`;
}

/** La langue d'une adresse, quelle qu'elle soit. */
export function langueDuChemin(adresse: string): Langue {
  const premier = adresse.split("/")[1] ?? "";
  return estLangue(premier) ? premier : LANGUE_PAR_DEFAUT;
}

/**
 * Ce qu'il faut afficher pour un texte de /content, et s'il faut le signaler.
 *
 * `aTraduire` n'est vrai qu'en anglais, devant une phrase écrite seulement en
 * français : on la montre quand même, marquée, plutôt que de laisser un trou.
 */
export type Resolu = { texte: string; aTraduire: boolean };

export function resoudre(valeur: Exclude<Text, Todo>, langue: Langue): Resolu {
  if (typeof valeur === "string") return { texte: valeur, aTraduire: false };
  if (langue === "fr") return { texte: valeur.fr, aTraduire: false };
  return valeur.en
    ? { texte: valeur.en, aTraduire: false }
    : { texte: valeur.fr, aTraduire: true };
}

/** Variante tolérante : rend `null` sur un « à compléter ». */
export function resoudreOuRien(valeur: Text, langue: Langue): Resolu | null {
  return isTodo(valeur) ? null : resoudre(valeur, langue);
}

/** Le texte seul, sans la marque — pour un titre de page ou un `alt`. */
export function texteNu(valeur: Text, langue: Langue): string | undefined {
  return resoudreOuRien(valeur, langue)?.texte;
}
