"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { APPS_PAR_PAGE, appBySlug, apps, pageCount } from "@/content/apps";
import type { AppDef } from "@/content/types";
import { resolveDock } from "./links";
import { abonnerSon, basculerSon, play, sonActif, sonActifServeur } from "./sound";

/** La grille d'accueil fait quatre colonnes ; les lignes en découlent. */
export const COLONNES = 4;

export type Zone = "grille" | "dock";
export type Curseur = { zone: Zone; index: number };
export type Direction = "haut" | "bas" | "gauche" | "droite";

/** Position d'une icône au moment de l'ouverture, pour le zoom. */
export type Origine = {
  x: number;
  y: number;
  width: number;
  /** Largeur de la dalle au moment de la mesure, pour en déduire l'échelle. */
  dalleW: number;
} | null;

type Navigation = {
  page: number;
  curseur: Curseur;
  slugOuvert: string | null;
  appOuverte: AppDef | null;
  /** L'app ouverte, sinon celle sous le curseur : sert à l'infobulle. */
  appMiseEnAvant: AppDef | null;
  appsDeLaPage: AppDef[];
  nbPages: number;
  /** Compteur des déplacements à la croix, au stick ou au clavier. */
  gesteManette: number;
  origine: Origine;
  /** Sens du dernier changement de page, pour l'animation de la grille. */
  sensPage: 1 | -1;
  sonActif: boolean;
  basculerSon: () => void;
  /** Dalle éteinte : le bouton d'alimentation de la coque. */
  enVeille: boolean;
  basculerVeille: () => void;
  allerPage: (page: number) => void;
  pointer: (curseur: Curseur) => void;
  deplacer: (direction: Direction) => void;
  valider: () => void;
  retour: () => void;
  accueil: () => void;
  ouvrir: (slug: string) => void;
};

const NavigationContext = createContext<Navigation | null>(null);

export function useNavigation(): Navigation {
  const valeur = useContext(NavigationContext);
  if (!valeur) throw new Error("useNavigation doit etre appele dans <NavigationProvider>");
  return valeur;
}

const pageDe = (index: number) => Math.floor(index / APPS_PAR_PAGE);

