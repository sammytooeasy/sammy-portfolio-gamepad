"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { IconArt } from "@/components/home/IconArt";
import { Txt, TxtBloc } from "@/components/ui/Txt";
import type { Tint } from "@/content/tints";
import { isTodo } from "@/content/types";
import type {
  AppDef,
  EtatLecture,
  IconKey,
  Preuve,
  ReglageItem,
  Section,
  Text,
} from "@/content/types";
import Link from "next/link";
import { textesDe } from "@/content/textes";
import { rejouer } from "@/lib/demarrage";
import { chemin } from "@/lib/langue";
import { useLangue } from "@/lib/useLangue";
import { useMots } from "@/lib/mots";
import { useNavigation } from "@/lib/navigation";
import {
  abonnerSon,
  reglerVolume,
  volume,
  volumeServeur,
} from "@/lib/sound";

/* ------------------------------------------------------------- provenance */

/**
 * D'où vient l'information. Un résultat rapporté par Sammy ne doit jamais
 * passer pour un résultat officiel, et un projet en cours ne doit pas passer
 * pour un projet publié : la pastille le dit sur chaque entrée.
 */
const classesPreuve: Record<Preuve, string> = {
  verifie: "border-emerald-400/60 text-emerald-600",
  declare: "border-sky-400/60 text-sky-600",
  "en-cours": "border-violet-400/60 text-violet-500",
  prevu: "border-amber-400/70 text-amber-600",
};

function Statut({ valeur }: { valeur?: Preuve }) {
  const mots = useMots();
  if (!valeur) return null;

  const libelles: Record<Preuve, { texte: string; titre: string }> = {
    verifie: { texte: mots.verifie, titre: mots.verifieQuoi },
    declare: { texte: mots.declare, titre: mots.declareQuoi },
    "en-cours": { texte: mots.enCours, titre: mots.enCoursQuoi },
    prevu: { texte: mots.prevu, titre: mots.prevuQuoi },
  };
  const preuve = libelles[valeur];

  return (
    <span
      title={preuve.titre}
      className={
        "shrink-0 rounded-full border px-1.5 py-px text-[9px] leading-[1.6] font-semibold tracking-[0.08em] uppercase " +
        classesPreuve[valeur]
      }
    >
      {preuve.texte}
    </span>
  );
}

/* --------------------------------------------------------- pièces communes */

/** Le panneau du système : un bloc arrondi, posé sur le fond de la dalle. */
function Panneau({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={
        "rounded-2xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] " +
        "shadow-[var(--menu-tuile-ombre)] backdrop-blur-[var(--menu-tuile-flou)] " +
        className
      }
    >
      {children}
    </div>
  );
}

function Titre({ children, tint }: { children: ReactNode; tint: Tint }) {
  return (
    <h2 className="mb-2.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-[color:var(--menu-texte-doux)] uppercase">
      <span className="h-3 w-[3px] rounded-full" style={{ background: tint.to }} aria-hidden="true" />
      {children}
    </h2>
  );
}

/** La ligne qui dit ce qu'on regarde, juste sous le titre d'une section. */
function Legende({ valeur }: { valeur?: Text }) {
  if (!valeur) return null;
  return (
    <p className="mb-2 text-[clamp(8px,1.15cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
      <Txt value={valeur} />
    </p>
  );
}

function Etiquettes({ tags }: { tags?: Text[] }) {
  if (!tags?.length) return null;
  return (
    <ul className="mt-2.5 flex flex-wrap gap-1.5">
      {tags.map((tag, index) => (
        <li
          key={index}
          className="rounded-full border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-2 py-0.5 text-[10px] text-[color:var(--menu-texte-doux)]"
        >
          <Txt value={tag} />
        </li>
      ))}
    </ul>
  );
}

/** Une ligne de liste du système : libellé à gauche, valeur à droite. */
function Ligne({
  gauche,
  droite,
  premiere,
}: {
  gauche: ReactNode;
  droite: ReactNode;
  premiere: boolean;
}) {
  return (
    <div
      className={
        "flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3.5 py-2.5 " +
        (premiere ? "" : "border-t border-[color:var(--menu-tuile-bord)]")
      }
    >
      {gauche}
      {droite}
    </div>
  );
}

