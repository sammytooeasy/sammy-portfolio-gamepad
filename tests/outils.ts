import { expect, type Page } from "@playwright/test";

/**
 * Les gestes qui reviennent dans toute la suite.
 *
 * Deux choses à savoir sur cet appareil avant d'écrire un test :
 *
 * — il s'allume. Une séquence de deux secondes et demie couvre la dalle au
 *   premier chargement de chaque onglet, et elle avale les touches. Un test
 *   qui tape avant la fin tape dans le vide. `allumer` l'attend, ou la saute ;
 * — son état est écrit sur la dalle en `data-etat`. C'est le point
 *   d'observation de presque tous les tests : il dit en un mot où en est la
 *   console, sans qu'on ait à deviner quel voile est au-dessus de quel autre.
 */

/** Attend que la console ait rendu la main, et donne son état. */
export async function etat(page: Page): Promise<string> {
  const dalle = page.locator("#dalle-tactile");
  return (await dalle.getAttribute("data-etat")) ?? "";
}

/**
 * Enregistre tous les états traversés, depuis maintenant.
 *
 * Guetter un état bref avec une attente ordinaire est une course perdue
 * d'avance : `lancement` dure moins d'une demi-seconde, et sous charge on
 * arrive après. L'observateur, lui, ne rate rien.
 */
export async function suivreEtats(page: Page) {
  await page.evaluate(() => {
    const cible = document.getElementById("dalle-tactile");
    if (!cible) return;
    const vus: string[] = [cible.dataset.etat ?? ""];
    (window as unknown as { __etats: string[] }).__etats = vus;
    new MutationObserver(() => {
      const courant = cible.dataset.etat ?? "";
      if (vus[vus.length - 1] !== courant) vus.push(courant);
    }).observe(cible, { attributes: true, attributeFilter: ["data-etat"] });
  });

  return () => page.evaluate(() => (window as unknown as { __etats: string[] }).__etats ?? []);
}

export async function attendreEtat(page: Page, attendu: string) {
  await expect(page.locator("#dalle-tactile")).toHaveAttribute("data-etat", attendu, {
    timeout: 8000,
  });
}

/**
 * Ouvre une page et saute l'allumage d'un appui, comme le ferait quelqu'un de
 * pressé. La séquence est testée pour elle-même dans demarrage.spec.ts.
 */
export async function allumer(page: Page, adresse = "/en") {
  await page.goto(adresse);
  await page.locator("#dalle-tactile").waitFor();
  /**
   * Maj saute la séquence, et ne fait rien d'autre.
   *
   * N'importe quelle touche saute l'allumage — mais si la séquence est déjà
   * finie quand le test appuie, la touche redescend dans la navigation :
   * Échap aurait alors quitté l'app qu'on venait d'ouvrir, et les tests
   * auraient compté sur la mauvaise page. Maj n'est liée à rien.
   */
  await page.keyboard.press("Shift");
  await expect(page.locator("[data-demarrage]")).toHaveCount(0, { timeout: 8000 });
}

/**
 * Force la coque plate, en retirant WebGL au navigateur.
 *
 * Deux raisons. D'abord c'est un mode réellement servi — sans WebGL, le site
 * retombe sur la coque dessinée, et ce chemin mérite d'être testé. Ensuite,
 * c'est le seul où les boutons de la coque — HOME, Veille, Son — existent
 * dans le DOM : en volume ce sont des objets du canevas, qu'aucun test ne
 * peut atteindre.
 */
export async function sansWebGL(page: Page) {
  await page.addInitScript(() => {
    const vrai = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...reste: unknown[]
    ) {
      if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") return null;
      return (vrai as unknown as (...a: unknown[]) => unknown).call(this, type, ...reste);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
}

/** Le son est coupé par défaut : on l'allume quand le test en a besoin. */
export async function activerSon(page: Page) {
  await page.getByRole("button", { name: /turn sound on|activer les sons/i }).click();
}

/**
 * Pose une manette avant le chargement de la page, et rend de quoi la
 * piloter. `addInitScript` s'exécute avant le script de l'application, donc
 * l'appareil voit une manette dès son premier regard — ce qu'on ne peut pas
 * obtenir en injectant après coup.
 */
export async function brancherManette(page: Page) {
  await page.addInitScript(() => {
    const pad = {
      id: "Manette d'essai (STANDARD GAMEPAD)",
      index: 0,
      mapping: "standard",
      connected: true,
      timestamp: 0,
      axes: [0, 0, 0, 0],
      buttons: Array.from({ length: 17 }, () => ({ pressed: false, touched: false, value: 0 })),
    };
    (window as unknown as { __pad: typeof pad }).__pad = pad;
    navigator.getGamepads = () => [pad, null, null, null] as unknown as ReturnType<
      typeof navigator.getGamepads
    >;
    window.dispatchEvent(new Event("gamepadconnected"));
  });

  return {
    /** Enfonce un bouton, le temps de quelques images, puis le relâche. */
    async appui(numero: number, images = 4) {
      await page.evaluate((n) => {
        const pad = (window as unknown as { __pad: Gamepad }).__pad;
        (pad.buttons as unknown as { pressed: boolean; value: number }[])[n] = {
          pressed: true,
          value: 1,
        };
      }, numero);
      await attendreImages(page, images);
      await page.evaluate((n) => {
        const pad = (window as unknown as { __pad: Gamepad }).__pad;
        (pad.buttons as unknown as { pressed: boolean; value: number }[])[n] = {
          pressed: false,
          value: 0,
        };
      }, numero);
      await attendreImages(page, 2);
    },

    /** Pousse le stick gauche, et l'y laisse. */
    async stick(x: number, y: number) {
      await page.evaluate(
        ([ax, ay]) => {
          const pad = (window as unknown as { __pad: Gamepad }).__pad;
          (pad.axes as unknown as number[])[0] = ax;
          (pad.axes as unknown as number[])[1] = ay;
        },
        [x, y],
      );
    },
  };
}

/** Laisse passer un nombre d'images : la boucle de la manette y vit. */
export async function attendreImages(page: Page, combien: number) {
  // Un appui peut déclencher une navigation, qui détruit le contexte au
  // milieu de l'attente. Ce n'est pas une panne : c'est le succès du test.
  await page
    .evaluate(
    (n) =>
      new Promise<void>((fini) => {
        let reste = n;
        const tour = () => (reste-- > 0 ? requestAnimationFrame(tour) : fini());
        requestAnimationFrame(tour);
      }),
      combien,
    )
    .catch(() => page.waitForTimeout(80));
}
