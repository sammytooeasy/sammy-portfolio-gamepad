import type { Profile } from "./types";
import { todo } from "./types";

/**
 * Qui tient la manette. Le mot `backdrop` est celui qui s'affiche en géant et
 * très pâle derrière l'appareil.
 */
export const profile: Profile = {
  firstName: "Sammy",
  backdrop: "Sammy's GamePad",
  deviceName: "GamePad",
  title: todo("ta ligne de présentation, par exemple « étudiant en X, je fais Y »"),

  /** Laisse vide tant que tu n'as pas choisi l'adresse à afficher publiquement. */
  email: "",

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
