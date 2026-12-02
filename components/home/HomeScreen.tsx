"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { doux } from "@/lib/motion";
import { useNavigation } from "@/lib/navigation";
import { AppIcon } from "./AppIcon";
import { Dock } from "./Dock";
import { StatusBar } from "./StatusBar";
import { WeatherWidget } from "./WeatherWidget";

/** L'écran d'accueil, affiché sur la dalle tactile quand aucune app n'est ouverte. */
export function HomeScreen() {
  const { appsDeLaPage, page, nbPages, allerPage, curseur, gesteManette } = useNavigation();
  const reduit = useReducedMotion();
  const sens = useRef(1);
  const pagePrecedente = useRef(page);

  if (page !== pagePrecedente.current) {
    sens.current = page > pagePrecedente.current ? 1 : -1;
    pagePrecedente.current = page;
  }

  // Le focus suit la croix et le stick : l'anneau de focus montre toujours la
  // sélection. On ne touche pas au focus quand c'est la souris qui bouge.
  useEffect(() => {
    if (gesteManette === 0) return;
    const selecteur =
      curseur.zone === "grille"
        ? `[data-tuile="${appsDeLaPage[curseur.index]?.slug ?? ""}"]`
        : `[data-dock="${curseur.index}"]`;
    const cible = document.querySelector<HTMLElement>(selecteur);
    cible?.focus({ preventScroll: true });
  }, [gesteManette, curseur, appsDeLaPage]);

  const decalage = reduit ? 0 : 36;

  return (
    <div className="flex h-full flex-col gap-[1.2vh] overflow-hidden px-3 py-2 md:px-[2.4%] md:py-[1.5%]">
      <StatusBar />

      <div className="flex min-h-0 flex-1 flex-col gap-3 md:flex-row md:gap-[2.5%]">
        <WeatherWidget className="h-[88px] shrink-0 md:h-auto md:w-[34%] md:max-w-[190px] md:min-w-[128px]" />

        <div className="flex min-h-0 flex-1 flex-col">
          <div className="screen-scroll relative min-h-0 flex-1 overflow-x-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.ul
                key={page}
                initial={{ opacity: 0, x: decalage * sens.current }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -decalage * sens.current }}
                transition={doux}
                drag={nbPages > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) allerPage(page + 1);
                  if (info.offset.x > 60) allerPage(page - 1);
                }}
                className="grid grid-cols-4 content-start justify-items-center gap-x-2 gap-y-3 md:gap-x-[4%] md:gap-y-[1.4vh]"
              >
                {appsDeLaPage.map((app, index) => (
                  <li key={app.slug} className="w-full max-w-[86px] md:max-w-[min(74px,8vh)]">
                    <AppIcon app={app} index={index} />
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>

          {nbPages > 1 ? (
            <div className="flex items-center justify-center gap-1.5 pt-[1vh]">
              {Array.from({ length: nbPages }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => allerPage(index)}
                  aria-label={`Page ${index + 1} sur ${nbPages}`}
                  aria-current={index === page ? "page" : undefined}
                  className={
                    "h-1.5 rounded-full transition-all " +
                    (index === page ? "w-5 bg-white/90" : "w-1.5 bg-white/35 hover:bg-white/60")
                  }
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <Dock />
    </div>
  );
}
