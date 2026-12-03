"use client";

import { AnimatePresence, motion, type Variants } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo } from "react";
import { apps, nbACompleter, pageCount } from "@/content/apps";
import { Txt } from "@/components/ui/Txt";
import { profile } from "@/content/profile";
import { useRendu } from "@/lib/affichage";
import { estAllumage } from "@/lib/console";
import { demarrerUneFois, finir, useDemarrage } from "@/lib/demarrage";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";

/**
 * Avant la peinture sur le client, après le rendu sur le serveur où la version
 * synchrone n'existe pas. C'est une constante de module : l'ordre des hooks ne
 * bouge pas d'un rendu à l'autre.
 *
 * Il faut la version synchrone : quand l'onglet a déjà allumé l'appareil, le
 * voile doit disparaître avant que le navigateur ne dessine, sinon on verrait
 * une image noire au milieu d'une navigation.
 */
const useEffetAvantPeinture = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ------------------------------------------------------------------ emblème */

const traceur: Variants = {
  initial: { pathLength: 0, opacity: 0 },
  trace: (retard: number) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 0.46, delay: retard, ease: "easeInOut" },
      opacity: { duration: 0.1, delay: retard },
    },
  }),
};

/**
 * L'emblème, dessiné au trait comme une signature. C'est la silhouette de
 * l'appareil — la coque, la dalle, le stick et les boutons —, celle qui dérive
 * déjà en fond du menu : le site n'a qu'un seul vocabulaire de formes, et
 * aucune d'elles n'est empruntée.
 */
function Embleme() {
  return (
    <svg
      viewBox="0 0 40 24"
      aria-hidden="true"
      className="w-[clamp(96px,22cqw,190px)] text-[color:var(--menu-accent)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinejoin="round"
    >
      <motion.rect
        x="3"
        y="3"
        width="34"
        height="18"
        rx="6"
        variants={traceur}
        initial="initial"
        animate="trace"
        custom={0}
      />
      <motion.rect
        x="12"
        y="7.6"
        width="16"
        height="9"
        rx="1.4"
        variants={traceur}
        initial="initial"
        animate="trace"
        custom={0.3}
      />
      {[8.2, 31.8].map((cx) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy="8.4"
          r="1.9"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 520, damping: 26, delay: 0.56 }}
          style={{ originX: `${cx}px`, originY: "8.4px" }}
        />
      ))}
    </svg>
  );
}

/* --------------------------------------------------------------- inventaire */

type Lecture = { label: string; valeur: string };

/** Une ligne de l'inventaire, avec sa coche quand elle est lue. */
function LigneLecture({ lecture, rang }: { lecture: Lecture; rang: number }) {
  const retard = 0.07 + rang * 0.085;

  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22, delay: retard, ease: "easeOut" }}
      className="flex items-baseline gap-2 border-b border-white/[0.07] py-[0.45em] last:border-b-0"
    >
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.12, delay: retard + 0.14 }}
        className="text-[0.9em] text-[color:var(--menu-accent)]"
      >
        ✓
      </motion.span>
      <span className="text-white/45">{lecture.label}</span>
      <span className="ml-auto font-medium tabular-nums text-white/85">{lecture.valeur}</span>
    </motion.li>
  );
}

/* ----------------------------------------------------------------- séquence */

/**
 * Le démarrage, par-dessus la dalle. Il se joue une fois par onglet, il est
 * déjà dans le HTML pour qu'aucune image du menu ne passe avant lui, et
 * n'importe quelle touche le saute.
 *
 * Les lignes de l'inventaire sont de vraies lectures, prises à cet instant :
 * le mode de rendu, la taille de la fenêtre, l'état du son, ce que contient
 * /content. Rien n'y est écrit d'avance, et c'est tout l'intérêt — un
 * diagnostic inventé ne serait qu'un décor.
 */
