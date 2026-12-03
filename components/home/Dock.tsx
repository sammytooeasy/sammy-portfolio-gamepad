"use client";

import { resolveDock } from "@/lib/links";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import { DockArt } from "./IconArt";

const couleurs: Record<string, string> = {
  github: "linear-gradient(160deg, #6e7b8c, #39424f)",
  linkedin: "linear-gradient(160deg, #3d9bff, #0a62c9)",
  email: "linear-gradient(160deg, #ffb02e, #e07a0c)",
};

/**
 * La rangée du bas : GitHub, LinkedIn, e-mail. Comme sur la console, les
 * pastilles sont posées à même le fond, sans cadre ni étiquette — le nom est
 * dans l'infobulle du navigateur et lu par les technologies d'assistance.
 * Une destination encore vide reste affichée mais désactivée, avec une
 * pastille ambre, pour qu'on voie qu'il manque une adresse.
 */
export function Dock() {
  const { curseur, pointer } = useNavigation();
  const cibles = resolveDock();
  const mots = useMots();

  return (
    <nav aria-label={mots.liens} className="flex items-end justify-center gap-[clamp(14px,4cqw,38px)]">
      {cibles.map((cible, index) => {
        const selectionne = curseur.zone === "dock" && curseur.index === index;

        const pastille =
          "relative flex aspect-square w-[clamp(22px,4cqw,38px)] items-center justify-center rounded-[26%] " +
          "border border-white/70 text-white transition-transform duration-200 will-change-transform " +
          "shadow-[0_3px_7px_-2px_rgba(10,30,45,0.5),inset_0_1px_0_rgba(255,255,255,0.5)] " +
          (selectionne ? "-translate-y-[16%] scale-110" : "hover:-translate-y-[10%]");

        if (!cible.href) {
          return (
            <span
              key={cible.link.label}
              onMouseEnter={() => pointer({ zone: "dock", index })}
              title={`${cible.link.label} — ${mots.adresseACompleter}`}
              className="flex"
            >
              <span
                className={pastille + " opacity-55"}
                style={{ background: couleurs[cible.link.kind] }}
                aria-hidden="true"
              >
                <DockArt name={cible.link.kind} className="h-[58%] w-[58%]" />
                <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-amber-400" />
              </span>
              <span className="sr-only">
                {cible.link.label} — {mots.adresseACompleter}
              </span>
            </span>
          );
        }

        return (
          <a
            key={cible.link.label}
            href={cible.href}
            data-dock={index}
            title={cible.link.label}
            target={cible.externe ? "_blank" : undefined}
            rel={cible.externe ? "noopener noreferrer" : undefined}
            onMouseEnter={() => pointer({ zone: "dock", index })}
            onFocus={() => pointer({ zone: "dock", index })}
            className="flex rounded-xl outline-offset-4"
          >
            <span className={pastille} style={{ background: couleurs[cible.link.kind] }}>
              <DockArt name={cible.link.kind} className="h-[58%] w-[58%]" />
            </span>
            <span className="sr-only">{cible.link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
