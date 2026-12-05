import type { MDXComponents } from "mdx/types";

/**
 * Comment les textes MDX se rendent sur la dalle.
 *
 * MDX produit du HTML nu — `<h2>`, `<p>`, `<ul>` — et ce fichier lui donne
 * l'habillage de l'appareil, par les mêmes variables `--menu-*` que tout le
 * reste. Sammy écrit du Markdown ordinaire ; il n'a pas une classe à poser.
 */
export function useMDXComponents(composants: MDXComponents): MDXComponents {
  return {
    h2: (props) => (
      <h2
        className="mt-5 mb-2 text-[clamp(13px,1.9cqw,18px)] leading-tight font-semibold text-[color:var(--menu-texte)]"
        {...props}
      />
    ),
    h3: (props) => (
      <h3
        className="mt-4 mb-1.5 text-[clamp(11px,1.6cqw,15px)] leading-tight font-semibold text-[color:var(--menu-texte)]"
        {...props}
      />
    ),
    p: (props) => (
      <p
        className="mb-2.5 text-[clamp(10px,1.3cqw,14px)] leading-relaxed text-[color:var(--menu-texte-doux)]"
        {...props}
      />
    ),
    ul: (props) => (
      <ul
        className="mb-2.5 ml-4 list-disc text-[clamp(10px,1.3cqw,14px)] leading-relaxed text-[color:var(--menu-texte-doux)] marker:text-[color:var(--menu-accent)]"
        {...props}
      />
    ),
    ol: (props) => (
      <ol
        className="mb-2.5 ml-4 list-decimal text-[clamp(10px,1.3cqw,14px)] leading-relaxed text-[color:var(--menu-texte-doux)] marker:text-[color:var(--menu-accent)]"
        {...props}
      />
    ),
    li: (props) => <li className="mb-1" {...props} />,
    strong: (props) => <strong className="font-semibold text-[color:var(--menu-texte)]" {...props} />,
    blockquote: (props) => (
      <blockquote
        className="my-3 border-l-2 border-[color:var(--menu-accent)] pl-3 text-[clamp(10px,1.3cqw,14px)] leading-relaxed text-[color:var(--menu-texte-doux)] italic"
        {...props}
      />
    ),
    code: (props) => (
      <code
        className="rounded bg-[color:var(--menu-tuile-fond)] px-1 py-px font-mono text-[0.92em] text-[color:var(--menu-texte)]"
        {...props}
      />
    ),
    pre: (props) => (
      <pre
        className="screen-scroll mb-3 overflow-x-auto rounded-xl border border-[color:var(--menu-tuile-bord)] bg-[color:var(--menu-tuile-fond)] p-3 font-mono text-[clamp(8px,1.1cqw,12px)] leading-relaxed text-[color:var(--menu-texte)]"
        {...props}
      />
    ),
    a: (props) => (
      <a
        className="text-[color:var(--menu-accent)] underline decoration-1 underline-offset-4 hover:decoration-2"
        target={props.href?.startsWith("http") ? "_blank" : undefined}
        rel={props.href?.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      />
    ),
    hr: () => <hr className="my-5 border-[color:var(--menu-tuile-bord)]" />,
    ...composants,
  };
}
