import { useMemo } from "react";
import { UI, type MotCle } from "@/content/ui";
import type { Langue } from "./langue";
import { useLangue } from "./useLangue";

export type Mots = Record<MotCle, string>;

/**
 * Le dictionnaire résolu dans une langue. Fonction pure : le serveur s'en
 * sert aussi, pour les pages d'erreur et les métadonnées.
 */
export function mots(langue: Langue): Mots {
  const sortie = {} as Mots;
  for (const [cle, valeur] of Object.entries(UI)) {
    sortie[cle as MotCle] = langue === "fr" ? valeur.fr : (valeur.en ?? valeur.fr);
  }
  return sortie;
}

/**
 * Les mots de l'interface dans la langue de la page. Une soixantaine
 * d'entrées : les résoudre d'un coup coûte moins qu'un appel par étiquette.
 */
export function useMots(): Mots {
  const langue = useLangue();
  return useMemo(() => mots(langue), [langue]);
}
