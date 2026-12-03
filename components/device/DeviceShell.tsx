"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { Txt } from "@/components/ui/Txt";
import { profile } from "@/content/profile";
import { useMots } from "@/lib/mots";
import { NavigationProvider } from "@/lib/navigation";
import { BackdropTitle } from "./BackdropTitle";
import { GamePad } from "./GamePad";

/**
 * La pièce : le mot géant en fond et la manette, rien d'autre. Cette coquille
 * ne se remonte jamais d'une page à l'autre, ce qui permet à l'ouverture
 * d'une app de s'animer depuis son icône.
 *
 * `reducedMotion="user"` coupe les déplacements et les changements d'échelle
 * dès que le système demande moins d'animations. C'est fait dans le moteur,
 * pas dans le balisage : les composants rendent la même chose des deux côtés,
 * et le rendu serveur reste identique au rendu client.
 */
export function DeviceShell({ children }: { children: ReactNode }) {
  const mots = useMots();

  return (
    <NavigationProvider>
      <a
        href="#dalle-tactile"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        {mots.allerAuContenu}
      </a>

      <MotionConfig reducedMotion="user">
        <main className="relative flex h-dvh w-full flex-col items-center justify-center gap-[2.2vh] overflow-hidden md:p-4">
          <BackdropTitle />
          <GamePad>{children}</GamePad>
          <Legende />
        </main>
      </MotionConfig>
    </NavigationProvider>
  );
}

/** Rappel des commandes, discret, sous l'appareil. */
function Legende() {
  const mots = useMots();

  return (
    <p className="relative z-10 hidden text-[11px] text-slate-400 md:block">
      <span className="font-medium text-slate-500">{mots.fleches}</span> {mots.deplacer}
      <span className="mx-1.5 text-slate-300">·</span>
      <span className="font-medium text-slate-500">{mots.entree}</span> {mots.ouvrirMin}
      <span className="mx-1.5 text-slate-300">·</span>
      <span className="font-medium text-slate-500">{mots.echap}</span> {mots.retourMin}
      <span className="mx-1.5 text-slate-300">·</span>
      {mots.memesBoutons}
      <span className="mx-1.5 text-slate-300" aria-hidden="true">
        ·
      </span>
      <span className="text-slate-400">
        <Txt value={profile.independance} />
      </span>
    </p>
  );
}
