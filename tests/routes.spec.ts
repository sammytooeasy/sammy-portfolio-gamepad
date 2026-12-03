import { expect, test } from "@playwright/test";
import { apps } from "../content/apps";
import { LANGUES } from "../lib/langue";
import { allumer } from "./outils";

/**
 * Les adresses. C'est la partie du site qui doit survivre à tout le reste :
 * un lien partagé doit ouvrir la bonne page, dans la bonne langue, quelle que
 * soit l'humeur du reste de l'appareil.
 */

test("la racine mène à l'anglais", async ({ page }) => {
  const reponse = await page.goto("/");
  expect(reponse?.url()).toContain("/en");
});

for (const langue of LANGUES) {
  test(`/${langue} annonce sa langue et son équivalent`, async ({ page }) => {
    await page.goto(`/${langue}`);

    await expect(page.locator("html")).toHaveAttribute("lang", langue);

    // Chaque page dit où se trouve sa jumelle, dans les deux sens.
    for (const autre of LANGUES) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${autre}"]`)).toHaveAttribute(
        "href",
        new RegExp(`/${autre}$`),
      );
    }
  });
}

test("les trente pages d'app répondent et portent leur châssis", async ({ page }) => {
  for (const langue of LANGUES) {
    for (const app of apps) {
      const reponse = await page.goto(`/${langue}/${app.slug}`);
      expect(reponse?.status(), `${langue}/${app.slug}`).toBe(200);
      // Le bandeau de l'app : un titre, et le bouton de retour.
      await expect(page.locator("#contenu-app")).toBeVisible();
      await expect(page.locator("h1")).toBeVisible();
    }
  }
});

test("une adresse inconnue répond 404", async ({ page }) => {
  const reponse = await page.goto("/en/cette-app-nexiste-pas");
  expect(reponse?.status()).toBe(404);
});

test("le menu porte un lien par app, et ils sont dans le HTML", async ({ page }) => {
  // Sans JavaScript, ces liens restent la seule façon d'atteindre les apps :
  // ils doivent être dans le document, même avant que la grille s'anime.
  await page.goto("/en");
  for (const app of apps) {
    await expect(page.locator(`a[href="/en/${app.slug}"]`)).toHaveCount(1);
  }
});

test("le lien d'évitement mène au contenu de la dalle", async ({ page }) => {
  await allumer(page);
  await page.keyboard.press("Tab");
  const premier = page.locator(":focus");
  await expect(premier).toHaveAttribute("href", "#dalle-tactile");
});
