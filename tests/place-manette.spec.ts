import { expect, test } from "@playwright/test";
import { apps, remplissage } from "../content/apps";
import { NUMEROS } from "../lib/manette";
import { allumer, attendreEtat, brancherManette, sansWebGL } from "./outils";

test.describe("la place", () => {
  test("montre un jeton par app, et aucun ne sort de la dalle", async ({ page }) => {
    await allumer(page);
    await page.getByRole("button", { name: /open the plaza|ouvrir la place/i }).click();
    await attendreEtat(page, "place");

    const jetons = page.locator(".derive-place button");
    await expect(jetons).toHaveCount(apps.length);

    const dalle = await page.locator("#dalle-tactile").boundingBox();
    for (let i = 0; i < apps.length; i += 1) {
      const cadre = await jetons.nth(i).boundingBox();
      expect(cadre, `jeton ${i}`).not.toBeNull();
      expect(cadre!.x).toBeGreaterThanOrEqual(dalle!.x - 1);
      expect(cadre!.x + cadre!.width).toBeLessThanOrEqual(dalle!.x + dalle!.width + 1);
      expect(cadre!.y).toBeGreaterThanOrEqual(dalle!.y - 1);
      expect(cadre!.y + cadre!.height).toBeLessThanOrEqual(dalle!.y + dalle!.height + 1);
    }
  });

  /**
   * Le cœur de la place : la distance au centre dit la part écrite. Si cette
   * relation se casse, la place ment — et c'est précisément ce qu'elle promet
   * de ne pas faire.
   */
  test("l'app la plus écrite est plus près du centre que la moins écrite", async ({ page }) => {
    const classees = [...apps].sort((a, b) => remplissage(b).part - remplissage(a).part);
    const pleine = classees[0];
    const vide = classees[classees.length - 1];

    await allumer(page);
    await page.getByRole("button", { name: /open the plaza|ouvrir la place/i }).click();
    await attendreEtat(page, "place");

    const dalle = (await page.locator("#dalle-tactile").boundingBox())!;
    const centre = { x: dalle.x + dalle.width / 2, y: dalle.y + dalle.height / 2 };

    const distance = async (slug: string) => {
      const index = apps.findIndex((app) => app.slug === slug);
      const cadre = (await page.locator(".derive-place button").nth(index).boundingBox())!;
      // Normalisé : la dalle n'est pas carrée, un écart horizontal de dix
      // pour cent n'est pas le même nombre de pixels qu'un vertical.
      const dx = (cadre.x + cadre.width / 2 - centre.x) / dalle.width;
      const dy = (cadre.y + cadre.height / 2 - centre.y) / dalle.height;
      return Math.hypot(dx, dy);
    };

    expect(await distance(pleine.slug)).toBeLessThan(await distance(vide.slug));
  });

  test("toucher un jeton ouvre son app", async ({ page }) => {
    await allumer(page);
    await page.getByRole("button", { name: /open the plaza|ouvrir la place/i }).click();
    await attendreEtat(page, "place");

    /**
     * On active le jeton au clavier, pas à la souris, et c'est volontaire.
     *
     * Déplacer la souris fait basculer la manette entière sous le pointeur —
     * c'est le balancement, et il est voulu. Mais il déplace du même coup
     * tout ce que porte la dalle, et Playwright refuse de cliquer une cible
     * qui n'est pas immobile deux images de suite : le clic attendrait
     * indéfiniment une accalmie qui ne vient pas tant que la souris est là.
     *
     * Le clavier n'a pas ce problème, et il vérifie au passage que les jetons
     * sont atteignables sans souris — ce qui doit être vrai de toute façon.
     */
    const index = apps.findIndex((app) => app.slug === "contact");
    await page.locator(".derive-place button").nth(index).focus();
    await page.keyboard.press("Enter");
    await attendreEtat(page, "app");
    expect(page.url()).toContain("/en/contact");
  });
});

test.describe("la manette", () => {
  test("déplace, ouvre, revient, et appelle le menu HOME", async ({ page }) => {
    // Chaque appui attend plusieurs images, et il y en a six : c'est le test
    // le plus lent de la suite, et il faut le laisser respirer.
    test.setTimeout(60_000);
    const pad = await brancherManette(page);
    await allumer(page);
    await attendreEtat(page, "menu");

    const curseur = () => page.locator('[aria-current="true"]').getAttribute("data-tuile");
    const depart = await curseur();

    await pad.appui(NUMEROS.croix.droite);
    expect(await curseur()).not.toBe(depart);

    await pad.appui(NUMEROS.A);
    await attendreEtat(page, "app");

    await pad.appui(NUMEROS.B);
    await attendreEtat(page, "menu");

    await pad.appui(NUMEROS.home);
    await attendreEtat(page, "home");
    await pad.appui(NUMEROS.home);
    await attendreEtat(page, "menu");
  });

  test("le stick maintenu répète, mais pas à soixante par seconde", async ({ page }) => {
    const pad = await brancherManette(page);
    await allumer(page);
    await attendreEtat(page, "menu");

    const index = () =>
      page.evaluate(() => {
        const tuiles = [...document.querySelectorAll("[data-tuile]")];
        return tuiles.findIndex((t) => t.getAttribute("aria-current") === "true");
      });

    const depart = await index();
    await pad.stick(1, 0);

    // Avant la fin de la pause de 400 ms, le stick n'a bougé qu'une fois :
    // c'est ce qui distingue une répétition d'un emballement à soixante par
    // seconde, et ça se mesure sans dépendre de la charge de la machine.
    await page.waitForTimeout(250);
    expect(await index(), "pendant la pause").toBe(depart + 1);

    // Puis il répète, jusqu'à buter sur le bord de la grille.
    await page.waitForTimeout(1500);
    await pad.stick(0, 0);
    expect(await index(), "après la pause").toBeGreaterThan(depart + 1);
  });

  test("le bouton de la coque s'enfonce avec le vrai", async ({ page }) => {
    /**
     * Deux précautions, et chacune a sa raison.
     *
     * On force la coque plate : c'est la seule où les boutons existent dans
     * le DOM — en volume ce sont des objets du canevas. Sans ça le test
     * serait sauté sur grand écran, c'est-à-dire la moitié du temps.
     *
     * Et on regarde la **croix**, pas le bouton A. A ouvre une app : la page
     * navigue pendant qu'on vérifie la classe, et l'assertion court après un
     * élément qui vient de disparaître. La croix, elle, déplace un curseur et
     * laisse la page en place.
     */
    await sansWebGL(page);
    await brancherManette(page);
    await allumer(page);
    await attendreEtat(page, "menu");

    const droite = page.locator('button[aria-label="Right"], button[aria-label="Droite"]').first();
    await expect(droite).toHaveCount(1);

    await page.evaluate(() => {
      const p = (window as unknown as { __pad: Gamepad }).__pad;
      (p.buttons as unknown as { pressed: boolean; value: number }[])[15] = {
        pressed: true,
        value: 1,
      };
    });
    await expect(droite).toHaveClass(/brightness-90/, { timeout: 3000 });

    // Relâchée, elle remonte.
    await page.evaluate(() => {
      const p = (window as unknown as { __pad: Gamepad }).__pad;
      (p.buttons as unknown as { pressed: boolean; value: number }[])[15] = {
        pressed: false,
        value: 0,
      };
    });
    await expect(droite).not.toHaveClass(/brightness-90/, { timeout: 3000 });
  });
});
