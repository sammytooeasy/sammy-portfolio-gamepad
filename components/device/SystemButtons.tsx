"use client";

import { useNavigation } from "@/lib/navigation";

function Pastille({
  libelle,
  texte,
  actif,
  onClick,
}: {
  libelle: string;
  texte: string;
  actif?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={libelle}
      aria-pressed={actif}
      onClick={onClick}
      className={
        "rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase transition " +
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_3px_rgba(20,26,45,0.2)] active:translate-y-px " +
        (actif
          ? "border-signal/40 bg-signal/12 text-signal"
          : "border-shell-300 bg-gradient-to-b from-white to-shell-200 text-shell-ink hover:text-slate-900")
      }
    >
      {texte}
    </button>
  );
}

/** La rangée de petits boutons sous la dalle : accueil, son, et deux témoins. */
export function SystemButtons({ className = "" }: { className?: string }) {
  const { accueil, basculerSon, sonActif, slugOuvert } = useNavigation();

  return (
    <div className={"flex items-center justify-center gap-2.5 " + className}>
      <span
        className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]"
        aria-hidden="true"
      />
      <Pastille
        libelle={slugOuvert ? "Revenir à l'écran d'accueil" : "Déjà sur l'écran d'accueil"}
        texte="Home"
        onClick={accueil}
      />
      <Pastille
        libelle={sonActif ? "Couper les sons" : "Activer les sons"}
        texte={sonActif ? "Son ON" : "Son OFF"}
        actif={sonActif}
        onClick={basculerSon}
      />
      <span
        className="h-1.5 w-1.5 rounded-full bg-shell-400/70"
        aria-hidden="true"
      />
    </div>
  );
}
