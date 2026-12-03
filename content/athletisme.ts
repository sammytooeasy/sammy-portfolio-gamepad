import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 08 — Club d'athlétisme. Records personnels et courses. Les temps
 * ci-dessous sont rapportés par Sammy ; aucun lien vers un résultat officiel
 * n'est publié tant qu'il n'a pas été fourni.
 */
export const athletisme: AppDef = {
  slug: "athletisme",
  name: "Athlétisme",
  tagline: "Records et courses",
  icon: "chrono",
  tint: "corail",
  tv: {
    headline: "Club d'athlétisme",
    blurb: "Demi-fond et fond.",
  },
  sections: [
    {
      kind: "intro",
      lead: "Records personnels sur piste et sur route.",
      body: "Temps rapportés par mes soins. Les liens vers les résultats officiels s'ajouteront course par course.",
    },
    {
      kind: "barres",
      title: "Records personnels",
      legende:
        "La barre donne l'allure moyenne du record, de 0 à 24 km/h, pour que les distances se comparent ; le chiffre au bout est le temps. Temps rapportés par mes soins.",
      items: [
        // Allures calculées depuis les temps : 800 / 131,9 s, 1500 / 268,54 s,
        // 3000 / 595 s et 10 000 / 2310 s, converties en km/h.
        { label: "800 m", valeur: 21.8, max: 24, affiche: "2:11.9", statut: "declare" },
        { label: "1 500 m", valeur: 20.1, max: 24, affiche: "4:28.54", statut: "declare" },
        { label: "3 000 m", valeur: 18.2, max: 24, affiche: "9:55", statut: "declare" },
        { label: "10 km", valeur: 15.6, max: 24, affiche: "38:30", statut: "declare" },
      ],
    },
    {
      kind: "cards",
      title: "Courses",
      items: [
        {
          title: todo("nom de la course"),
          subtitle: todo("lieu"),
          meta: todo("date"),
          statut: "declare",
          body: todo("temps, place, et le lien vers le résultat officiel s'il existe"),
        },
      ],
    },
    {
      kind: "note",
      body: "Les courbes d'évolution par distance et le filtre piste / route / cross arriveront quand il y aura une série de courses a tracer.",
    },
  ],
};
