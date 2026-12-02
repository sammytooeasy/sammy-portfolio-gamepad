import Link from "next/link";

/** Page inconnue : on la rend sur la dalle, sans sortir de l'appareil. */
export default function NotFound() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-white/35 uppercase">Erreur 404</p>
      <h1 className="text-xl font-semibold text-white">Cette app n&apos;existe pas</h1>
      <p className="max-w-sm text-sm text-white/55">
        L&apos;adresse ne correspond à aucune icône de l&apos;écran d&apos;accueil.
      </p>
      <Link
        href="/"
        className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white transition hover:bg-white/20"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
