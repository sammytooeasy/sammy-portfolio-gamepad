"use client";

import type { ReactNode } from "react";
import { profile } from "@/content/profile";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import { usePiste } from "@/lib/piste";
import { Dpad } from "./Dpad";
import { FaceButtons } from "./FaceButtons";
import { ContenuDalle } from "./ContenuDalle";
import { StartSelect } from "./StartSelect";
import { Stick } from "./Stick";
import { SystemRow } from "./SystemRow";

/**
 * La manette en deux dimensions. C'est elle en portrait, et c'est elle
 * quand le navigateur n'a pas de WebGL. Sur grand écran, chaque pièce est posée en pourcentage
 * dans une coque au ratio 1,9 : la disposition reste identique quelle que
 * soit la taille de la fenêtre. En portrait, la coque devient une simple
 * colonne, la dalle prend toute la place et les commandes se rangent dans une
 * barre discrète. C'est la même dalle dans les deux cas : rien n'est dupliqué.
 */
export function GamePadPlat({ children }: { children: ReactNode }) {
  const piste = usePiste();
  const mots = useMots();
  const { etat } = useNavigation();

  return (
    <div className="relative z-10 h-full w-full md:h-auto md:w-[min(94vw,1320px,168vh)]">
      <div
        className="gloss relative flex h-full flex-col overflow-hidden
          bg-[linear-gradient(168deg,#ffffff_0%,#fdfdfe_38%,#f1f3f6_68%,#e3e6ec_100%)]
          md:block md:h-auto md:aspect-[1.9] md:overflow-visible md:rounded-[7%/13%]
          md:shadow-[0_46px_80px_-34px_rgba(28,38,60,0.45),0_2px_0_rgba(255,255,255,0.95),inset_0_-4px_10px_rgba(28,38,60,0.08),inset_0_2px_3px_rgba(255,255,255,1)]"
      >
        {/* ---------------------------------------------- pièces du dessus */}

        {/* Barre de la caméra. */}
        <span
          className="absolute top-[4.2%] left-1/2 hidden h-[6.2%] w-[27%] -translate-x-1/2 items-center justify-center rounded-full
            bg-[linear-gradient(180deg,#8d939d_0%,#5f6672_42%,#3f4650_100%)]
            shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_1px_2px_rgba(28,38,60,0.3)] md:flex"
          aria-hidden="true"
        >
          <span className="flex aspect-square h-[62%] items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#6a7280_0%,#20252d_70%)]">
            <span className="h-[40%] w-[40%] rounded-full bg-[radial-gradient(circle_at_38%_32%,#9fb6d6_0%,#1b2733_75%)]" />
          </span>
        </span>

        {/* Sticks. */}
        <Stick
          className="absolute top-[12.5%] left-[4.6%] hidden w-[9.2%] md:block"
          label={mots.stickGauche}
        />
        <Stick
          className="absolute top-[12.5%] right-[4.6%] hidden w-[9.2%] md:block"
          label={mots.stickDroit}
        />

        {/* Croix et boutons. */}
        <Dpad className="absolute top-[37%] left-[6.6%] hidden w-[9.4%] md:grid" />
        <FaceButtons className="absolute top-[33%] right-[4.4%] hidden w-[12%] md:block" />
        <StartSelect className="absolute top-[59%] right-[12.2%] hidden md:flex" />

        {/* Pastille sans contact, purement décorative. */}
        <span
          className="absolute top-[63%] left-[9.6%] hidden h-[5.6%] w-[4.4%] rounded-[22%] border-2 border-shell-300 md:block"
          aria-hidden="true"
        >
          <span className="absolute inset-[26%] rounded-[30%] border-2 border-shell-300" />
        </span>

        {/* Grilles de haut-parleur. */}
        <span
          className="absolute bottom-[8%] left-[13.5%] hidden h-[1.6%] w-[2.6%] rounded-full bg-[#5f6672] md:block"
          aria-hidden="true"
        />
        <span
          className="absolute right-[13.5%] bottom-[8%] hidden h-[1.6%] w-[2.6%] rounded-full bg-[#5f6672] md:block"
          aria-hidden="true"
        />

        {/* Le nom gravé sur la coque, à la place d'une marque. */}
        <span
          className="absolute bottom-[6.2%] left-[20.5%] hidden text-[clamp(13px,1.5vw,19px)] leading-none font-extrabold tracking-[-0.03em] text-shell-400 md:block"
          aria-hidden="true"
        >
          {profile.deviceName}
        </span>

        <SystemRow className="absolute bottom-[3.4%] left-1/2 hidden w-[52%] -translate-x-1/2 md:flex" />

        {/* -------------------------------------------------------- dalle */}
        <div
          className="relative flex min-h-0 flex-1 flex-col
            md:absolute md:top-[17.2%] md:left-[20.4%] md:block md:w-[59.2%] md:flex-none
            md:rounded-[2.2%] md:bg-[linear-gradient(170deg,#f4f5f8_0%,#d9dce3_100%)] md:p-[0.7%]
            md:shadow-[0_3px_8px_rgba(28,38,60,0.22)]"
        >
          <div className="relative flex min-h-0 flex-1 flex-col bg-bezel md:block md:aspect-[16/9] md:flex-none md:rounded-[1.6%]">
            <div
              id="dalle-tactile"
              data-piste={piste}
              data-etat={etat}
              className="glass @container relative min-h-0 flex-1 overflow-hidden bg-screen md:absolute md:inset-[1.1%] md:flex-none md:rounded-[1%]"
            >
              <ContenuDalle>{children}</ContenuDalle>
            </div>
          </div>
        </div>

        {/* ------------------------------------------- barre du portrait */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-shell-300/70 bg-shell-100/95 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
          <Dpad className="w-14" />
          <SystemRow className="scale-90" />
          <FaceButtons className="w-14" />
        </div>
      </div>
    </div>
  );
}
