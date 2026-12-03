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
import { APPS_PAR_PAGE, COLONNES, appBySlug, apps, pageCount } from "@/content/apps";
import type { AppDef } from "@/content/types";
import { etatConsole, permis, type Etat } from "./console";
import { useDemarrage } from "./demarrage";
import { chemin, langueDuChemin } from "./langue";
import { useManette } from "./manette";
import { resolveDock } from "./links";
import { mouvementReduit } from "./motion";
import { abonnerSon, basculerSon, play, sonActif, sonActifServeur } from "./sound";

export type Zone = "grille" | "dock";
export type Curseur = { zone: Zone; index: number };
export type Direction = "haut" | "bas" | "gauche" | "droite";

/** Position d'une icône au moment de l'ouverture, pour le zoom. */
export type Origine = {
  x: number;
  y: number;
  width: number;
  /** Taille de la dalle au moment de la mesure, pour en déduire l'échelle. */
  dalleW: number;
  dalleH: number;
} | null;

/** Une app qu'on vient de lancer, et l'instant où on a appuyé. */
export type Lancement = { slug: string; debut: number } | null;

export type Navigation = {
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
  /** L'app en train de se lancer : l'écran de lancement la recouvre. */
  lancement: Lancement;
  finirLancement: () => void;
  /** Sens du dernier changement de page, pour l'animation de la grille. */
  sensPage: 1 | -1;
  sonActif: boolean;
  basculerSon: () => void;
  /** L'état de la console, un seul, déduit de tous les morceaux. */
  etat: Etat;
  /** La place, à la place du menu. */
  basculerPlace: () => void;
  /** Le menu HOME, par-dessus ce qui est à l'écran. */
  menuHome: boolean;
  basculerMenuHome: () => void;
  fermerMenuHome: () => void;
  /** Quand l'app ouverte a été ouverte, pour que le menu HOME puisse le dire. */
  ouvertDepuis: number | null;
  /** Les apps ouvertes dans cet onglet, la plus récente d'abord. */
  recents: string[];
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

export const NavigationContext = createContext<Navigation | null>(null);

export function useNavigation(): Navigation {
  const valeur = useContext(NavigationContext);
  if (!valeur) throw new Error("useNavigation doit etre appele dans <NavigationProvider>");
  return valeur;
}

const pageDe = (index: number) => Math.floor(index / APPS_PAR_PAGE);

/** Combien d'apps le menu HOME garde en mémoire dans cet onglet. */
const RECENTS_MAX = 5;

/** Mesure l'icône d'une app par rapport à la dalle tactile. */
function mesurerIcone(slug: string): Origine {
  if (typeof document === "undefined") return null;
  const tuile = document.querySelector('[data-tuile="' + slug + '"]');
  const dalle = document.getElementById("dalle-tactile");
  if (!tuile || !dalle) return null;
  const t = tuile.getBoundingClientRect();
  const d = dalle.getBoundingClientRect();
  return {
    x: t.left - d.left,
    y: t.top - d.top,
    width: t.width,
    dalleW: d.width,
    dalleH: d.height,
  };
}

export function NavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const slugOuvert = useMemo(() => {
    // L'adresse porte la langue en premier : /en/profil, /fr/profil.
    const slug = pathname.split("/")[2] ?? "";
    return slug && appBySlug(slug) ? slug : null;
  }, [pathname]);

  const langue = langueDuChemin(pathname);

  const appOuverte = slugOuvert ? (appBySlug(slugOuvert) ?? null) : null;

  const [page, setPage] = useState(() =>
    slugOuvert ? pageDe(apps.findIndex((a) => a.slug === slugOuvert)) : 0,
  );
  const [curseur, setCurseur] = useState<Curseur>(() => {
    const index = slugOuvert ? apps.findIndex((a) => a.slug === slugOuvert) : 0;
    return { zone: "grille", index: Math.max(0, index) % APPS_PAR_PAGE };
  });
  const [origine, setOrigine] = useState<Origine>(null);
  const [lancement, setLancement] = useState<Lancement>(null);
  const [gesteManette, setGesteManette] = useState(0);
  const [sensPage, setSensPage] = useState<1 | -1>(1);
  const [enVeille, setEnVeille] = useState(false);
  const [menuHome, setMenuHome] = useState(false);
  const [placeOuverte, setPlaceOuverte] = useState(false);

  /**
   * L'état de la console : un seul, déduit de tous les morceaux, avec la
   * priorité écrite dans lib/console.ts et nulle part ailleurs. Les commandes
   * le consultent avant d'agir, si bien qu'une transition absente de la table
   * ne peut pas arriver — appuyer sur Veille pendant l'allumage, par exemple.
   */
  const etat = etatConsole({
    demarrage: useDemarrage(),
    enVeille,
    menuHome,
    enLancement: lancement !== null,
    slugOuvert,
    placeOuverte,
  });

  /**
   * Depuis quand l'app ouverte l'est, et les apps déjà ouvertes dans cet
   * onglet. Relevé au changement d'adresse, donc valable aussi pour une app
   * atteinte par un lien direct ou par le bouton retour du navigateur.
   *
   * Relevé à la première image — ce qui couvre un lien direct vers une app —
   * puis à chaque ouverture. Le bouton retour du navigateur n'y passe pas : il
   * change l'adresse sans passer par `ouvrir`, et la durée affichée reste
   * alors celle de l'ouverture précédente. À reprendre quand ce suivi vivra
   * dans un dépôt externe, comme le son et le démarrage.
   */
  const [suivi, setSuivi] = useState<{ debut: number | null; recents: string[] }>(() => ({
    debut: slugOuvert ? Date.now() : null,
    recents: slugOuvert ? [slugOuvert] : [],
  }));

  /** La place : on y entre depuis le menu, on en sort par la même commande. */
  const basculerPlace = useCallback(() => {
    if (!permis(etat, "place")) return;
    setPlaceOuverte((ouverte) => {
      play(ouverte ? "back" : "page");
      return !ouverte;
    });
  }, [etat]);

  const basculerMenuHome = useCallback(() => {
    if (!permis(etat, "home")) return;
    setMenuHome((ouvert) => {
      play(ouvert ? "back" : "home");
      return !ouvert;
    });
  }, [etat]);

  const fermerMenuHome = useCallback(() => {
    setMenuHome((ouvert) => {
      if (ouvert) play("back");
      return false;
    });
  }, []);

  // Coupé par défaut : le serveur rend toujours « coupé », le client relit le
  // choix retenu une fois monté.
  const son = useSyncExternalStore(abonnerSon, sonActif, sonActifServeur);

  const basculerVeille = useCallback(() => {
    if (!permis(etat, "dormir")) return;
    setEnVeille((actuelle) => {
      play(actuelle ? "home" : "back");
      return !actuelle;
    });
  }, [etat]);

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

  const finirLancement = useCallback(() => setLancement(null), []);

  const ouvrir = useCallback(
    (slug: string) => {
      if (!permis(etat, "ouvrir")) return;
      setPlaceOuverte(false);
      const index = apps.findIndex((app) => app.slug === slug);
      if (index < 0) return;
      setOrigine(mesurerIcone(slug));
      setPage(pageDe(index));
      setCurseur({ zone: "grille", index: index % APPS_PAR_PAGE });
      setSuivi((etat) => ({
        debut: Date.now(),
        recents: [slug, ...etat.recents.filter((s) => s !== slug)].slice(0, RECENTS_MAX),
      }));
      // L'écran de lancement couvre la navigation vers l'app. Sous mouvement
      // réduit il n'y a rien à couvrir en douceur : on va droit à l'app.
      if (!mouvementReduit()) setLancement({ slug, debut: Date.now() });
      play("open");
      router.push(chemin(langue, slug));
    },
    [etat, langue, router],
  );

  // Avec le menu HOME ouvert, B le referme au lieu de quitter l'app : c'est
  // ce que fait une console, et c'est ce qu'on attend d'un menu posé par-dessus.
  const accueil = useCallback(() => {
    setMenuHome(false);
    if (!slugOuvert) return;
    play("home");
    router.push(chemin(langue));
  }, [langue, router, slugOuvert]);

  const retour = useCallback(() => {
    if (menuHome) {
      fermerMenuHome();
      return;
    }
    if (!slugOuvert) return;
    play("back");
    router.push(chemin(langue));
  }, [fermerMenuHome, langue, menuHome, router, slugOuvert]);

  // Sur l'accueil la croix déplace la sélection ; dans une app elle fait défiler.
  const deplacer = useCallback(
    (direction: Direction) => {
      if (!permis(etat, "naviguer")) return;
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
    [allerPage, dock.length, etat, page, slugOuvert],
  );

  const valider = useCallback(() => {
    if (!permis(etat, "naviguer")) return;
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
  }, [appsDeLaPage, curseur, dock, etat, ouvrir, slugOuvert]);

  // Les mêmes actions au clavier qu'avec les boutons de la manette. Le ref
  // garde la dernière version des actions sans réinstaller l'écouteur.
  /**
   * La manette physique tire sur les mêmes cordes que le clavier et que les
   * boutons de la coque — donc la machine à états la garde elle aussi, et
   * elle ne peut rien faire que le clavier ne pourrait pas.
   */
  useManette({
    deplacer,
    valider,
    retour,
    basculerSon,
    basculerMenuHome,
    pageSuivante: () => allerPage((page + 1) % Math.max(1, pageCount)),
    pagePrecedente: () => allerPage((page - 1 + pageCount) % Math.max(1, pageCount)),
  });

  const actions = useRef({ deplacer, valider, retour, accueil, basculerMenuHome, menuHome });
  useEffect(() => {
    actions.current = { deplacer, valider, retour, accueil, basculerMenuHome, menuHome };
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

      // H ouvre et referme le menu HOME, où qu'on soit.
      if (event.key === "h" || event.key === "H") {
        event.preventDefault();
        actions.current.basculerMenuHome();
        return;
      }

      // Le menu HOME ouvert, il garde le clavier pour lui : Échap le referme,
      // la tabulation circule dedans, et la croix ne déplace pas un curseur
      // que personne ne voit.
      if (actions.current.menuHome) {
        if (event.key === "Escape") {
          event.preventDefault();
          actions.current.retour();
        }
        return;
      }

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
    lancement,
    finirLancement,
    sensPage,
    sonActif: son,
    basculerSon,
    etat,
    basculerPlace,
    menuHome,
    basculerMenuHome,
    fermerMenuHome,
    ouvertDepuis: suivi.debut,
    recents: suivi.recents,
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
