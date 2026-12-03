"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Txt } from "@/components/ui/Txt";
import { apps, remplissage } from "@/content/apps";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import { IconArt } from "./IconArt";

/**
 * L'angle d'or : quinze jetons posés à cet écart ne se superposent jamais et
 * ne forment pas de rangées visibles. C'est le même procédé que les graines
 * d'un tournesol, et il évite d'écrire quinze positions à la main.
 */
const ANGLE_OR = 137.507;

/**
 * L'anneau remplit la dalle au lieu d'y tracer un cercle perdu au milieu :
 * on étire dans le sens le plus long. En paysage c'est X, en portrait c'est
 * Y. Le produit RAYON_MAX × ETIREMENT reste sous 42 pour que les jetons du
 * bord ne sortent jamais.
 */
const ETIREMENT = 1.6;
const RAYON_MIN = 8;
const RAYON_MAX = 26;

/** Mesure la dalle pour savoir dans quel sens étirer. */
function useSens(boite: RefObject<HTMLDivElement | null>): { x: number; y: number } {
  const [paysage, setPaysage] = useState(true);

  useEffect(() => {
    const element = boite.current;
    if (!element) return;
    const observateur = new ResizeObserver(([entree]) => {
      const { width, height } = entree.contentRect;
      setPaysage(width >= height);
    });
    observateur.observe(element);
    return () => observateur.disconnect();
  }, [boite]);

  return paysage ? { x: ETIREMENT, y: 1 } : { x: 1, y: ETIREMENT };
}

type Jeton = {
  app: AppDef;
  x: number;
  y: number;
  taille: number;
  part: number;
  ecrits: number;
  aEcrire: number;
  derive: number;
  retard: number;
};

/**
 * La place : une carte de ce qui est écrit.
 *
 * Une console affichait là une foule de personnages portant ce que les
 * joueurs disaient de chaque jeu. Ici il n'y a ni joueurs ni foule, et
 * inventer l'une ou l'autre serait fabriquer une activité qui n'existe pas.
 * La place est donc peuplée par le contenu lui-même : un jeton par app, et
 * **sa distance au centre est la part de l'app qui est réellement écrite**.
 * Les apps nourries viennent devant, celles qui n'ont encore que des
 * « à compléter » dérivent au bord, plus pâles et plus petites.
 *
 * C'est la seule vue du site qui montre son propre état d'avancement d'un
 * coup d'œil, et elle ne peut pas mentir : elle compte les champs de
 * /content, elle ne les décrit pas.
 */
