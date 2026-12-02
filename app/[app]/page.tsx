import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppWindow } from "@/components/apps/AppWindow";
import { appBySlug, appSlugs } from "@/content/apps";
import { isTodo, type Text } from "@/content/types";

/** Une route par app, construite à partir de /content : rien à déclarer ici. */
export function generateStaticParams() {
  return appSlugs.map((app) => ({ app }));
}

export const dynamicParams = false;

/** Un texte encore à écrire ne part pas dans les métadonnées. */
const siEcrit = (value: Text): string | undefined => (isTodo(value) ? undefined : value);

export async function generateMetadata({ params }: PageProps<"/[app]">): Promise<Metadata> {
  const { app: slug } = await params;
  const app = appBySlug(slug);
  if (!app) return {};

  const description = siEcrit(app.tv.blurb) ?? siEcrit(app.tagline);
  return {
    title: app.name,
    description,
    openGraph: { title: app.name, description },
  };
}

export default async function Page({ params }: PageProps<"/[app]">) {
  const { app: slug } = await params;
  const app = appBySlug(slug);
  if (!app) notFound();

  return <AppWindow app={app} />;
}
