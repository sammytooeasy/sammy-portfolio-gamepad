"use client";

import { NUMEROS, useManetteEtat } from "@/lib/manette";
import { useMots } from "@/lib/mots";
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
  const mots = useMots();
  const { tenus } = useManetteEtat();

  const boutons = [
    {
      lettre: "X",
      numero: NUMEROS.X,
      place: "left-[33%] top-0",
      libelle: sonActif ? mots.xCouperSon : mots.xActiverSon,
      action: basculerSon,
    },
    {
      lettre: "Y",
      numero: NUMEROS.Y,
      place: "left-0 top-[33%]",
      libelle: mots.yPageSuivante,
      action: () => allerPage((page + 1) % Math.max(1, nbPages)),
    },
    {
      lettre: "A",
      numero: NUMEROS.A,
      place: "left-[66%] top-[33%]",
      libelle: slugOuvert ? mots.aValider : mots.aOuvrirApp,
      action: valider,
    },
    {
      lettre: "B",
      numero: NUMEROS.B,
      place: "left-[33%] top-[66%]",
      libelle: mots.bAccueil,
      action: slugOuvert ? retour : accueil,
    },
  ];

  return (
    <div className={className}>
      <div
        className="relative aspect-square w-full"
        role="group"
        aria-label={mots.boutonsAction}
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
              // Le bouton de la coque s'enfonce avec le vrai : c'est le
              // meme appareil des deux cotes.
              (tenus.includes(bouton.numero) ? "translate-y-px brightness-90 " : "") +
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
