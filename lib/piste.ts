"use client";

import { useSyncExternalStore } from "react";

/**
 * Les deux habillages du menu. « nuit » est celui retenu ; « vitrine » est le
 * même menu en clair, exactement comme la capture de référence. La piste se
 * demande dans l'adresse (`?piste=vitrine`), elle est posée en attribut sur la
 * dalle, et tout le menu ne lit ensuite que les variables CSS du bloc
 * correspondant dans `globals.css`.
 */
export const PISTES = ["nuit", "vitrine"] as const;

export type Piste = (typeof PISTES)[number];

export const PISTE_PAR_DEFAUT: Piste = "nuit";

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
