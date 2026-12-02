/**
 * Météo de Paris par Open-Meteo : pas de clé, pas de compte, pas de cookie.
 */

export type Ciel =
  | "soleil"
  | "peu-nuageux"
  | "nuages"
  | "brouillard"
  | "bruine"
  | "pluie"
  | "averse"
  | "neige"
  | "orage";

export type Meteo = {
  temperature: number;
  min: number;
  max: number;
  ciel: Ciel;
  libelle: string;
};

/** Codes WMO renvoyés par Open-Meteo, regroupés en neuf ciels. */
const CIELS: { codes: number[]; ciel: Ciel; libelle: string }[] = [
  { codes: [0], ciel: "soleil", libelle: "Dégagé" },
  { codes: [1, 2], ciel: "peu-nuageux", libelle: "Peu nuageux" },
  { codes: [3], ciel: "nuages", libelle: "Couvert" },
  { codes: [45, 48], ciel: "brouillard", libelle: "Brouillard" },
  { codes: [51, 53, 55, 56, 57], ciel: "bruine", libelle: "Bruine" },
  { codes: [61, 63, 65, 66, 67], ciel: "pluie", libelle: "Pluie" },
  { codes: [80, 81, 82], ciel: "averse", libelle: "Averses" },
  { codes: [71, 73, 75, 77, 85, 86], ciel: "neige", libelle: "Neige" },
  { codes: [95, 96, 99], ciel: "orage", libelle: "Orage" },
];

export function lireCode(code: number): { ciel: Ciel; libelle: string } {
  const trouve = CIELS.find((entry) => entry.codes.includes(code));
  return trouve ? { ciel: trouve.ciel, libelle: trouve.libelle } : { ciel: "nuages", libelle: "Variable" };
}

type Reponse = {
  current?: { temperature_2m?: number; weather_code?: number };
  daily?: { temperature_2m_max?: number[]; temperature_2m_min?: number[] };
};

export async function fetchMeteo(
  latitude: number,
  longitude: number,
  timezone: string,
  signal?: AbortSignal,
): Promise<Meteo> {
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set("current", "temperature_2m,weather_code");
  url.searchParams.set("daily", "temperature_2m_max,temperature_2m_min");
  url.searchParams.set("timezone", timezone);
  url.searchParams.set("forecast_days", "1");

  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Open-Meteo a répondu ${response.status}`);

  const data = (await response.json()) as Reponse;
  const code = data.current?.weather_code ?? 3;
  const temperature = data.current?.temperature_2m;
  const max = data.daily?.temperature_2m_max?.[0];
  const min = data.daily?.temperature_2m_min?.[0];
  if (temperature === undefined || max === undefined || min === undefined) {
    throw new Error("Réponse Open-Meteo incomplète");
  }

  return { temperature, min, max, ...lireCode(code) };
}
