"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { useWeather } from "@/lib/useWeather";
import { CielArt } from "./IconArt";

const arrondi = (valeur: number) => `${Math.round(valeur)}°`;

/** Date du jour en toutes lettres, côté client seulement. */
function useJour() {
  const [jour, setJour] = useState<string | null>(null);
  useEffect(() => {
    setJour(
      new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(
        new Date(),
      ),
    );
  }, []);
  return jour;
}

/**
 * Météo de Paris, widget à la mode des écrans d'accueil. Quand Open-Meteo ne
 * répond pas, la tuile reste en place et le dit, plutôt que de disparaître.
 */
export function WeatherWidget({ className = "" }: { className?: string }) {
  const { name, latitude, longitude, timezone } = profile.city;
  const etat = useWeather(latitude, longitude, timezone);
  const jour = useJour();

  return (
    <section
      aria-label={`Météo à ${name}`}
      className={
        "relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 " +
        "bg-slate-900/45 p-3 text-white backdrop-blur-md " +
        className
      }
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold tracking-wide text-white/90">{name}</p>
          <p className="truncate text-[10px] text-white/50 first-letter:uppercase">{jour ?? " "}</p>
        </div>
        {etat.statut === "ok" ? (
          <CielArt name={etat.meteo.ciel} className="h-8 w-8 shrink-0 text-white/85" />
        ) : (
          <span className="h-8 w-8 shrink-0 rounded-full bg-white/10" />
        )}
      </div>

      {etat.statut === "ok" ? (
        <>
          <p className="mt-1 text-4xl leading-none font-light tabular-nums">
            {arrondi(etat.meteo.temperature)}
          </p>
          <p className="mt-1 text-[11px] text-white/70">
            {etat.meteo.libelle}
            <span className="mx-1 text-white/30">·</span>
            <span className="tabular-nums">
              max {arrondi(etat.meteo.max)} / min {arrondi(etat.meteo.min)}
            </span>
          </p>
        </>
      ) : etat.statut === "chargement" ? (
        <p className="mt-2 text-[11px] text-white/45">Relevé en cours…</p>
      ) : (
        <p className="mt-2 text-[11px] text-white/45">Météo indisponible pour le moment.</p>
      )}
    </section>
  );
}
