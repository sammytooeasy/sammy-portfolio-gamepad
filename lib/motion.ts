import type { Transition } from "framer-motion";

/** Ressort commun aux ouvertures d'app et aux bascules de la TV. */
export const ressort: Transition = { type: "spring", stiffness: 320, damping: 32, mass: 0.9 };

export const doux: Transition = { duration: 0.28, ease: [0.22, 0.61, 0.36, 1] };

/** Variante sans déplacement, pour prefers-reduced-motion. */
export const fondu: Transition = { duration: 0.16, ease: "linear" };
