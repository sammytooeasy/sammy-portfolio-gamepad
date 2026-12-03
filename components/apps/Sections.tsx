import type { ReactNode } from "react";
import type { Tint } from "@/content/tints";
import type { Section } from "@/content/types";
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

function Titre({ children, tint }: { children: ReactNode; tint: Tint }) {
  return (
    <h2 className="mb-2.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-ink-soft uppercase">
      <span className="h-3 w-[3px] rounded-full" style={{ background: tint.to }} aria-hidden="true" />
      {children}
    </h2>
  );
}

function Carte({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-white bg-white/75 p-3.5 shadow-[0_2px_6px_-3px_rgba(60,90,110,0.35)] transition hover:bg-white">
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
          className="rounded-full border border-white bg-white/80 px-2 py-0.5 text-[10px] text-ink-soft"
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
          <p className="text-[clamp(14px,2.2cqw,21px)] leading-snug font-semibold text-ink">
            <Txt value={section.lead} />
          </p>
          {section.body ? (
            <TxtBloc value={section.body} className="mt-2.5 text-sm leading-relaxed text-ink-soft" />
          ) : null}
          <Etiquettes tags={section.tags} />
        </section>
      );

    case "timeline":
      return (
        <section>
          <Titre tint={tint}>{section.title}</Titre>
          <ol className="relative flex flex-col gap-4 border-l-2 border-white pl-5">
            {section.items.map((item, index) => (
              <li key={index} className="relative">
                <span
                  className="absolute top-1.5 -left-[26px] h-2.5 w-2.5 rounded-full ring-2 ring-white"
                  style={{ background: tint.to }}
                  aria-hidden="true"
                />
                <h3 className="text-[15px] leading-tight font-semibold text-ink">
                  <Txt value={item.title} />
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-soft">
                  {item.org ? <Txt value={item.org} /> : null}
                  {item.period ? (
                    <>
                      <span className="text-ink-soft/40" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.period} />
                    </>
                  ) : null}
                  {item.place ? (
                    <>
                      <span className="text-ink-soft/40" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.place} />
                    </>
                  ) : null}
                </p>
                {item.body ? (
                  <TxtBloc value={item.body} className="mt-2 text-sm leading-relaxed text-ink-soft" />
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
                    <h3 className="text-[15px] leading-tight font-semibold text-ink">
                      <Txt value={item.title} />
                    </h3>
                    {item.meta ? (
                      <span className="shrink-0 text-[11px] text-ink-soft">
                        <Txt value={item.meta} />
                      </span>
                    ) : null}
                  </div>
                  {item.subtitle ? (
                    <p className="mt-1 text-xs text-ink-soft">
                      <Txt value={item.subtitle} />
                    </p>
                  ) : null}
                  {item.body ? (
                    <TxtBloc value={item.body} className="mt-2 text-sm leading-relaxed text-ink-soft" />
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
                    "relative overflow-hidden rounded-xl border border-white bg-white/70 shadow-[0_2px_6px_-3px_rgba(60,90,110,0.35)] " +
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
                    <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] leading-tight text-ink-soft/70">
                      image à déposer dans /public
                    </span>
                  )}
                </div>
                <figcaption className="text-[11px] text-ink-soft">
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
                className="rounded-xl border border-white bg-white/75 p-3 shadow-[0_2px_6px_-3px_rgba(60,90,110,0.3)]"
              >
                <dt className="text-[10px] tracking-[0.14em] text-ink-soft uppercase">
                  <Txt value={item.label} />
                </dt>
                <dd className="mt-1 text-sm text-ink">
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
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white bg-white/75 px-3.5 py-2.5 shadow-[0_2px_6px_-3px_rgba(60,90,110,0.3)]"
              >
                <span className="text-[11px] tracking-[0.12em] text-ink-soft uppercase">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded text-sm text-cyan-deep underline decoration-cyan/40 underline-offset-4 outline-offset-4 hover:decoration-cyan-deep"
                  >
                    <Txt value={item.value} />
                  </a>
                ) : (
                  <span className="text-sm text-ink">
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
        <section className="rounded-xl border border-white bg-white/60 p-3.5">
          <TxtBloc value={section.body} className="text-sm leading-relaxed text-ink-soft" />
        </section>
      );

    case "soon":
      return (
        <section className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-white bg-white/55 px-5 py-9 text-center">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-white uppercase"
            style={{ background: `linear-gradient(160deg, ${tint.from}, ${tint.to})` }}
          >
            {section.title}
          </span>
          <TxtBloc value={section.body} className="max-w-md text-sm leading-relaxed text-ink-soft" />
        </section>
      );
  }
}
