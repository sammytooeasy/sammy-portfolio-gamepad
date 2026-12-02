"use client";

import { resolveDock } from "@/lib/links";
import { useNavigation } from "@/lib/navigation";
import { DockArt } from "./IconArt";

/**
 * Le dock : GitHub, LinkedIn, e-mail. Une destination encore vide reste
 * affichée mais désactivée, pour qu'on voie qu'il manque une adresse.
 */
export function Dock() {
  const { curseur, pointer } = useNavigation();
  const cibles = resolveDock();

  return (
    <nav
      aria-label="Liens"
      className="flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/10 px-2.5 py-1 backdrop-blur-md"
    >
      {cibles.map((cible, index) => {
        const selectionne = curseur.zone === "dock" && curseur.index === index;
        const classeTuile =
          "relative flex aspect-square w-9 items-center justify-center rounded-[26%] border transition " +
          (selectionne
            ? "scale-[1.07] border-white/70 bg-white/25"
            : "border-white/15 bg-white/10 hover:bg-white/20");

        if (!cible.href) {
          return (
            <span
              key={cible.link.label}
              onMouseEnter={() => pointer({ zone: "dock", index })}
              title={`${cible.link.label} : adresse à compléter`}
              className="flex flex-col items-center gap-0.5"
            >
              <span className={classeTuile + " opacity-55"} aria-hidden="true">
                <DockArt name={cible.link.kind} className="h-[58%] w-[58%] text-white" />
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full border border-white/70 bg-amber-400" />
              </span>
              <span className="text-[8px] text-white/55">{cible.link.label}</span>
              <span className="sr-only">
                {cible.link.label} : adresse à compléter dans content/profile.ts
              </span>
            </span>
          );
        }

        return (
          <a
            key={cible.link.label}
            href={cible.href}
            data-dock={index}
            target={cible.externe ? "_blank" : undefined}
            rel={cible.externe ? "noopener noreferrer" : undefined}
            onMouseEnter={() => pointer({ zone: "dock", index })}
            onFocus={() => pointer({ zone: "dock", index })}
            className="flex flex-col items-center gap-0.5 rounded-xl outline-offset-4"
          >
            <span className={classeTuile}>
              <DockArt name={cible.link.kind} className="h-[58%] w-[58%] text-white" />
            </span>
            <span className="text-[8px] text-white/75">{cible.link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
