"use client";

import { resoudre } from "@/lib/langue";
import { useMots } from "@/lib/mots";
import { useLangue } from "@/lib/useLangue";
import { isTodo, type Text } from "@/content/types";

/**
 * Affiche un texte du dossier /content, dans la langue de la page.
 *
 * Deux manques possibles, et le site montre les deux plutôt que d'en cacher
 * un : ce que Sammy n'a pas encore écrit, et ce qu'il a écrit en français
 * sans l'avoir traduit. Le second affiche quand même la phrase française —
 * une phrase lisible marquée « à traduire » vaut mieux qu'un trou.
 */
export function Txt({ value, className }: { value: Text; className?: string }) {
  const langue = useLangue();
  const mots = useMots();

  if (isTodo(value)) return <ACompleter hint={value.todo} className={className} />;

  const { texte, aTraduire } = resoudre(value, langue);
  if (!aTraduire) return <span className={className}>{texte}</span>;

  return (
    <span className={className} lang="fr">
      <span
        title={mots.aTraduireQuoi}
        className="mr-1.5 rounded border border-dashed border-sky-400/70 px-1 py-px align-[0.08em] text-[0.74em] font-semibold tracking-[0.1em] text-sky-600 uppercase"
      >
        {mots.aTraduire}
      </span>
      {texte}
    </span>
  );
}

export function ACompleter({ hint, className = "" }: { hint: string; className?: string }) {
  const mots = useMots();

  return (
    <span
      className={
        "inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-md border border-dashed " +
        "border-amber-400/80 bg-amber-100/90 px-2 py-0.5 text-[0.78em] leading-snug text-amber-950 " +
        className
      }
    >
      <span className="text-[0.86em] font-semibold tracking-[0.12em] text-amber-700 uppercase">
        {mots.aCompleter}
      </span>
      {/* L'indication est adressée à Sammy, pas au visiteur : elle reste en
          français, la langue dans laquelle il écrit son contenu. */}
      <span className="opacity-90" lang="fr">
        {hint}
      </span>
    </span>
  );
}

/** Variante bloc, pour un paragraphe entier. */
export function TxtBloc({ value, className = "" }: { value: Text; className?: string }) {
  return (
    <p className={className}>
      <Txt value={value} />
    </p>
  );
}
