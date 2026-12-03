"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect } from "react";
import { COLONNES } from "@/content/apps";
import { useDemarrage } from "@/lib/demarrage";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import { AppIcon } from "./AppIcon";
import { Dock } from "./Dock";
import { Place } from "./Place";
import { TopBar } from "./TopBar";

/** Les grandes flèches translucides des bords, pour changer de page. */
function PageArrow({ sens }: { sens: "gauche" | "droite" }) {
  const { page, nbPages, allerPage } = useNavigation();
  const mots = useMots();
  const cible = sens === "droite" ? page + 1 : page - 1;
  if (cible < 0 || cible > nbPages - 1) return null;

  return (
    <button
      type="button"
      onClick={() => allerPage(cible)}
      aria-label={sens === "droite" ? mots.pageSuivante : mots.pagePrecedente}
      className={
        "absolute top-1/2 z-10 flex h-[46%] w-[5.5%] -translate-y-1/2 items-center justify-center " +
        "text-[color:var(--menu-fleche)] transition-transform hover:scale-105 active:scale-95 " +
        "[filter:drop-shadow(0_2px_4px_rgba(20,50,70,0.4))] " +
        (sens === "droite" ? "right-[0.5%]" : "left-[0.5%]")
      }
    >
      <svg
        viewBox="0 0 24 48"
        aria-hidden="true"
        className={
          "h-full w-full fill-current stroke-[color:var(--menu-fleche-trait)] stroke-[0.9] " +
          (sens === "gauche" ? "rotate-180" : "")
        }
      >
        <path d="M4 2 22 24 4 46V33l8-9-8-9Z" />
      </svg>
    </button>
  );
}

/**
 * Le bouton rond du coin, comme sur la console. Ici il coupe et rétablit les
 * sons : c'est la seule commande de la dalle, les autres sont sur la coque.
 */
function BoutonSon() {
  const { sonActif, basculerSon } = useNavigation();
  const mots = useMots();

  return (
    <button
      type="button"
      onClick={basculerSon}
      aria-pressed={sonActif}
      aria-label={sonActif ? mots.couperSon : mots.activerSon}
      className="absolute right-[2.5%] bottom-[3%] z-10 flex aspect-square w-[clamp(26px,5cqw,48px)]
        items-center justify-center rounded-full border border-[color:var(--menu-tuile-bord)]
        bg-[color:var(--menu-tuile-fond)] text-[color:var(--menu-texte)]
        backdrop-blur-[var(--menu-tuile-flou)] shadow-[var(--menu-tuile-ombre)]
        transition-transform duration-150 hover:scale-105 active:scale-95"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[52%] w-[52%] fill-current">
        <path d="M4 9.5h3.4L12 5.6v12.8L7.4 14.5H4z" />
        {sonActif ? (
          <path
            d="M15.4 8.6a4.6 4.6 0 0 1 0 6.8M17.8 6.2a8 8 0 0 1 0 11.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="m16 9.4 5 5.2m0-5.2-5 5.2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  );
}

/**
 * Le bouton de la place, dans le coin gauche, en face de celui du son. Ce
 * sont les deux seules commandes de la dalle ; les autres sont sur la coque.
 */
function BoutonPlace() {
  const { etat, basculerPlace } = useNavigation();
  const mots = useMots();
  const ouverte = etat === "place";

  return (
    <button
      type="button"
      onClick={basculerPlace}
      aria-pressed={ouverte}
      aria-label={ouverte ? mots.fermerPlace : mots.ouvrirPlace}
      className="absolute bottom-[3%] left-[2.5%] z-30 flex aspect-square w-[clamp(26px,5cqw,48px)]
        items-center justify-center rounded-full border border-[color:var(--menu-tuile-bord)]
        bg-[color:var(--menu-tuile-fond)] text-[color:var(--menu-texte)]
        shadow-[var(--menu-tuile-ombre)] backdrop-blur-[var(--menu-tuile-flou)]
        transition-transform duration-150 hover:scale-105 active:scale-95"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[54%] w-[54%]">
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="6.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity="0.55"
        />
        <circle cx="12" cy="12" r="2.3" fill="currentColor" />
        <circle cx="4.8" cy="10.2" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="18.6" cy="14.4" r="1.5" fill="currentColor" opacity="0.7" />
        <circle cx="15.2" cy="7.4" r="1.2" fill="currentColor" opacity="0.5" />
      </svg>
    </button>
  );
}

const glissement = 54;

/**
 * La grille mène la danse : les tuiles n'ont pas d'animation propre, elles
 * héritent de l'étiquette de leur liste. C'est ce qui fait tenir la cascade —
 * `staggerChildren` ne se transmet qu'à des enfants qui suivent le même
 * variant que leur parent.
 */
const grille: Variants = {
  repos: (sens: 1 | -1) => ({ opacity: 0, x: glissement * sens }),
  entree: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 380,
      damping: 34,
      staggerChildren: 0.038,
      delayChildren: 0.05,
    },
  },
  sortie: (sens: 1 | -1) => ({
    opacity: 0,
    x: -glissement * sens,
    transition: { duration: 0.16, staggerChildren: 0.012, staggerDirection: -1 },
  }),
};

