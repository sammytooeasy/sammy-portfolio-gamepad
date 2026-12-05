import type { ComponentType } from "react";
import type { Langue } from "@/lib/langue";
import CommentEcrireEn from "./comment-ecrire.en.mdx";
import CommentEcrireFr from "./comment-ecrire.fr.mdx";

/**
 * Les `.mdx` eux-mêmes, rangés par slug puis par langue.
 *
 * Ce fichier est le seul à importer du MDX, et seule la page d'un texte
 * l'importe : le registre `content/textes.ts` reste du TypeScript ordinaire,
 * lisible par Node — donc par les tests — et une app qui liste ses textes ne
 * charge pas leur contenu pour autant.
 */
export const contenus: Record<string, Record<Langue, ComponentType>> = {
  "comment-ecrire": { en: CommentEcrireEn, fr: CommentEcrireFr },
};
