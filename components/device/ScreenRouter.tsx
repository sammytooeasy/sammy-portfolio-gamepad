"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { fondu, ressort } from "@/lib/motion";
import { useNavigation } from "@/lib/navigation";

/**
 * Le passage d'un écran à l'autre, sur la dalle. Ouvrir une app la fait
 * grandir depuis son icône ; revenir la fait rentrer au même endroit.
 * L'écran affiché est déduit de l'URL, donc le bouton retour du navigateur
 * joue la même animation.
 */
export function ScreenRouter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { origine } = useNavigation();
  const reduit = useReducedMotion();

  const estApp = pathname !== "/";
  const zoomPossible = estApp && !reduit && origine !== null && origine.dalleW > 0;

  const replie = zoomPossible
    ? {
        opacity: 0.4,
        scale: origine.width / origine.dalleW,
        x: origine.x,
        y: origine.y,
        borderRadius: 26,
      }
    : { opacity: 0 };

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.div
        key={pathname}
        className="absolute inset-0 overflow-hidden"
        initial={replie}
        animate={{ opacity: 1, scale: 1, x: 0, y: 0, borderRadius: 0 }}
        exit={replie}
        transition={reduit ? fondu : ressort}
        style={{ transformOrigin: "top left" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
