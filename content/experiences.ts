import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 13 — Expériences. Stages, recherche, projets professionnels. Une
 * candidature n'est pas une experience : seules les missions réellement
 * effectuées figurent ici.
 */
export const experiences: AppDef = {
  slug: "experiences",
  name: "Expériences",
  tagline: "Stages, recherche, missions",
  icon: "mallette",
  tint: "graphite",
  tv: {
    headline: "Expériences",
    blurb: "Ce que j'ai fait, pour qui, et ce que ça a produit.",
  },
  sections: [
    {
      kind: "intro",
      lead: todo("une phrase sur le type de mission que tu cherches"),
    },
    {
      kind: "timeline",
      title: "Parcours",
      items: [
        {
          title: todo("intitulé du poste"),
          org: todo("entreprise ou laboratoire"),
          period: todo("mois année — mois année"),
          place: todo("ville, pays"),
          statut: "prevu",
          body: todo("tes responsabilités réelles, ce que tu as produit, et le résultat"),
        },
      ],
    },
    {
      kind: "cards",
      title: "Compétences",
      items: [{ title: todo("une compétence, et à quel niveau tu la situes honnêtement") }],
    },
  ],
};
