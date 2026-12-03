"use client";

import { usePathname } from "next/navigation";
import { langueDuChemin, type Langue } from "./langue";

/**
 * La langue lue dans l'adresse. `usePathname` vaut aussi au rendu serveur,
 * donc le premier affichage est déjà dans la bonne langue : rien ne clignote
 * de l'anglais au français à l'hydratation.
 */
export function useLangue(): Langue {
  return langueDuChemin(usePathname());
}
