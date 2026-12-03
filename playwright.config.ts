import { defineConfig, devices } from "@playwright/test";

/**
 * Les tests tournent contre la **version de production**, construite avant la
 * suite. C'est elle qui est déployée, donc c'est elle qu'il faut éprouver :
 * le serveur de développement rend autrement, plus lentement, avec ses propres
 * voiles d'erreur par-dessus la page.
 *
 * Deux différences avec le panneau de navigateur dans lequel ce site a été
 * construit, et ce sont elles qui rendent cette suite utile :
 *
 * — `reducedMotion: "no-preference"` : les animations se jouent vraiment, donc
 *   la séquence d'allumage, la cascade des tuiles et l'écran de lancement sont
 *   enfin observables au lieu d'être déduits du code ;
 * — le navigateur délivre des images, donc les boucles qui vivent dans
 *   `requestAnimationFrame` — la manette, le balancement — tournent d'elles-mêmes.
 */
const PORT = 3300;
const base = `http://127.0.0.1:${PORT}`;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,

  /**
   * Trois à la fois, pas huit. Chaque test ouvre un appareil complet, avec sa
   * scène en trois dimensions et son contexte WebGL : au-delà, les
   * travailleurs se disputent la carte graphique et les tests échouent sur des
   * délais, pas sur des défauts. Mesuré : le même test passe en 227 ms seul,
   * et expire à huit. La séquence d'allumage, qui dure deux secondes et demie
   * et dont certains tests guettent le quatrième pas, est la première à
   * souffrir.
   */
  workers: 2,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: base,
    reducedMotion: "no-preference",
    trace: "on-first-retry",
  },

  // Les captures de référence sont comparées avec un peu de tolérance : un
  // dégradé peut différer d'un pixel d'une machine à l'autre sans que rien
  // n'ait changé.
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.02, animations: "disabled" },
  },

  projects: [
    { name: "bureau", use: { ...devices["Desktop Chrome"], viewport: { width: 1180, height: 760 } } },
    { name: "portrait", use: { ...devices["Pixel 7"] } },
  ],

  webServer: {
    command: `npm run build && npx next start -p ${PORT}`,
    url: base,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