const tuile: Variants = {
  repos: { opacity: 0, y: 14, scale: 0.86 },
  entree: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 480, damping: 28 } },
  sortie: { opacity: 0, y: -10, scale: 0.9, transition: { duration: 0.12 } },
};

/** Le bandeau et le dock arrivent après les tuiles, pas avec elles. */
const bordures: Variants = {
  repos: { opacity: 0 },
  entree: { opacity: 1, transition: { duration: 0.34, delay: 0.42, ease: "easeOut" } },
};

/**
 * L'écran d'accueil, affiché sur la dalle quand aucune app n'est ouverte.
 * La vignette du propriétaire, les points de page et l'heure flottent en
 * haut, le dock en bas : la grille garde toute la hauteur pour elle.
 */
export function HomeScreen() {
  const { appsDeLaPage, page, curseur, gesteManette, sensPage, etat } = useNavigation();

  // Le menu attend la fin du démarrage pour se mettre en place : la cascade
  // des tuiles est la première chose qu'on voit quand le voile se lève, pas
  // quelque chose qui s'est déjà joué derrière lui.
  // La place prend la dalle : les tuiles, le bandeau et le dock s'effacent
  // au lieu de rester dessous. C'est le même interrupteur que l'allumage.
  const pret = useDemarrage() === "menu" && etat !== "place";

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

  return (
    <div className="relative h-full w-full">
      <motion.div
        variants={bordures}
        initial="repos"
        animate={pret ? "entree" : "repos"}
        className="absolute inset-x-[2.5%] top-[2.5%] z-10"
      >
        <TopBar />
      </motion.div>

      {/* En portrait la dalle est très haute : la grille se range sous le
          bandeau au lieu de flotter au milieu du vide. */}
      <div
        className="absolute inset-x-0 top-[9%] bottom-[12%] grid items-start justify-items-center pt-[4%]
          md:top-[11.5%] md:bottom-[12%] md:items-center md:pt-0"
      >
        <PageArrow sens="gauche" />

        <AnimatePresence initial={false} mode="popLayout">
          <motion.ul
            key={page}
            variants={grille}
            custom={sensPage}
            initial="repos"
            animate={pret ? "entree" : "repos"}
            exit="sortie"
            style={{ gridTemplateColumns: `repeat(${COLONNES}, minmax(0, 1fr))` }}
            className="col-start-1 row-start-1 grid w-full justify-items-center gap-x-[2.2%] gap-y-[2.6%] px-[5%]"
          >
            {appsDeLaPage.map((app, index) => (
              <motion.li
                key={app.slug}
                variants={tuile}
                className="w-full max-w-[78px] md:max-w-[min(102px,10.2vh,5.8vw)]"
              >
                <AppIcon app={app} index={index} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>

        <PageArrow sens="droite" />
      </div>

      <motion.div
        variants={bordures}
        initial="repos"
        animate={pret ? "entree" : "repos"}
        className="absolute inset-x-0 bottom-[3%] z-10 flex justify-center px-[14%]"
      >
        <Dock />
      </motion.div>

      <BoutonPlace />
      <BoutonSon />
      <Place />
    </div>
  );
}
