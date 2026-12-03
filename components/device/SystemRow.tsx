"use client";

import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";

/** Les petites légendes sérigraphiées sous les boutons du bas. */
function Legende({ children }: { children: string }) {
  return (
    <span className="mt-[0.35em] text-[clamp(6.5px,0.62vw,8px)] leading-none font-medium tracking-[0.1em] text-shell-500 uppercase">
      {children}
    </span>
  );
}

function Colonne({
  legende,
  children,
}: {
  legende: string;
  children: React.ReactNode;
}) {
  return (
    <span className="flex flex-col items-center">
      {children}
      <Legende>{legende}</Legende>
    </span>
  );
}

/**
 * La rangée du bas de la coque : micro, accueil, témoin de charge, son et
 * veille. Les deux témoins sont des pastilles sérigraphiées, les trois autres
 * sont de vrais boutons.
 */
export function SystemRow({ className = "" }: { className?: string }) {
  const { menuHome, basculerMenuHome, basculerSon, sonActif, enVeille, basculerVeille } =
    useNavigation();
  const mots = useMots();

  return (
    <div className={"flex items-end justify-center gap-[clamp(10px,2.2vw,26px)] " + className}>
      <Colonne legende={mots.legendeMic}>
        <span
          className="h-[clamp(5px,0.5vw,6px)] w-[clamp(5px,0.5vw,6px)] rounded-full bg-shell-400 shadow-[inset_0_1px_1px_rgba(90,96,108,0.6)]"
          aria-hidden="true"
        />
      </Colonne>

      <Colonne legende={mots.legendeHome}>
        <button
          type="button"
          aria-label={menuHome ? mots.fermerMenuHome : mots.ouvrirMenuHome}
          aria-expanded={menuHome}
          onClick={basculerMenuHome}
          className="flex h-[clamp(26px,2.6vw,34px)] w-[clamp(26px,2.6vw,34px)] items-center justify-center rounded-full
            bg-[radial-gradient(circle_at_50%_30%,#8fd8f5_0%,#2ba7e0_55%,#1b7fb8_100%)]
            shadow-[0_0_0_clamp(2px,0.22vw,3px)_rgba(255,255,255,0.9),0_2px_5px_rgba(80,120,150,0.5),inset_0_1px_1px_rgba(255,255,255,0.8)]
            transition active:translate-y-px active:brightness-95"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[52%] w-[52%] fill-white">
            <path d="M12 3.6 3.6 11h2.2v9.2h4.4v-5.6h3.6v5.6h4.4V11h2.2L12 3.6Z" />
          </svg>
        </button>
      </Colonne>

      <Colonne legende={mots.legendeBatterie}>
        <span
          className={
            "h-[clamp(5px,0.5vw,6px)] w-[clamp(5px,0.5vw,6px)] rounded-full transition-colors " +
            (enVeille
              ? "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]"
              : "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.85)]")
          }
          aria-hidden="true"
        />
      </Colonne>

      <Colonne legende={mots.son}>
        <button
          type="button"
          aria-label={sonActif ? mots.couperSon : mots.activerSon}
          aria-pressed={sonActif}
          onClick={basculerSon}
          className={
            "flex h-[clamp(20px,2vw,26px)] w-[clamp(26px,2.6vw,34px)] items-center justify-center rounded-[22%] border transition active:translate-y-px " +
            (sonActif
              ? "border-cyan/50 bg-[linear-gradient(170deg,#e4f8ff,#bfeaf8)] text-cyan-deep"
              : "border-shell-300 bg-[linear-gradient(170deg,#ffffff,#eceef2)] text-shell-500")
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[62%] w-[62%] fill-current">
            <path d="M4 9.5h3.4L12 5.6v12.8L7.4 14.5H4z" />
            {sonActif ? (
              <path
                d="M15.4 8.6a4.6 4.6 0 0 1 0 6.8M17.8 6.2a8 8 0 0 1 0 11.6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="m16 9.4 5 5.2m0-5.2-5 5.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </Colonne>

      <Colonne legende={mots.veille}>
        <button
          type="button"
          aria-label={enVeille ? mots.reveiller : mots.mettreEnVeille}
          aria-pressed={enVeille}
          onClick={basculerVeille}
          className="flex h-[clamp(23px,2.3vw,30px)] w-[clamp(23px,2.3vw,30px)] items-center justify-center rounded-full
            border border-shell-300 bg-[linear-gradient(170deg,#ffffff,#eceef2)] text-rose-500
            shadow-[inset_0_1px_1px_rgba(255,255,255,1),0_1px_3px_rgba(120,128,142,0.35)]
            transition active:translate-y-px active:brightness-95"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="h-[56%] w-[56%] fill-none stroke-current"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            <path d="M12 3.6v7.2" />
            <path d="M7.1 6.6a7.2 7.2 0 1 0 9.8 0" />
          </svg>
        </button>
      </Colonne>
    </div>
  );
}
