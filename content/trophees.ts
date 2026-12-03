import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 11 — Vitrine. Les distinctions réellement obtenues, avec leur preuve.
 * Un trophee sans justificatif n'a rien à faire ici.
 */
export const trophees: AppDef = {
  slug: "trophees",
  name: "Vitrine",
  tagline: "Distinctions et jalons",
  icon: "trophee",
  tint: "citron",
  tv: {
    headline: "Vitrine",
    blurb: "Ce qui est acquis, et rien d'autre.",
  },
  sections: [
    {
      kind: "intro",
      lead: "La vitrine est vide pour l'instant : elle ne se remplira que de distinctions réellement obtenues, chacune avec son justificatif.",
    },
    {
      kind: "cards",
      title: "Distinctions",
      items: [
        {
          title: todo("intitulé exact de la distinction"),
          subtitle: todo("organisme qui la décerne"),
          meta: todo("date"),
          statut: "prevu",
          body: todo("le justificatif : lien vers le résultat officiel, le certificat, le classement"),
        },
      ],
    },
  ],
};
