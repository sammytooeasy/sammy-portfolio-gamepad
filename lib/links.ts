import { profile } from "@/content/profile";
import type { DockLink } from "@/content/types";

export type DockCible = {
  link: DockLink;
  /** Destination finale, ou null quand l'adresse reste à compléter. */
  href: string | null;
  externe: boolean;
};

/**
 * Transforme les liens du dock en destinations. Un lien vide n'est pas masqué :
 * il reste visible, désactivé, pour rappeler qu'il y a une adresse à mettre.
 */
export function resolveDock(): DockCible[] {
  return profile.dock.map((link) => {
    if (link.kind === "email") {
      const adresse = profile.email.trim();
      return { link, href: adresse ? `mailto:${adresse}` : null, externe: false };
    }
    const href = link.href.trim();
    return { link, href: href || null, externe: true };
  });
}
