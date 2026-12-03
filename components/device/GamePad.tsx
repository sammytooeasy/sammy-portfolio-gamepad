"use client";

import { useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useRendu } from "@/lib/affichage";
import { useNavigation } from "@/lib/navigation";
import { usePiste } from "@/lib/piste";
import { ContenuDalle } from "./ContenuDalle";
import { CAMERA } from "./three/mesures";
import { GamePadPlat } from "./GamePadPlat";
import type { Angles } from "./three/SceneManette";

/**
 * Three.js ne part qu'au moment où on en a besoin : il ne pèse rien sur le
 * premier chargement, et il n'est jamais rendu côté serveur.
 */
const SceneManette = dynamic(
  () => import("./three/SceneManette").then((module) => module.SceneManette),
  { ssr: false },
);

/* ------------------------------------------------------------- géométrie */

/**
 * Où tombe la dalle dans l'image, déduit de la caméra et des cotes de la
 * coque, une fois pour toutes.
 *
 * La caméra voit 2 × recul × tan(champ / 2) unités de haut, et cette
 * hauteur-là est exactement la hauteur de la boîte. Une unité du modèle vaut
 * donc ce rapport en pourcentage de la hauteur de la boîte, c'est-à-dire en
 * `cqh`. Les cotes ci-dessous ne sont que ce calcul appliqué aux mesures de
 * `three/mesures.ts` : changer la caméra déplace la dalle avec elle.
 */
const UNITE =
  100 / (2 * CAMERA.recul * Math.tan((CAMERA.champ * Math.PI) / 360));
const cqh = (unites: number) => `${(unites * UNITE).toFixed(3)}cqh`;

const VUE = {
  perspective: cqh(CAMERA.recul),
  largeur: cqh(15.1),
  hauteur: cqh(8.5),
  /** La dalle est un peu au-dessus du centre de la coque. */
  montee: cqh(0.2),
  /** Et un peu en avant : l'épaisseur de la coque plus le verre. */
  avance: cqh(1.4 / 2 + 0.38 + 0.03),
} as const;

/* ------------------------------------------------------------ balancement */

const AMPLEUR_MENU = 0.085;
const AMPLEUR_LECTURE = 0.028;
const REPOS = 0.00004;

/**
 * Le balancement au passage de la souris, calculé une seule fois pour les
 * deux rendus : la géométrie lit les angles, la dalle les applique en CSS.
 * Ils ne peuvent donc pas se désaligner.
 *
 * Faible par nature, et plus faible encore quand une app est ouverte : à ce
 * moment-là on lit, et un texte qui bouge se lit mal. Coupé net si le système
 * demande moins de mouvement.
 */
function useBalancement(boite: RefObject<HTMLDivElement | null>, ouvert: boolean) {
  const angles = useRef<Angles>({ x: 0, y: 0 });
  const reduit = useReducedMotion();

  useEffect(() => {
    const element = boite.current;
    if (!element) return;

    if (reduit) {
      angles.current.x = 0;
      angles.current.y = 0;
      element.style.setProperty("--rx", "0deg");
      element.style.setProperty("--ry", "0deg");
      return;
    }

    const ampleur = ouvert ? AMPLEUR_LECTURE : AMPLEUR_MENU;
    const cible = { x: 0, y: 0 };
    let image = 0;

    const boucle = () => {
      const viseeX = -cible.y * ampleur * 0.6;
      const viseeY = cible.x * ampleur;
      const reste =
        Math.abs(viseeX - angles.current.x) + Math.abs(viseeY - angles.current.y);

      angles.current.x += (viseeX - angles.current.x) * 0.08;
      angles.current.y += (viseeY - angles.current.y) * 0.08;

      // Le sens de rotation autour de l'axe horizontal est inversé entre CSS
      // et trois dimensions : en CSS un angle positif éloigne le haut.
      const degres = 180 / Math.PI;
      element.style.setProperty("--rx", `${-angles.current.x * degres}deg`);
      element.style.setProperty("--ry", `${angles.current.y * degres}deg`);

      // On s'arrête dès que c'est stabilisé : rien ne tourne pendant que la
      // page est au repos.
      image = reste > REPOS ? requestAnimationFrame(boucle) : 0;
    };

    const suivre = (evenement: PointerEvent) => {
      cible.x = (evenement.clientX / window.innerWidth - 0.5) * 2;
      cible.y = (evenement.clientY / window.innerHeight - 0.5) * 2;
      if (!image) image = requestAnimationFrame(boucle);
    };

    window.addEventListener("pointermove", suivre);
    return () => {
      window.removeEventListener("pointermove", suivre);
      if (image) cancelAnimationFrame(image);
    };
  }, [boite, ouvert, reduit]);

  return angles;
}

/* ----------------------------------------------------------------- manette */

/**
 * La manette. Deux rendus, une seule interface : la coque en volume sur grand
 * écran quand le navigateur a du WebGL, la coquille plate partout ailleurs.
 * La dalle est le même DOM dans les deux cas, simplement posée par-dessus le
 * canevas et inclinée avec lui.
 */
export function GamePad({ children }: { children: ReactNode }) {
  const rendu = useRendu();
  const navigation = useNavigation();
  const piste = usePiste();
  const boite = useRef<HTMLDivElement>(null);
  const angles = useBalancement(boite, navigation.slugOuvert !== null);

  if (rendu === "plat") return <GamePadPlat>{children}</GamePadPlat>;

  return (
    <div
      ref={boite}
      className="relative z-10 aspect-[1.9] w-[min(96vw,1400px,190vh)] [container-type:size]"
      style={{ perspective: VUE.perspective }}
    >
      <SceneManette navigation={navigation} angles={angles} />

      {/* La dalle, dans le DOM de la page, inclinée du même angle que la
          coque qu'elle recouvre. */}
      <div
        className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]"
        style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
      >
        <div
          id="dalle-tactile"
          data-piste={piste}
          data-etat={navigation.etat}
          className="glass @container pointer-events-auto absolute top-1/2 left-1/2 overflow-hidden"
          style={{
            width: VUE.largeur,
            height: VUE.hauteur,
            transform: `translate(-50%, -50%) translateY(-${VUE.montee}) translateZ(${VUE.avance})`,
          }}
        >
          <ContenuDalle>{children}</ContenuDalle>
        </div>
      </div>
    </div>
  );
}
