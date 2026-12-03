"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { useNavigation } from "@/lib/navigation";
import { IconArt } from "./IconArt";

/**
 * Une tuile du menu : un cadre de verre blanc, une vignette colorée dedans,
 * et le nom en dessous. La tuile sélectionnée passe au cyan, affiche
 * « Start » et fait apparaître une bulle avec le nom complet, comme sur la
 * console.
 *
 * C'est un vrai lien : clic droit, ouverture dans un onglet et navigation au
 * clavier marchent comme partout ailleurs.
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
      className="group relative block w-full rounded-[12%] outline-offset-4 select-none"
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
            <span className="relative block rounded-[10px] border border-white bg-white/92 px-2.5 py-1 text-[clamp(9px,1.5cqw,13px)] leading-none font-semibold whitespace-nowrap text-ink shadow-[0_6px_14px_-6px_rgba(40,70,90,0.5)] backdrop-blur-sm">
              {app.name}
              <span
                className="absolute top-full left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-r border-b border-white bg-white/92"
                aria-hidden="true"
              />
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>

      <span
        className={
          "relative flex w-full flex-col gap-[5%] rounded-[12%] border p-[6%] transition-[transform,background-color,box-shadow] duration-200 " +
          "group-active:scale-[0.97] " +
          (selectionne
            ? "-translate-y-[4%] scale-[1.06] border-white bg-[linear-gradient(175deg,#54d2f0_0%,#17b2dc_100%)] shadow-[0_10px_20px_-8px_rgba(20,120,150,0.65),inset_0_1px_0_rgba(255,255,255,0.85)]"
            : "border-white/90 bg-white/55 shadow-[0_3px_8px_-3px_rgba(60,90,110,0.35),inset_0_1px_0_rgba(255,255,255,0.95)]")
        }
      >
        {/* La vignette colorée. */}
        <span
          className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[11%] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]"
          style={{ background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/28 to-transparent" />
          <IconArt name={app.icon} className="h-[58%] w-[58%]" />
          {app.badge ? (
            <span className="absolute top-[6%] right-[6%] rounded-full bg-white/95 px-1.5 py-px text-[clamp(7px,1cqw,9px)] leading-tight font-semibold text-slate-700">
              {app.badge}
            </span>
          ) : null}
        </span>

        <span
          className={
            "block truncate text-center text-[clamp(8px,1.35cqw,12px)] leading-[1.5] font-semibold " +
            (selectionne ? "text-white" : "text-ink-soft")
          }
        >
          {selectionne ? "Start" : app.name}
        </span>

        {/* Le nom reste toujours lisible par les technologies d'assistance. */}
        <span className="sr-only">{app.name}</span>
      </span>
    </Link>
  );
}
