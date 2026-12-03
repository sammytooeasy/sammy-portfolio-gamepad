import Link from "next/link";

/** Page inconnue : on la rend sur la dalle, sans sortir de l'appareil. */
export default function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[color:var(--menu-texte-doux)] uppercase">Erreur 404</p>
      <h1 className="text-xl font-semibold text-[color:var(--menu-texte)]">Cette app n&apos;existe pas</h1>
      <p className="max-w-sm text-sm text-[color:var(--menu-texte-doux)]">
        L&apos;adresse ne correspond à aucune icône de l&apos;écran d&apos;accueil.
      </p>
      <Link
        href="/"
        className="rounded-full border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-4 py-1.5 text-sm font-medium text-[color:var(--menu-accent)] shadow-[var(--menu-tuile-ombre)] transition-colors hover:border-[color:var(--menu-accent)]"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
