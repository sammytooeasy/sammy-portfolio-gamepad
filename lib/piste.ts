"use client";

import { useSyncExternalStore } from "react";

/**
 * Les trois directions visuelles du menu, le temps d'en choisir une. La piste
 * se demande dans l'adresse (`?piste=nuit`), elle est posée en attribut sur la
 * dalle, et tout le menu ne lit ensuite que les variables CSS du bloc
 * correspondant dans `globals.css`.
 */
export const PISTES = ["vitrine", "nuit", "vitrail"] as const;

export type Piste = (typeof PISTES)[number];

export const PISTE_PAR_DEFAUT: Piste = "vitrine";

/** Aucun abonnement : la piste ne change pas sans rechargement. */
const sansAbonnement = () => () => {};

function lirePiste(): Piste {
  const demande = new URLSearchParams(window.location.search).get("piste");
  return PISTES.includes(demande as Piste) ? (demande as Piste) : PISTE_PAR_DEFAUT;
}

function pisteDuServeur(): Piste {
  return PISTE_PAR_DEFAUT;
}

export function usePiste(): Piste {
  return useSyncExternalStore(sansAbonnement, lirePiste, pisteDuServeur);
}
