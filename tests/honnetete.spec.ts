import { expect, test } from "@playwright/test";
import { apps, nbACompleter } from "../content/apps";
import { parcours } from "../content/parcours";
import { allumer } from "./outils";

/**
 * L'honnêteté du contenu.
 *
 * Tout ce site repose sur une promesse : ce qui n'est pas écrit se voit, et
 * rien n'est meublé. Ces tests la vérifient là où elle se joue — à l'écran.
 */

test("l'inventaire de l'allumage compte juste", async ({ page }) => {
  await page.goto("/en");
  const voile = page.locator("[data-demarrage]");
  await expect(voile).toBeVisible();

  // Le nombre annoncé est celui que /content contient réellement : si l'un
  // bouge sans l'autre, l'appareil ment sur son propre état.
  await expect(voile).toContainText(`${nbACompleter}`, { timeout: 10_000 });
});

test("une app sans rien d'écrit montre ses « à compléter »", async ({ page }) => {
  await allumer(page, "/en/lectures");
  const aEcrire = page.getByText(/^to write$/i);
  expect(await aEcrire.count()).toBeGreaterThan(0);
});

/**
 * Un « à compléter » ne dépend pas de la langue : c'est le même trou des deux
 * côtés. Si les deux comptes divergent, c'est qu'une version a été meublée.
 */
test("les deux langues montrent autant de trous l'une que l'autre", async ({ page }) => {
  for (const app of ["lectures", "experiences", "maths"]) {
    await allumer(page, `/en/${app}`);
    const anglais = await page.getByText(/^to write$/i).count();

    await allumer(page, `/fr/${app}`);
    const francais = await page.getByText(/^à compléter$/i).count();

    expect(francais, app).toBe(anglais);
  }
});

test("la vitrine se dessine vide tant que rien n'est obtenu", async ({ page }) => {
  await allumer(page, "/en/trophees");
  // Aucun trophée n'est affiché comme acquis : les socles sont en pointillés
  // et chaque entrée porte sa pastille « à venir ».
  await expect(page.getByText(/^not yet$/i).first()).toBeVisible();
});

test("l'album dit combien d'emplacements lui manquent", async ({ page }) => {
  await allumer(page, "/en/photos");
  await expect(page.getByText(/empty album/i)).toBeVisible();
  await expect(page.getByText(/^empty slot$/i).first()).toBeVisible();
});

test("les notes rapportées sont signalées comme telles", async ({ page }) => {
  // Le compte vient du contenu, pas d'un nombre écrit à la main : ajouter une
  // entrée déclarée ne doit pas casser le test, en oublier la pastille si.
  const attendues = JSON.stringify(parcours).split('"declare"').length - 1;
  expect(attendues).toBeGreaterThan(0);

  await allumer(page, "/en/parcours");
  await expect(page.getByText(/^self-reported$/i)).toHaveCount(attendues);
});

test("aucun texte ne se rend comme un objet", async ({ page }) => {
  // Un `duo(...)` passé là où un composant attend une chaîne afficherait
  // « [object Object] ». C'est le genre de dégât qu'on ne voit pas en
  // relisant, et qu'un test attrape partout d'un coup.
  for (const app of apps) {
    await page.goto(`/en/${app.slug}`);
    await expect(page.locator("body"), app.slug).not.toContainText("[object Object]");
  }
});
