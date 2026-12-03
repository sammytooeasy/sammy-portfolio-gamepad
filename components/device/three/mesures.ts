import * as THREE from "three";

/**
 * Les cotes de la coque, en centimètres, relevées sur la photographie de
 * référence puis ramenées aux proportions de la coquille CSS, qui servait
 * déjà de gabarit. L'origine est au centre de la face avant ; x va vers la
 * droite, y vers le haut, z vers le spectateur.
 *
 * Tout ce qui est posé sur la coque lit ces valeurs : changer une cote ici
 * déplace la pièce partout, et les proportions restent justes.
 */
export const COQUE = {
  largeur: 25.5,
  hauteur: 13.4,
  /** Épaisseur de la partie plate, sans le biseau. */
  epaisseur: 1.4,
  rayon: 2.3,
  biseau: 0.38,
} as const;

/** La caméra : champ vertical et recul. La dalle HTML s'en déduit. */
export const CAMERA = { champ: 28, recul: 32 } as const;

/** Face avant : tout ce qui s'y pose part de ce z. */
export const AVANT = COQUE.epaisseur / 2 + COQUE.biseau;

export const DALLE = {
  largeur: 15.1,
  hauteur: 8.5,
  centreY: 0.2,
  /** Le cadre noir qui entoure la dalle. */
  cadreMarge: 0.62,
  /** Le liseré argenté autour du cadre. */
  lisereMarge: 0.26,
} as const;

export const PIECES = {
  stick: { x: 10.4, y: 3.86, rayon: 1.18 },
  croix: { x: -9.87, y: 0.55, branche: 2.4, largeurBranche: 0.86 },
  action: { x: 10.1, y: 0.75, ecart: 1.42, rayon: 0.54 },
  plusMoins: { x: 9.6, yPlus: -2.4, yMoins: -3.85, rayon: 0.36 },
  camera: { y: 5.72, largeur: 6.9, hauteur: 0.84 },
  nfc: { x: -9.6, y: -2.6, largeur: 1.5, hauteur: 1.1 },
  hautParleur: { x: 9.3, y: -5.45, largeur: 0.72, hauteur: 0.24 },
  rangee: { y: -5.85 },
  nom: { x: -6.6, y: -5.6 },
} as const;

/** Un rectangle à coins ronds, prêt à être extrudé. */
export function rectangleArrondi(largeur: number, hauteur: number, rayon: number): THREE.Shape {
  const l = largeur / 2;
  const h = hauteur / 2;
  const r = Math.min(rayon, l, h);
  const forme = new THREE.Shape();

  forme.moveTo(-l + r, -h);
  forme.lineTo(l - r, -h);
  forme.absarc(l - r, -h + r, r, -Math.PI / 2, 0, false);
  forme.lineTo(l, h - r);
  forme.absarc(l - r, h - r, r, 0, Math.PI / 2, false);
  forme.lineTo(-l + r, h);
  forme.absarc(-l + r, h - r, r, Math.PI / 2, Math.PI, false);
  forme.lineTo(-l, -h + r);
  forme.absarc(-l + r, -h + r, r, Math.PI, (3 * Math.PI) / 2, false);

  return forme;
}

/**
 * Une gravure : le texte sérigraphié sur le plastique, dessiné dans un canevas
 * et appliqué en texture. Aucune police n'est téléchargée — c'est celle de la
 * page, rendue par le navigateur.
 */
export function textureTexte(
  texte: string,
  options: { taille?: number; couleur?: string; graisse?: number; suivi?: number } = {},
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;

  const taille = options.taille ?? 96;
  const graisse = options.graisse ?? 700;
  const suivi = options.suivi ?? 0;
  const police = `${graisse} ${taille}px ui-sans-serif, system-ui, sans-serif`;

  const mesure = document.createElement("canvas").getContext("2d");
  if (!mesure) return null;
  mesure.font = police;
  const largeur = Math.ceil(mesure.measureText(texte).width + suivi * texte.length + taille * 0.4);
  const hauteur = Math.ceil(taille * 1.5);

  const toile = document.createElement("canvas");
  toile.width = largeur;
  toile.height = hauteur;
  const ctx = toile.getContext("2d");
  if (!ctx) return null;

  ctx.font = police;
  ctx.fillStyle = options.couleur ?? "#b9bec8";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (suivi) ctx.letterSpacing = `${suivi}px`;
  ctx.fillText(texte, largeur / 2, hauteur / 2);

  const texture = new THREE.CanvasTexture(toile);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/** Rapport largeur / hauteur d'une texture de texte, pour dimensionner son plan. */
export function rapport(texture: THREE.CanvasTexture | null): number {
  const image = texture?.image as HTMLCanvasElement | undefined;
  return image ? image.width / image.height : 1;
}
