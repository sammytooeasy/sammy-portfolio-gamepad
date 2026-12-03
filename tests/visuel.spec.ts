import { expect, test, type Page } from "@playwright/test";
import { allumer, attendreEtat } from "./outils";

/**
 * La comparaison visuelle.
 *
 * Mise au point d'emblée, parce que le mot prête à confusion : **ceci ne
 * compare rien avec la console du commerce**. Aucune capture d'un système
 * existant n'entre dans ce dépôt, et il n'y en aurait pas le droit. Ce qu'on
 * compare, ce sont les écrans du site **avec eux-mêmes**, tels qu'ils étaient
 * à la dernière mise à jour des références : le but est d'attraper le
 * changement qu'on n'a pas voulu, celui qui se glisse à côté de celui qu'on
 * voulait.
 *
 * On ne photographie que la dalle, pas la page. Deux raisons : la coque en
 * volume est rendue par la carte graphique, donc ses pixels varient d'une
 * machine à l'autre sans que rien n'ait changé ; et c'est sur la dalle que
 * vit l'interface.
 *
 * Reste ce qui bouge pour de bonnes raisons — l'heure, la date, la météo du
 * jour. On les masque : une référence qui périme toutes les minutes ne sert
 * à rien.
 */

const dalle = (page: Page) => page.locator("#dalle-tactile");

/** Ce qui change tout seul, et qu'on sort donc de la comparaison. */
const mouvant = (page: Page) => [
  page.locator('[aria-label*="Time and weather"], [aria-label*="Heure et météo"]'),
  page.locator("footer .tabular-nums"),
];

test("le menu", async ({ page }) => {
  await allumer(page);
  await attendreEtat(page, "menu");
  await expect(dalle(page)).toHaveScreenshot("menu.png", { mask: mouvant(page) });
});

test("le menu, habillage vitrine", async ({ page }) => {
  await allumer(page, "/en?piste=vitrine");
  await attendreEtat(page, "menu");
  await expect(dalle(page)).toHaveScreenshot("menu-vitrine.png", { mask: mouvant(page) });
});

test("une app en fiche", async ({ page }) => {
  await allumer(page, "/en/profil");
  await attendreEtat(page, "app");
  await expect(dalle(page)).toHaveScreenshot("app-fiche.png", { mask: mouvant(page) });
});

test("une app en boutique", async ({ page }) => {
  await allumer(page, "/en/quant");
  await attendreEtat(page, "app");
  await expect(dalle(page)).toHaveScreenshot("app-boutique.png", { mask: mouvant(page) });
});

test("la vitrine, vide", async ({ page }) => {
  await allumer(page, "/en/trophees");
  await attendreEtat(page, "app");
  await expect(dalle(page)).toHaveScreenshot("app-vitrine.png", { mask: mouvant(page) });
});

test("les réglages, en français", async ({ page }) => {
  await allumer(page, "/fr/reglages");
  await attendreEtat(page, "app");
  await expect(dalle(page)).toHaveScreenshot("app-reglages-fr.png", { mask: mouvant(page) });
});

test("le menu HOME", async ({ page }) => {
  await allumer(page);
  await attendreEtat(page, "menu");
  await page.keyboard.press("h");
  await attendreEtat(page, "home");
  await expect(dalle(page)).toHaveScreenshot("menu-home.png", { mask: mouvant(page) });
});

test("la place", async ({ page }) => {
  await allumer(page);
  await page.getByRole("button", { name: /open the plaza|ouvrir la place/i }).click();
  await attendreEtat(page, "place");
  await expect(dalle(page)).toHaveScreenshot("place.png", { mask: mouvant(page) });
});
