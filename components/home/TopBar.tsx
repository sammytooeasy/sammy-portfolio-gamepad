"use client";

import { profile } from "@/content/profile";
import type { Langue } from "@/lib/langue";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import { useLangue } from "@/lib/useLangue";
import { useHorloge } from "@/lib/useHorloge";
import { useWeather } from "@/lib/useWeather";
import { CielArt } from "./IconArt";

const formatHeure: Record<Langue, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }),
  fr: new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" }),
};
const formatJour: Record<Langue, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short" }),
  fr: new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" }),
};

/** La vignette du propriétaire, en haut à gauche, comme sur la console. */
function UserTile() {
  const initiale = profile.firstName.slice(0, 1).toUpperCase();
  return (
    <span className="flex items-center gap-2">
      <span className="relative flex aspect-square w-[clamp(28px,5.4cqw,52px)] items-center justify-center rounded-[22%] border border-[color:var(--menu-barre-bord)] bg-[color:var(--menu-barre-fond)] shadow-[0_2px_6px_-2px_rgba(20,40,55,0.3)]">
        <span className="text-[clamp(13px,2.6cqw,23px)] leading-none font-extrabold text-[color:var(--menu-accent)]">
          {initiale}
        </span>
        <span
          className="absolute -top-1 -right-1 h-[38%] w-[38%] rounded-full border-2 border-white bg-[linear-gradient(160deg,#ffb02e,#e07a0c)]"
          aria-hidden="true"
        />
      </span>
      <span className="hidden min-w-0 truncate text-[clamp(8px,1.2cqw,11px)] leading-tight font-semibold text-[color:var(--menu-texte-doux)] @[460px]:block">
        {profile.firstName}
      </span>
    </span>
  );
}

/** Les points de pagination, au centre du bandeau. */
function PageDots() {
  const { page, nbPages, allerPage } = useNavigation();
  const mots = useMots();

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: nbPages }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => allerPage(index)}
          aria-label={`${mots.page} ${index + 1} ${mots.sur} ${nbPages}`}
          aria-current={index === page ? "page" : undefined}
          className={
            "h-[7px] rounded-[2px] transition-all duration-200 " +
            (index === page
              ? "w-5 bg-[color:var(--menu-accent)]"
              : "w-[7px] bg-[color:var(--menu-texte-doux)] opacity-40 hover:opacity-70")
          }
        />
      ))}
    </div>
  );
}

/** Heure, date et météo de Paris, en une pastille de verre. */
function ClockWeather() {
  const { name, latitude, longitude, timezone } = profile.city;
  const etat = useWeather(latitude, longitude, timezone);
  const langue = useLangue();
  const mots = useMots();
  const heure = useHorloge(formatHeure[langue]);
  const jour = useHorloge(formatJour[langue]);

  return (
    <div
      className="flex items-center gap-2 rounded-full border border-[color:var(--menu-barre-bord)] bg-[color:var(--menu-barre-fond)] py-[3px] pr-2 pl-2.5 shadow-[0_2px_6px_-2px_rgba(20,40,55,0.3)]"
      aria-label={`${mots.heureEtMeteo} ${name}`}
    >
      <span className="flex flex-col items-end leading-none">
        <span className="text-[clamp(10px,1.7cqw,14px)] font-semibold tabular-nums text-[color:var(--menu-texte)]">
          {heure || " "}
        </span>
        <span className="mt-0.5 text-[clamp(7px,1.1cqw,10px)] text-[color:var(--menu-texte-doux)] first-letter:uppercase">
          {jour || " "}
        </span>
      </span>

      <span className="h-5 w-px bg-[color:var(--menu-texte-doux)] opacity-25" aria-hidden="true" />

      {etat.statut === "ok" ? (
        <span className="flex items-center gap-1">
          <CielArt name={etat.meteo.ciel} className="h-[clamp(13px,2.1cqw,19px)] w-[clamp(13px,2.1cqw,19px)] text-[color:var(--menu-accent)]" />
          <span className="flex flex-col leading-none">
            <span className="text-[clamp(10px,1.7cqw,14px)] font-semibold tabular-nums text-[color:var(--menu-texte)]">
              {Math.round(etat.meteo.temperature)}°
            </span>
            <span className="mt-0.5 text-[clamp(7px,1.1cqw,10px)] tabular-nums text-[color:var(--menu-texte-doux)]">
              {Math.round(etat.meteo.min)}° / {Math.round(etat.meteo.max)}°
            </span>
          </span>
        </span>
      ) : (
        <span className="text-[clamp(8px,1.2cqw,11px)] text-[color:var(--menu-texte-doux)]">
          {etat.statut === "chargement" ? mots.meteoChargement : mots.meteoIndispo}
        </span>
      )}
    </div>
  );
}

/** Le bandeau du haut : le propriétaire, les pages, l'heure et la météo. */
export function TopBar() {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2">
      <UserTile />
      <PageDots />
      <ClockWeather />
    </div>
  );
}
