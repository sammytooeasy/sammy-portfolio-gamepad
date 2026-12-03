import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { DeviceShell } from "@/components/device/DeviceShell";
import { profile } from "@/content/profile";
import { chemin, estLangue, LANGUES, texteNu, type Langue } from "@/lib/langue";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

/**
 * Une racine par langue. C'est ce segment qui porte `<html lang>`, donc la
 * page annonce vraiment la langue qu'elle affiche — aux lecteurs d'écran
 * comme aux moteurs.
 */
export function generateStaticParams() {
  return LANGUES.map((locale) => ({ locale }));
}

export const dynamicParams = false;

const description = (langue: Langue) =>
  langue === "fr"
    ? `Le portfolio de ${profile.firstName}, présenté comme une console à deux écrans : chaque section est une app de l'écran d'accueil.`
    : `${profile.firstName}'s portfolio, built as a two-screen console: every section is an app on the home screen.`;

/**
 * L'adresse publique du site, pour que l'image Open Graph porte une URL
 * absolue. Sur Vercel elle est déduite du déploiement ; en local on retombe
 * sur le serveur de développement.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3210");

export const viewport: Viewport = {
  themeColor: "#0d1222",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!estLangue(locale)) return {};
  const resume = description(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: { default: profile.backdrop, template: `%s · ${profile.backdrop}` },
    description: resume,
    applicationName: profile.backdrop,
    authors: [{ name: profile.firstName }],
    // Chaque page dit où se trouve son équivalent dans l'autre langue.
    alternates: {
      canonical: chemin(locale),
      languages: Object.fromEntries(LANGUES.map((autre) => [autre, chemin(autre)])),
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      siteName: profile.backdrop,
      title: profile.backdrop,
      description: resume,
    },
    twitter: { card: "summary_large_image", title: profile.backdrop, description: resume },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!estLangue(locale)) notFound();

  const titre = texteNu(profile.title, locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {/* Le voile de démarrage est dans le HTML pour qu'aucune image du menu
            ne passe avant lui. Sans JavaScript, personne ne le lèverait : on
            l'enlève donc d'emblée plutôt que de laisser un écran noir. */}
        <noscript>
          <style>{"[data-demarrage]{display:none !important}"}</style>
        </noscript>
        <DeviceShell>{children}</DeviceShell>
        {/* Qui tient la manette, pour les technologies d'assistance et les
            moteurs : le reste de la page est une interface, pas un texte. */}
        {titre ? <p className="sr-only">{titre}</p> : null}
      </body>
    </html>
  );
}
