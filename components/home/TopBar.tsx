"use client";

import { profile } from "@/content/profile";
import { useNavigation } from "@/lib/navigation";
import { useHorloge } from "@/lib/useHorloge";
import { useWeather } from "@/lib/useWeather";
import { CielArt } from "./IconArt";

const formatHeure = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" });
const formatJour = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short" });

/** La vignette du propriétaire, en haut à gauche, comme sur la console. */
function UserTile() {
  const initiale = profile.firstName.slice(0, 1).toUpperCase();
  return (
    <span className="flex items-center gap-2">
      <span className="relative flex aspect-square w-[clamp(22px,4cqw,36px)] items-center justify-center rounded-[22%] border border-white bg-white/70 shadow-[0_2px_6px_-2px_rgba(60,90,110,0.45),inset_0_1px_0_rgba(255,255,255,1)]">
        <span className="text-[clamp(10px,2cqw,16px)] leading-none font-extrabold text-cyan-deep">
          {initiale}
        </span>
        <span
          className="absolute -top-1 -right-1 h-[38%] w-[38%] rounded-full border-2 border-white bg-[linear-gradient(160deg,#ffb02e,#e07a0c)]"
          aria-hidden="true"
        />
      </span>
      <span className="hidden min-w-0 truncate text-[clamp(8px,1.2cqw,11px)] leading-tight font-semibold text-ink-soft @[460px]:block">
        {profile.firstName}
      </span>
    </span>
  );
}

/** Les points de pagination, au centre du bandeau. */
function PageDots() {
  const { page, nbPages, allerPage } = useNavigation();
  if (nbPages < 2) return null;

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: nbPages }, (_, index) => (
        <button
          key={index}
          type="button"
          onClick={() => allerPage(index)}
          aria-label={`Page ${index + 1} sur ${nbPages}`}
          aria-current={index === page ? "page" : undefined}
          className={
            "h-[7px] rounded-[2px] transition-all duration-200 " +
            (index === page
              ? "w-5 bg-cyan shadow-[0_1px_3px_rgba(22,182,221,0.6)]"
              : "w-[7px] bg-white/80 shadow-[inset_0_0_0_1px_rgba(120,150,165,0.35)] hover:bg-white")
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
  const heure = useHorloge(formatHeure);
  const jour = useHorloge(formatJour);

  return (
    <div
      className="flex items-center gap-2 rounded-full border border-white bg-white/65 py-[3px] pr-2 pl-2.5 shadow-[0_2px_6px_-2px_rgba(60,90,110,0.35),inset_0_1px_0_rgba(255,255,255,1)]"
      aria-label={`Heure et météo à ${name}`}
    >
      <span className="flex flex-col items-end leading-none">
        <span className="text-[clamp(10px,1.7cqw,14px)] font-semibold tabular-nums text-ink">
          {heure || " "}
        </span>
        <span className="mt-0.5 text-[clamp(7px,1.1cqw,10px)] text-ink-soft first-letter:uppercase">
          {jour || " "}
        </span>
      </span>

      <span className="h-5 w-px bg-ink/10" aria-hidden="true" />

      {etat.statut === "ok" ? (
        <span className="flex items-center gap-1">
          <CielArt name={etat.meteo.ciel} className="h-[clamp(13px,2.1cqw,19px)] w-[clamp(13px,2.1cqw,19px)] text-cyan-deep" />
          <span className="flex flex-col leading-none">
            <span className="text-[clamp(10px,1.7cqw,14px)] font-semibold tabular-nums text-ink">
              {Math.round(etat.meteo.temperature)}°
            </span>
            <span className="mt-0.5 text-[clamp(7px,1.1cqw,10px)] tabular-nums text-ink-soft">
              {Math.round(etat.meteo.min)}° / {Math.round(etat.meteo.max)}°
            </span>
          </span>
        </span>
      ) : (
        <span className="text-[clamp(8px,1.2cqw,11px)] text-ink-soft">
          {etat.statut === "chargement" ? "Météo…" : "Météo indispo."}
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
