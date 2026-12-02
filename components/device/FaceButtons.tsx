"use client";

import { useNavigation } from "@/lib/navigation";

/**
 * Les quatre boutons ronds. Aucun n'est décoratif : A ouvre, B revient,
 * X coupe le son, Y change de page.
 */
export function FaceButtons({ className = "" }: { className?: string }) {
  const { valider, retour, accueil, basculerSon, sonActif, page, nbPages, allerPage, slugOuvert } =
    useNavigation();

  const boutons = [
    {
      lettre: "X",
      aire: "col-start-2 row-start-1",
      encre: "text-sky-600",
      libelle: sonActif ? "X : couper le son" : "X : activer le son",
      action: basculerSon,
    },
    {
      lettre: "Y",
      aire: "col-start-1 row-start-2",
      encre: "text-emerald-600",
      libelle: "Y : page suivante de l'accueil",
      action: () => allerPage((page + 1) % Math.max(1, nbPages)),
    },
    {
      lettre: "A",
      aire: "col-start-3 row-start-2",
      encre: "text-rose-600",
      libelle: slugOuvert ? "A : valider" : "A : ouvrir l'app sélectionnée",
      action: valider,
    },
    {
      lettre: "B",
      aire: "col-start-2 row-start-3",
      encre: "text-amber-600",
      libelle: "B : revenir à l'accueil",
      action: slugOuvert ? retour : accueil,
    },
  ];

  return (
    <div
      className={"grid aspect-square grid-cols-3 grid-rows-3 gap-[6%] " + className}
      role="group"
      aria-label="Boutons d'action"
    >
      {boutons.map((bouton) => (
        <button
          key={bouton.lettre}
          type="button"
          aria-label={bouton.libelle}
          onClick={bouton.action}
          className={
            "flex items-center justify-center rounded-full bg-gradient-to-b from-white to-shell-300 " +
            "text-[min(1.1vw,13px)] leading-none font-bold " +
            "shadow-[inset_0_2px_2px_rgba(255,255,255,0.95),inset_0_-2px_4px_rgba(20,26,45,0.22),0_2px_5px_rgba(20,26,45,0.28)] " +
            "transition-transform active:translate-y-px active:brightness-95 " +
            bouton.aire +
            " " +
            bouton.encre
          }
        >
          <span aria-hidden="true">{bouton.lettre}</span>
        </button>
      ))}
    </div>
  );
}
