"use client";

import { useSyncExternalStore } from "react";
import { play } from "./sound";

/**
 * Le démarrage de l'appareil : la dalle s'allume, l'emblème se dessine, la
 * console relit ce dont elle dispose, puis elle salue et rend la main au menu.
 *
 * C'est une machine à états minuscule, tenue ici et non dans React, pour trois
 * raisons :
 *
 * — le rendu serveur et le premier rendu client partent tous les deux de
 *   « eteint », donc l'hydratation ne diverge jamais et le voile est déjà dans
 *   le HTML : aucune image du menu n'apparaît avant lui ;
 * — les minuteurs appartiennent au document, pas au composant : la coque peut
 *   passer du volume au plat en cours de route, la séquence ne repart pas ;
 * — `demarrerUneFois` ne se déclenche qu'une fois par document, quoi qu'il
 *   arrive ensuite aux composants qui l'appellent.
 */

export type Etape = "eteint" | "eveil" | "marque" | "controles" | "salut" | "menu";

/** Par onglet : un nouvel onglet, c'est un nouvel allumage. */
export const STOCKAGE_DEMARRAGE = "gamepad:demarre";

type Pas = { etape: Etape; duree: number };

/** La séquence complète, à l'arrivée sur l'accueil. Moins de deux secondes. */
const SEQUENCE: readonly Pas[] = [
  { etape: "eteint", duree: 110 },
  { etape: "eveil", duree: 300 },
  { etape: "marque", duree: 1000 },
  { etape: "controles", duree: 880 },
  { etape: "salut", duree: 520 },
];

/**
 * Version courte quand le visiteur arrive directement sur une app : il a suivi
 * un lien vers un contenu précis, lui faire attendre l'inventaire complet
 * serait le faire payer pour rien. L'allumage et l'emblème suffisent.
 */
const SEQUENCE_COURTE = SEQUENCE.slice(0, 3);

let etape: Etape = "eteint";
let minuteur: number | null = null;
let lance = false;
const abonnes = new Set<() => void>();

function poser(suivant: Etape) {
  if (suivant === etape) return;
  etape = suivant;
  for (const abonne of abonnes) abonne();
}

function arreter() {
  if (minuteur !== null) {
    window.clearTimeout(minuteur);
    minuteur = null;
  }
}

/**
 * L'étape en cours. Le menu s'en sert pour retenir son entrée : les tuiles ne
 * doivent pas avoir fini de se mettre en place derrière le voile.
 */
export function useDemarrage(): Etape {
  return useSyncExternalStore(abonnerDemarrage, etapeActuelle, etapeDuServeur);
}

export function abonnerDemarrage(onChange: () => void): () => void {
  abonnes.add(onChange);
  return () => {
    abonnes.delete(onChange);
  };
}

export function etapeActuelle(): Etape {
  return etape;
}

/** Le serveur rend toujours l'appareil éteint : c'est le début de la séquence. */
export const etapeDuServeur = (): Etape => "eteint";

function dejaDemarre(): boolean {
  try {
    return window.sessionStorage.getItem(STOCKAGE_DEMARRAGE) === "1";
  } catch {
    // Stockage bloqué : on rejouera le démarrage, ce n'est pas grave.
    return false;
  }
}

function mouvementReduit(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** Fin de séquence : le menu prend la main, et l'onglet s'en souvient. */
export function finir() {
  arreter();
  try {
    window.sessionStorage.setItem(STOCKAGE_DEMARRAGE, "1");
  } catch {
    // Rien à retenir : la séquence se rejouera au prochain chargement.
  }
  poser("menu");
}

function jouer(pas: readonly Pas[]) {
  arreter();
  let index = 0;

  const avancer = () => {
    const courant = pas[index];
    if (!courant) {
      finir();
      return;
    }
    poser(courant.etape);
    if (courant.etape === "eveil") play("allumage");
    index += 1;
    minuteur = window.setTimeout(avancer, courant.duree);
  };

  avancer();
}

/**
 * Lance la séquence, au plus une fois par document. On ne démarre pas si le
 * système demande moins de mouvement — une animation imposée de deux secondes
 * est exactement ce que ce réglage refuse — ni si cet onglet a déjà allumé
 * l'appareil : revenir à l'accueil depuis une app n'est pas un allumage.
 */
export function demarrerUneFois(court: boolean) {
  if (lance) return;
  lance = true;

  if (mouvementReduit() || dejaDemarre()) {
    finir();
    return;
  }

  jouer(court ? SEQUENCE_COURTE : SEQUENCE);
}

/** Depuis les réglages : rejouer la séquence complète, à la demande. */
export function rejouer() {
  lance = true;
  jouer(SEQUENCE);
}
