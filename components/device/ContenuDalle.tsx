import type { ReactNode } from "react";
import { ScreenRouter } from "./ScreenRouter";
import { Sleep } from "./Sleep";
import { Wallpaper } from "./Wallpaper";

/**
 * Ce qui s'affiche sur la dalle : le fond, l'écran en cours et le voile de
 * veille. Les deux manettes — celle en volume et la plate — montrent
 * exactement ceci, pour qu'il n'y ait jamais deux interfaces à maintenir.
 */
export function ContenuDalle({ children }: { children: ReactNode }) {
  return (
    <>
      <Wallpaper />
      <div className="relative z-[1] h-full">
        <ScreenRouter>{children}</ScreenRouter>
      </div>
      <Sleep />
    </>
  );
}
