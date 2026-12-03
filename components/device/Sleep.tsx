"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";

/**
 * La veille : la dalle s'éteint, un témoin respire dans le noir, et un clic
 * la rallume. C'est ce que fait le bouton d'alimentation de la coque.
 */
export function Sleep() {
  const { etat, basculerVeille } = useNavigation();
  const reduit = useReducedMotion();
  const mots = useMots();

  return (
    <AnimatePresence>
      {etat === "veille" ? (
        <motion.button
          type="button"
          onClick={basculerVeille}
          aria-label={mots.reveiller}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduit ? 0.1 : 0.45, ease: "easeOut" }}
          className="absolute inset-0 z-20 flex cursor-pointer items-end justify-end bg-[#05070c] p-4"
        >
          <motion.span
            className="h-2 w-2 rounded-full bg-amber-400"
            animate={reduit ? { opacity: 0.7 } : { opacity: [0.15, 0.9, 0.15] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
