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
      kind: "figures",
      title: "Records personnels",
      items: [
        { label: "800 m", value: "2:11.9", statut: "declare" },
        { label: "1 500 m", value: "4:28.54", statut: "declare" },
        { label: "3 000 m", value: "9:55", statut: "declare" },
        { label: "10 km", value: "38:30", statut: "declare" },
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
