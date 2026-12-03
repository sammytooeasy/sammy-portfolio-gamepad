import type { ReactNode } from "react";
import type { IconKey } from "@/content/types";
import type { Ciel } from "@/lib/weather";

/**
 * Toutes les icônes du site, dessinées ici. Rien n'est importé, rien n'est
 * emprunté : des formes géométriques sur une grille de 48 × 48, tracées en
 * `currentColor` pour prendre la teinte de leur tuile.
 */

const trait = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const glyphes: Record<IconKey, ReactNode> = {
  // Profil : un visage, pour le distinguer de la silhouette anonyme.
  mii: (
    <>
      <circle cx="24" cy="17" r="8.5" {...trait} />
      <circle cx="20.8" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="27.2" cy="16" r="1.5" fill="currentColor" stroke="none" />
      <path d="M20.5 20.5a4.6 4.6 0 0 0 7 0" {...trait} />
      <path d="M10 39a14 14 0 0 1 28 0" {...trait} />
    </>
  ),

  // Mathématiques : la lettre sigma, tracée d'un trait.
  sigma: (
    <>
      <path d="M33 12H15l10.5 12L15 36h18" {...trait} />
    </>
  ),

  // Développement : une fenêtre de terminal, chevron et curseur.
  terminal: (
    <>
      <rect x="7" y="11" width="34" height="26" rx="4.5" {...trait} />
      <path d="M14 20.5 19 25l-5 4.5M24 30h9" {...trait} />
    </>
  ),

  // Quantitatif : deux axes et une trajectoire qui monte par paliers.
  courbe: (
    <>
      <path d="M10 9v30h30" {...trait} />
      <path d="M15 32l6-7 5 4 5-9 6 5" {...trait} />
    </>
  ),

  // Notes : une plume posée en diagonale.
  plume: (
    <>
      <path d="M12 37c0-12 8-22 24-25-1 15-9 23-19 23H12Z" {...trait} />
      <path d="M12 37 24 25" {...trait} />
    </>
  ),

  // Trophées : une coupe, ses anses et son socle.
  trophee: (
    <>
      <path d="M16 9h16v9a8 8 0 0 1-16 0V9Z" {...trait} />
      <path d="M16 12h-5v3a5 5 0 0 0 5 5M32 12h5v3a5 5 0 0 1-5 5" {...trait} />
      <path d="M24 26v7M17 39h14l-1.5-6h-11L17 39Z" {...trait} />
    </>
  ),

  // Lectures : un livre ouvert sur sa reliure.
  livre: (
    <>
      <path d="M24 14v23" {...trait} />
      <path d="M24 14c-4-3-9-4-14-4v23c5 0 10 1 14 4" {...trait} />
      <path d="M24 14c4-3 9-4 14-4v23c-5 0-10 1-14 4" {...trait} />
    </>
  ),

  // Parcours professionnel : une mallette et sa poignée.
  mallette: (
    <>
      <rect x="8" y="16" width="32" height="22" rx="4" {...trait} />
      <path d="M18 16v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M8 26h32" {...trait} />
    </>
  ),

  // Réglages : un engrenage, moyeu et huit dents.
  engrenage: (
    <>
      <circle cx="24" cy="24" r="8" {...trait} />
      <path
        d="M35 24h4M31.8 16.2l2.8-2.8M24 13V9M16.2 16.2l-2.8-2.8M13 24H9M16.2 31.8l-2.8 2.8M24 35v4M31.8 31.8l2.8 2.8"
        {...trait}
      />
    </>
  ),

  // À propos : une silhouette réduite à un cercle et une épaule.
  profil: (
    <>
      <circle cx="24" cy="18" r="7" {...trait} />
      <path d="M11 38a13 13 0 0 1 26 0" {...trait} />
    </>
  ),

  // Projets : trois blocs empilés, comme une construction en cours.
  blocs: (
    <>
      <rect x="17.5" y="8" width="13" height="13" rx="3.4" {...trait} />
      <rect x="8" y="26" width="13" height="13" rx="3.4" {...trait} />
      <rect x="27" y="26" width="13" height="13" rx="3.4" {...trait} />
    </>
  ),

  // Recherche : un petit graphe, trois nœuds reliés.
  noeuds: (
    <>
      <path d="M24 15.5 13.5 32M24 15.5 34.5 32M13.5 32h21" {...trait} />
      <circle cx="24" cy="12" r="4.2" {...trait} />
      <circle cx="12.5" cy="34.5" r="4.2" {...trait} />
      <circle cx="35.5" cy="34.5" r="4.2" {...trait} />
    </>
  ),

  // Expériences : une frise verticale et ses jalons.
  frise: (
    <>
      <path d="M14 9v30" {...trait} />
      <circle cx="14" cy="15" r="3.2" {...trait} />
      <circle cx="14" cy="24" r="3.2" {...trait} />
      <circle cx="14" cy="33" r="3.2" {...trait} />
      <path d="M22 15h15M22 24h11M22 33h14" {...trait} />
    </>
  ),

  // Études : un plateau en losange et son cordon.
  toque: (
    <>
      <path d="M24 10 41 19 24 28 7 19Z" {...trait} />
      <path d="M13 23v8c0 3 5 5.5 11 5.5S35 34 35 31v-8" {...trait} />
      <path d="M41 19v8" {...trait} />
    </>
  ),

  // Compétitions : un podium et son éclat.
  podium: (
    <>
      <path d="m24 7 2.2 4.6 5 .7-3.6 3.6.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.6 5-.7Z" {...trait} />
      <rect x="18" y="24" width="12" height="16" rx="2" {...trait} />
      <rect x="6" y="30" width="12" height="10" rx="2" {...trait} />
      <rect x="30" y="28" width="12" height="12" rx="2" {...trait} />
    </>
  ),

  // Sport : un chronomètre.
  chrono: (
    <>
      <circle cx="24" cy="27" r="13" {...trait} />
      <path d="M24 27v-6.5M24 27l5 3.5" {...trait} />
      <path d="M19.5 8h9M24 8v5.8" {...trait} />
      <path d="m36 15 3-3" {...trait} />
    </>
  ),

  // Photos : un cadre, un soleil, deux reliefs.
  paysage: (
    <>
      <rect x="7" y="10" width="34" height="28" rx="5" {...trait} />
      <circle cx="17" cy="20" r="3.4" {...trait} />
      <path d="M9 33.5 19 24l7.5 7M24.5 31.5 31 25.5l8 7.5" {...trait} />
    </>
  ),

  // Contact : une enveloppe ouverte.
  enveloppe: (
    <>
      <rect x="6" y="11" width="36" height="26" rx="5" {...trait} />
      <path d="m8 15 14.3 10.4a3 3 0 0 0 3.4 0L40 15" {...trait} />
    </>
  ),

  // SammyGPT : une étincelle à quatre branches.
  etincelle: (
    <>
      <path d="M24 7c0 8.3 4.7 13 13 13-8.3 0-13 4.7-13 13 0-8.3-4.7-13-13-13 8.3 0 13-4.7 13-13Z" {...trait} />
      <path d="M36.5 31c0 3.2 1.8 5 5 5-3.2 0-5 1.8-5 5 0-3.2-1.8-5-5-5 3.2 0 5-1.8 5-5Z" {...trait} />
    </>
  ),
};

