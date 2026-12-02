"use client";

import { useEffect, useState } from "react";
import { fetchMeteo, type Meteo } from "./weather";

type Etat = { statut: "chargement" } | { statut: "ok"; meteo: Meteo } | { statut: "indisponible" };

/** Relit la météo toutes les quinze minutes ; en cas d'échec, le dit au lieu de disparaître. */
export function useWeather(latitude: number, longitude: number, timezone: string): Etat {
  const [etat, setEtat] = useState<Etat>({ statut: "chargement" });

  useEffect(() => {
    const controller = new AbortController();
    let vivant = true;

    const charger = async () => {
      try {
        const meteo = await fetchMeteo(latitude, longitude, timezone, controller.signal);
        if (vivant) setEtat({ statut: "ok", meteo });
      } catch {
        if (vivant) setEtat({ statut: "indisponible" });
      }
    };

    void charger();
    const timer = window.setInterval(charger, 15 * 60 * 1000);
    return () => {
      vivant = false;
      controller.abort();
      window.clearInterval(timer);
    };
  }, [latitude, longitude, timezone]);

  return etat;
}
