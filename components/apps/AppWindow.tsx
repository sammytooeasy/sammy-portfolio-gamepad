"use client";

import { Sections } from "@/components/apps/Sections";
import { IconArt } from "@/components/home/IconArt";
import { Txt } from "@/components/ui/Txt";
import type { ReactNode } from "react";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useHorloge } from "@/lib/useHorloge";
import type { Langue } from "@/lib/langue";
import { useMots } from "@/lib/mots";
import { useLangue } from "@/lib/useLangue";
import { useNavigation } from "@/lib/navigation";

const formatHeure: Record<Langue, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }),
  fr: new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }),
};

/**
 * Une pastille de bouton, comme les logiciels de console en affichent en bas
 * d'écran : le bouton dessiné, puis ce qu'il fait. On n'y met que des
 * commandes qui marchent vraiment dans l'app ouverte.
 */
function Rappel({ bouton, children }: { bouton: string; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        className="flex aspect-square w-[clamp(13px,1.9cqw,18px)] items-center justify-center rounded-full
          border border-[color:var(--menu-texte-doux)] text-[clamp(7px,1cqw,10px)] leading-none font-bold
          text-[color:var(--menu-texte)]"
        aria-hidden="true"
      >
        {bouton}
      </span>
      <span className="text-[clamp(8px,1.15cqw,11px)] text-[color:var(--menu-texte-doux)]">
        {children}
      </span>
    </span>
  );
}

/**
 * Le châssis d'un logiciel de console, et non d'une page web : un bandeau à la
 * couleur de l'app avec le gros bouton de retour à gauche, le contenu au
 * milieu, une barre de rappel des boutons en bas avec l'heure.
 *
 * Il sert aussi bien à une app qu'à un texte long ouvert depuis une app :
 * `titre`, `sousTitre` et `surRetour` sont tout ce qui change entre les deux.
 */
export function Chassis({
  app,
  titre,
  sousTitre,
  surRetour,
  children,
}: {
  app: AppDef;
  titre: ReactNode;
  sousTitre: ReactNode;
  surRetour?: () => void;
  children: ReactNode;
}) {
  const { retour, accueil } = useNavigation();
  const mots = useMots();
  const langue = useLangue();
  const tint = tints[app.tint];
  const heure = useHorloge(formatHeure[langue]);

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[image:var(--menu-fond)]">
      {/* Bandeau de l'app. */}
      <header
        className="relative z-10 flex shrink-0 items-center gap-[2.5%] px-[2.5%] py-[1.4%] text-white
          shadow-[0_3px_14px_-5px_rgba(10,30,45,0.6)]"
        style={{ background: `linear-gradient(168deg, ${tint.from}, ${tint.to})` }}
      >
        <button
          type="button"
          onClick={surRetour ?? retour}
          className="flex shrink-0 items-center gap-2 rounded-full border border-white/50 bg-white/20
            py-[0.5em] pr-[1.1em] pl-[0.6em] text-[clamp(9px,1.35cqw,13px)] leading-none font-semibold
            text-white backdrop-blur-sm transition-colors hover:bg-white/35"
        >
          <span
            className="flex aspect-square w-[1.7em] items-center justify-center rounded-full border border-white/70 text-[0.85em]"
            aria-hidden="true"
          >
            B
          </span>
          {mots.retour}
        </button>

        <span
          className="flex aspect-square w-[clamp(26px,4cqw,40px)] shrink-0 items-center justify-center
            rounded-[26%] border border-white/45 bg-white/20"
          aria-hidden="true"
        >
          <IconArt name={app.icon} className="h-[58%] w-[58%]" />
        </span>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[clamp(13px,2.1cqw,20px)] leading-tight font-semibold">
            {titre}
          </h1>
          <p className="truncate text-[clamp(8px,1.2cqw,12px)] leading-tight text-white/85">
            {sousTitre}
          </p>
        </div>
      </header>

      <div id="contenu-app" className="screen-scroll relative z-10 min-h-0 flex-1 px-[4%] py-[3%]">
        {children}
      </div>

      {/* Barre de rappel des boutons. */}
      <footer
        className="relative z-10 flex shrink-0 items-center gap-[4%] border-t border-[color:var(--menu-tuile-bord)]
          bg-[color:var(--menu-barre-fond)] px-[3%] py-[1%] backdrop-blur-sm"
      >
        <Rappel bouton="B">{mots.retour}</Rappel>
        <Rappel bouton="✛">{mots.defiler}</Rappel>
        <button
          type="button"
          onClick={accueil}
          className="rounded-full text-[clamp(8px,1.15cqw,11px)] text-[color:var(--menu-texte-doux)]
            underline-offset-4 transition-colors hover:text-[color:var(--menu-accent)] hover:underline"
        >
          {mots.accueil}
        </button>
        <span className="ml-auto text-[clamp(8px,1.15cqw,11px)] tabular-nums text-[color:var(--menu-texte-doux)]">
          {heure}
        </span>
      </footer>
    </div>
  );
}

/** Une app ouverte, plein écran sur la dalle. */
export function AppWindow({ app }: { app: AppDef }) {
  return (
    <Chassis app={app} titre={<Txt value={app.name} />} sousTitre={<Txt value={app.tagline} />}>
      <Sections app={app} tint={tints[app.tint]} />
    </Chassis>
  );
}
