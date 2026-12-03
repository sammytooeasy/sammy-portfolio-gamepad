"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { tints } from "@/content/tints";
import type { AppDef } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { chemin } from "@/lib/langue";
import { useNavigation } from "@/lib/navigation";
import { useLangue } from "@/lib/useLangue";
import { IconArt } from "./IconArt";

/**
 * Une tuile du menu, au modèle de la console : un cadre de verre nettement
 * plus haut que large, la vignette carrée au milieu, et deux bandes vides
 * au-dessus et en dessous. La tuile sous le curseur remplit ces deux bandes —
 * son nom en haut, « Start » en bas —, prend la couleur d'accent, grossit en
 * débordant sur ses voisines et fait éclore une bulle portant son nom.
 *
 * Les bandes existent toujours : rien n'est ajouté ni retiré à la sélection,
 * donc rien n'est remis en page. Seuls une opacité et une transformation
 * bougent, et l'animation tient les 60 images par seconde.
 *
 * C'est un vrai lien : clic droit, ouverture dans un onglet et navigation au
 * clavier marchent comme partout ailleurs.
 */
export function AppIcon({ app, index }: { app: AppDef; index: number }) {
  const { curseur, pointer, ouvrir } = useNavigation();
  const langue = useLangue();
  const tint = tints[app.tint];
  const selectionne = curseur.zone === "grille" && curseur.index === index;

  const bande =
    "pointer-events-none absolute inset-x-[7%] z-[2] truncate text-center leading-none " +
    "text-[clamp(6px,1.15cqw,11px)] font-bold transition-opacity duration-150 " +
    (selectionne ? "text-[color:var(--menu-sel-texte)] opacity-100" : "opacity-0");

  return (
    <Link
      href={chemin(langue, app.slug)}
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
      className={
        "group relative block w-full rounded-[var(--menu-tuile-rayon)] outline-offset-4 select-none " +
        (selectionne ? "z-20" : "z-0")
      }
    >
      {/* La bulle qui nomme la tuile sous le curseur. */}
      <AnimatePresence>
        {selectionne ? (
          <motion.span
            initial={{ opacity: 0, y: 6, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 520, damping: 30 }}
            className="pointer-events-none absolute bottom-[calc(100%+4px)] left-1/2 z-30 -translate-x-1/2"
          >
            <span className="relative block rounded-[10px] border border-[color:var(--menu-bulle-bord)] bg-[color:var(--menu-bulle-fond)] px-3 py-1.5 text-[clamp(9px,1.6cqw,15px)] leading-none font-semibold whitespace-nowrap text-[color:var(--menu-bulle-texte)] shadow-[0_6px_14px_-6px_rgba(20,40,55,0.5)]">
              <Txt value={app.name} />
              <span
                className="absolute top-full left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border-r border-b border-[color:var(--menu-bulle-bord)] bg-[color:var(--menu-bulle-fond)]"
                aria-hidden="true"
              />
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>

      {/* Le cadre : deux bandes et la vignette entre les deux. */}
      <span
        className={
          "relative block w-full rounded-[var(--menu-tuile-rayon)] border px-[7%] pt-[13%] pb-[16%] " +
          "border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] backdrop-blur-[var(--menu-tuile-flou)] " +
          "shadow-[var(--menu-tuile-ombre)] transition-transform duration-200 will-change-transform " +
          "group-active:scale-[0.97] " +
          (selectionne ? "-translate-y-[5%] scale-[1.12]" : "")
        }
      >
        {/* Le fond de sélection : seule son opacité change. */}
        <span
          aria-hidden="true"
          className={
            "pointer-events-none absolute inset-0 z-0 rounded-[inherit] border-2 " +
            "border-[color:var(--menu-sel-bord)] bg-[image:var(--menu-sel-fond)] " +
            "shadow-[var(--menu-sel-ombre)] transition-opacity duration-200 " +
            (selectionne ? "opacity-100" : "opacity-0")
          }
        />

        {/* Bande du haut : le nom de l'app sélectionnée. */}
        <span className={bande + " top-[4.5%]"} aria-hidden="true">
          <Txt value={app.name} />
        </span>

        {/* La vignette colorée. */}
        <span
          className="relative z-[1] flex aspect-square w-full items-center justify-center overflow-hidden rounded-[12%] shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_1px_3px_rgba(10,25,40,0.25)]"
          style={{ background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
        >
          <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/28 to-transparent" />
          <IconArt name={app.icon} className="h-[58%] w-[58%]" />
          {app.badge ? (
            <span className="absolute top-[6%] right-[6%] rounded-full bg-white/95 px-1.5 py-px text-[clamp(7px,1cqw,9px)] leading-tight font-semibold text-slate-700">
              <Txt value={app.badge} />
            </span>
          ) : null}
        </span>

        {/* Bande du bas : l'invitation à ouvrir. */}
        <span className={bande + " bottom-[5%]"} aria-hidden="true">
          Start
        </span>

        {/* Le nom reste toujours lisible par les technologies d'assistance. */}
        <span className="sr-only">
          <Txt value={app.name} />
        </span>
      </span>
    </Link>
  );
}
