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
    <div className="flex flex-col gap-7">
      {sections.map((section, index) => (
        <SectionBloc key={index} section={section} tint={tint} />
      ))}
    </div>
  );
}

function Titre({ children, tint }: { children: React.ReactNode; tint: Tint }) {
  return (
    <h2 className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-white/45 uppercase">
      <span className="h-3 w-[3px] rounded-full" style={{ background: tint.glow }} aria-hidden="true" />
      {children}
    </h2>
  );
}

function Carte({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.045] p-3.5 transition hover:border-white/20 hover:bg-white/[0.07]">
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
          className="rounded-full border border-white/12 bg-white/5 px-2 py-0.5 text-[10px] text-white/60"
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
          <p className="text-[clamp(15px,2.4cqw,22px)] leading-snug font-medium text-white">
            <Txt value={section.lead} />
          </p>
          {section.body ? (
            <TxtBloc value={section.body} className="mt-3 text-sm leading-relaxed text-white/65" />
          ) : null}
          <Etiquettes tags={section.tags} />
        </section>
      );

    case "timeline":
      return (
        <section>
          <Titre tint={tint}>{section.title}</Titre>
          <ol className="relative flex flex-col gap-4 border-l border-white/12 pl-5">
            {section.items.map((item, index) => (
              <li key={index} className="relative">
                <span
                  className="absolute top-1.5 -left-[22px] h-2 w-2 rounded-full ring-2 ring-screen"
                  style={{ background: tint.glow }}
                  aria-hidden="true"
                />
                <h3 className="text-[15px] leading-tight font-semibold text-white">
                  <Txt value={item.title} />
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/55">
                  {item.org ? <Txt value={item.org} /> : null}
                  {item.period ? (
                    <>
                      <span className="text-white/25" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.period} />
                    </>
                  ) : null}
                  {item.place ? (
                    <>
                      <span className="text-white/25" aria-hidden="true">
                        ·
                      </span>
                      <Txt value={item.place} />
                    </>
                  ) : null}
                </p>
                {item.body ? (
                  <TxtBloc value={item.body} className="mt-2 text-sm leading-relaxed text-white/70" />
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
                    <h3 className="text-[15px] leading-tight font-semibold text-white">
                      <Txt value={item.title} />
                    </h3>
                    {item.meta ? (
                      <span className="shrink-0 text-[11px] text-white/45">
                        <Txt value={item.meta} />
                      </span>
                    ) : null}
                  </div>
                  {item.subtitle ? (
                    <p className="mt-1 text-xs text-white/55">
                      <Txt value={item.subtitle} />
                    </p>
                  ) : null}
                  {item.body ? (
                    <TxtBloc value={item.body} className="mt-2 text-sm leading-relaxed text-white/70" />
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
                    "relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] " +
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
                    <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-[10px] leading-tight text-white/35">
                      image à déposer dans /public
                    </span>
                  )}
                </div>
                <figcaption className="text-[11px] text-white/55">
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
              <div key={index} className="rounded-xl border border-white/10 bg-white/[0.045] p-3">
                <dt className="text-[10px] tracking-[0.14em] text-white/40 uppercase">
                  <Txt value={item.label} />
                </dt>
                <dd className="mt-1 text-sm text-white/85">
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
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3.5 py-2.5"
              >
                <span className="text-[11px] tracking-[0.12em] text-white/40 uppercase">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded text-sm text-white underline decoration-white/25 underline-offset-4 outline-offset-4 hover:decoration-white/70"
                  >
                    <Txt value={item.value} />
                  </a>
                ) : (
                  <span className="text-sm text-white/80">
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
        <section className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
          <TxtBloc value={section.body} className="text-sm leading-relaxed text-white/60" />
        </section>
      );

    case "soon":
      return (
        <section className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-white/18 bg-white/[0.03] px-5 py-10 text-center">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.16em] uppercase"
            style={{ background: `${tint.glow}22`, color: tint.glow }}
          >
            {section.title}
          </span>
          <TxtBloc value={section.body} className="max-w-md text-sm leading-relaxed text-white/60" />
        </section>
      );
  }
}
