"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { IconArt } from "@/components/home/IconArt";
import { Txt } from "@/components/ui/Txt";
import { apps, appBySlug } from "@/content/apps";
import { tints } from "@/content/tints";
import { rejouer } from "@/lib/demarrage";
import { useNavigation } from "@/lib/navigation";
import { usePiste } from "@/lib/piste";
import { useHorloge } from "@/lib/useHorloge";

const formatHeure = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" });
const formatDate = new Intl.DateTimeFormat("fr-FR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

/** « 12 s », « 4 min », « 1 h 07 ». Une vraie durée, pas une estimation. */
function duree(millisecondes: number): string {
  const secondes = Math.max(0, Math.round(millisecondes / 1000));
  if (secondes < 60) return `${secondes} s`;
  const minutes = Math.floor(secondes / 60);
  if (minutes < 60) return `${minutes} min`;
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, "0")}`;
}

/* ------------------------------------------------------------ commandes */

/** Un bouton rond du menu HOME, avec sa légende dessous. */
function Commande({
  legende,
  etat,
  actif,
  children,
  ...reste
}: {
  legende: string;
  etat: string;
  actif?: boolean;
  children: ReactNode;
} & ({ onClick: () => void; href?: never } | { href: string; onClick?: never })) {
  const rond =
    "flex aspect-square w-[clamp(34px,5.4cqw,52px)] items-center justify-center rounded-full border " +
    "transition-colors " +
    (actif
      ? "border-[color:var(--menu-accent)] bg-[color:var(--menu-accent)] text-[#05222f]"
      : "border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] text-[color:var(--menu-texte)] hover:border-[color:var(--menu-accent)]");

  return (
    <span className="flex min-w-0 flex-col items-center gap-1 text-center">
      {"href" in reste && reste.href ? (
        <a href={reste.href} className={rond} aria-label={`${legende} : ${etat}`}>
          {children}
        </a>
      ) : (
        <button
          type="button"
          onClick={reste.onClick}
          className={rond}
          aria-label={`${legende} : ${etat}`}
        >
          {children}
        </button>
      )}
      <span className="text-[clamp(7px,1cqw,10px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
        {legende}
      </span>
      <span className="text-[clamp(6.5px,0.9cqw,9px)] leading-tight text-[color:var(--menu-texte-doux)]">
        {etat}
      </span>
    </span>
  );
}

/* ----------------------------------------------------------------- menu */

/**
 * Le menu HOME, posé par-dessus ce qui est à l'écran. Il nomme l'app ouverte
 * et depuis combien de temps elle l'est, donne les commandes rapides de la
 * console, et rappelle les dernières apps visitées dans cet onglet.
 *
 * Il ne prétend pas mettre l'app en pause : une page web ne se suspend pas, et
 * le menu le dit plutôt que de laisser croire le contraire.
 */
export function MenuHome() {
  const { menuHome, fermerMenuHome, accueil, ouvrir, appOuverte, ouvertDepuis, recents } =
    useNavigation();

  return (
    <AnimatePresence>
      {menuHome ? (
        <Panneau
          key="menu-home"
          fermer={fermerMenuHome}
          accueil={accueil}
          ouvrir={ouvrir}
          appOuverte={appOuverte}
          ouvertDepuis={ouvertDepuis}
          recents={recents}
        />
      ) : null}
    </AnimatePresence>
  );
}

type PanneauProps = {
  fermer: () => void;
  accueil: () => void;
  ouvrir: (slug: string) => void;
  appOuverte: ReturnType<typeof useNavigation>["appOuverte"];
  ouvertDepuis: number | null;
  recents: string[];
};

function Panneau({ fermer, accueil, ouvrir, appOuverte, ouvertDepuis, recents }: PanneauProps) {
  const { sonActif, basculerSon, basculerVeille } = useNavigation();
  const piste = usePiste();
  const pathname = usePathname();
  const heure = useHorloge(formatHeure);
  const date = useHorloge(formatDate);
  const boite = useRef<HTMLDivElement>(null);

  // Relevée à l'ouverture du menu : c'est la durée au moment où on appuie,
  // elle n'a pas besoin de défiler sous les yeux.
  const [ouvertureVue] = useState(() => Date.now());

  /**
   * Un menu posé par-dessus garde le focus : la tabulation tourne dedans, et
   * à la fermeture le focus revient là où il était. Sans ça, la tabulation
   * s'en irait visiter des boutons cachés derrière le voile.
   */
  useEffect(() => {
    const precedent = document.activeElement;
    const cadre = boite.current;
    const premier = cadre?.querySelector<HTMLElement>("button, a[href]");
    premier?.focus({ preventScroll: true });

    const piegeTabulation = (evenement: KeyboardEvent) => {
      if (evenement.key !== "Tab" || !cadre) return;
      const cibles = [...cadre.querySelectorAll<HTMLElement>("button, a[href]")];
      if (cibles.length === 0) return;
      const bord = evenement.shiftKey ? cibles[0] : cibles[cibles.length - 1];
      if (document.activeElement !== bord) return;
      evenement.preventDefault();
      (evenement.shiftKey ? cibles[cibles.length - 1] : cibles[0]).focus({ preventScroll: true });
    };

    window.addEventListener("keydown", piegeTabulation, true);
    return () => {
      window.removeEventListener("keydown", piegeTabulation, true);
      if (precedent instanceof HTMLElement) precedent.focus({ preventScroll: true });
    };
  }, []);

  const tint = appOuverte ? tints[appOuverte.tint] : null;
  const recentes = useMemo(
    () => recents.map(appBySlug).filter((app) => app !== undefined),
    [recents],
  );

  // L'habillage se demande dans l'adresse, et il est lu au chargement : c'est
  // donc un vrai lien, pas une navigation interne qui ne le relirait pas.
  const habillageCible =
    piste === "vitrine" ? pathname : `${pathname}?piste=vitrine`;

  return (
    <motion.div
      ref={boite}
      role="dialog"
      aria-modal="true"
      aria-label="Menu HOME"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="screen-scroll absolute inset-0 z-[15] flex flex-col overflow-y-auto
        bg-[color:var(--menu-barre-fond)] px-[4%] py-[3%] backdrop-blur-[10px]"
    >
      {/* Bandeau : l'heure, comme sur l'accueil. */}
      <div className="flex shrink-0 items-baseline justify-between gap-3">
        <span className="text-[clamp(8px,1.15cqw,11px)] tracking-[0.18em] text-[color:var(--menu-texte-doux)] uppercase">
          Menu HOME
        </span>
        <span className="flex items-baseline gap-2 text-[color:var(--menu-texte)]">
          <span className="text-[clamp(13px,2cqw,20px)] leading-none font-semibold tabular-nums">
            {heure}
          </span>
          <span className="text-[clamp(7px,1cqw,10px)] text-[color:var(--menu-texte-doux)]">
            {date}
          </span>
        </span>
      </div>

      <div className="mt-[2.5%] flex shrink-0 flex-col gap-[2.5%]">
        {/* La carte de ce qui tourne. */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.04 }}
          className="flex min-w-0 shrink-0 flex-col justify-center gap-2 rounded-2xl border
            border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] p-[4%]
            shadow-[var(--menu-tuile-ombre)]"
        >
          <div className="flex items-center gap-3">
            <span
              className="flex aspect-square w-[clamp(38px,6.4cqw,62px)] shrink-0 items-center
                justify-center rounded-[24%] shadow-[0_6px_14px_-8px_rgba(10,30,45,0.9)]"
              style={
                tint
                  ? {
                      background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`,
                      color: tint.ink,
                    }
                  : { background: "var(--menu-tuile-bord)", color: "var(--menu-texte)" }
              }
              aria-hidden="true"
            >
              <IconArt name={appOuverte?.icon ?? "blocs"} className="h-[54%] w-[54%]" />
            </span>

            <span className="min-w-0">
              <span className="block text-[clamp(13px,2cqw,20px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
                {appOuverte ? appOuverte.name : "Écran d'accueil"}
              </span>
              <span className="block text-[clamp(8px,1.15cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
                {appOuverte ? (
                  <Txt value={appOuverte.tagline} />
                ) : (
                  `${apps.length} apps`
                )}
              </span>
              {appOuverte && ouvertDepuis !== null ? (
                <span className="mt-0.5 block text-[clamp(7px,1cqw,10px)] tracking-[0.1em] text-[color:var(--menu-texte-doux)] uppercase">
                  ouverte depuis {duree(ouvertureVue - ouvertDepuis)}
                </span>
              ) : null}
            </span>
          </div>

          <div className="mt-1 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={fermer}
              className="rounded-full bg-[color:var(--menu-accent)] px-3.5 py-1.5
                text-[clamp(9px,1.25cqw,13px)] leading-none font-semibold text-[#05222f]
                transition-transform hover:scale-[1.03] active:scale-95"
            >
              Reprendre
            </button>
            {appOuverte ? (
              <button
                type="button"
                onClick={accueil}
                className="rounded-full border border-[color:var(--menu-tuile-bord)] px-3.5 py-1.5
                  text-[clamp(9px,1.25cqw,13px)] leading-none font-semibold text-[color:var(--menu-texte)]
                  transition-colors hover:border-[color:var(--menu-accent)]"
              >
                Fermer l&apos;app
              </button>
            ) : null}
          </div>

          <p className="text-[clamp(6.5px,0.95cqw,10px)] leading-snug text-[color:var(--menu-texte-doux)] opacity-80">
            Rien n&apos;est mis en pause : la page reste chargée derrière ce menu. Une console
            suspendrait l&apos;app ; un site, non, et autant le dire.
          </p>
        </motion.div>

        {/* Les commandes rapides, toutes réelles. */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.09 }}
          className="flex shrink-0 items-start justify-around gap-2 rounded-2xl border
            border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-[4%] py-[2.5%]
            shadow-[var(--menu-tuile-ombre)]"
        >
          <Commande
            legende="Son"
            etat={sonActif ? "actif" : "coupé"}
            actif={sonActif}
            onClick={basculerSon}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[48%] w-[48%] fill-current">
              <path d="M4 9.5h3.4L12 5.6v12.8L7.4 14.5H4z" />
              {sonActif ? (
                <path
                  d="M15.4 8.6a4.6 4.6 0 0 1 0 6.8M17.8 6.2a8 8 0 0 1 0 11.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="m16 9.4 5 5.2m0-5.2-5 5.2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </Commande>

          <Commande legende="Veille" etat="éteindre" onClick={basculerVeille}>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-[46%] w-[46%] fill-none stroke-current"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M12 3.6v7.2" />
              <path d="M7.1 6.6a7.2 7.2 0 1 0 9.8 0" />
            </svg>
          </Commande>

          <Commande
            legende="Démarrage"
            etat="rejouer"
            onClick={() => {
              fermer();
              accueil();
              rejouer();
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[46%] w-[46%] fill-current">
              <path d="M9 6.4 18 12l-9 5.6z" />
            </svg>
          </Commande>

          <Commande
            legende="Habillage"
            etat={piste === "vitrine" ? "vitrine" : "nuit"}
            href={habillageCible}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[48%] w-[48%]">
              <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.9" />
              <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
            </svg>
          </Commande>
        </motion.div>
      </div>

      {/* Les dernières apps ouvertes dans cet onglet. */}
      {recentes.length > 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, delay: 0.14 }}
          className="mt-[2.5%] shrink-0"
        >
          <p className="mb-1.5 text-[clamp(7px,1cqw,10px)] tracking-[0.16em] text-[color:var(--menu-texte-doux)] uppercase">
            Ouvertes dans cet onglet
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {recentes.map((app) => (
              <li key={app.slug}>
                <button
                  type="button"
                  onClick={() => {
                    fermer();
                    ouvrir(app.slug);
                  }}
                  className="flex items-center gap-1.5 rounded-full border border-[color:var(--menu-tuile-bord)]
                    bg-[color:var(--menu-tuile-fond)] py-1 pr-2.5 pl-1 text-[clamp(8px,1.1cqw,11px)]
                    leading-none text-[color:var(--menu-texte)] transition-colors
                    hover:border-[color:var(--menu-accent)]"
                >
                  <span
                    className="flex aspect-square w-[clamp(15px,2.1cqw,21px)] items-center justify-center rounded-full"
                    style={{
                      background: `linear-gradient(158deg, ${tints[app.tint].from}, ${tints[app.tint].to})`,
                      color: tints[app.tint].ink,
                    }}
                    aria-hidden="true"
                  >
                    <IconArt name={app.icon} className="h-[56%] w-[56%]" />
                  </span>
                  {app.name}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      ) : null}

      <p className="mt-[2.5%] shrink-0 text-[clamp(7px,1cqw,10px)] text-[color:var(--menu-texte-doux)]">
        <span className="font-semibold text-[color:var(--menu-texte)]">B</span> ou{" "}
        <span className="font-semibold text-[color:var(--menu-texte)]">Échap</span> reprendre
        <span className="mx-1.5 opacity-40" aria-hidden="true">
          ·
        </span>
        <span className="font-semibold text-[color:var(--menu-texte)]">H</span> ou le bouton HOME
        de la coque ouvrent et referment ce menu
      </p>
    </motion.div>
  );
}
