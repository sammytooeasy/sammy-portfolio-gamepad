/**
 * L'adresse publique du site.
 *
 * Trois sources, dans l'ordre : ce que tu imposes, ce que Vercel sait du
 * déploiement, et le serveur de développement. Elle sert aux métadonnées, à
 * l'image de partage et au plan du site, qui ont tous besoin d'URL absolues —
 * une URL relative dans une balise Open Graph ne mène nulle part.
 *
 * `VERCEL_PROJECT_PRODUCTION_URL` est posée par Vercel à la construction et
 * vaut toujours le domaine de production, même depuis une prévisualisation :
 * c'est ce qu'on veut, pour qu'un lien partagé depuis une préversion pointe
 * quand même vers le vrai site.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3210");

/** La même, sans barre oblique finale, pour coller un chemin derrière. */
export const url = (chemin: string): string => `${siteUrl.replace(/\/$/, "")}${chemin}`;
