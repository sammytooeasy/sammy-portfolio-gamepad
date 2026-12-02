"use client";

import type { ReactNode } from "react";
import { Dpad } from "./Dpad";
import { ScreenRouter } from "./ScreenRouter";
import { FaceButtons } from "./FaceButtons";
import { Stick } from "./Stick";
import { SystemButtons } from "./SystemButtons";
import { Wallpaper } from "./Wallpaper";

/**
 * La manette-tablette. Un seul exemplaire de la dalle dans le DOM : en
 * portrait, c'est la même dalle qui prend tout l'écran et les commandes qui
 * se rangent dans une barre discrète.
 *
 * La largeur de la coque est bornée par la hauteur disponible (115vh ramené au
 * ratio 1,9) pour que l'appareil entier tienne à l'écran sans défilement.
 */
export function GamePad({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-10 h-full w-full md:h-auto md:w-[min(94vw,1180px,108vh)]">
      <div
        className="gloss relative flex h-full flex-col bg-[linear-gradient(172deg,#ffffff_0%,#f2f4f9_42%,#dfe3ee_100%)]
          md:h-auto md:aspect-[1.9] md:rounded-[38px] md:border md:border-white/80 md:p-[2.1%]
          md:shadow-[0_40px_70px_-30px_rgba(18,24,45,0.5),0_2px_0_rgba(255,255,255,0.9),inset_0_-3px_8px_rgba(18,24,45,0.12)]"
      >
        <div className="relative z-10 flex min-h-0 flex-1 items-center gap-[1.8%] md:flex-none">
          {/* Commandes de gauche : stick puis croix. */}
          <div className="hidden w-[13.5%] flex-col items-center gap-[14%] md:flex">
            <Stick className="w-[72%]" label="Stick gauche : déplacer la sélection" />
            <Dpad className="w-[86%]" />
          </div>

          <div className="flex h-full min-w-0 flex-1 flex-col md:h-auto md:gap-[3.2%]">
            <div
              className="relative min-h-0 flex-1 bg-bezel md:flex-none md:aspect-[16/9] md:rounded-[16px]
                md:shadow-[0_18px_32px_-18px_rgba(10,14,30,0.8),inset_0_0_0_1px_rgba(255,255,255,0.08)]"
            >
              <div
                id="dalle-tactile"
                className="vignette glass absolute inset-0 @container overflow-hidden bg-screen md:inset-[7px] md:rounded-[9px]"
              >
                <Wallpaper />
                <div className="relative z-[1] h-full">
                  <ScreenRouter>{children}</ScreenRouter>
                </div>
              </div>
            </div>

            <SystemButtons className="hidden md:flex" />
          </div>

          {/* Commandes de droite : boutons puis stick. */}
          <div className="hidden w-[13.5%] flex-col items-center gap-[14%] md:flex">
            <FaceButtons className="w-[90%]" />
            <Stick className="w-[72%]" label="Stick droit : déplacer la sélection" />
          </div>
        </div>

        {/* Barre discrète du portrait. */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-shell-300/70 bg-shell-100/90 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
          <Dpad className="w-14 opacity-80" />
          <SystemButtons className="scale-90" />
          <FaceButtons className="w-14 opacity-80" />
        </div>
      </div>
    </div>
  );
}
