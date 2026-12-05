import { duo, type Duo } from "./types";

/**
 * Les mots de l'interface : tout ce que l'appareil dit de lui-même, par
 * opposition à ce que Sammy raconte dans les autres fichiers de /content.
 *
 * Les composants ne contiennent plus une seule phrase. Les deux langues sont
 * obligatoires ici — l'interface, elle, n'a pas le droit d'être à moitié
 * traduite : un bouton marqué « à traduire » serait ridicule.
 */
export const UI = {
  /* --------------------------------------------------------- navigation */
  retour: duo("Back", "Retour"),
  accueil: duo("Home", "Accueil"),
  defiler: duo("Scroll", "Défiler"),
  ouvrir: duo("Open", "Open"),
  reprendre: duo("Resume", "Reprendre"),
  fermerApp: duo("Close app", "Fermer l'app"),
  passer: duo("Skip", "Passer"),
  rejouer: duo("Replay", "Rejouer"),

  /* ------------------------------------------------------------- écrans */
  menuHome: duo("HOME Menu", "Menu HOME"),
  ecranAccueil: duo("Home screen", "Écran d'accueil"),
  demarrage: duo("Device startup", "Démarrage de l'appareil"),
  bonjour: duo("Hello.", "Bonjour."),
  ouverteDepuis: duo("open for", "ouverte depuis"),
  ouvertesDansCetOnglet: duo("Opened in this tab", "Ouvertes dans cet onglet"),
  pasDePause: duo(
    "Nothing is suspended: the page stays loaded behind this menu. A console would suspend the app; a website does not, and that is worth saying.",
    "Rien n'est mis en pause : la page reste chargée derrière ce menu. Une console suspendrait l'app ; un site, non, et autant le dire.",
  ),
  apps: duo("apps", "apps"),

  /* ---------------------------------------------------------- commandes */
  son: duo("Sound", "Son"),
  volumeEffets: duo("Effects volume", "Volume des effets"),
  volumeAmbiance: duo("Ambience volume", "Volume de l'ambiance"),
  sonActif: duo("on", "actif"),
  sonCoupe: duo("off", "coupé"),
  activerSon: duo("Turn sound on", "Activer les sons"),
  couperSon: duo("Turn sound off", "Couper les sons"),
  veille: duo("Sleep", "Veille"),
  eteindre: duo("turn off", "éteindre"),
  mettreEnVeille: duo("Put the screen to sleep", "Mettre l'écran en veille"),
  reveiller: duo("Wake the screen", "Réveiller l'écran"),
  habillage: duo("Theme", "Habillage"),
  langue: duo("Language", "Langue"),
  changerLangue: duo("Read this page in French", "Lire cette page en anglais"),
  ouvrirMenuHome: duo("Open the HOME menu", "Ouvrir le menu HOME"),
  fermerMenuHome: duo("Close the HOME menu", "Fermer le menu HOME"),

  /* -------------------------------------------------------- coque, pads */
  croix: duo("D-pad", "Croix directionnelle"),
  haut: duo("Up", "Haut"),
  bas: duo("Down", "Bas"),
  gauche: duo("Left", "Gauche"),
  droite: duo("Right", "Droite"),
  boutonsAction: duo("Action buttons", "Boutons d'action"),
  stickGauche: duo("Left stick: move the selection", "Stick gauche : déplacer la sélection"),
  stickDroit: duo("Right stick: move the selection", "Stick droit : déplacer la sélection"),
  startOuvrir: duo("Start: open the selected app", "Start : ouvrir l'app sélectionnée"),
  selectAccueil: duo("Select: back to the home screen", "Select : revenir à l'écran d'accueil"),
  pageSuivante: duo("Next page", "Page suivante"),
  pagePrecedente: duo("Previous page", "Page précédente"),
  xCouperSon: duo("X: turn sound off", "X : couper le son"),
  xActiverSon: duo("X: turn sound on", "X : activer le son"),
  yPageSuivante: duo("Y: next home page", "Y : page suivante de l'accueil"),
  aValider: duo("A: confirm", "A : valider"),
  aOuvrirApp: duo("A: open the selected app", "A : ouvrir l'app sélectionnée"),
  bAccueil: duo("B: back to the home screen", "B : revenir à l'accueil"),
  /** Sérigraphies de la coque. Courtes, en capitales, comme sur un boîtier. */
  graveMic: duo("MIC", "MIC"),
  graveHome: duo("HOME", "HOME"),
  graveBatterie: duo("BATTERY", "BATTERIE"),
  graveSon: duo("SOUND", "SON"),
  graveVeille: duo("SLEEP", "VEILLE"),
  legendeMic: duo("Mic", "Mic"),
  legendeHome: duo("Home", "Home"),
  legendeBatterie: duo("Battery", "Batterie"),

  /* ------------------------------------------------------------ bandeau */
  liens: duo("Links", "Liens"),
  manette: duo("Controller", "Manette"),
  manetteAucune: duo("none detected", "aucune détectée"),
  manetteNonStandard: duo("non-standard layout", "disposition non standard"),
  heureEtMeteo: duo("Time and weather in", "Heure et météo à"),
  meteoChargement: duo("Weather…", "Météo…"),
  meteoIndispo: duo("No weather", "Météo indispo."),
  page: duo("Page", "Page"),
  sur: duo("of", "sur"),
  adresseACompleter: duo("address still to fill in", "adresse à compléter"),

  /* --------------------------------------------------------- provenance */
  verifie: duo("Verified", "Vérifié"),
  verifieQuoi: duo("Checkable on this site itself", "Vérifiable directement sur ce site"),
  declare: duo("Self-reported", "Déclaré"),
  declareQuoi: duo(
    "Reported by Sammy, with no supporting document published here",
    "Rapporté par Sammy, sans justificatif publié ici",
  ),
  enCours: duo("In progress", "En cours"),
  enCoursQuoi: duo("Work in progress, nothing published", "Travail en cours, rien n'est publié"),
  prevu: duo("Not yet", "À venir"),
  prevuQuoi: duo(
    "Nothing has happened yet: entry waiting for its content",
    "Rien n'a encore eu lieu : entrée en attente de contenu",
  ),

  /* -------------------------------------------------------- à compléter */
  aCompleter: duo("To write", "À compléter"),
  aTraduire: duo("To translate", "À traduire"),
  aTraduireQuoi: duo(
    "Written in French, not translated yet",
    "Écrit en français, pas encore traduit",
  ),

  /* ------------------------------------------------------------ textes */
  gabarit: duo("Template", "Gabarit"),
  gabaritDetail: duo(
    "This text ships with the site and is not Sammy's. Delete it once you have written your own.",
    "Ce texte est livré avec le site et n'est pas de Sammy. Supprime-le une fois que tu auras écrit le tien.",
  ),
  lire: duo("Read", "Lire"),

  /* ------------------------------------------------------------- place */
  place: duo("Plaza", "Place"),
  placeLegende: duo(
    "One token per app. The closer to the centre, the more of it is actually written.",
    "Un jeton par app. Plus il est proche du centre, plus l'app est réellement écrite.",
  ),
  placeEcrits: duo("written", "écrits"),
  placeAEcrire: duo("to write", "à écrire"),
  ouvrirPlace: duo("Open the plaza", "Ouvrir la place"),
  fermerPlace: duo("Close the plaza", "Fermer la place"),

  /* ------------------------------------------------------------ apps */
  emplacementLibre: duo("empty slot", "emplacement libre"),
  albumVide: duo("Empty album:", "Album vide :"),
  emplacement: duo("slot", "emplacement"),
  emplacements: duo("slots", "emplacements"),
  enAttenteImage: duo("waiting for an image.", "en attente d'une image."),
  image: duo("image", "image"),
  images: duo("images", "images"),
  surLaCoque: duo("on the shell", "sur la coque"),
  systeme: duo("system", "système"),
  lectureEnCours: duo("Reading", "En cours"),
  lectureTerminee: duo("Finished", "Terminé"),
  lectureALire: duo("To read", "À lire"),
  lectureAbandonnee: duo("Abandoned", "Abandonné"),

  /* ---------------------------------------------------------- démarrage */
  lectureCoque: duo("Shell", "Coque"),
  lectureDalle: duo("Screen", "Dalle"),
  lectureApps: duo("Apps", "Apps"),
  lectureContenu: duo("Content", "Contenu"),
  coqueVolume: duo("3D · WebGL", "volume · WebGL"),
  coquePlate: duo("flat · CSS", "plate · CSS"),
  champsAComrpleter: duo("fields to write", "à compléter"),
  enPage: duo("on", "en"),
  pages: duo("pages", "pages"),
  pageUne: duo("page", "page"),

  /* -------------------------------------------------------------- pied */
  fleches: duo("Arrows", "Flèches"),
  deplacer: duo("move", "déplacer"),
  entree: duo("Enter", "Entrée"),
  ouvrirMin: duo("open", "ouvrir"),
  echap: duo("Esc", "Échap"),
  retourMin: duo("back", "retour"),
  memesBoutons: duo(
    "the shell buttons do the same",
    "les boutons de la manette font la même chose",
  ),
  allerAuContenu: duo("Skip to the screen contents", "Aller au contenu de l'écran"),
  rappelReprendre: duo("resume", "reprendre"),
  rappelMenuHome: duo(
    "or the shell's HOME button open and close this menu",
    "ou le bouton HOME de la coque ouvrent et referment ce menu",
  ),

} as const satisfies Record<string, Duo>;

export type MotCle = keyof typeof UI;
