"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useNavigation } from "@/lib/navigation";
import { usePiste } from "@/lib/piste";
import { IconArt } from "./IconArt";

/**
 * Une tuile du menu. Deux matières selon la piste : un cadre de verre avec la
 * vignette dedans et le nom dessous, ou une tuile pleine dont le nom tient
 * dans un bandeau à l'intérieur. La tuile sélectionnée prend la couleur
 * d'accent, affiche « Start » et fait éclore une bulle portant son nom.
 *
 * L'état sélectionné est un calque posé par-dessus : seule son opacité bouge,
 * et la tuile ne se déplace qu'en `transform`. Rien n'est remis en page
 * pendant l'animation, donc elle tient les 60 images par seconde.
 *
 * C'est un vrai lien : clic droit, ouverture dans un onglet et navigation au
 * clavier marchent comme partout ailleurs.
 */
export function AppIcon({ app, index }: { app: AppDef; index: number }) {
  const { curseur, pointer, ouvrir } = useNavigation();
  const piste = usePiste();
  const tint = tints[app.tint];
  const selectionne = curseur.zone === "grille" && curseur.index === index;

  // La piste « vitrail » fait de la tuile une vignette pleine : pas de cadre,
  // le nom passe dans un bandeau posé sur l'image.
  const pleine = piste === "vitrail";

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
      className="group relative block w-full rounded-[var(--menu-tuile-rayon)] outline-offset-4 select-none"
    >
      {/* La bulle qui nomme la tuile sous le curseur. */}
      <AnimatePresence>
        {selectionne ? (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 520, damping: 30 }}
            className="pointer-events-none absolute bottom-[calc(100%+9px)] left-1/2 z-30 -translate-x-1/2"
          >
            <span className="relative block rounded-[10px] border border-[color:var(--menu-bulle-bord)] bg-[color:var(--menu-bulle-fond)] px-2.5 py-1 text-[clamp(9px,1.5cqw,13px)] leading-none font-semibold whitespace-nowrap text-[color:var(--menu-bulle-texte)] shadow-[0_6px_14px_-6px_rgba(20,40,55,0.5)]">
              {app.name}
              <span
                className="absolute top-full left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-r border-b border-[color:var(--menu-bulle-bord)] bg-[color:var(--menu-bulle-fond)]"
                aria-hidden="true"
              />
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>

      <span
        className={
          "relative flex w-full flex-col rounded-[var(--menu-tuile-rayon)] border " +
          "border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] backdrop-blur-[var(--menu-tuile-flou)] " +
          "shadow-[var(--menu-tuile-ombre)] transition-transform duration-200 will-change-transform group-active:scale-[0.97] " +
          (pleine ? "overflow-hidden " : "gap-[5%] p-[6%] ") +
          (selectionne ? "-translate-y-[4%] scale-[1.06]" : "")
        }
      >
        {/* Le calque de sélection : seule son opacité change. */}
        <span
          aria-hidden="true"
          className={
            "pointer-events-none absolute inset-0 rounded-[inherit] border-2 " +
            "border-[color:var(--menu-sel-bord)] shadow-[var(--menu-sel-ombre)] transition-opacity duration-200 " +
            // Tuile pleine : l'anneau se pose par-dessus l'image ; tuile à cadre :
            // le fond de sélection reste derrière la vignette.
            (pleine ? "z-[2] " : "z-0 bg-[image:var(--menu-sel-fond)] ") +
            (selectionne ? "opacity-100" : "opacity-0")
          }
        />

        {/* La vignette colorée. */}
        <span
          className={
            "relative z-[1] flex aspect-square w-full items-center justify-center overflow-hidden " +
            (pleine ? "rounded-[inherit]" : "rounded-[11%] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]")
          }
          style={{ background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/28 to-transparent" />
          <IconArt name={app.icon} className={pleine ? "h-[46%] w-[46%] -translate-y-[8%]" : "h-[58%] w-[58%]"} />

          {app.badge ? (
            <span className="absolute top-[6%] right-[6%] rounded-full bg-white/95 px-1.5 py-px text-[clamp(7px,1cqw,9px)] leading-tight font-semibold text-slate-700">
              {app.badge}
            </span>
          ) : null}

          {/* Piste « vitrail » : le nom tient dans un bandeau sur l'image. */}
          {pleine ? (
            <span className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(14,20,28,0.55)_0%,rgba(14,20,28,0)_100%)] px-[8%] pt-[14%] pb-[7%]">
              <span className="block truncate text-center text-[clamp(8px,1.4cqw,13px)] leading-none font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                {selectionne ? "Start" : app.name}
              </span>
            </span>
          ) : null}
        </span>

        {!pleine ? (
          <span
            className={
              "relative z-[1] block truncate text-center text-[clamp(8px,1.35cqw,12px)] leading-[1.5] font-semibold " +
              (selectionne
                ? "text-[color:var(--menu-sel-texte)]"
                : "text-[color:var(--menu-texte-doux)]")
            }
          >
            {selectionne ? "Start" : app.name}
          </span>
        ) : null}

        {/* Le nom reste toujours lisible par les technologies d'assistance. */}
        <span className="sr-only">{app.name}</span>
      </span>
    </Link>
  );
}
