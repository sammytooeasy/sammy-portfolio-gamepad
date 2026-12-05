"use client";

import katex from "katex";
import { Fragment, useMemo } from "react";

/**
 * Les formules, écrites dans /content entre dollars : `$\lambda^k$` en ligne,
 * `$$ … $$` en bloc. Elles marchent donc partout où un texte du contenu passe
 * par `<Txt>` — une intro, une ligne de fiche, une page de carnet — sans que
 * /content ait à connaître un type de plus.
 *
 * **Sortie MathML, pas HTML.** KaTeX sait produire les deux. Sa sortie HTML
 * est mieux composée, mais elle réclame sa feuille de style et vingt-trois
 * fichiers de police ; sa sortie MathML ne réclame rien du tout : le
 * navigateur la compose lui-même, avec ses propres polices, et les
 * technologies d'assistance la lisent comme des mathématiques au lieu d'ânonner
 * des lettres. Pour ce site — quelques formules dans un portfolio, pas un
 * manuel — c'est le bon marché. Revenir à la sortie complète tient en une
 * ligne ici, plus l'import de `katex/dist/katex.min.css`.
 *
 * Une erreur de syntaxe n'efface rien : `throwOnError: false` laisse KaTeX
 * afficher la source fautive en rouge. Mieux vaut voir sa coquille que voir
 * un trou.
 */
function rendre(tex: string, bloc: boolean): string {
  return katex.renderToString(tex, {
    output: "mathml",
    displayMode: bloc,
    throwOnError: false,
  });
}

/** Découpe un texte en morceaux ordinaires et en formules. */
export type Morceau = { tex?: string; bloc?: boolean; texte?: string };

const DELIMITEURS = /(\$\$[^$]+\$\$|\$[^$\n]+\$)/g;

export function decouper(valeur: string): Morceau[] {
  if (!valeur.includes("$")) return [{ texte: valeur }];

  return valeur
    .split(DELIMITEURS)
    .filter((part) => part !== "")
    .map((part) => {
      if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
        return { tex: part.slice(2, -2).trim(), bloc: true };
      }
      if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
        return { tex: part.slice(1, -1).trim(), bloc: false };
      }
      return { texte: part };
    });
}

/** Vrai si le texte contient au moins une formule à composer. */
export const aUneFormule = (valeur: string): boolean => DELIMITEURS.test(valeur);

export function Formules({ valeur }: { valeur: string }) {
  const morceaux = useMemo(() => decouper(valeur), [valeur]);

  return (
    <>
      {morceaux.map((morceau, index) =>
        morceau.tex === undefined ? (
          <Fragment key={index}>{morceau.texte}</Fragment>
        ) : (
          <span
            key={index}
            className={morceau.bloc ? "my-2 block text-center" : "inline-block align-middle"}
            // Le HTML vient de KaTeX, à partir d'une source écrite dans
            // /content : il n'y a pas d'entrée de visiteur dans ce chemin.
            dangerouslySetInnerHTML={{ __html: rendre(morceau.tex, morceau.bloc ?? false) }}
          />
        ),
      )}
    </>
  );
}
