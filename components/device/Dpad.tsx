"use client";

import { NUMEROS, useManetteEtat } from "@/lib/manette";
import { useMots } from "@/lib/mots";
import { useNavigation, type Direction } from "@/lib/navigation";

type Branche = {
  direction: Direction;
  aire: string;
  libelle: "haut" | "bas" | "gauche" | "droite";
  coins: string;
};

const branches: Branche[] = [
  { direction: "haut", aire: "col-start-2 row-start-1", libelle: "haut", coins: "rounded-t-[36%]" },
  { direction: "gauche", aire: "col-start-1 row-start-2", libelle: "gauche", coins: "rounded-l-[36%]" },
  { direction: "droite", aire: "col-start-3 row-start-2", libelle: "droite", coins: "rounded-r-[36%]" },
  { direction: "bas", aire: "col-start-2 row-start-3", libelle: "bas", coins: "rounded-b-[36%]" },
];

/**
 * La croix directionnelle : un plus gris clair d'un seul tenant, posé en
 * relief sur la coque. Chaque branche est un vrai bouton, donc atteignable à
 * la tabulation.
 */
export function Dpad({ className = "" }: { className?: string }) {
  const { deplacer } = useNavigation();
  const mots = useMots();
  const { tenus } = useManetteEtat();

  const relief =
    "bg-[linear-gradient(170deg,#fbfbfc_0%,#eceef2_45%,#dadde4_100%)] " +
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_2px_rgba(150,156,168,0.35),0_2px_4px_rgba(120,128,142,0.4)] " +
    "transition-[filter,transform] active:brightness-95";

  return (
    <div
      className={"grid aspect-square grid-cols-3 grid-rows-3 " + className}
      role="group"
      aria-label={mots.croix}
    >
      {branches.map((branche) => (
        <button
          key={branche.direction}
          type="button"
          aria-label={mots[branche.libelle]}
          onClick={() => deplacer(branche.direction)}
          className={
            relief +
            " " +
            branche.aire +
            " " +
            branche.coins +
            (tenus.includes(NUMEROS.croix[branche.libelle]) ? " brightness-90" : "")
          }
        />
      ))}
      {/* Le moyeu, légèrement creusé. */}
      <span
        className="col-start-2 row-start-2 bg-[linear-gradient(170deg,#f2f3f6_0%,#e4e7ec_100%)] shadow-[inset_0_1px_3px_rgba(150,156,168,0.45)]"
        aria-hidden="true"
      />
    </div>
  );
}
