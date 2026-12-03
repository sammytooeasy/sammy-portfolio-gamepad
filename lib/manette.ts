"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import type { Direction } from "./navigation";

/**
 * La manette physique.
 *
 * L'API Gamepad ne prévient de rien : elle ne donne qu'un instantané qu'il
 * faut relire soi-même, image par image. Toute la difficulté est là, et elle
 * est double.
 *
 * D'abord les fronts : un bouton tenu est « enfoncé » à chaque image, et
 * ouvrir une app soixante fois par seconde n'est pas ce qu'on veut. On ne
 * déclenche donc que sur la transition relâché → enfoncé.
 *
 * Ensuite le stick : lui n'a pas de fronts du tout, il a une position. On lui
 * en fabrique avec un seuil et une hystérésis — il faut dépasser 0,55 pour
 * qu'une direction compte, et redescendre sous 0,35 pour qu'elle se relâche,
 * sinon la main qui tremble produit vingt déplacements. Et maintenu, il répète
 * comme une touche de clavier : une fois, une pause, puis à cadence régulière.
 *
 * La boucle ne tourne que lorsqu'une manette est branchée : sans cela, elle
 * réveillerait le navigateur soixante fois par seconde pour ne rien lire.
 */

/* -------------------------------------------------------------- cartouche */

/**
 * La disposition « standard » du W3C, celle que renvoient les manettes
 * courantes. Les numéros ne sont pas de nous : ils viennent de la norme.
 */
const BOUTON = {
  bas: 0, // A / Croix
  droite: 1, // B / Rond
  gauche: 2, // X / Carré
  haut: 3, // Y / Triangle
  gachetteGauche: 4,
  gachetteDroite: 5,
  select: 8,
  start: 9,
  croixHaut: 12,
  croixBas: 13,
  croixGauche: 14,
  croixDroite: 15,
  home: 16,
} as const;

/** Au-delà, la direction compte ; en deçà de RELACHE, elle se relâche. */
const SEUIL = 0.55;
const RELACHE = 0.35;

/** Comme une touche tenue : une fois, une pause, puis à cadence régulière. */
const PAUSE = 400;
const CADENCE = 150;

/* ----------------------------------------------------------------- dépôt */

export type EtatManette = {
  branchee: boolean;
  nom: string | null;
  /** Vrai si la manette annonce la disposition standard du W3C. */
  standard: boolean;
  /** Les numéros de boutons tenus à cet instant. */
  tenus: readonly number[];
};

const ABSENTE: EtatManette = { branchee: false, nom: null, standard: true, tenus: [] };

let etat: EtatManette = ABSENTE;
const abonnes = new Set<() => void>();

function poser(suivant: EtatManette) {
  etat = suivant;
  for (const abonne of abonnes) abonne();
}

function abonner(onChange: () => void): () => void {
  abonnes.add(onChange);
  return () => {
    abonnes.delete(onChange);
  };
}

const lire = () => etat;
const lireDuServeur = () => ABSENTE;

/** Ce que la manette raconte d'elle-même, pour l'afficher quelque part. */
export function useManetteEtat(): EtatManette {
  return useSyncExternalStore(abonner, lire, lireDuServeur);
}

/** Pour que les boutons de la coque s'enfoncent avec les vrais. */
export function useBoutonTenu(numero: number): boolean {
  return useManetteEtat().tenus.includes(numero);
}

/** Les numéros des quatre boutons d'action, dans l'ordre X, Y, A, B. */
export const NUMEROS = {
  X: BOUTON.gauche,
  Y: BOUTON.haut,
  A: BOUTON.bas,
  B: BOUTON.droite,
  croix: {
    haut: BOUTON.croixHaut,
    bas: BOUTON.croixBas,
    gauche: BOUTON.croixGauche,
    droite: BOUTON.croixDroite,
  },
  home: BOUTON.home,
} as const;

/* ---------------------------------------------------------------- boucle */

export type ActionsManette = {
  deplacer: (direction: Direction) => void;
  valider: () => void;
  retour: () => void;
  basculerSon: () => void;
  pageSuivante: () => void;
  pagePrecedente: () => void;
  basculerMenuHome: () => void;
};

type Memoire = {
  boutons: boolean[];
  /** Quand la direction courante devra se répéter, et laquelle. */
  direction: Direction | null;
  prochain: number;
};

function premiereManette(): Gamepad | null {
  if (typeof navigator === "undefined" || !navigator.getGamepads) return null;
  for (const pad of navigator.getGamepads()) {
    if (pad) return pad;
  }
  return null;
}

