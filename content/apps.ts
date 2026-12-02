import { about } from "./about";
import { competitions } from "./competitions";
import { contact } from "./contact";
import { education } from "./education";
import { experience } from "./experience";
import { photos } from "./photos";
import { projects } from "./projects";
import { research } from "./research";
import { sammygpt } from "./sammygpt";
import { sport } from "./sport";
import type { AppDef } from "./types";

/**
 * L'ordre de cette liste est l'ordre des icônes sur l'écran d'accueil.
 * La pagination se fait toute seule : voir APPS_PAR_PAGE.
 */
export const apps: AppDef[] = [
  about,
  projects,
  research,
  experience,
  education,
  competitions,
  sport,
  photos,
  contact,
  sammygpt,
];

/** Nombre d'icônes par page de l'écran d'accueil (grille 4 × 2). */
export const APPS_PAR_PAGE = 8;

export const appBySlug = (slug: string): AppDef | undefined =>
  apps.find((app) => app.slug === slug);

export const appSlugs = apps.map((app) => app.slug);

export const pageCount = Math.max(1, Math.ceil(apps.length / APPS_PAR_PAGE));
