"use client";

import { useNavigation, type Direction } from "@/lib/navigation";

type Branche = {
  direction: Direction;
  aire: string;
  libelle: string;
  coins: string;
  rotation: string;
};

const branches: Branche[] = [
  { direction: "haut", aire: "col-start-2 row-start-1", libelle: "Haut", coins: "rounded-t-[30%]", rotation: "rotate-0" },
  { direction: "gauche", aire: "col-start-1 row-start-2", libelle: "Gauche", coins: "rounded-l-[30%]", rotation: "-rotate-90" },
  { direction: "droite", aire: "col-start-3 row-start-2", libelle: "Droite", coins: "rounded-r-[30%]", rotation: "rotate-90" },
  { direction: "bas", aire: "col-start-2 row-start-3", libelle: "Bas", coins: "rounded-b-[30%]", rotation: "rotate-180" },
];

/**
 * La croix directionnelle : quatre branches cliquables et un moyeu inerte.
 * Chaque branche est un vrai bouton, donc atteignable à la tabulation.
 */
export function Dpad({ className = "" }: { className?: string }) {
  const { deplacer } = useNavigation();

  return (
    <div
      className={"grid aspect-square grid-cols-3 grid-rows-3 " + className}
      role="group"
      aria-label="Croix directionnelle"
    >
      {branches.map((branche) => (
        <button
          key={branche.direction}
          type="button"
          aria-label={branche.libelle}
          onClick={() => deplacer(branche.direction)}
          className={
            "relative bg-gradient-to-b from-shell-200 to-shell-400 text-shell-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_4px_rgba(20,26,45,0.28)] " +
            "transition-transform active:translate-y-px active:brightness-95 " +
            branche.aire +
            " " +
            branche.coins
          }
        >
          <svg
            viewBox="0 0 10 10"
            aria-hidden="true"
            className={"absolute inset-0 m-auto h-[34%] w-[34%] fill-shell-ink/40 " + branche.rotation}
          >
            <path d="M5 2.4 8 7.2H2Z" />
          </svg>
        </button>
      ))}
      <span
        className="col-start-2 row-start-2 bg-gradient-to-b from-shell-200 to-shell-400 shadow-[inset_0_2px_6px_rgba(20,26,45,0.3)]"
        aria-hidden="true"
      />
    </div>
  );
}
