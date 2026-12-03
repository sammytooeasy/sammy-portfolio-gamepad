"use client";

import { resolveDock } from "@/lib/links";
import { useNavigation } from "@/lib/navigation";
import { DockArt } from "./IconArt";

const couleurs: Record<string, string> = {
  github: "linear-gradient(160deg, #6e7b8c, #39424f)",
  linkedin: "linear-gradient(160deg, #3d9bff, #0a62c9)",
  email: "linear-gradient(160deg, #ffb02e, #e07a0c)",
};

/**
 * La rangée du bas : GitHub, LinkedIn, e-mail. Une destination encore vide
 * reste affichée mais désactivée, pour qu'on voie qu'il manque une adresse.
 */
export function Dock() {
  const { curseur, pointer } = useNavigation();
  const cibles = resolveDock();

  return (
    <nav aria-label="Liens" className="flex shrink-0 items-end justify-center gap-[3%]">
      {cibles.map((cible, index) => {
        const selectionne = curseur.zone === "dock" && curseur.index === index;

        const tuile =
          "relative flex aspect-square w-[clamp(24px,4.3cqw,40px)] items-center justify-center rounded-[26%] " +
          "border border-white/80 text-white transition-transform duration-200 " +
          "shadow-[0_3px_7px_-2px_rgba(45,70,90,0.45),inset_0_1px_0_rgba(255,255,255,0.5)] " +
          (selectionne ? "-translate-y-[14%] scale-110" : "group-hover:-translate-y-[8%]");

        const etiquette = (
          <span
            className={
              "mt-0.5 text-[clamp(7px,1cqw,10px)] leading-none font-medium transition-opacity " +
              (selectionne
                ? "text-[color:var(--menu-texte)] opacity-100"
                : "text-[color:var(--menu-texte-doux)] opacity-0 group-hover:opacity-100")
            }
          >
            {cible.link.label}
          </span>
        );

        if (!cible.href) {
          return (
            <span
              key={cible.link.label}
              onMouseEnter={() => pointer({ zone: "dock", index })}
              title={`${cible.link.label} : adresse à compléter`}
              className="group flex flex-col items-center"
            >
              <span
                className={tuile + " opacity-55"}
                style={{ background: couleurs[cible.link.kind] }}
                aria-hidden="true"
              >
                <DockArt name={cible.link.kind} className="h-[58%] w-[58%]" />
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-amber-400" />
              </span>
              {etiquette}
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
            className="group flex flex-col items-center rounded-xl outline-offset-4"
          >
            <span className={tuile} style={{ background: couleurs[cible.link.kind] }}>
              <DockArt name={cible.link.kind} className="h-[58%] w-[58%]" />
            </span>
            {etiquette}
          </a>
        );
      })}
    </nav>
  );
}
