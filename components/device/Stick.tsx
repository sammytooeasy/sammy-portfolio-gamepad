"use client";

import { useRef, useState } from "react";
import { useNavigation, type Direction } from "@/lib/navigation";

const SEUIL = 0.42; // part du rayon à franchir pour déclencher un déplacement
const REPETITION = 200; // millisecondes entre deux déplacements maintenus

/**
 * Un stick circulaire : une cuvette blanche et un capuchon bombé qui s'incline
 * sous le doigt. On le pousse à la souris ou au doigt ; au clavier, les
 * flèches font déjà le même travail.
 */
export function Stick({
  className = "",
  label,
}: {
  className?: string;
  label: string;
}) {
  const { deplacer } = useNavigation();
  const cuvette = useRef<HTMLDivElement>(null);
  const dernier = useRef(0);
  const [inclinaison, setInclinaison] = useState({ x: 0, y: 0 });

  const pousser = (clientX: number, clientY: number) => {
    const boite = cuvette.current?.getBoundingClientRect();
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
      Math.abs(dx) > Math.abs(dy)
        ? dx > 0
          ? "droite"
          : "gauche"
        : dy > 0
          ? "bas"
          : "haut";
    deplacer(direction);
  };

  const relacher = () => setInclinaison({ x: 0, y: 0 });
  const amplitude = Math.hypot(inclinaison.x, inclinaison.y);

  return (
    <div className={className}>
      <div
        ref={cuvette}
        className={
          "relative aspect-square w-full touch-none rounded-full " +
          "bg-[radial-gradient(circle_at_50%_38%,#ffffff_0%,#f1f2f6_52%,#d9dce3_100%)] " +
          "shadow-[inset_0_2px_5px_rgba(120,128,142,0.45),inset_0_-1px_0_rgba(255,255,255,0.9),0_1px_0_rgba(255,255,255,0.8)]"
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
          className="absolute inset-[16%] rounded-full transition-transform duration-100 ease-out
          bg-[radial-gradient(circle_at_50%_32%,#ffffff_0%,#fafbfc_46%,#e4e7ec_100%)]
          shadow-[0_2px_4px_rgba(120,128,142,0.5),inset_0_-2px_3px_rgba(150,156,168,0.28),inset_0_2px_2px_rgba(255,255,255,1)]"
          style={{
            transform: `translate(${inclinaison.x * 13}%, ${inclinaison.y * 13}%) scale(${1 - amplitude * 0.035})`,
          }}
        >
          {/* La gorge annulaire du capuchon. */}
          <span
            className="absolute inset-[18%] rounded-full shadow-[inset_0_1px_2px_rgba(140,147,160,0.35)]"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
