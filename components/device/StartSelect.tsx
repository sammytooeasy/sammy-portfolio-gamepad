"use client";

import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";

/**
 * Les deux petits boutons sous les boutons d'action. Plus ouvre l'app
 * sélectionnée, Moins revient à l'accueil : de quoi tout parcourir sans
 * jamais toucher l'écran.
 */
export function StartSelect({ className = "" }: { className?: string }) {
  const { valider, retour, accueil, slugOuvert } = useNavigation();

  const mots = useMots();

  const rond =
    "flex items-center justify-center rounded-full " +
    "bg-[radial-gradient(circle_at_50%_32%,#ffffff_0%,#f6f7f9_52%,#e2e5ea_100%)] " +
    "shadow-[inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(150,156,168,0.3),0_2px_3px_rgba(120,128,142,0.4)] " +
    "transition active:translate-y-px active:brightness-95";

  const trait = "stroke-shell-ink";

  return (
    <div className={"flex flex-col items-center gap-[18%] " + className}>
      <span className="flex flex-col items-center">
        <button
          type="button"
          aria-label={mots.startOuvrir}
          onClick={valider}
          className={rond + " h-[clamp(18px,1.75vw,23px)] w-[clamp(18px,1.75vw,23px)]"}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className={"h-[56%] w-[56%] fill-none " + trait} strokeWidth="2.2" strokeLinecap="round">
            <path d="M8 3.4v9.2M3.4 8h9.2" />
          </svg>
        </button>
        <span className="mt-[0.3em] text-[clamp(6px,0.58vw,7.5px)] leading-none tracking-[0.1em] text-shell-500 uppercase">
          Start
        </span>
      </span>

      <span className="flex flex-col items-center">
        <button
          type="button"
          aria-label={mots.selectAccueil}
          onClick={slugOuvert ? retour : accueil}
          className={rond + " h-[clamp(18px,1.75vw,23px)] w-[clamp(18px,1.75vw,23px)]"}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className={"h-[56%] w-[56%] fill-none " + trait} strokeWidth="2.2" strokeLinecap="round">
            <path d="M3.4 8h9.2" />
          </svg>
        </button>
        <span className="mt-[0.3em] text-[clamp(6px,0.58vw,7.5px)] leading-none tracking-[0.1em] text-shell-500 uppercase">
          Select
        </span>
      </span>
    </div>
  );
}