/** Mesure l'icône d'une app par rapport à la dalle tactile. */
function mesurerIcone(slug: string): Origine {
  if (typeof document === "undefined") return null;
  const tuile = document.querySelector('[data-tuile="' + slug + '"]');
  const dalle = document.getElementById("dalle-tactile");
  if (!tuile || !dalle) return null;
  const t = tuile.getBoundingClientRect();
  const d = dalle.getBoundingClientRect();
  return { x: t.left - d.left, y: t.top - d.top, width: t.width, dalleW: d.width };
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const slugOuvert = useMemo(() => {
    const slug = pathname.replace(/^\//, "");
    return slug && appBySlug(slug) ? slug : null;
  }, [pathname]);

  const appOuverte = slugOuvert ? (appBySlug(slugOuvert) ?? null) : null;

  const [page, setPage] = useState(() =>
    slugOuvert ? pageDe(apps.findIndex((a) => a.slug === slugOuvert)) : 0,
  );
  const [curseur, setCurseur] = useState<Curseur>(() => {
    const index = slugOuvert ? apps.findIndex((a) => a.slug === slugOuvert) : 0;
    return { zone: "grille", index: Math.max(0, index) % APPS_PAR_PAGE };
  });
  const [origine, setOrigine] = useState<Origine>(null);
  const [gesteManette, setGesteManette] = useState(0);
  const [sensPage, setSensPage] = useState<1 | -1>(1);
  const [enVeille, setEnVeille] = useState(false);

  // Coupé par défaut : le serveur rend toujours « coupé », le client relit le
  // choix retenu une fois monté.
  const son = useSyncExternalStore(abonnerSon, sonActif, sonActifServeur);

  const basculerVeille = useCallback(() => {
    setEnVeille((actuelle) => {
      play(actuelle ? "home" : "back");
      return !actuelle;
    });
  }, []);

  const appsDeLaPage = useMemo(
    () => apps.slice(page * APPS_PAR_PAGE, page * APPS_PAR_PAGE + APPS_PAR_PAGE),
    [page],
  );

  const dock = useMemo(() => resolveDock(), []);

  const allerPage = useCallback(
    (cible: number) => {
      const borne = Math.min(Math.max(cible, 0), pageCount - 1);
      if (borne === page) return;
      setSensPage(borne > page ? 1 : -1);
      setPage(borne);
      play("page");
    },
    [page],
  );

  const pointer = useCallback((suivant: Curseur) => setCurseur(suivant), []);

  const ouvrir = useCallback(
    (slug: string) => {
      const index = apps.findIndex((app) => app.slug === slug);
      if (index < 0) return;
      setOrigine(mesurerIcone(slug));
      setPage(pageDe(index));
      setCurseur({ zone: "grille", index: index % APPS_PAR_PAGE });
      play("open");
      router.push("/" + slug);
    },
    [router],
  );

  const accueil = useCallback(() => {
    if (!slugOuvert) return;
    play("home");
    router.push("/");
  }, [router, slugOuvert]);

  const retour = useCallback(() => {
    if (!slugOuvert) return;
    play("back");
    router.push("/");
  }, [router, slugOuvert]);

  // Sur l'accueil la croix déplace la sélection ; dans une app elle fait défiler.
  const deplacer = useCallback(
    (direction: Direction) => {
      if (slugOuvert) {
        const vue = document.getElementById("contenu-app");
        if (!vue) return;
        const pas = Math.round(vue.clientHeight * 0.45);
        if (direction === "haut") vue.scrollBy({ top: -pas, behavior: "smooth" });
        if (direction === "bas") vue.scrollBy({ top: pas, behavior: "smooth" });
        return;
      }

      const nbSurPage = apps.slice(page * APPS_PAR_PAGE, (page + 1) * APPS_PAR_PAGE).length;
      setGesteManette((n) => n + 1);

      setCurseur((actuel) => {
        if (actuel.zone === "dock") {
          if (direction === "haut") {
            const derniereLigne = Math.floor((nbSurPage - 1) / COLONNES) * COLONNES;
            const cible = Math.min(derniereLigne + actuel.index, nbSurPage - 1);
            play("move");
            return { zone: "grille", index: Math.max(0, cible) };
          }
          const delta = direction === "droite" ? 1 : direction === "gauche" ? -1 : 0;
          const index = Math.min(Math.max(actuel.index + delta, 0), dock.length - 1);
          if (index !== actuel.index) play("move");
          return { zone: "dock", index };
        }

        const colonne = actuel.index % COLONNES;
        const ligne = Math.floor(actuel.index / COLONNES);

        if (direction === "droite") {
          if (colonne < COLONNES - 1 && actuel.index + 1 < nbSurPage) {
            play("move");
            return { zone: "grille", index: actuel.index + 1 };
          }
          if (page < pageCount - 1) {
            allerPage(page + 1);
            return { zone: "grille", index: ligne * COLONNES };
          }
          return actuel;
        }

        if (direction === "gauche") {
          if (colonne > 0) {
            play("move");
            return { zone: "grille", index: actuel.index - 1 };
          }
          if (page > 0) {
            allerPage(page - 1);
            return { zone: "grille", index: ligne * COLONNES + COLONNES - 1 };
          }
          return actuel;
        }

        if (direction === "bas") {
          const dessous = actuel.index + COLONNES;
          if (dessous < nbSurPage) {
            play("move");
            return { zone: "grille", index: dessous };
          }
          play("move");
          return { zone: "dock", index: Math.min(colonne, dock.length - 1) };
        }

        if (ligne > 0) {
          play("move");
          return { zone: "grille", index: actuel.index - COLONNES };
        }
        return actuel;
      });
    },
    [allerPage, dock.length, page, slugOuvert],
  );

  const valider = useCallback(() => {
    if (slugOuvert) return;
    if (curseur.zone === "grille") {
      const app = appsDeLaPage[curseur.index];
      if (app) ouvrir(app.slug);
      return;
    }
    const cible = dock[curseur.index];
    if (!cible?.href) {
      play("refus");
      return;
    }
    play("open");
    if (cible.externe) window.open(cible.href, "_blank", "noopener,noreferrer");
    else window.location.href = cible.href;
  }, [appsDeLaPage, curseur, dock, ouvrir, slugOuvert]);

  // Les mêmes actions au clavier qu'avec les boutons de la manette. Le ref
  // garde la dernière version des actions sans réinstaller l'écouteur.
  const actions = useRef({ deplacer, valider, retour, accueil });
  useEffect(() => {
    actions.current = { deplacer, valider, retour, accueil };
  });

  useEffect(() => {
    const touches: Record<string, () => void> = {
      ArrowUp: () => actions.current.deplacer("haut"),
      ArrowDown: () => actions.current.deplacer("bas"),
      ArrowLeft: () => actions.current.deplacer("gauche"),
      ArrowRight: () => actions.current.deplacer("droite"),
      Enter: () => actions.current.valider(),
      Escape: () => actions.current.retour(),
    };

    const surTouche = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      // On laisse le clavier tranquille quand la tabulation a donné le focus à
      // un lien ou à un bouton : Entrée doit activer cet élément-là.
      const actif = document.activeElement;
      const surUnControle =
        actif instanceof HTMLElement &&
        actif !== document.body &&
        actif.closest("a, button, input, textarea, select") !== null;
      if (surUnControle && (event.key === "Enter" || event.key === " ")) return;

      const action = touches[event.key];
      if (!action) return;
      event.preventDefault();
      action();
    };

    window.addEventListener("keydown", surTouche);
    return () => window.removeEventListener("keydown", surTouche);
  }, []);

  const appMiseEnAvant =
    appOuverte ?? appsDeLaPage[curseur.zone === "grille" ? curseur.index : 0] ?? null;

  const valeur: Navigation = {
    page,
    curseur,
    slugOuvert,
    appOuverte,
    appMiseEnAvant,
    appsDeLaPage,
    nbPages: pageCount,
    gesteManette,
    origine,
    sensPage,
    sonActif: son,
    basculerSon,
    enVeille,
    basculerVeille,
    allerPage,
    pointer,
    deplacer,
    valider,
    retour,
    accueil,
    ouvrir,
  };

  return <NavigationContext.Provider value={valeur}>{children}</NavigationContext.Provider>;
}
