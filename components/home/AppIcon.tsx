"use client";

import Link from "next/link";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useNavigation } from "@/lib/navigation";
import { IconArt } from "./IconArt";

/**
 * Une tuile de l'écran d'accueil. C'est un vrai lien : clic droit, ouverture
 * dans un onglet et navigation au clavier marchent comme partout ailleurs.
 */
export function AppIcon({ app, index }: { app: AppDef; index: number }) {
  const { curseur, pointer, ouvrir } = useNavigation();
  const tint = tints[app.tint];
  const selectionne = curseur.zone === "grille" && curseur.index === index;

  return (
    <Link
      href={`/${app.slug}`}
      data-tuile={app.slug}
      tabIndex={selectionne ? 0 : -1}
      aria-current={selectionne ? "true" : undefined}
      onMouseEnter={() => pointer({ zone: "grille", index })}
      onClick={(event) => {
        // Les raccourcis du navigateur gardent la priorité.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        ouvrir(app.slug);
      }}
      className="group flex flex-col items-center gap-1 rounded-xl outline-offset-4 select-none"
    >
      <span
        className={
          "relative aspect-square w-full overflow-hidden rounded-[26%] transition-[transform,box-shadow] duration-200 " +
          "shadow-[0_6px_14px_-4px_rgba(5,10,30,0.55)] group-active:scale-95 " +
          (selectionne
            ? "scale-[1.07] ring-2 ring-white/90 shadow-[0_12px_26px_-6px_rgba(5,10,30,0.7)]"
            : "ring-1 ring-white/15")
        }
        style={{ background: `linear-gradient(155deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
      >
        {/* Brillance du dessus de tuile. */}
        <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/30 to-transparent" />
        {/* Le glyphe prend la couleur d'encre de la teinte, via currentColor. */}
        <IconArt name={app.icon} className="absolute inset-[22%] h-[56%] w-[56%]" />
        <span className="sr-only">{app.name}</span>
        {app.badge ? (
          <span className="absolute top-1 right-1 rounded-full bg-white/95 px-1.5 py-px text-[9px] leading-tight font-semibold tracking-wide text-slate-800">
            {app.badge}
          </span>
        ) : null}
      </span>
      <span
        className={
          "max-w-full truncate text-[11px] leading-none font-medium tracking-tight text-white/90 " +
          "[text-shadow:0_1px_3px_rgba(0,0,0,0.6)] " +
          (selectionne ? "text-white" : "")
        }
      >
        {app.name}
      </span>
    </Link>
  );
}