/** La vignette colorée de l'app, réutilisée partout où il en faut une. */
function Vignette({
  icone,
  tint,
  className,
}: {
  icone: IconKey;
  tint: Tint;
  className: string;
}) {
  return (
    <span
      className={"flex items-center justify-center " + className}
      style={{ background: `linear-gradient(158deg, ${tint.from}, ${tint.to})`, color: tint.ink }}
      aria-hidden="true"
    >
      <IconArt name={icone} className="h-[55%] w-[55%]" />
    </span>
  );
}

/* -------------------------------------------------------- fiche d'identité */

function Fiche({
  section,
  tint,
  icone,
}: {
  section: Extract<Section, { kind: "fiche" }>;
  tint: Tint;
  icone: IconKey;
}) {
  return (
    <div className="flex flex-col gap-4">
      <Panneau className="flex flex-col items-center gap-2 px-4 py-5 text-center">
        <Vignette
          icone={icone}
          tint={tint}
          className="aspect-square w-[clamp(54px,11cqw,92px)] rounded-[26%] shadow-[0_6px_16px_-8px_rgba(10,30,45,0.7)]"
        />
        <p className="text-[clamp(14px,2.2cqw,21px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
          <Txt value={section.titre} />
        </p>
        {section.sousTitre ? (
          <p className="text-[clamp(9px,1.3cqw,12px)] leading-snug text-[color:var(--menu-texte-doux)]">
            <Txt value={section.sousTitre} />
          </p>
        ) : null}
      </Panneau>

      {section.groupes.map((groupe, indexGroupe) => (
        <section key={indexGroupe}>
          <Titre tint={tint}>
            <Txt value={groupe.titre} />
          </Titre>
          <Panneau>
            {groupe.lignes.map((ligne, index) => (
              <Ligne
                key={index}
                premiere={index === 0}
                gauche={
                  <span className="flex min-w-0 items-center gap-2">
                    {ligne.icone ? (
                      <Vignette
                        icone={ligne.icone}
                        tint={tint}
                        className="aspect-square w-[clamp(17px,2.4cqw,24px)] shrink-0 rounded-[28%]"
                      />
                    ) : null}
                    <span className="text-[clamp(9px,1.3cqw,12px)] text-[color:var(--menu-texte-doux)]">
                      <Txt value={ligne.label} />
                    </span>
                  </span>
                }
                droite={
                  <span className="flex min-w-0 items-center gap-2">
                    <Statut valeur={ligne.statut} />
                    {ligne.href ? (
                      <a
                        href={ligne.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded text-[clamp(10px,1.45cqw,14px)] text-[color:var(--menu-accent)] underline decoration-1 underline-offset-4 outline-offset-4 hover:decoration-2"
                      >
                        <Txt value={ligne.valeur} />
                      </a>
                    ) : (
                      <span className="text-[clamp(10px,1.45cqw,14px)] text-[color:var(--menu-texte)]">
                        <Txt value={ligne.valeur} />
                      </span>
                    )}
                  </span>
                }
              />
            ))}
          </Panneau>
        </section>
      ))}
    </div>
  );
}

/* --------------------------------------------------------- relevé à barres */

function Barres({ section, tint }: { section: Extract<Section, { kind: "barres" }>; tint: Tint }) {
  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Panneau className="px-3.5 py-3.5">
        {section.legende ? (
          <p className="mb-3 text-[clamp(8px,1.15cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
            <Txt value={section.legende} />
          </p>
        ) : null}

        <ol className="flex flex-col gap-2.5">
          {section.items.map((item, index) => {
            const part = Math.max(0, Math.min(1, item.valeur / item.max));
            return (
              <li key={index} className="flex items-center gap-3">
                <span className="w-[34%] shrink-0 truncate text-[clamp(9px,1.3cqw,12px)] text-[color:var(--menu-texte-doux)]">
                  <Txt value={item.label} />
                </span>

                <span className="relative h-[clamp(11px,1.7cqw,17px)] min-w-0 flex-1 overflow-hidden rounded-full bg-[color:var(--menu-tuile-bord)]">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{
                      width: `${(part * 100).toFixed(1)}%`,
                      background: `linear-gradient(90deg, ${tint.from}, ${tint.to})`,
                    }}
                  />
                </span>

                <span className="flex shrink-0 items-center gap-2">
                  <Statut valeur={item.statut} />
                  <span className="text-[clamp(10px,1.5cqw,15px)] font-semibold tabular-nums text-[color:var(--menu-texte)]">
                    {item.affiche}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </Panneau>
    </section>
  );
}

/* ---------------------------------------------------------------- boutique */

/**
 * La liste d'une boutique de logiciels : vignette, nom, ce que c'est, et à
 * droite, là où une boutique met le prix, ce qu'on peut en faire aujourd'hui.
 * Une entrée qui ne mène nulle part le dit au lieu de porter un faux bouton.
 */
function Boutique({
  section,
  tint,
  icone,
}: {
  section: Extract<Section, { kind: "boutique" }>;
  tint: Tint;
  icone: IconKey;
}) {
  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Legende valeur={section.legende} />

      <ul className="flex flex-col gap-2">
        {section.items.map((item, index) => {
          const corps = (
            <div className="flex items-start gap-3 p-3">
              <Vignette
                icone={icone}
                tint={tint}
                className="aspect-square w-[clamp(34px,5.4cqw,52px)] shrink-0 rounded-[24%] shadow-[0_4px_10px_-6px_rgba(10,30,45,0.8)]"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <h3 className="text-[clamp(11px,1.6cqw,15px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
                    <Txt value={item.titre} />
                  </h3>
                  {item.meta ? (
                    <span className="text-[10px] text-[color:var(--menu-texte-doux)]">
                      <Txt value={item.meta} />
                    </span>
                  ) : null}
                  <Statut valeur={item.statut} />
                </div>

                {item.sousTitre ? (
                  <p className="mt-0.5 text-[clamp(9px,1.2cqw,12px)] leading-snug text-[color:var(--menu-texte-doux)]">
                    <Txt value={item.sousTitre} />
                  </p>
                ) : null}
                {item.corps ? (
                  <TxtBloc
                    value={item.corps}
                    className="mt-1.5 text-[clamp(9px,1.25cqw,13px)] leading-relaxed text-[color:var(--menu-texte-doux)]"
                  />
                ) : null}
                <Etiquettes tags={item.tags} />
              </div>

              {item.mention ? (
                <span
                  className={
                    "shrink-0 self-center rounded-full border px-2.5 py-1 text-[clamp(8px,1.1cqw,11px)] leading-none font-semibold " +
                    (item.href
                      ? "border-[color:var(--menu-accent)] text-[color:var(--menu-accent)]"
                      : "border-[color:var(--menu-tuile-bord)] text-[color:var(--menu-texte-doux)]")
                  }
                >
                  <Txt value={item.mention} />
                </span>
              ) : null}
            </div>
          );

          return (
            <li key={index}>
              <Panneau className="transition-colors hover:border-[color:var(--menu-accent)]">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-2xl outline-offset-4"
                  >
                    {corps}
                  </a>
                ) : (
                  corps
                )}
              </Panneau>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------------ carnet */

/** Les pages d'un carnet : le numéro et la date en marge, le texte en regard. */
function Carnet({ section, tint }: { section: Extract<Section, { kind: "carnet" }>; tint: Tint }) {
  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Legende valeur={section.legende} />

      <ol className="flex flex-col gap-2">
        {section.items.map((item, index) => (
          <li key={index}>
            <Panneau className="flex gap-3 p-3">
              <span className="flex w-[clamp(30px,4.6cqw,46px)] shrink-0 flex-col items-center gap-1 border-r border-[color:var(--menu-tuile-bord)] pr-2.5">
                <span
                  className="font-mono text-[clamp(12px,1.9cqw,18px)] leading-none font-semibold"
                  style={{ color: tint.to }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.date ? (
                  <span className="text-center text-[9px] leading-tight text-[color:var(--menu-texte-doux)]">
                    <Txt value={item.date} />
                  </span>
                ) : null}
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="flex flex-wrap items-baseline gap-2 text-[clamp(11px,1.6cqw,15px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
                  <Txt value={item.titre} />
                  <Statut valeur={item.statut} />
                </h3>
                {item.source ? (
                  <p className="mt-0.5 text-[clamp(9px,1.2cqw,12px)] leading-snug text-[color:var(--menu-texte-doux)] italic">
                    <Txt value={item.source} />
                  </p>
                ) : null}
                {item.corps ? (
                  <TxtBloc
                    value={item.corps}
                    className="mt-1.5 text-[clamp(9px,1.25cqw,13px)] leading-relaxed text-[color:var(--menu-texte-doux)]"
                  />
                ) : null}
                <Etiquettes tags={item.tags} />
              </div>
            </Panneau>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ----------------------------------------------------------------- vitrine */

/**
 * La vitrine à trophées. Un socle dont le titre n'est pas encore écrit se
 * dessine **vide** : une vitrine sans rien dedans doit se voir comme telle,
 * et non se remplir de cadres qui laisseraient croire à quelque chose.
 */
function Vitrine({
  section,
  tint,
}: {
  section: Extract<Section, { kind: "vitrine" }>;
  tint: Tint;
}) {
  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Legende valeur={section.legende} />

      <ul className="grid grid-cols-2 gap-3 @[520px]:grid-cols-3">
        {section.items.map((item, index) => {
          const vide = isTodo(item.titre);

          return (
            <li
              key={index}
              className={
                "flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center " +
                (vide
                  ? "border-2 border-dashed border-[color:var(--menu-tuile-bord)]"
                  : "border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] shadow-[var(--menu-tuile-ombre)] backdrop-blur-[var(--menu-tuile-flou)]")
              }
            >
              {/* Le socle : la pièce au-dessus, les deux assises en dessous. */}
              <span className="flex w-full flex-col items-center" aria-hidden="true">
                {vide ? (
                  <span className="aspect-square w-[clamp(32px,5cqw,48px)] rounded-full border-2 border-dashed border-[color:var(--menu-tuile-bord)] opacity-60" />
                ) : (
                  <Vignette
                    icone="trophee"
                    tint={tint}
                    className="aspect-square w-[clamp(32px,5cqw,48px)] rounded-full shadow-[0_6px_14px_-7px_rgba(10,30,45,0.9)]"
                  />
                )}
                <span
                  className="mt-1.5 h-[5px] w-[46%] rounded-[2px] bg-[color:var(--menu-tuile-bord)]"
                />
                <span className="h-[4px] w-[66%] rounded-[2px] bg-[color:var(--menu-tuile-bord)] opacity-70" />
              </span>

              <p className="text-[clamp(10px,1.4cqw,13px)] leading-snug font-semibold text-[color:var(--menu-texte)]">
                <Txt value={item.titre} />
              </p>

              {item.decerne || item.date ? (
                <p className="flex flex-wrap items-baseline justify-center gap-x-1.5 text-[clamp(8px,1.1cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
                  {item.decerne ? <Txt value={item.decerne} /> : null}
                  {item.date ? <Txt value={item.date} /> : null}
                </p>
              ) : null}

              {item.preuve ? (
                item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded text-[clamp(8px,1.1cqw,11px)] text-[color:var(--menu-accent)] underline underline-offset-4"
                  >
                    <Txt value={item.preuve} />
                  </a>
                ) : (
                  <span className="text-[clamp(8px,1.1cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
                    <Txt value={item.preuve} />
                  </span>
                )
              ) : null}

              <Statut valeur={item.statut} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ----------------------------------------------------------------- étagère */

const couleursEtat: Record<EtatLecture, string> = {
  "en-cours": "var(--menu-accent)",
  termine: "#34d399",
  "a-lire": "var(--menu-tuile-bord)",
  abandonne: "#94a3b8",
};

/** L'étagère : une tranche par ouvrage, et la planche sous la rangée. */
function Etagere({
  section,
  tint,
}: {
  section: Extract<Section, { kind: "etagere" }>;
  tint: Tint;
}) {
  const mots = useMots();

  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Legende valeur={section.legende} />

      <Panneau className="px-3 pt-3 pb-3">
        <ul className="flex flex-col gap-2.5">
          {section.items.map((item, index) => {
            const libelles: Record<EtatLecture, string> = {
              "en-cours": mots.lectureEnCours,
              termine: mots.lectureTerminee,
              "a-lire": mots.lectureALire,
              abandonne: mots.lectureAbandonnee,
            };
            const etat = item.etat ? { libelle: libelles[item.etat], couleur: couleursEtat[item.etat] } : null;

            return (
              <li key={index} className="flex items-center gap-3">
                <span
                  className="h-[clamp(26px,3.6cqw,38px)] w-[6px] shrink-0 rounded-[2px]"
                  style={{ background: etat?.couleur ?? "var(--menu-tuile-bord)" }}
                  aria-hidden="true"
                />

                <span className="min-w-0 flex-1">
                  <span className="block text-[clamp(10px,1.45cqw,14px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
                    <Txt value={item.titre} />
                  </span>
                  {item.auteur ? (
                    <span className="block text-[clamp(9px,1.2cqw,12px)] leading-snug text-[color:var(--menu-texte-doux)]">
                      <Txt value={item.auteur} />
                    </span>
                  ) : null}
                  {item.note ? (
                    <span className="mt-0.5 block text-[clamp(8px,1.15cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)] opacity-80">
                      <Txt value={item.note} />
                    </span>
                  ) : null}
                </span>

                <span className="flex shrink-0 items-center gap-2">
                  <Statut valeur={item.statut} />
                  {etat ? (
                    <span className="rounded-full border border-[color:var(--menu-tuile-bord)] px-2 py-0.5 text-[9px] tracking-[0.08em] text-[color:var(--menu-texte-doux)] uppercase">
                      {etat.libelle}
                    </span>
                  ) : null}
                </span>
              </li>
            );
          })}
        </ul>

        {/* La planche sur laquelle la rangée est posée. */}
        <span
          className="mt-3 block h-[3px] rounded-full"
          style={{ background: `linear-gradient(90deg, ${tint.from}, ${tint.to})`, opacity: 0.55 }}
          aria-hidden="true"
        />
      </Panneau>
    </section>
  );
}

/* ------------------------------------------------------------------ textes */

/**
 * Les textes longs d'une app.
 *
 * Rien ici ne vient du fichier de l'app : la liste est tirée de
 * `content/textes.ts`, le registre des `.mdx`. Un texte se déclare donc à un
 * seul endroit, et il apparaît dans son app sans qu'on ait à l'y recopier.
 */
function Textes({
  section,
  tint,
  slug,
}: {
  section: Extract<Section, { kind: "textes" }>;
  tint: Tint;
  slug: string;
}) {
  const mots = useMots();
  const langue = useLangue();
  const liste = textesDe(slug);

  if (liste.length === 0) return null;

  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Legende valeur={section.legende} />

      <ul className="flex flex-col gap-2">
        {liste.map((texte) => (
          <li key={texte.slug}>
            <Panneau className="transition-colors hover:border-[color:var(--menu-accent)]">
              <Link
                href={`${chemin(langue, slug)}/${texte.slug}`}
                className="flex items-start gap-3 rounded-2xl p-3 outline-offset-4"
              >
                <Vignette
                  icone="plume"
                  tint={tint}
                  className="aspect-square w-[clamp(30px,4.8cqw,46px)] shrink-0 rounded-[24%]"
                />

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-[clamp(11px,1.6cqw,15px)] leading-tight font-semibold text-[color:var(--menu-texte)]">
                      <Txt value={texte.titre} />
                    </span>
                    <span className="text-[10px] text-[color:var(--menu-texte-doux)]">
                      <Txt value={texte.date} />
                    </span>
                  </span>
                  <span className="mt-1 block text-[clamp(9px,1.25cqw,13px)] leading-relaxed text-[color:var(--menu-texte-doux)]">
                    <Txt value={texte.resume} />
                  </span>
                </span>

                <span
                  className="shrink-0 self-center rounded-full border border-[color:var(--menu-accent)] px-2.5 py-1
                    text-[clamp(8px,1.1cqw,11px)] leading-none font-semibold text-[color:var(--menu-accent)]"
                >
                  {mots.lire}
                </span>
              </Link>
            </Panneau>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------- réglages */

/** Le seul interrupteur de cette page, et il marche vraiment. */
function Interrupteur() {
  const { sonActif, basculerSon } = useNavigation();
  const mots = useMots();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={sonActif}
      aria-label={sonActif ? mots.couperSon : mots.activerSon}
      onClick={basculerSon}
      className={
        "relative h-[clamp(16px,2.2cqw,22px)] w-[clamp(30px,4.2cqw,42px)] shrink-0 rounded-full border transition-colors " +
        (sonActif
          ? "border-transparent bg-[color:var(--menu-accent)]"
          : "border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)]")
      }
    >
      <span
        className={
          "absolute top-1/2 aspect-square h-[76%] -translate-y-1/2 rounded-full bg-white shadow-[0_1px_3px_rgba(10,30,45,0.5)] transition-[left] " +
          (sonActif ? "left-[calc(100%-2px)] -translate-x-full" : "left-[2px]")
        }
      />
    </button>
  );
}

/**
 * Un volume. Il agit sur le bus correspondant du moteur sonore, et le choix
 * est retenu. Bouger les effets en joue un au passage : un volume qu'on règle
 * sans l'entendre se règle à l'aveugle.
 */
function Curseur({ voie }: { voie: NonNullable<ReglageItem["curseur"]> }) {
  const mots = useMots();
  const niveau = useSyncExternalStore(
    abonnerSon,
    () => volume(voie),
    () => volumeServeur(voie),
  );

  return (
    <span className="flex shrink-0 items-center gap-2">
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={Math.round(niveau * 100)}
        onChange={(evenement) => reglerVolume(voie, Number(evenement.target.value) / 100)}
        aria-label={voie === "effets" ? mots.volumeEffets : mots.volumeAmbiance}
        className="h-1 w-[clamp(54px,8cqw,96px)] cursor-pointer appearance-none rounded-full
          bg-[color:var(--menu-tuile-bord)] accent-[color:var(--menu-accent)]
          [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-[color:var(--menu-accent)]"
      />
      <span className="w-[3ch] text-right text-[10px] tabular-nums text-[color:var(--menu-texte-doux)]">
        {Math.round(niveau * 100)}
      </span>
    </span>
  );
}

/**
 * Les réglages qui déclenchent quelque chose au lieu de retenir un état. Pour
 * le démarrage, on repasse par l'accueil : la séquence annonce le menu, autant
 * qu'elle le livre.
 */
function Declencheur({ action }: { action: NonNullable<ReglageItem["action"]> }) {
  const { accueil } = useNavigation();
  const mots = useMots();

  return (
    <button
      type="button"
      onClick={() => {
        if (action === "demarrage") {
          accueil();
          rejouer();
        }
      }}
      className="shrink-0 rounded-full border border-[color:var(--menu-accent)] px-2.5 py-1
        text-[clamp(8px,1.1cqw,11px)] leading-none font-semibold text-[color:var(--menu-accent)]
        transition-colors hover:bg-[color:var(--menu-accent)] hover:text-[#05222f]"
    >
      {mots.rejouer}
    </button>
  );
}

function Reglages({
  section,
  tint,
}: {
  section: Extract<Section, { kind: "reglages" }>;
  tint: Tint;
}) {
  const mots = useMots();

  return (
    <section>
      <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
      <Panneau>
        {section.items.map((item, index) => (
          <Ligne
            key={index}
            premiere={index === 0}
            gauche={
              <span className="flex max-w-[70%] min-w-0 flex-col gap-0.5">
                <span className="text-[clamp(10px,1.45cqw,14px)] font-semibold text-[color:var(--menu-texte)]">
                  <Txt value={item.nom} />
                </span>
                <span className="text-[clamp(8px,1.15cqw,11px)] leading-snug text-[color:var(--menu-texte-doux)]">
                  <Txt value={item.detail} />
                </span>
              </span>
            }
            droite={
              item.interrupteur ? (
                <Interrupteur />
              ) : item.curseur ? (
                <Curseur voie={item.curseur} />
              ) : item.action ? (
                <Declencheur action={item.action} />
              ) : (
                <span className="shrink-0 rounded-full border border-[color:var(--menu-tuile-bord)] px-2 py-0.5 text-[9px] tracking-[0.08em] text-[color:var(--menu-texte-doux)] uppercase">
                  {item.commande ? <Txt value={item.commande} /> : mots.surLaCoque}
                </span>
              )
            }
          />
        ))}
      </Panneau>
    </section>
  );
}

/* -------------------------------------------------------------- aiguillage */

/**
 * Un rendu par type de section. Ajouter une section à une app, c'est écrire
 * une ligne dans /content : rien à toucher ici tant qu'on reste dans les
 * types existants.
 *
 * Les apps en « coque: fiche » mettent leur carte d'identité en vis-à-vis du
 * reste, comme les fiches du système ; les autres empilent leurs panneaux.
 */
export function Sections({ app, tint }: { app: AppDef; tint: Tint }) {
  const fiche = app.sections.find((section) => section.kind === "fiche");

  if (app.coque === "fiche" && fiche?.kind === "fiche") {
    const reste = app.sections.filter((section) => section !== fiche);
    return (
      <div className="grid items-start gap-4 @[520px]:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Fiche section={fiche} tint={tint} icone={app.icon} />
        <div className="flex flex-col gap-5">
          {reste.map((section, index) => (
            <SectionBloc
              key={index}
              section={section}
              tint={tint}
              icone={app.icon}
              slug={app.slug}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {app.sections.map((section, index) => (
        <SectionBloc
          key={index}
          section={section}
          tint={tint}
          icone={app.icon}
          slug={app.slug}
        />
      ))}
    </div>
  );
}

function SectionBloc({
  section,
  tint,
  icone,
  slug,
}: {
  section: Section;
  tint: Tint;
  icone: IconKey;
  slug: string;
}) {
  const mots = useMots();

  switch (section.kind) {
    case "fiche":
      return <Fiche section={section} tint={tint} icone={icone} />;

    case "barres":
      return <Barres section={section} tint={tint} />;

    case "reglages":
      return <Reglages section={section} tint={tint} />;

    case "boutique":
      return <Boutique section={section} tint={tint} icone={icone} />;

    case "carnet":
      return <Carnet section={section} tint={tint} />;

    case "vitrine":
      return <Vitrine section={section} tint={tint} />;

    case "etagere":
      return <Etagere section={section} tint={tint} />;

    case "textes":
      return <Textes section={section} tint={tint} slug={slug} />;

    case "intro":
      return (
        <section>
          <p className="text-[clamp(14px,2.2cqw,21px)] leading-snug font-semibold text-[color:var(--menu-texte)]">
            <Txt value={section.lead} />
          </p>
          {section.body ? (
            <TxtBloc
              value={section.body}
              className="mt-2.5 text-sm leading-relaxed text-[color:var(--menu-texte-doux)]"
            />
          ) : null}
          <Etiquettes tags={section.tags} />
        </section>
      );

    case "timeline":
      return (
        <section>
          <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
          <ol className="relative flex flex-col gap-4 border-l-2 border-[color:var(--menu-tuile-bord)] pl-5">
            {section.items.map((item, index) => (
              <li key={index} className="relative">
                <span
                  className="absolute top-1.5 -left-[26px] h-2.5 w-2.5 rounded-full ring-2 ring-[color:var(--menu-tuile-bord)]"
                  style={{ background: tint.to }}
                  aria-hidden="true"
                />
                <h3 className="flex flex-wrap items-center gap-2 text-[15px] leading-tight font-semibold text-[color:var(--menu-texte)]">
                  <Txt value={item.title} />
                  <Statut valeur={item.statut} />
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[color:var(--menu-texte-doux)]">
                  {item.org ? <Txt value={item.org} /> : null}
                  {item.period ? (
                    <>
                      <span className="opacity-40" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.period} />
                    </>
                  ) : null}
                  {item.place ? (
                    <>
                      <span className="opacity-40" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.place} />
                    </>
                  ) : null}
                </p>
                {item.body ? (
                  <TxtBloc
                    value={item.body}
                    className="mt-2 text-sm leading-relaxed text-[color:var(--menu-texte-doux)]"
                  />
                ) : null}
                <Etiquettes tags={item.tags} />
              </li>
            ))}
          </ol>
        </section>
      );

    case "cards":
      return (
        <section>
          <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
          <div className="grid gap-3 @[560px]:grid-cols-2">
            {section.items.map((item, index) => {
              const corps = (
                <>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[15px] leading-tight font-semibold text-[color:var(--menu-texte)]">
                      <Txt value={item.title} />
                    </h3>
                    <span className="flex shrink-0 items-center gap-2">
                      {item.meta ? (
                        <span className="text-[11px] text-[color:var(--menu-texte-doux)]">
                          <Txt value={item.meta} />
                        </span>
                      ) : null}
                      <Statut valeur={item.statut} />
                    </span>
                  </div>
                  {item.subtitle ? (
                    <p className="mt-1 text-xs text-[color:var(--menu-texte-doux)]">
                      <Txt value={item.subtitle} />
                    </p>
                  ) : null}
                  {item.body ? (
                    <TxtBloc
                      value={item.body}
                      className="mt-2 text-sm leading-relaxed text-[color:var(--menu-texte-doux)]"
                    />
                  ) : null}
                  <Etiquettes tags={item.tags} />
                </>
              );

              return (
                <Panneau
                  key={index}
                  className="p-3.5 transition-colors hover:border-[color:var(--menu-accent)]"
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg outline-offset-4"
                    >
                      {corps}
                    </a>
                  ) : (
                    corps
                  )}
                </Panneau>
              );
            })}
          </div>
        </section>
      );

    case "gallery": {
      // Un album compte ses emplacements : trois cadres vides ne doivent pas
      // se faire passer pour trois photos.
      const remplis = section.items.filter((item) => item.src).length;
      const total = section.items.length;

      return (
        <section>
          <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
          <Legende
            valeur={
              remplis === 0
                ? `${mots.albumVide} ${total} ${total > 1 ? mots.emplacements : mots.emplacement} ${mots.enAttenteImage}`
                : `${remplis} ${remplis > 1 ? mots.images : mots.image} ${mots.sur} ${total} ${total > 1 ? mots.emplacements : mots.emplacement}.`
            }
          />

          <div className="grid grid-cols-2 gap-2.5 @[560px]:grid-cols-3">
            {section.items.map((item, index) => (
              <figure key={index} className="flex flex-col gap-1.5">
                <div
                  className={
                    "relative overflow-hidden rounded-xl " +
                    (item.src
                      ? "border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] shadow-[var(--menu-tuile-ombre)] "
                      : "border-2 border-dashed border-[color:var(--menu-tuile-bord)] ") +
                    (item.ratio === "portrait"
                      ? "aspect-[3/4]"
                      : item.ratio === "paysage"
                        ? "aspect-[4/3]"
                        : "aspect-square")
                  }
                >
                  {item.src ? (
                    // Images locales servies depuis /public : pas de domaine externe.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.src}
                      alt={item.alt ?? ""}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-2 text-center text-[color:var(--menu-texte-doux)] opacity-60">
                      <IconArt name="paysage" className="h-[22%] w-[22%]" />
                      <span className="text-[9px] leading-tight tracking-[0.1em] uppercase">
                        {mots.emplacementLibre}
                      </span>
                    </span>
                  )}
                </div>
                <figcaption className="text-[11px] text-[color:var(--menu-texte-doux)]">
                  <Txt value={item.caption} />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      );
    }

    case "figures":
      return (
        <section>
          <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
          <dl className="grid gap-3 @[480px]:grid-cols-3">
            {section.items.map((item, index) => (
              <Panneau key={index} className="p-3">
                <dt className="flex flex-wrap items-center gap-2 text-[10px] tracking-[0.14em] text-[color:var(--menu-texte-doux)] uppercase">
                  <Txt value={item.label} />
                  <Statut valeur={item.statut} />
                </dt>
                <dd className="mt-1 text-sm text-[color:var(--menu-texte)]">
                  <Txt value={item.value} />
                </dd>
              </Panneau>
            ))}
          </dl>
        </section>
      );

    case "links":
      return (
        <section>
          <Titre tint={tint}>
        <Txt value={section.title} />
      </Titre>
          <Panneau>
            {section.items.map((item, index) => (
              <Ligne
                key={index}
                premiere={index === 0}
                gauche={
                  <span className="text-[11px] tracking-[0.12em] text-[color:var(--menu-texte-doux)] uppercase">
                    <Txt value={item.label} />
                  </span>
                }
                droite={
                  item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded text-sm text-[color:var(--menu-accent)] underline decoration-1 underline-offset-4 outline-offset-4 hover:decoration-2"
                    >
                      <Txt value={item.value} />
                    </a>
                  ) : (
                    <span className="text-sm text-[color:var(--menu-texte)]">
                      <Txt value={item.value} />
                    </span>
                  )
                }
              />
            ))}
          </Panneau>
        </section>
      );

    case "note":
      return (
        <Panneau className="p-3.5">
          <TxtBloc
            value={section.body}
            className="text-sm leading-relaxed text-[color:var(--menu-texte-doux)]"
          />
        </Panneau>
      );

    case "soon":
      return (
        <section className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-5 py-9 text-center">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
            style={{ background: `linear-gradient(160deg, ${tint.from}, ${tint.to})` }}
          >
            <Txt value={section.title} />
          </span>
          <TxtBloc
            value={section.body}
            className="max-w-md text-sm leading-relaxed text-[color:var(--menu-texte-doux)]"
          />
        </section>
      );
  }
}
