"use client";

import type { ReactNode } from "react";
import { NavigationProvider } from "@/lib/navigation";
import { BackdropTitle } from "./BackdropTitle";
import { GamePad } from "./GamePad";
import { Tv } from "./Tv";

/**
 * La pièce : le mot géant en fond, la TV, la manette. Cette coquille ne se
 * remonte jamais d'une page à l'autre, ce qui permet au zoom d'ouverture et à
 * la TV de suivre la navigation sans à-coup.
 */
export function DeviceShell({ children }: { children: ReactNode }) {
  return (
    <NavigationProvider>
      <a
        href="#dalle-tactile"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow-lg"
      >
        Aller au contenu de l&apos;écran
      </a>

      <main className="relative flex h-dvh w-full flex-col items-center justify-center gap-[2.2vh] overflow-hidden md:p-4">
        <BackdropTitle />
        <Tv />
        <GamePad>{children}</GamePad>
        <Legende />
      </main>
    </NavigationProvider>
  );
}

/** Rappel des commandes, discret, sous l'appareil. */
function Legende() {
  return (
    <p className="relative z-10 hidden text-[11px] text-slate-400 md:block">
      <span className="font-medium text-slate-500">Flèches</span> déplacer
      <span className="mx-1.5 text-slate-300">·</span>
      <span className="font-medium text-slate-500">Entrée</span> ouvrir
      <span className="mx-1.5 text-slate-300">·</span>
      <span className="font-medium text-slate-500">Échap</span> retour
      <span className="mx-1.5 text-slate-300">·</span>
      les boutons de la manette font la même chose
    </p>
  );
}