export function Demarrage() {
  const etape = useDemarrage();
  const { etat } = useNavigation();
  const pathname = usePathname();
  const rendu = useRendu();
  const { sonActif } = useNavigation();
  const mots = useMots();

  useEffetAvantPeinture(() => {
    // Court seulement si le visiteur a suivi un lien direct vers une app.
    // L'adresse porte la langue en premier — /en, /fr/profil —, donc c'est le
    // deuxième segment qui dit si une app est demandée, pas la racine.
    demarrerUneFois((pathname.split("/")[2] ?? "") !== "");
  }, [pathname]);

  // N'importe quelle touche saute la séquence. En capture, pour passer devant
  // les raccourcis de la navigation : la première touche ne doit pas déplacer
  // un curseur que personne ne voit encore.
  useEffect(() => {
    if (etape === "menu") return;
    const passer = (evenement: KeyboardEvent) => {
      if (evenement.metaKey || evenement.ctrlKey || evenement.altKey) return;
      evenement.preventDefault();
      evenement.stopPropagation();
      finir();
    };
    window.addEventListener("keydown", passer, true);
    return () => window.removeEventListener("keydown", passer, true);
  }, [etape]);

  // Mesuré au moment où l'inventaire s'affiche, donc jamais sur le serveur :
  // cette étape n'existe qu'après le premier rendu client.
  const lectures = useMemo<Lecture[]>(() => {
    if (etape !== "controles") return [];
    return [
      {
        label: mots.lectureCoque,
        valeur: rendu === "volume" ? mots.coqueVolume : mots.coquePlate,
      },
      { label: mots.lectureDalle, valeur: `${window.innerWidth} × ${window.innerHeight}` },
      { label: mots.son, valeur: sonActif ? mots.sonActif : mots.sonCoupe },
      {
        label: mots.lectureApps,
        valeur: `${apps.length} ${mots.enPage} ${pageCount} ${pageCount > 1 ? mots.pages : mots.pageUne}`,
      },
      { label: mots.lectureContenu, valeur: `${nbACompleter} ${mots.champsAComrpleter}` },
    ];
  }, [etape, mots, rendu, sonActif]);

  const marqueVisible = etape === "marque" || etape === "controles" || etape === "salut";
  const rangee = etape === "controles" || etape === "salut";

  return (
    <AnimatePresence>
      {estAllumage(etat) ? (
        <motion.div
          key="demarrage"
          data-demarrage=""
          role="status"
          aria-label={mots.demarrage}
          onPointerDown={finir}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
          className="absolute inset-0 z-30 flex cursor-pointer flex-col items-center justify-center
            overflow-hidden bg-[#04070c] px-[8%] text-center select-none"
        >
          {/* L'allumage : une ligne de lumière qui s'ouvre sur toute la dalle,
              puis s'éteint en laissant l'image derrière elle. */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, scaleY: 0.012 }}
            animate={
              etape === "eteint"
                ? { opacity: 0, scaleY: 0.012 }
                : { opacity: etape === "eveil" ? 0.92 : 0, scaleY: 1 }
            }
            transition={{ duration: 0.34, ease: "easeOut" }}
            className="absolute inset-0 bg-white"
          />

          {marqueVisible ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, scale: rangee ? 0.84 : 1, y: rangee ? "-6%" : 0 }}
              transition={{ duration: 0.34, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative z-10 flex flex-col items-center gap-[0.7em]"
            >
              <Embleme />

              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                className="text-[clamp(13px,2.6cqw,26px)] leading-none font-semibold tracking-[0.1em]
                  text-white uppercase"
              >
                {profile.backdrop}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.72 }}
                className="max-w-[46ch] text-[clamp(7px,1.05cqw,11px)] leading-snug text-white/35"
              >
                <Txt value={profile.independance} />
              </motion.p>
            </motion.div>
          ) : null}

          {/* La zone basse garde sa hauteur : l'emblème ne saute pas quand
              l'inventaire laisse la place au salut. */}
          <div className="relative z-10 mt-[3%] h-[34%] w-full max-w-[min(420px,86%)]">
            {/* Pas de `mode="wait"` : le salut ne dure que quatre dixièmes de
                seconde, il ne peut pas en perdre la moitié à attendre que
                l'inventaire ait fini de disparaître. Les deux se croisent, ils
                sont au même endroit. */}
            <AnimatePresence>
              {etape === "controles" ? (
                <motion.ul
                  key="controles"
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="absolute inset-x-0 top-0 text-left font-mono text-[clamp(7px,1.15cqw,12px)]"
                >
                  {lectures.map((lecture, rang) => (
                    <LigneLecture key={lecture.label} lecture={lecture} rang={rang} />
                  ))}
                </motion.ul>
              ) : etape === "salut" ? (
                <motion.p
                  key="salut"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.26, ease: "easeOut" }}
                  className="absolute inset-x-0 top-0 text-[clamp(16px,3.2cqw,32px)] leading-none
                    font-semibold text-white"
                >
                  {mots.bonjour}
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Une commande visible, pour qui n'a pas de clavier sous la main. */}
          <AnimatePresence>
            {marqueVisible ? (
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, delay: 0.5 }}
                onClick={finir}
                className="absolute right-[3%] bottom-[4%] z-10 rounded-full border border-white/20
                  px-[0.9em] py-[0.45em] text-[clamp(7px,1.05cqw,11px)] text-white/55
                  transition-colors hover:border-white/45 hover:text-white"
              >
                {mots.passer}
              </motion.button>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