export function IconArt({ name, className }: { name: IconKey; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {glyphes[name]}
    </svg>
  );
}

/* ------------------------------------------------------------------ météo */

const nuage = <path d="M14 33h18a6.5 6.5 0 0 0 .4-13A10 10 0 0 0 13.6 22 5.6 5.6 0 0 0 14 33Z" {...trait} />;

const ciels: Record<Ciel, ReactNode> = {
  soleil: (
    <>
      <circle cx="24" cy="24" r="8.5" {...trait} />
      <path d="M24 7v4M24 37v4M7 24h4M37 24h4M12 12l2.8 2.8M33.2 33.2 36 36M36 12l-2.8 2.8M14.8 33.2 12 36" {...trait} />
    </>
  ),
  "peu-nuageux": (
    <>
      <circle cx="19" cy="18" r="6" {...trait} />
      <path d="M19 6v3M7 18h3M10.5 9.5l2 2" {...trait} />
      {nuage}
    </>
  ),
  nuages: <>{nuage}</>,
  brouillard: (
    <>
      <path d="M10 18h28M8 26h32M12 34h24" {...trait} />
    </>
  ),
  bruine: (
    <>
      {nuage}
      <path d="M18 38v2.5M26 38v2.5M34 38v2.5" {...trait} />
    </>
  ),
  pluie: (
    <>
      {nuage}
      <path d="M17 37.5 15 42M25 37.5 23 42M33 37.5 31 42" {...trait} />
    </>
  ),
  averse: (
    <>
      <circle cx="17" cy="15" r="5" {...trait} />
      {nuage}
      <path d="M19 37.5 16 43M29 37.5 26 43" {...trait} />
    </>
  ),
  neige: (
    <>
      {nuage}
      <path d="M18 38v4M16 40h4M30 38v4M28 40h4" {...trait} />
    </>
  ),
  orage: (
    <>
      {nuage}
      <path d="m26 36-6 5h6l-3 5" {...trait} />
    </>
  ),
};

export function CielArt({ name, className }: { name: Ciel; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {ciels[name]}
    </svg>
  );
}

/* -------------------------------------------------------------------- dock */

export type DockGlyphe = "github" | "linkedin" | "email";

const dockGlyphes: Record<DockGlyphe, ReactNode> = {
  // Deux commits et une branche qui rejoint le tronc.
  github: (
    <>
      <path d="M16 13v22" {...trait} />
      <circle cx="16" cy="9" r="4" {...trait} />
      <circle cx="16" cy="39" r="4" {...trait} />
      <circle cx="33" cy="13" r="4" {...trait} />
      <path d="M33 17v4c0 5-7 6-12 7" {...trait} />
    </>
  ),
  // Une fiche de profil : un rond et deux barres.
  linkedin: (
    <>
      <rect x="7" y="9" width="34" height="30" rx="6" {...trait} />
      <circle cx="17.5" cy="20" r="3.6" {...trait} />
      <path d="M12.5 31.5c0-3 2.2-4.8 5-4.8s5 1.8 5 4.8" {...trait} />
      <path d="M28.5 20.5h7M28.5 27h7" {...trait} />
    </>
  ),
  email: (
    <>
      <rect x="6" y="11" width="36" height="26" rx="5" {...trait} />
      <path d="m8 15 14.3 10.4a3 3 0 0 0 3.4 0L40 15" {...trait} />
    </>
  ),
};

export function DockArt({ name, className }: { name: DockGlyphe; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      {dockGlyphes[name]}
    </svg>
  );
}
