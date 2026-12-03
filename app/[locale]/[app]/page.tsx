import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppWindow } from "@/components/apps/AppWindow";
import { appBySlug, appSlugs } from "@/content/apps";
import { chemin, estLangue, LANGUES, texteNu } from "@/lib/langue";

/**
 * Une route par app et par langue, construite à partir de /content : rien à
 * déclarer ici, et les trente pages sont pré-rendues.
 */
export function generateStaticParams() {
  return LANGUES.flatMap((locale) => appSlugs.map((app) => ({ locale, app })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/[app]">): Promise<Metadata> {
  const { locale, app: slug } = await params;
  const app = appBySlug(slug);
  if (!app || !estLangue(locale)) return {};

  // Un texte encore à écrire ne part pas dans les métadonnées.
  const title = texteNu(app.name, locale) ?? slug;
  const description = texteNu(app.tv.blurb, locale) ?? texteNu(app.tagline, locale);

  return {
    title,
    description,
    alternates: {
      canonical: chemin(locale, slug),
      languages: Object.fromEntries(LANGUES.map((autre) => [autre, chemin(autre, slug)])),
    },
    openGraph: { title, description },
  };
}

export default async function Page({ params }: PageProps<"/[locale]/[app]">) {
  const { app: slug } = await params;
  const app = appBySlug(slug);
  if (!app) notFound();

  return <AppWindow app={app} />;
}
