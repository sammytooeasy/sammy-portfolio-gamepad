"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { IconArt } from "@/components/home/IconArt";
import { Txt } from "@/components/ui/Txt";
import { appBySlug } from "@/content/apps";
import { tints } from "@/content/tints";
import { useNavigation, type Origine } from "@/lib/navigation";

/**
 * Combien de temps l'écran de lancement reste au minimum. En dessous, il
 * clignoterait plus qu'il n'annoncerait quoi que ce soit.
 */
const MINIMUM = 460;

/**
 * Et au-delà de quoi on rend la main quoi qu'il arrive. Si la navigation se
 * perd, mieux vaut une app qui s'affiche brutalement qu'un écran bloqué.
 */
const PLAFOND = 2200;

/**
 * L'écran de lancement, entre l'icône et l'app. La couleur de l'app jaillit
 * de sa tuile, la remplit, porte son nom, puis s'efface.
 *
 * Il ne meuble pas : il couvre la navigation vers l'app, et il s'en va dès
 * qu'elle est arrivée — pas au bout d'un compte à rebours décidé d'avance. Le
 * minimum n'est là que pour qu'il ne clignote pas quand la route est déjà en
 * cache, et le plafond pour qu'une navigation perdue ne bloque pas la dalle.
 * La barre du bas est indéterminée exprès : elle dit « ça travaille », elle ne
 * prétend pas connaître un pourcentage qu'elle n'a pas.
 */
export function Lancement() {
  const { etat, lancement, slugOuvert, origine, finirLancement } = useNavigation();

  useEffect(() => {
    if (!lancement) return;

    const arrivee = slugOuvert === lancement.slug;
    const restant = Math.max(0, MINIMUM - (Date.now() - lancement.debut));
    const minuteur = window.setTimeout(finirLancement, arrivee ? restant : PLAFOND);

    return () => window.clearTimeout(minuteur);
  }, [finirLancement, lancement, slugOuvert]);

  const app = lancement ? appBySlug(lancement.slug) : undefined;

  return (
    <AnimatePresence>
      {etat === "lancement" && lancement && app ? (
        <Voile key={lancement.slug + lancement.debut} slug={app.slug} origine={origine} />
      ) : null}
    </AnimatePresence>
  );
}

function Voile({ slug, origine }: { slug: string; origine: Origine }) {
  const app = appBySlug(slug);
  if (!app) return null;
  const tint = tints[app.tint];

  // La couleur part du centre de la tuile sur laquelle on vient d'appuyer.
  // Sans mesure — un lancement au clavier avant que la grille soit mesurée —
  // elle part du milieu de la dalle.
  const foyer =
    origine && origine.dalleW > 0 && origine.dalleH > 0
      ? {
          x: ((origine.x + origine.width / 2) / origine.dalleW) * 100,
          y: ((origine.y + origine.width / 2) / origine.dalleH) * 100,
          echelle: origine.width / origine.dalleW,
        }
      : { x: 50, y: 50, echelle: 0.12 };

  return (
    <motion.div
      className="absolute inset-0 z-[12] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.26, ease: "easeOut" }}
      aria-hidden="true"
    >
      {/* La couleur de l'app, qui grandit depuis sa tuile. */}
      <motion.span
        className="absolute inset-0"
        style={{
          background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`,
          transformOrigin: `${foyer.x}% ${foyer.y}%`,
        }}
        initial={{ scale: foyer.echelle, borderRadius: "26%", opacity: 0.85 }}
        animate={{ scale: 1, borderRadius: "0%", opacity: 1 }}
        transition={{ duration: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
      />

      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-[2%]"
        style={{ color: tint.ink }}
      >
        <motion.span
          className="flex aspect-square w-[clamp(40px,8cqw,78px)] items-center justify-center"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 24, delay: 0.14 }}
        >
          <IconArt name={app.icon} className="h-full w-full" />
        </motion.span>

        <motion.span
          className="text-[clamp(12px,2.2cqw,22px)] leading-none font-semibold tracking-[0.1em] uppercase"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, delay: 0.22 }}
        >
          <Txt value={app.name} />
        </motion.span>

        {/* Indéterminée : elle dit que ça travaille, pas où ça en est. */}
        <motion.span
          className="relative mt-[1%] h-[3px] w-[clamp(60px,14cqw,130px)] overflow-hidden rounded-full"
          style={{ background: "rgba(255,255,255,0.28)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.3 }}
        >
          <motion.span
            className="absolute inset-y-0 w-1/3 rounded-full"
            style={{ background: "currentColor" }}
            initial={{ x: "-100%" }}
            animate={{ x: "300%" }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.span>
      </div>
    </motion.div>
  );
}
