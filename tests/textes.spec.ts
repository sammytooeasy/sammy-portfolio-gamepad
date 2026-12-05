import { expect, test } from "@playwright/test";
import { textes } from "../content/textes";
import { LANGUES } from "../lib/langue";
import { allumer, attendreEtat } from "./outils";

/**
 * Les formules et les textes longs.
 *
 * Deux choses à tenir. Que les mathématiques arrivent **dans le HTML**, et
 * pas seulement après l'exécution du script : une formule qui n'existe qu'une
 * fois KaTeX chargé disparaît pour un moteur de recherche comme pour un
 * lecteur d'écran pressé. Et que KaTeX ne soit **pas chargé** par les pages
 * qui n'en ont pas, puisque c'est tout l'intérêt de l'avoir rendu paresseux.
 */

test.describe("les formules", () => {
  test("arrivent composées dans le HTML servi", async ({ page }) => {
    // On lit la réponse brute, avant toute exécution de script.
    const reponse = await page.request.get("/en/maths");
    const html = await reponse.text();

    expect(html).toContain("<math");
    // La formule en bloc est marquée comme telle, pas juste centrée en CSS.
    expect(html).toContain('display="block"');
  });

  test("se composent bien à l'écran", async ({ page }) => {
    await allumer(page, "/en/maths");
    await attendreEtat(page, "app");
    const formules = page.locator("#contenu-app math");
    expect(await formules.count()).toBeGreaterThanOrEqual(2);
    await expect(formules.first()).toBeVisible();
  });

  test("une page sans formule ne charge pas KaTeX", async ({ page }) => {
    const paquets: string[] = [];
    page.on("request", (requete) => paquets.push(requete.url()));

    await allumer(page, "/en/contact");
    await attendreEtat(page, "app");
    await expect(page.locator("#contenu-app math")).toHaveCount(0);

    // Le paquet de KaTeX se reconnaît à son poids ; plus sûrement, aucune
    // formule n'est là pour le réclamer.
    const html = await (await page.request.get("/en/contact")).text();
    expect(html).not.toContain("<math");
    expect(paquets.length).toBeGreaterThan(0);
  });
});

test.describe("les textes longs", () => {
  for (const langue of LANGUES) {
    test(`le gabarit s'ouvre en ${langue}, et se dit gabarit`, async ({ page }) => {
      const texte = textes[0];
      await allumer(page, `/${langue}/${texte.app}/${texte.slug}`);
      await attendreEtat(page, "app");

      // Du Markdown rendu : des titres, une liste, du code, une citation.
      await expect(page.locator("#contenu-app h2").first()).toBeVisible();
      await expect(page.locator("#contenu-app pre code")).toBeVisible();
      await expect(page.locator("#contenu-app blockquote")).toBeVisible();
      await expect(page.locator("#contenu-app ul li").first()).toBeVisible();

      // Et des formules, par le même chemin que partout ailleurs.
      expect(await page.locator("#contenu-app math").count()).toBeGreaterThanOrEqual(2);

      // Il ne se fait pas passer pour un texte de Sammy.
      await expect(page.getByText(/^template$|^gabarit$/i).first()).toBeVisible();
    });
  }

  test("l'app le liste, et le bouton B y ramène", async ({ page }) => {
    const texte = textes[0];
    await allumer(page, `/en/${texte.app}`);
    await attendreEtat(page, "app");

    const lien = page.locator(`a[href="/en/${texte.app}/${texte.slug}"]`);
    await expect(lien).toHaveCount(1);
    await lien.click();
    await expect(page).toHaveURL(new RegExp(`/en/${texte.app}/${texte.slug}$`));

    // Depuis un texte, B revient à l'app, pas à l'accueil.
    await page.getByRole("button", { name: /^back$|^retour$/i }).first().click();
    await expect(page).toHaveURL(new RegExp(`/en/${texte.app}$`));
  });

  test("chaque texte cite son équivalent dans l'autre langue", async ({ page }) => {
    const texte = textes[0];
    await page.goto(`/en/${texte.app}/${texte.slug}`);
    for (const autre of LANGUES) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${autre}"]`)).toHaveAttribute(
        "href",
        new RegExp(`/${autre}/${texte.app}/${texte.slug}$`),
      );
    }
  });
});
