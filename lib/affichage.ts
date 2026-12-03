"use client";

import { useSyncExternalStore } from "react";

/**
 * Comment la manette est rendue. « volume » est la coque en trois dimensions,
 * « plat » est la coquille en CSS : c'est elle en portrait, où une manette
 * posée au milieu d'un écran étroit n'aurait aucun sens, et c'est elle aussi
 * quand le navigateur n'a pas de WebGL.
 *
 * Le serveur répond toujours « plat » : c'est le rendu le moins exigeant, et
 * le client passe au volume une fois monté, quand il sait de quoi il dispose.
 */
export type Rendu = "plat" | "volume";

const LARGEUR = "(min-width: 768px)";

let webgl: boolean | null = null;

/** Teste une seule fois, puis retient : créer un contexte coûte cher. */
function webglDisponible(): boolean {
  if (webgl !== null) return webgl;
  try {
    const toile = document.createElement("canvas");
    webgl = Boolean(
      window.WebGLRenderingContext &&
        (toile.getContext("webgl2") ?? toile.getContext("webgl")),
    );
  } catch {
    webgl = false;
  }
  return webgl;
}

function abonner(rappel: () => void): () => void {
  const requete = window.matchMedia(LARGEUR);
  requete.addEventListener("change", rappel);
  return () => requete.removeEventListener("change", rappel);
}

function lire(): Rendu {
  return window.matchMedia(LARGEUR).matches && webglDisponible() ? "volume" : "plat";
}

function lireDuServeur(): Rendu {
  return "plat";
}

export function useRendu(): Rendu {
  return useSyncExternalStore(abonner, lire, lireDuServeur);
}
