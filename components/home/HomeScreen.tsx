"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { useNavigation } from "@/lib/navigation";
import { AppIcon } from "./AppIcon";
import { Dock } from "./Dock";
import { TopBar } from "./TopBar";

/** Les grandes flèches translucides des bords, pour changer de page. */
function PageArrow({ sens }: { sens: "gauche" | "droite" }) {
  const { page, nbPages, allerPage } = useNavigation();
  const cible = sens === "droite" ? page + 1 : page - 1;
  if (cible < 0 || cible > nbPages - 1) return null;

  return (
    <button
      type="button"
      onClick={() => allerPage(cible)}
      aria-label={sens === "droite" ? "Page suivante" : "Page précédente"}
      className={
        "absolute top-1/2 z-10 flex h-[40%] w-[6%] -translate-y-1/2 items-center justify-center " +
        "text-white transition hover:scale-105 active:scale-95 " +
        "[filter:drop-shadow(0_2px_4px_rgba(60,95,120,0.55))] " +
        (sens === "droite" ? "right-0" : "left-0")
      }
    >
      <svg
        viewBox="0 0 24 48"
        aria-hidden="true"
        className={
          "h-full w-full fill-current stroke-[#9fc2d4] stroke-[0.9] " +
          (sens === "gauche" ? "rotate-180" : "")
        }
      >
        <path d="M4 2 22 24 4 46V33l8-9-8-9Z" />
      </svg>
    </button>
  );
}

const grille = {
  entree: { transition: { staggerChildren: 0.035, delayChildren: 0.04 } },
  sortie: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
};

const tuile = {
  repos: { opacity: 0, y: 14, scale: 0.86 },
  entree: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 480, damping: 28 } },
  sortie: { opacity: 0, y: -10, scale: 0.9, transition: { duration: 0.12 } },
} as const;

/** L'écran d'accueil, affiché sur la dalle quand aucune app n'est ouverte. */
export function HomeScreen() {
  const { appsDeLaPage, page, curseur, gesteManette, sensPage } = useNavigation();
  const reduit = useReducedMotion();

  // Le focus suit la croix et le stick : l'anneau de focus montre toujours la
  // sélection. On ne touche pas au focus quand c'est la souris qui bouge.
  useEffect(() => {
    if (gesteManette === 0) return;
    const selecteur =
      curseur.zone === "grille"
        ? `[data-tuile="${appsDeLaPage[curseur.index]?.slug ?? ""}"]`
        : `[data-dock="${curseur.index}"]`;
    document.querySelector<HTMLElement>(selecteur)?.focus({ preventScroll: true });
  }, [gesteManette, curseur, appsDeLaPage]);

  const glissement = reduit ? 0 : 54;

  return (
    <div className="flex h-full flex-col gap-[1%] px-[2.8%] pt-[1.8%] pb-[1.4%]">
      <TopBar />

      <div className="relative grid min-h-0 flex-1 items-start justify-items-center pt-[6%] md:items-center md:pt-0">
        <PageArrow sens="gauche" />

        <AnimatePresence initial={false} mode="popLayout">
          <motion.ul
            key={page}
            variants={reduit ? undefined : grille}
            initial={reduit ? { opacity: 0 } : { opacity: 0, x: glissement * sensPage }}
            animate={reduit ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={reduit ? { opacity: 0 } : { opacity: 0, x: -glissement * sensPage }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className="col-start-1 row-start-1 grid w-full grid-cols-4 justify-items-center gap-x-[3%] gap-y-[5%] px-[6.5%]"
          >
            {appsDeLaPage.map((app, index) => (
              <motion.li
                key={app.slug}
                variants={reduit ? undefined : tuile}
                initial="repos"
                animate="entree"
                exit="sortie"
                className="w-full max-w-[104px] md:max-w-[min(114px,13vh)]"
              >
                <AppIcon app={app} index={index} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <PageArrow sens="droite" />
      </div>

      <Dock />
    </div>
  );
}
