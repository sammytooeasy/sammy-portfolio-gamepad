"use client";

import { useSyncExternalStore } from "react";

/**
 * L'heure du visiteur, relue toutes les dix secondes. Passer par un store
 * externe évite d'écrire dans un état React depuis un effet, et donne un
 * rendu serveur vide : l'heure du serveur n'est pas celle du visiteur.
 */

const abonnes = new Set<() => void>();
let battement: number | null = null;

function souscrire(onChange: () => void): () => void {
  abonnes.add(onChange);
  if (battement === null) {
    battement = window.setInterval(() => {
      for (const abonne of abonnes) abonne();
    }, 10_000);
  }
  return () => {
    abonnes.delete(onChange);
    if (abonnes.size === 0 && battement !== null) {
      window.clearInterval(battement);
      battement = null;
    }
  };
}

/** `format` doit être une constante de module, pas un objet recréé au rendu. */
export function useHorloge(format: Intl.DateTimeFormat): string {
  return useSyncExternalStore(
    souscrire,
    () => format.format(new Date()),
    () => "",
  );
}
