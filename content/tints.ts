import type { TintKey } from "./types";

/**
 * Teintes des icônes et des aperçus TV. Change les valeurs ici : tout le site
 * suit, du dégradé de l'icône à la lueur de la TV.
 */
export type Tint = {
  /** Dégradé de la tuile d'icône. */
  from: string;
  to: string;
  /** Couleur du glyphe posé dessus. */
  ink: string;
  /** Lueur diffuse derrière l'écran TV. */
  glow: string;
};

export const tints: Record<TintKey, Tint> = {
  ardoise: { from: "#4d5a72", to: "#2b3447", ink: "#eef2fb", glow: "#6b7c9c" },
  cobalt: { from: "#3d7bff", to: "#1a46c8", ink: "#f2f7ff", glow: "#4f88ff" },
  violet: { from: "#8a5cf6", to: "#5b2bc4", ink: "#f7f3ff", glow: "#9b72ff" },
  menthe: { from: "#2fcf9a", to: "#128a66", ink: "#f0fff9", glow: "#44d8a6" },
  ambre: { from: "#ffb02e", to: "#e07a0c", ink: "#fffaf0", glow: "#ffc45c" },
  corail: { from: "#ff6b5e", to: "#d32f3f", ink: "#fff5f4", glow: "#ff8275" },
  citron: { from: "#ffd93d", to: "#f0a100", ink: "#3a2a00", glow: "#ffe169" },
  ocean: { from: "#22b8d6", to: "#0d6e94", ink: "#f0fcff", glow: "#3cc9e4" },
  rose: { from: "#ff7ab8", to: "#c2318a", ink: "#fff4fa", glow: "#ff92c6" },
  graphite: { from: "#8b93a7", to: "#555d72", ink: "#f8fafd", glow: "#9aa3b8" },
  indigo: { from: "#6d7cf7", to: "#3730c4", ink: "#f3f4ff", glow: "#8b96ff" },
  emeraude: { from: "#34c76a", to: "#12793f", ink: "#f0fff5", glow: "#4cd97f" },
  brique: { from: "#e0714a", to: "#a8391c", ink: "#fff6f2", glow: "#ec8a66" },
  sable: { from: "#d9b377", to: "#a37b3c", ink: "#fffaf0", glow: "#e6c795" },
  prune: { from: "#a85fb4", to: "#6b2a78", ink: "#fdf4ff", glow: "#bd79c8" },
};
