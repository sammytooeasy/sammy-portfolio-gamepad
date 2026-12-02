import { isTodo, type Text } from "@/content/types";

/**
 * Affiche un texte du dossier /content. Si Sammy ne l'a pas encore écrit, on
 * ne meuble pas : on affiche un « à compléter » visible avec l'indication de
 * ce qu'il faut mettre.
 */
export function Txt({ value, className }: { value: Text; className?: string }) {
  if (isTodo(value)) return <ACompleter hint={value.todo} className={className} />;
  return <span className={className}>{value}</span>;
}

export function ACompleter({ hint, className = "" }: { hint: string; className?: string }) {
  return (
    <span
      className={
        "inline-flex flex-wrap items-baseline gap-x-2 gap-y-1 rounded-md border border-dashed " +
        "border-amber-400/80 bg-amber-100/90 px-2 py-0.5 text-[0.78em] leading-snug text-amber-950 " +
        className
      }
    >
      <span className="text-[0.86em] font-semibold tracking-[0.12em] text-amber-700 uppercase">
        À compléter
      </span>
      <span className="opacity-90">{hint}</span>
    </span>
  );
}

/** Variante bloc, pour un paragraphe entier qui reste à écrire. */
export function TxtBloc({ value, className = "" }: { value: Text; className?: string }) {
  if (isTodo(value)) {
    return (
      <p className={className}>
        <ACompleter hint={value.todo} />
      </p>
    );
  }
  return <p className={className}>{value}</p>;
}
