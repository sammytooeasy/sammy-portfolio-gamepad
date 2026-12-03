import type { AppDef } from "./types";
import { todo } from "./types";

/**
 * App 11 — Vitrine. Les socles sont dessinés vides tant que rien n'a été
 * obtenu : une vitrine qui n'a rien à montrer doit se voir comme telle.
 * Une distinction sans justificatif n'a rien à faire ici.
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
      kind: "vitrine",
      title: "Socles",
      legende: "Un socle se remplit le jour où la distinction existe, pas avant.",
      items: [
        {
          titre: todo("intitulé exact de la distinction"),
          decerne: todo("organisme qui la décerne"),
          date: todo("date"),
          preuve: todo("lien vers le résultat officiel, le certificat ou le classement"),
          statut: "prevu",
        },
        {
          titre: todo("deuxième socle, si tu en as une autre"),
          statut: "prevu",
        },
        {
          titre: todo("troisième socle"),
          statut: "prevu",
        },
      ],
    },
  ],
};
