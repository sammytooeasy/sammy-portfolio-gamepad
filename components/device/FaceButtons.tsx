"use client";

import { useNavigation } from "@/lib/navigation";

/**
 * Les quatre boutons ronds, en losange. Aucun n'est décoratif : A ouvre,
 * B revient, X coupe le son, Y change de page.
 */
export function FaceButtons({ className = "" }: { className?: string }) {
  const {
    valider,
    retour,
    accueil,
    basculerSon,
    sonActif,
    page,
    nbPages,
    allerPage,
    slugOuvert,
  } = useNavigation();

  const boutons = [
    {
      lettre: "X",
      place: "left-[33%] top-0",
      libelle: sonActif ? "X : couper le son" : "X : activer le son",
      action: basculerSon,
    },
    {
      lettre: "Y",
      place: "left-0 top-[33%]",
      libelle: "Y : page suivante de l'accueil",
      action: () => allerPage((page + 1) % Math.max(1, nbPages)),
    },
    {
      lettre: "A",
      place: "left-[66%] top-[33%]",
      libelle: slugOuvert ? "A : valider" : "A : ouvrir l'app sélectionnée",
      action: valider,
    },
    {
      lettre: "B",
      place: "left-[33%] top-[66%]",
      libelle: "B : revenir à l'accueil",
      action: slugOuvert ? retour : accueil,
    },
  ];

  return (
    <div className={className}>
      <div
        className="relative aspect-square w-full"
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
              "absolute flex h-[34%] w-[34%] items-center justify-center rounded-full " +
              "bg-[radial-gradient(circle_at_50%_32%,#ffffff_0%,#f6f7f9_52%,#e2e5ea_100%)] " +
              "text-[clamp(8px,0.95vw,12px)] leading-none font-semibold text-shell-ink " +
              "shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-2px_3px_rgba(150,156,168,0.3),0_2px_4px_rgba(120,128,142,0.42)] " +
              "transition active:translate-y-px active:brightness-95 " +
              bouton.place
            }
          >
            <span aria-hidden="true">{bouton.lettre}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
