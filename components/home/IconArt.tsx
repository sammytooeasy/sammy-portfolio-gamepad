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
