import type { ReactNode } from "react";
import type { Tint } from "@/content/tints";
import type { Preuve, Section } from "@/content/types";
import { Txt, TxtBloc } from "@/components/ui/Txt";

/**
 * Un rendu par type de section. Ajouter une section à une app, c'est écrire
 * une ligne dans /content : rien à toucher ici tant qu'on reste dans les
 * types existants.
 */
export function Sections({ sections, tint }: { sections: Section[]; tint: Tint }) {
  return (
    <div className="flex flex-col gap-6">
      {sections.map((section, index) => (
        <SectionBloc key={index} section={section} tint={tint} />
      ))}
    </div>
  );
}

/**
 * D'où vient l'information. Un résultat rapporté par Sammy ne doit jamais
 * passer pour un résultat officiel, et un projet en cours ne doit pas passer
 * pour un projet publié : la pastille le dit sur chaque entrée.
 */
const preuves: Record<Preuve, { texte: string; titre: string; classe: string }> = {
  verifie: {
    texte: "Vérifié",
    titre: "Vérifiable directement sur ce site",
    classe: "border-emerald-400/60 text-emerald-600",
  },
  declare: {
    texte: "Déclaré",
    titre: "Rapporté par Sammy, sans justificatif publié ici",
    classe: "border-sky-400/60 text-sky-600",
  },
  "en-cours": {
    texte: "En cours",
    titre: "Travail en cours, rien n'est publié",
    classe: "border-violet-400/60 text-violet-500",
  },
  prevu: {
    texte: "À venir",
    titre: "Rien n'a encore eu lieu : entrée en attente de contenu",
    classe: "border-amber-400/70 text-amber-600",
  },
};

function Statut({ valeur }: { valeur?: Preuve }) {
  if (!valeur) return null;
  const preuve = preuves[valeur];
  return (
    <span
      title={preuve.titre}
      className={
        "shrink-0 rounded-full border px-1.5 py-px text-[9px] leading-[1.6] font-semibold tracking-[0.08em] uppercase " +
        preuve.classe
      }
    >
      {preuve.texte}
    </span>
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

function Carte({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] p-3.5 shadow-[var(--menu-tuile-ombre)] transition-colors hover:border-[color:var(--menu-accent)]">
      {children}
    </div>
  );
}

function Etiquettes({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  return (
    <ul className="mt-2.5 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-2 py-0.5 text-[10px] text-[color:var(--menu-texte-doux)]"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

function SectionBloc({ section, tint }: { section: Section; tint: Tint }) {
  switch (section.kind) {
    case "intro":
      return (
        <section>
          <p className="text-[clamp(14px,2.2cqw,21px)] leading-snug font-semibold text-[color:var(--menu-texte)]">
            <Txt value={section.lead} />
          </p>
          {section.body ? (
            <TxtBloc value={section.body} className="mt-2.5 text-sm leading-relaxed text-[color:var(--menu-texte-doux)]" />
          ) : null}
          <Etiquettes tags={section.tags} />
        </section>
      );

    case "timeline":
      return (
        <section>
          <Titre tint={tint}>{section.title}</Titre>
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
                      <span className="text-[color:var(--menu-texte-doux)] opacity-40" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.period} />
                    </>
                  ) : null}
                  {item.place ? (
                    <>
                      <span className="text-[color:var(--menu-texte-doux)] opacity-40" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.place} />
                    </>
                  ) : null}
                </p>
                {item.body ? (
                  <TxtBloc value={item.body} className="mt-2 text-sm leading-relaxed text-[color:var(--menu-texte-doux)]" />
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
          <Titre tint={tint}>{section.title}</Titre>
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
                    <TxtBloc value={item.body} className="mt-2 text-sm leading-relaxed text-[color:var(--menu-texte-doux)]" />
                  ) : null}
                  <Etiquettes tags={item.tags} />
                </>
              );

              return (
                <Carte key={index}>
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
                </Carte>
              );
            })}
          </div>
        </section>
      );

    case "gallery":
      return (
        <section>
          <Titre tint={tint}>{section.title}</Titre>
          <div className="grid grid-cols-2 gap-3 @[560px]:grid-cols-3">
            {section.items.map((item, index) => (
              <figure key={index} className="flex flex-col gap-1.5">
                <div
                  className={
                    "relative overflow-hidden rounded-xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] shadow-[var(--menu-tuile-ombre)] " +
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
                    <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] leading-tight text-[color:var(--menu-texte-doux)] opacity-70">
                      image à déposer dans /public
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

    case "figures":
      return (
        <section>
          <Titre tint={tint}>{section.title}</Titre>
          <dl className="grid gap-3 @[480px]:grid-cols-3">
            {section.items.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] p-3 shadow-[var(--menu-tuile-ombre)]"
              >
                <dt className="flex flex-wrap items-center gap-2 text-[10px] tracking-[0.14em] text-[color:var(--menu-texte-doux)] uppercase">
                  <Txt value={item.label} />
                  <Statut valeur={item.statut} />
                </dt>
                <dd className="mt-1 text-sm text-[color:var(--menu-texte)]">
                  <Txt value={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      );

    case "links":
      return (
        <section>
          <Titre tint={tint}>{section.title}</Titre>
          <ul className="flex flex-col gap-2">
            {section.items.map((item, index) => (
              <li
                key={index}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-3.5 py-2.5 shadow-[var(--menu-tuile-ombre)]"
              >
                <span className="text-[11px] tracking-[0.12em] text-[color:var(--menu-texte-doux)] uppercase">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded text-sm text-[color:var(--menu-accent)] underline decoration-[color:var(--menu-accent)] decoration-1 underline-offset-4 outline-offset-4 hover:decoration-2"
                  >
                    <Txt value={item.value} />
                  </a>
                ) : (
                  <span className="text-sm text-[color:var(--menu-texte)]">
                    <Txt value={item.value} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      );

    case "note":
      return (
        <section className="rounded-xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] p-3.5">
          <TxtBloc value={section.body} className="text-sm leading-relaxed text-[color:var(--menu-texte-doux)]" />
        </section>
      );

    case "soon":
      return (
        <section className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] px-5 py-9 text-center">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
            style={{ background: `linear-gradient(160deg, ${tint.from}, ${tint.to})` }}
          >
            {section.title}
          </span>
          <TxtBloc value={section.body} className="max-w-md text-sm leading-relaxed text-[color:var(--menu-texte-doux)]" />
        </section>
      );
  }
}
