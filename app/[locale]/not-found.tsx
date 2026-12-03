"use client";

import Link from "next/link";
import { chemin } from "@/lib/langue";
import { useMots } from "@/lib/mots";
import { useLangue } from "@/lib/useLangue";

/** Page inconnue : on la rend sur la dalle, sans sortir de l'appareil. */
export default function NotFound() {
  const langue = useLangue();
  const mots = useMots();

  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
      <p className="text-[11px] font-semibold tracking-[0.2em] text-[color:var(--menu-texte-doux)] uppercase">
        {mots.erreur404}
      </p>
      <h1 className="text-xl font-semibold text-[color:var(--menu-texte)]">{mots.pasCetteApp}</h1>
      <p className="max-w-sm text-sm text-[color:var(--menu-texte-doux)]">
        {mots.pasCetteAppDetail}
      </p>
      <Link
        href={chemin(langue)}
        className="rounded-full border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-4 py-1.5 text-sm font-medium text-[color:var(--menu-accent)] shadow-[var(--menu-tuile-ombre)] transition-colors hover:border-[color:var(--menu-accent)]"
      >
        {mots.retourAccueil}
      </Link>
    </div>
  );
}