export function Place() {
  const { etat, basculerPlace, ouvrir, pointer } = useNavigation();
  const mots = useMots();
  const [survole, setSurvole] = useState<string | null>(null);
  const boite = useRef<HTMLDivElement>(null);
  const sens = useSens(boite);

  const jetons = useMemo<Jeton[]>(
    () =>
      apps.map((app, index) => {
        const { part, ecrits, aEcrire } = remplissage(app);
        const angle = (index * ANGLE_OR * Math.PI) / 180;
        // Plein au centre, vide au bord : le rayon est l'inverse de la part.
        const rayon = RAYON_MIN + (1 - part) * (RAYON_MAX - RAYON_MIN);

        return {
          app,
          x: 50 + Math.cos(angle) * rayon * sens.x,
          y: 50 + Math.sin(angle) * rayon * sens.y,
          taille: 5.2 + part * 4.6,
          part,
          ecrits,
          aEcrire,
          derive: index % 2 === 0 ? 1 : -1,
          retard: (index % 7) * 0.9,
        };
      }),
    [sens.x, sens.y],
  );

  const actif = jetons.find((jeton) => jeton.app.slug === survole) ?? null;

  return (
    <AnimatePresence>
      {etat === "place" ? (
        <motion.div
          key="place"
          ref={boite}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute inset-0 z-[12] overflow-hidden"
        >
          {/* Les cercles de la place, du plein au vide. */}
          <span aria-hidden="true" className="absolute inset-0">
            {[RAYON_MIN, (RAYON_MIN + RAYON_MAX) / 2, RAYON_MAX].map((rayon) => (
              <span
                key={rayon}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%]
                  border border-[color:var(--menu-tuile-bord)] opacity-30"
                style={{
                  width: `${rayon * 2 * sens.x}%`,
                  height: `${rayon * 2 * sens.y}%`,
                }}
              />
            ))}
          </span>

          <p className="absolute inset-x-[4%] top-[3.5%] z-10 text-center text-[clamp(7px,1.05cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
            {mots.placeLegende}
          </p>

          <ul className="absolute inset-0">
            {jetons.map((jeton) => {
              const tint = tints[jeton.app.tint];
              const vide = jeton.ecrits === 0;
              const enAvant = survole === jeton.app.slug;

              return (
                <li
                  key={jeton.app.slug}
                  className="absolute"
                  style={{
                    left: `${jeton.x}%`,
                    top: `${jeton.y}%`,
                    transform: "translate(-50%, -50%)",
                    zIndex: enAvant ? 20 : Math.round(jeton.part * 10),
                  }}
                >
                  <span
                    className="derive-place block"
                    style={{
                      animationDelay: `-${jeton.retard}s`,
                      animationDirection: jeton.derive > 0 ? "normal" : "reverse",
                    }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setSurvole(jeton.app.slug)}
                      onMouseLeave={() => setSurvole(null)}
                      onFocus={() => setSurvole(jeton.app.slug)}
                      onBlur={() => setSurvole(null)}
                      onClick={() => {
                        pointer({ zone: "grille", index: apps.indexOf(jeton.app) });
                        ouvrir(jeton.app.slug);
                      }}
                      className="flex aspect-square items-center justify-center rounded-[28%]
                        outline-offset-4 transition-transform duration-200 hover:scale-110"
                      style={{
                        width: `${jeton.taille}cqw`,
                        minWidth: 22,
                        background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`,
                        color: tint.ink,
                        opacity: vide ? 0.4 : 0.6 + jeton.part * 0.4,
                        boxShadow: enAvant
                          ? `0 0 0 2px var(--menu-sel-bord), 0 8px 18px -8px rgba(5,15,25,0.9)`
                          : "0 4px 10px -6px rgba(5,15,25,0.8)",
                      }}
                    >
                      <IconArt name={jeton.app.icon} className="h-[54%] w-[54%]" />
                      <span className="sr-only">
                        <Txt value={jeton.app.name} />
                      </span>
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>

          {/* La bulle de celui qu'on regarde. Une seule à la fois : quinze
              bulles ouvertes sur une dalle de cette taille ne se lisent pas. */}
          <div className="pointer-events-none absolute inset-x-[4%] bottom-[4%] z-30 flex justify-center">
            <AnimatePresence mode="wait">
              {actif ? (
                <motion.p
                  key={actif.app.slug}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="max-w-[min(420px,80%)] rounded-xl border border-[color:var(--menu-bulle-bord)]
                    bg-[color:var(--menu-bulle-fond)] px-3 py-2 text-center text-[clamp(8px,1.2cqw,12px)]
                    leading-snug text-[color:var(--menu-bulle-texte)] shadow-[0_8px_18px_-10px_rgba(5,20,35,0.9)]"
                >
                  <span className="font-semibold">
                    <Txt value={actif.app.tv.headline} />
                  </span>
                  <span className="mx-1.5 opacity-40" aria-hidden="true">
                    ·
                  </span>
                  <Txt value={actif.app.tv.blurb} />
                  <span className="mt-1 block text-[0.85em] opacity-70">
                    {actif.ecrits} {mots.placeEcrits} · {actif.aEcrire} {mots.placeAEcrire}
                  </span>
                </motion.p>
              ) : null}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={basculerPlace}
            className="absolute top-[3%] right-[3%] z-30 rounded-full border border-[color:var(--menu-tuile-bord)]
              bg-[color:var(--menu-tuile-fond)] px-3 py-1 text-[clamp(8px,1.1cqw,11px)] leading-none
              font-semibold text-[color:var(--menu-texte)] backdrop-blur-[var(--menu-tuile-flou)]
              transition-colors hover:border-[color:var(--menu-accent)]"
          >
            {mots.retour}
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
