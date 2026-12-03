import { athletisme } from "./athletisme";
import { code } from "./code";
import { competitions } from "./competitions";
import { contact } from "./contact";
import { experiences } from "./experiences";
import { lectures } from "./lectures";
import { maths } from "./maths";
import { notes } from "./notes";
import { parcours } from "./parcours";
import { photos } from "./photos";
import { profil } from "./profil";
import { quant } from "./quant";
import { recherche } from "./recherche";
import { reglages } from "./reglages";
import { trophees } from "./trophees";
import type { AppDef } from "./types";

/**
 * L'ordre de ce tableau est l'ordre des icônes sur l'écran d'accueil.
 * La pagination se fait toute seule : voir APPS_PAR_PAGE.
 */
export const apps: AppDef[] = [
  profil,
  recherche,
  maths,
  parcours,
  code,
  quant,
  competitions,
  athletisme,
  notes,
  photos,
  trophees,
  lectures,
  experiences,
  contact,
  reglages,
];

/**
 * La forme de la grille d'accueil. C'est la seule source : la mise en page
 * comme le déplacement du curseur en découlent.
 */
export const COLONNES = 5;
export const LIGNES = 3;

/** Nombre d'icônes par page de l'écran d'accueil. */
export const APPS_PAR_PAGE = COLONNES * LIGNES;

export const appBySlug = (slug: string): AppDef | undefined =>
  apps.find((app) => app.slug === slug);

export const appSlugs = apps.map((app) => app.slug);

export const pageCount = Math.max(1, Math.ceil(apps.length / APPS_PAR_PAGE));

/** Compte les `todo(...)` d'un contenu, aussi profond qu'ils se cachent. */
function compterTodo(valeur: unknown): number {
  if (Array.isArray(valeur)) {
    return valeur.reduce<number>((total, element) => total + compterTodo(element), 0);
  }
  if (valeur !== null && typeof valeur === "object") {
    if ("todo" in valeur) return 1;
    return Object.values(valeur).reduce<number>(
      (total, element) => total + compterTodo(element),
      0,
    );
  }
  return 0;
}

/**
 * Combien de champs attendent encore d'être écrits. L'appareil l'annonce à
 * l'allumage : mieux vaut un chiffre juste qu'un site qui se prétend fini.
 */
export const nbACompleter = apps.reduce((total, app) => total + compterTodo(app), 0);

/**
 * Ce qui est écrit dans une app, et ce qui ne l'est pas encore.
 *
 * On ne compte que les champs que /content a marqués comme du contenu : un
 * `duo(...)` ou un `fr(...)` est écrit, un `todo(...)` ne l'est pas. Une
 * chaîne nue — « Python », un slug, une adresse — n'est ni l'un ni l'autre :
 * elle ne dit rien sur l'avancement, donc elle ne pèse pas dans la mesure.
 */
export type Remplissage = { ecrits: number; aEcrire: number; part: number };

function mesurer(valeur: unknown): { ecrits: number; aEcrire: number } {
  if (Array.isArray(valeur)) {
    return valeur.reduce<{ ecrits: number; aEcrire: number }>(
      (total, element) => {
        const part = mesurer(element);
        return { ecrits: total.ecrits + part.ecrits, aEcrire: total.aEcrire + part.aEcrire };
      },
      { ecrits: 0, aEcrire: 0 },
    );
  }
  if (valeur !== null && typeof valeur === "object") {
    if ("todo" in valeur) return { ecrits: 0, aEcrire: 1 };
    if ("fr" in valeur) return { ecrits: 1, aEcrire: 0 };
    return mesurer(Object.values(valeur));
  }
  return { ecrits: 0, aEcrire: 0 };
}

export function remplissage(app: AppDef): Remplissage {
  const { ecrits, aEcrire } = mesurer(app);
  const somme = ecrits + aEcrire;
  return { ecrits, aEcrire, part: somme === 0 ? 0 : ecrits / somme };
}
