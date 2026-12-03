"use client";

import { Sections } from "@/components/apps/Sections";
import { IconArt } from "@/components/home/IconArt";
import { Txt } from "@/components/ui/Txt";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useNavigation } from "@/lib/navigation";

/**
 * Une app ouverte, plein écran sur la dalle. L'en-tête reprend la couleur de
 * l'app, comme les bandeaux du menu de la console.
 */
export function AppWindow({ app }: { app: AppDef }) {
  const { retour } = useNavigation();
  const tint = tints[app.tint];

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[image:var(--menu-fond)]">
      {/* Bandeau coloré de l'app. */}
      <header
        className="relative z-10 flex shrink-0 items-center gap-2.5 px-[3%] py-[1.6%] text-white shadow-[0_2px_10px_-4px_rgba(30,60,80,0.5)]"
        style={{ background: `linear-gradient(170deg, ${tint.from}, ${tint.to})` }}
      >
        <button
          type="button"
          onClick={retour}
          className="flex items-center gap-1 rounded-full border border-white/45 bg-white/20 py-1 pr-2.5 pl-1.5 text-[clamp(9px,1.4cqw,12px)] leading-none font-medium text-white transition hover:bg-white/35"
        >
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            className="h-3 w-3 fill-none stroke-current stroke-[2.4]"
          >
            <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Accueil
        </button>

        <span
          className="flex aspect-square w-[clamp(22px,3.4cqw,32px)] shrink-0 items-center justify-center rounded-[26%] border border-white/50 bg-white/20"
          aria-hidden="true"
        >
          <IconArt name={app.icon} className="h-[58%] w-[58%]" />
        </span>

        <div className="min-w-0">
          <h1 className="truncate text-[clamp(12px,1.9cqw,17px)] leading-tight font-semibold">
            {app.name}
          </h1>
          <p className="truncate text-[clamp(8px,1.2cqw,11px)] leading-tight text-white/80">
            <Txt value={app.tagline} />
          </p>
        </div>
      </header>

      <div
        id="contenu-app"
        className="screen-scroll relative z-10 min-h-0 flex-1 px-[4%] py-[3%]"
      >
        <Sections sections={app.sections} tint={tint} />
        <p className="mt-7 pb-1 text-center text-[clamp(8px,1.1cqw,11px)] text-[color:var(--menu-texte-doux)] opacity-70">
          B, Select ou Échap pour revenir à l&apos;accueil
        </p>
      </div>
    </div>
  );
}
