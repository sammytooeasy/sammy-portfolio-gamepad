import type { Metadata } from "next";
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

export const metadata: Metadata = {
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
        <DeviceShell>{children}</DeviceShell>
      </body>
    </html>
  );
}
