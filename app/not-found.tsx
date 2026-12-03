import Link from "next/link";

/** Page inconnue : on la rend sur la dalle, sans sortir de l'appareil. */
export default function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-ink-soft uppercase">Erreur 404</p>
      <h1 className="text-xl font-semibold text-ink">Cette app n&apos;existe pas</h1>
      <p className="max-w-sm text-sm text-ink-soft">
        L&apos;adresse ne correspond à aucune icône de l&apos;écran d&apos;accueil.
      </p>
      <Link
        href="/"
        className="rounded-full border border-white bg-white/80 px-4 py-1.5 text-sm font-medium text-cyan-deep shadow-[0_2px_6px_-2px_rgba(60,90,110,0.4)] transition hover:bg-white"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
