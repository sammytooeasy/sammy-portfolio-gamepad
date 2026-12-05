import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TexteWindow } from "@/components/apps/TexteWindow";
import { appBySlug } from "@/content/apps";
import { textes, texteParSlug } from "@/content/textes";
import { contenus } from "@/content/textes/contenus";
import { chemin, estLangue, LANGUES, texteNu } from "@/lib/langue";

/** Une route par texte et par langue, construite depuis content/textes.ts. */
export function generateStaticParams() {
  return LANGUES.flatMap((locale) =>
    textes.map((texte) => ({ locale, app: texte.app, texte: texte.slug })),
  );
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[app]/[texte]">): Promise<Metadata> {
  const { locale, app, texte: slug } = await params;
  const texte = texteParSlug(app, slug);
  if (!texte || !estLangue(locale)) return {};

  const title = texteNu(texte.titre, locale) ?? slug;
  const description = texteNu(texte.resume, locale);

  return {
    title,
    description,
    alternates: {
      canonical: `${chemin(locale, app)}/${slug}`,
      languages: Object.fromEntries(
        LANGUES.map((autre) => [autre, `${chemin(autre, app)}/${slug}`]),
      ),
    },
    openGraph: { type: "article", title, description },
  };
}

export default async function Page({ params }: PageProps<"/[locale]/[app]/[texte]">) {
  const { locale, app: slugApp, texte: slug } = await params;
  const texte = texteParSlug(slugApp, slug);
  const app = appBySlug(slugApp);
  if (!texte || !app || !estLangue(locale)) notFound();

  const Contenu = contenus[texte.slug]?.[locale];
  if (!Contenu) notFound();

  return (
    <TexteWindow app={app} titre={texte.titre} date={texte.date} gabarit={texte.gabarit}>
      <Contenu />
    </TexteWindow>
  );
}
