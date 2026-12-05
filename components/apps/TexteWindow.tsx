"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Chassis } from "@/components/apps/AppWindow";
import { Txt } from "@/components/ui/Txt";
import type { AppDef, Text } from "@/content/types";
import { chemin } from "@/lib/langue";
import { useMots } from "@/lib/mots";
import { useLangue } from "@/lib/useLangue";

/**
 * Un texte long, ouvert depuis son app. Même châssis qu'une app — c'est le
 * même appareil —, mais le bouton B revient à l'app, pas à l'accueil : on
 * quitte un article pour la liste dont il vient.
 */
export function TexteWindow({
  app,
  titre,
  date,
  gabarit,
  children,
}: {
  app: AppDef;
  titre: Text;
  date: Text;
  gabarit?: boolean;
  /**
   * Le texte lui-même, déjà rendu par le serveur. On reçoit l'élément et non
   * le composant : une fonction ne traverse pas la frontière entre un
   * composant serveur et un composant client.
   */
  children: ReactNode;
}) {
  const router = useRouter();
  const langue = useLangue();
  const mots = useMots();

  return (
    <Chassis
      app={app}
      titre={<Txt value={titre} />}
      sousTitre={<Txt value={date} />}
      surRetour={() => router.push(chemin(langue, app.slug))}
    >
      {gabarit ? (
        <p
          className="mb-4 rounded-xl border border-dashed border-amber-400/80 bg-amber-100/90 px-3 py-2
            text-[clamp(9px,1.2cqw,12px)] leading-snug text-amber-950"
        >
          <span className="mr-1.5 font-semibold tracking-[0.1em] uppercase">{mots.gabarit}</span>
          {mots.gabaritDetail}
        </p>
      ) : null}

      <article className="mx-auto max-w-[70ch]">
        {children}
      </article>
    </Chassis>
  );
}
