import { expect, test } from "@playwright/test";
import { allumer, attendreEtat, etat, sansWebGL, suivreEtats } from "./outils";

/**
 * La machine à états, et surtout ses gardes.
 *
 * Ces tests existent parce que l'appareil a eu, pendant un temps, quatre
 * morceaux d'état indépendants réglés par des `z-index` : on pouvait
 * l'endormir pendant l'allumage, sous le voile, et ne le découvrir qu'à la
 * fin de la séquence. La table des transitions a réglé ça ; ces tests sont là
 * pour que ça le reste.
 */

test.describe("l'allumage", () => {
  test("se joue, avale les commandes, puis rend la main", async ({ page }) => {
    // Coque plate : c'est la seule où les boutons de la coque sont dans le
    // DOM, donc la seule où un test peut appuyer dessus.
    await sansWebGL(page);
    await page.goto("/en");

    // La séquence couvre la dalle dès la première image : le voile est déjà
    // dans le HTML, donc aucune image du menu ne passe avant lui.
    await expect(page.locator("[data-demarrage]")).toBeVisible();
    expect(await etat(page)).not.toBe("menu");

    // Pendant ce temps, les commandes de la coque ne répondent pas.
    const avant = await etat(page);
    await page.getByRole("button", { name: /open the home menu|ouvrir le menu home/i }).click();
    expect(["eteint", "eveil", "marque", "controles", "salut"]).toContain(await etat(page));
    expect(await etat(page)).not.toBe("home");
    void avant;

    await attendreEtat(page, "menu");
    await expect(page.locator("[data-demarrage]")).toHaveCount(0);
  });

  test("l'inventaire ne dit que des choses lues sur place", async ({ page }) => {
    await page.goto("/en");
    const voile = page.locator("[data-demarrage]");
    await expect(voile).toBeVisible();

    // La ligne « Screen » porte la taille réelle de la fenêtre.
    const taille = page.viewportSize();
    // L'inventaire n'arrive qu'au quatrième pas de la séquence : on lui
    // laisse le temps de la jouer, d'autant que plusieurs appareils tournent
    // en parallèle sur la même machine.
    await expect(voile).toContainText(`${taille?.width} × ${taille?.height}`, { timeout: 10_000 });
  });

  test("une touche la saute", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("[data-demarrage]")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await attendreEtat(page, "menu");
  });
});

test.describe("le menu HOME", () => {
  test("s'ouvre, garde le clavier, et se referme", async ({ page }) => {
    await allumer(page);
    await attendreEtat(page, "menu");

    await page.keyboard.press("h");
    await attendreEtat(page, "home");

    // Le focus entre dans la boîte, sur la commande la plus probable.
    await expect(page.getByRole("button", { name: /^resume$|^reprendre$/i })).toBeFocused();

    await page.keyboard.press("Escape");
    await attendreEtat(page, "menu");
  });

  test("ouvert, il ne laisse pas la croix déplacer un curseur caché", async ({ page }) => {
    await allumer(page);
    const curseurAvant = await page.locator('[aria-current="true"]').getAttribute("data-tuile");

    await page.keyboard.press("h");
    await attendreEtat(page, "home");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await attendreEtat(page, "menu");

    const curseurApres = await page.locator('[aria-current="true"]').getAttribute("data-tuile");
    expect(curseurApres).toBe(curseurAvant);
  });

  test("depuis une app, il se pose dessus sans quitter l'adresse", async ({ page }) => {
    await allumer(page, "/en/profil");
    await attendreEtat(page, "app");

    await page.keyboard.press("h");
    await attendreEtat(page, "home");
    expect(page.url()).toContain("/en/profil");

    // « Fermer l'app » ramène au menu, lui.
    await page.getByRole("button", { name: /close app|fermer l'app/i }).click();
    await attendreEtat(page, "menu");
    expect(page.url()).toMatch(/\/en$/);
  });
});

test.describe("la veille", () => {
  test("éteint la dalle et bloque la navigation", async ({ page }) => {
    await sansWebGL(page);
    await allumer(page);
    const curseurAvant = await page.locator('[aria-current="true"]').getAttribute("data-tuile");

    await page.getByRole("button", { name: /put the screen to sleep|mettre l'écran/i }).click();
    await attendreEtat(page, "veille");

    await page.keyboard.press("ArrowRight");
    await page.getByRole("button", { name: /open the home menu|ouvrir le menu home/i }).click();
    expect(await etat(page)).toBe("veille");

    // Deux boutons portent cette étiquette : celui de la coque, et le voile
    // lui-même. C'est le voile qu'on touche, comme n'importe qui le ferait.
    await page
      .locator("#dalle-tactile")
      .getByRole("button", { name: /wake the screen|réveiller/i })
      .click();
    await attendreEtat(page, "menu");

    const curseurApres = await page.locator('[aria-current="true"]').getAttribute("data-tuile");
    expect(curseurApres).toBe(curseurAvant);
  });
});

test.describe("l'ouverture d'une app", () => {
  test("passe par l'écran de lancement, puis par l'app", async ({ page }) => {
    await allumer(page);
    await attendreEtat(page, "menu");

    const etats = await suivreEtats(page);
    await page.locator('[data-tuile="maths"]').click();
    await attendreEtat(page, "app");
    expect(page.url()).toContain("/en/maths");

    // L'écran de lancement s'est bien intercalé entre le menu et l'app.
    expect(await etats()).toContain("lancement");
  });
});
