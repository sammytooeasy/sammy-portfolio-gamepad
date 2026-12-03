"use client";

import { useEffect } from "react";
import type { Etat } from "./console";
import { ambianceVers } from "./sound";

/**
 * Ce que l'ambiance vaut dans chaque état de la console.
 *
 * Elle n'est pas une boucle qui tourne dans son coin : elle suit l'appareil.
 * Pleine sur le menu et sur la place, où l'on regarde ; à moitié dans une
 * app, où l'on lit et où une nappe ferait du bruit par-dessus un texte ;
 * éteinte en veille et pendant l'allumage, où le seul son est la montée.
 */
const NIVEAUX: Record<Etat, number> = {
  eteint: 0,
  eveil: 0,
  marque: 0,
  controles: 0,
  // Au salut, la nappe commence à monter : elle est déjà là quand le voile
  // se lève, au lieu de démarrer sous le nez du visiteur.
  salut: 0.5,
  menu: 1,
  place: 1,
  lancement: 0.8,
  app: 0.45,
  home: 0.7,
  veille: 0,
};

export function useAmbiance(etat: Etat) {
  useEffect(() => {
    ambianceVers(NIVEAUX[etat]);
  }, [etat]);
}
