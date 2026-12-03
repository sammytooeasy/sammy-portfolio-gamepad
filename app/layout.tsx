import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DeviceShell } from "@/components/device/DeviceShell";
import { profile } from "@/content/profile";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "Le portfolio de " +
  profile.firstName +
  ", présenté comme une console à deux écrans : chaque section est une app de l'écran d'accueil.";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: profile.backdrop, template: `%s · ${profile.backdrop}` },
  description,
  applicationName: profile.backdrop,
  authors: [{ name: profile.firstName }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: profile.backdrop,
    title: profile.backdrop,
    description,
  },
  twitter: { card: "summary_large_image", title: profile.backdrop, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        {/* Le voile de démarrage est dans le HTML pour qu'aucune image du menu
            ne passe avant lui. Sans JavaScript, personne ne le lèverait : on
            l'enlève donc d'emblée plutôt que de laisser un écran noir. */}
        <noscript>
          <style>{"[data-demarrage]{display:none !important}"}</style>
        </noscript>
        <DeviceShell>{children}</DeviceShell>
      </body>
    </html>
  );
}