/** La direction demandée par le stick gauche, ou par la croix. */
function directionDe(pad: Gamepad, precedente: Direction | null): Direction | null {
  const [x = 0, y = 0] = pad.axes;
  const limite = precedente ? RELACHE : SEUIL;

  if (Math.abs(x) > limite || Math.abs(y) > limite) {
    return Math.abs(x) > Math.abs(y)
      ? x > 0
        ? "droite"
        : "gauche"
      : y > 0
        ? "bas"
        : "haut";
  }

  if (pad.buttons[BOUTON.croixHaut]?.pressed) return "haut";
  if (pad.buttons[BOUTON.croixBas]?.pressed) return "bas";
  if (pad.buttons[BOUTON.croixGauche]?.pressed) return "gauche";
  if (pad.buttons[BOUTON.croixDroite]?.pressed) return "droite";
  return null;
}

/**
 * Branche la manette sur les mêmes actions que le clavier et que les boutons
 * de la coque. Elle ne contourne rien : la machine à états garde ces actions,
 * donc la manette ne peut pas faire ce que le clavier ne pourrait pas.
 */
export function useManette(actions: ActionsManette) {
  const dernieres = useRef(actions);
  useEffect(() => {
    dernieres.current = actions;
  });

  useEffect(() => {
    if (typeof navigator === "undefined" || !navigator.getGamepads) return;

    let image = 0;
    const memoire: Memoire = { boutons: [], direction: null, prochain: 0 };

    const surFront = (pad: Gamepad, numero: number): boolean => {
      const enfonce = pad.buttons[numero]?.pressed ?? false;
      const avant = memoire.boutons[numero] ?? false;
      memoire.boutons[numero] = enfonce;
      return enfonce && !avant;
    };

    const tour = () => {
      const pad = premiereManette();

      if (!pad) {
        if (etat.branchee) poser(ABSENTE);
        image = 0;
        return;
      }

      const a = dernieres.current;

      if (surFront(pad, BOUTON.bas) || surFront(pad, BOUTON.start)) a.valider();
      if (surFront(pad, BOUTON.droite) || surFront(pad, BOUTON.select)) a.retour();
      if (surFront(pad, BOUTON.gauche)) a.basculerSon();
      if (surFront(pad, BOUTON.haut) || surFront(pad, BOUTON.gachetteDroite)) a.pageSuivante();
      if (surFront(pad, BOUTON.gachetteGauche)) a.pagePrecedente();
      if (surFront(pad, BOUTON.home)) a.basculerMenuHome();

      // Les quatre directions de la croix passent aussi par la mémoire, pour
      // qu'un appui bref ne soit pas avalé par la cadence de répétition.
      for (const numero of [
        BOUTON.croixHaut,
        BOUTON.croixBas,
        BOUTON.croixGauche,
        BOUTON.croixDroite,
      ]) {
        memoire.boutons[numero] = pad.buttons[numero]?.pressed ?? false;
      }

      const maintenant = performance.now();
      const direction = directionDe(pad, memoire.direction);

      if (direction === null) {
        memoire.direction = null;
      } else if (direction !== memoire.direction) {
        memoire.direction = direction;
        memoire.prochain = maintenant + PAUSE;
        a.deplacer(direction);
      } else if (maintenant >= memoire.prochain) {
        memoire.prochain = maintenant + CADENCE;
        a.deplacer(direction);
      }

      const tenus = pad.buttons.reduce<number[]>(
        (liste, bouton, numero) => (bouton.pressed ? [...liste, numero] : liste),
        [],
      );

      // On ne réveille les abonnés que si quelque chose a changé : sinon on
      // ferait un rendu React par image, pour rien.
      if (
        !etat.branchee ||
        etat.nom !== pad.id ||
        tenus.length !== etat.tenus.length ||
        tenus.some((numero, rang) => numero !== etat.tenus[rang])
      ) {
        poser({ branchee: true, nom: pad.id, standard: pad.mapping === "standard", tenus });
      }

      image = requestAnimationFrame(tour);
    };

    const demarrer = () => {
      if (!image) image = requestAnimationFrame(tour);
    };

    const arreter = () => {
      if (image) cancelAnimationFrame(image);
      image = 0;
      poser(ABSENTE);
    };

    window.addEventListener("gamepadconnected", demarrer);
    window.addEventListener("gamepaddisconnected", arreter);

    // Une manette déjà branchée au chargement n'émet aucun événement tant
    // qu'on n'a pas appuyé dessus : on regarde donc une fois, au cas où.
    if (premiereManette()) demarrer();

    return () => {
      window.removeEventListener("gamepadconnected", demarrer);
      window.removeEventListener("gamepaddisconnected", arreter);
      if (image) cancelAnimationFrame(image);
      image = 0;
    };
  }, []);
}
