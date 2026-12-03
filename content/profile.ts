import type { Profile } from "./types";
import { duo } from "./types";

/**
 * Qui tient la manette. Le mot `backdrop` est celui qui s'affiche en géant et
 * très pâle derrière l'appareil.
 */
export const profile: Profile = {
  firstName: "Sammy",
  backdrop: "Sammy's GamePad",
  deviceName: "GamePad",
  title: duo(
    "Student in economics and management — mathematics, computer science, quantitative finance",
    "Étudiant en économie et gestion — mathématiques, informatique, finance quantitative",
  ),

  /** Laisse vide tant que tu n'as pas choisi l'adresse à afficher publiquement. */
  email: "",

  independance: duo(
    "Independent fan-made project, not affiliated with anyone — interface, icons and sounds drawn here.",
    "Projet indépendant, sans affiliation — interface, icônes et sons dessinés ici.",
  ),

  city: {
    name: "Paris",
    latitude: 48.8566,
    longitude: 2.3522,
    timezone: "Europe/Paris",
  },

  dock: [
    { label: "GitHub", href: "https://github.com/sammytooeasy", kind: "github" },
    // Colle l'URL de ton profil : tant qu'elle est vide, la tuile le signale.
    { label: "LinkedIn", href: "", kind: "linkedin" },
    { label: "E-mail", href: "", kind: "email" },
  ],
};
