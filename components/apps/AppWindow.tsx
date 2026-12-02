"use client";

import { IconArt } from "@/components/home/IconArt";
import { Sections } from "@/components/apps/Sections";
import { Txt } from "@/components/ui/Txt";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useNavigation } from "@/lib/navigation";

/**
 * Une app ouverte, plein écran sur la dalle. Elle s'ouvre en grandissant
 * depuis sa propre icône quand on arrive de l'accueil, et en fondu quand on
 * arrive directement par l'URL.
 */
export function AppWindow({ app }: { app: AppDef }) {
  const { retour } = useNavigation();
  const tint = tints[app.tint];

  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-screen">
      {/* Teinte de l'app, en nappe derrière l'en-tête. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        aria-hidden="true"
        style={{ background: `linear-gradient(180deg, ${tint.from}2e 0%, transparent 100%)` }}
      />

      <header className="relative z-10 flex shrink-0 items-center gap-3 border-b border-white/10 px-4 py-2.5 @[560px]:px-6">
        <button
          type="button"
          onClick={retour}
          className="flex items-center gap-1 rounded-full border border-white/15 bg-white/10 py-1 pr-3 pl-2 text-xs text-white/85 transition hover:bg-white/20"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="h-3.5 w-3.5 fill-none stroke-current stroke-2">
            <path d="M10 3 5 8l5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Accueil
        </button>

        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[26%]"
          style={{ background: `linear-gradient(155deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
          aria-hidden="true"
        >
          <IconArt name={app.icon} className="h-[60%] w-[60%]" />
        </span>

        <div className="min-w-0">
          <h1 className="truncate text-sm leading-tight font-semibold text-white">{app.name}</h1>
          <p className="truncate text-[11px] leading-tight text-white/50">
            <Txt value={app.tagline} />
          </p>
        </div>
      </header>

      <div
        id="contenu-app"
        className="screen-scroll relative z-10 min-h-0 flex-1 px-4 py-5 @[560px]:px-6 @[560px]:py-6"
      >
        <Sections sections={app.sections} tint={tint} />
        <p className="mt-8 pb-2 text-center text-[11px] text-white/25">
          B ou Échap pour revenir à l&apos;accueil
        </p>
      </div>
    </div>
  );
}
