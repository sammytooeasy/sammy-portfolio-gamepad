"use client";

import type { ReactNode } from "react";
import { useAmbiance } from "@/lib/ambiance";
import { useNavigation } from "@/lib/navigation";
import { Demarrage } from "./Demarrage";
import { Lancement } from "./Lancement";
import { MenuHome } from "./MenuHome";
import { ScreenRouter } from "./ScreenRouter";
import { Sleep } from "./Sleep";
import { Wallpaper } from "./Wallpaper";

/**
 * Ce qui s'affiche sur la dalle : le fond, l'écran en cours, le voile de veille
 * et, par-dessus tout le reste, le démarrage. Les deux manettes — celle en
 * volume et la plate — montrent exactement ceci, pour qu'il n'y ait jamais
 * deux interfaces à maintenir.
 *
 * C'est aussi ici que l'ambiance apprend où en est l'appareil : elle suit
 * l'état de la console au lieu de tourner dans son coin.
 */
export function ContenuDalle({ children }: { children: ReactNode }) {
  const { etat } = useNavigation();
  useAmbiance(etat);

  return (
    <>
      <Wallpaper />
      <div className="relative z-[1] h-full">
        <ScreenRouter>{children}</ScreenRouter>
      </div>
      <Lancement />
      <MenuHome />
      <Sleep />
      <Demarrage />
    </>
  );
}
