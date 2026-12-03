import type { AppDef } from "./types";
import { duo, todo } from "./types";

/**
 * App 11 — Vitrine. Les socles sont dessinés vides tant que rien n'a été
 * obtenu : une vitrine qui n'a rien à montrer doit se voir comme telle.
 * Une distinction sans justificatif n'a rien à faire ici.
 */
export const trophees: AppDef = {
  slug: "trophees",
  name: duo("Trophies", "Vitrine"),
  tagline: duo("Awards and milestones", "Distinctions et jalons"),
  icon: "trophee",
  tint: "citron",
  tv: {
    headline: duo("Trophy case", "Vitrine"),
    blurb: duo("What has been earned, and nothing else.", "Ce qui est acquis, et rien d'autre."),
  },
  sections: [
    {
      kind: "intro",
      lead: duo(
        "The case is empty for now: it will only fill with awards actually earned, each with its supporting document.",
        "La vitrine est vide pour l'instant : elle ne se remplira que de distinctions réellement obtenues, chacune avec son justificatif.",
      ),
    },
    {
      kind: "vitrine",
      title: duo("Plinths", "Socles"),
      legende: duo(
        "A plinth gets filled the day the award exists, not before.",
        "Un socle se remplit le jour où la distinction existe, pas avant.",
      ),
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
