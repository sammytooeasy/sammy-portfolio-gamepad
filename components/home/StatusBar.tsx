"use client";

import { useEffect, useState } from "react";

/** Horloge en direct, à l'heure du visiteur. */
function useHeure() {
  const [heure, setHeure] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" });
    const tic = () => setHeure(format.format(new Date()));
    tic();
    const timer = window.setInterval(tic, 10_000);
    return () => window.clearInterval(timer);
  }, []);

  return heure;
}

/** Barre haute de la dalle : heure à gauche, témoins à droite. */
export function StatusBar({ titre }: { titre?: string }) {
  const heure = useHeure();

  return (
    <div className="flex items-center justify-between px-1 text-white/85">
      <span className="min-w-14 text-xs font-semibold tabular-nums" aria-label="Heure">
        {/* Rien au premier rendu : l'heure du serveur n'est pas celle du visiteur. */}
        {heure ?? " "}
      </span>

      {titre ? (
        <span className="truncate text-[11px] font-medium tracking-wide text-white/60 uppercase">
          {titre}
        </span>
      ) : null}

      <span className="flex min-w-14 items-center justify-end gap-1.5" aria-hidden="true">
        {/* Témoins décoratifs, dessinés : réseau puis batterie. */}
        <svg viewBox="0 0 20 12" className="h-2.5 w-4 fill-current">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" opacity="0.4" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-2.5 w-5">
          <rect
            x="0.8"
            y="0.8"
            width="21"
            height="10.4"
            rx="3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            opacity="0.6"
          />
          <rect x="2.6" y="2.6" width="13" height="6.8" rx="1.6" fill="currentColor" />
          <path d="M23.4 4.2v3.6a2 2 0 0 0 0-3.6Z" fill="currentColor" opacity="0.6" />
        </svg>
      </span>
    </div>
  );
}
