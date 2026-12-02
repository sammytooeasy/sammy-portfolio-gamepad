"use client";

import { useRef, useState } from "react";
import { useNavigation, type Direction } from "@/lib/navigation";

const SEUIL = 0.42; // part du rayon à franchir pour déclencher un déplacement
const REPETITION = 220; // millisecondes entre deux déplacements maintenus

/**
 * Le stick. On le pousse à la souris ou au doigt : il s'incline et déplace la
 * sélection. Au clavier, les flèches font déjà le même travail.
 */
export function Stick({ className = "", label }: { className?: string; label: string }) {
  const { deplacer } = useNavigation();
  const socle = useRef<HTMLDivElement>(null);
  const dernier = useRef(0);
  const [inclinaison, setInclinaison] = useState({ x: 0, y: 0 });

  const pousser = (clientX: number, clientY: number) => {
    const boite = socle.current?.getBoundingClientRect();
    if (!boite) return;

    const rayon = boite.width / 2;
    const dx = (clientX - (boite.left + rayon)) / rayon;
    const dy = (clientY - (boite.top + rayon)) / rayon;
    const distance = Math.hypot(dx, dy);
    const facteur = distance > 1 ? 1 / distance : 1;

    setInclinaison({ x: dx * facteur, y: dy * facteur });
    if (distance < SEUIL) return;

    const maintenant = Date.now();
    if (maintenant - dernier.current < REPETITION) return;
    dernier.current = maintenant;

    const direction: Direction =
      Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "droite" : "gauche") : dy > 0 ? "bas" : "haut";
    deplacer(direction);
  };

  const relacher = () => setInclinaison({ x: 0, y: 0 });

  return (
    <div
      ref={socle}
      className={
        "relative aspect-square touch-none rounded-full bg-gradient-to-b from-shell-300 to-shell-400 " +
        "shadow-[inset_0_3px_7px_rgba(20,26,45,0.4),0_1px_0_rgba(255,255,255,0.8)] " +
        className
      }
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        dernier.current = 0;
        pousser(event.clientX, event.clientY);
      }}
      onPointerMove={(event) => {
        if (event.buttons === 0) return;
        pousser(event.clientX, event.clientY);
      }}
      onPointerUp={relacher}
      onPointerCancel={relacher}
      onPointerLeave={relacher}
    >
      <button
        type="button"
        aria-label={label}
        tabIndex={-1}
        className="absolute inset-[14%] rounded-full bg-gradient-to-b from-white to-shell-300 transition-transform duration-100 ease-out
          shadow-[inset_0_-2px_4px_rgba(20,26,45,0.25),inset_0_2px_2px_rgba(255,255,255,0.95),0_3px_6px_rgba(20,26,45,0.3)]"
        style={{
          transform: `translate(${inclinaison.x * 11}%, ${inclinaison.y * 11}%) scale(${
            1 - Math.hypot(inclinaison.x, inclinaison.y) * 0.03
          })`,
        }}
      >
        <span
          className="absolute inset-[26%] rounded-full bg-shell-ink/10 shadow-[inset_0_1px_2px_rgba(20,26,45,0.2)]"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
