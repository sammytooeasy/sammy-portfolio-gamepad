/**
 * Sons de l'appareil. Tout est synthétisé à la volée par WebAudio : aucun
 * fichier audio, donc rien d'emprunté à personne. Coupé par défaut.
 *
 * Ce module est aussi le dépôt de l'état « son actif » : il s'abonne comme un
 * store externe, ce qui évite de recopier la valeur dans un état React et de
 * désynchroniser le rendu serveur (toujours coupé) du rendu client.
 */

export type Blip =
  | "move"
  | "page"
  | "open"
  | "back"
  | "home"
  | "toggle"
  | "refus"
  | "allumage";

export const STOCKAGE_SON = "gamepad:son";

let context: AudioContext | null = null;
let actif: boolean | null = null;
const abonnes = new Set<() => void>();

function lireStockage(): boolean {
  try {
    return window.localStorage.getItem(STOCKAGE_SON) === "1";
  } catch {
    // Navigation privée ou stockage bloqué : on reste sur « coupé ».
    return false;
  }
}

/** Lu à chaque rendu client : la valeur retenue, sinon « coupé ». */
export function sonActif(): boolean {
  if (typeof window === "undefined") return false;
  if (actif === null) actif = lireStockage();
  return actif;
}

/** Le serveur ne connaît pas le choix du visiteur : il rend toujours « coupé ». */
export const sonActifServeur = (): boolean => false;

export function abonnerSon(onChange: () => void): () => void {
  abonnes.add(onChange);
  return () => {
    abonnes.delete(onChange);
  };
}

export function basculerSon() {
  const suivant = !sonActif();
  actif = suivant;
  try {
    window.localStorage.setItem(STOCKAGE_SON, suivant ? "1" : "0");
  } catch {
    // Le son marche quand même pour la session en cours.
  }
  if (suivant) {
    void reprendre();
    play("toggle");
  }
  for (const onChange of abonnes) onChange();
}

async function reprendre() {
  const ctx = ouvrirContexte();
  if (ctx && ctx.state === "suspended") await ctx.resume();
}

function ouvrirContexte(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (context) return context;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  context = new Ctor();
  return context;
}

type Note = {
  freq: number;
  /** Décalage en secondes depuis le début du son. */
  at: number;
  duration: number;
  type: OscillatorType;
  gain: number;
};

const partitions: Record<Blip, Note[]> = {
  move: [{ freq: 880, at: 0, duration: 0.045, type: "triangle", gain: 0.05 }],
  page: [{ freq: 620, at: 0, duration: 0.07, type: "triangle", gain: 0.05 }],
  open: [
    { freq: 660, at: 0, duration: 0.07, type: "sine", gain: 0.07 },
    { freq: 990, at: 0.055, duration: 0.11, type: "sine", gain: 0.06 },
  ],
  back: [
    { freq: 540, at: 0, duration: 0.06, type: "sine", gain: 0.06 },
    { freq: 360, at: 0.05, duration: 0.09, type: "sine", gain: 0.05 },
  ],
  home: [
    { freq: 523.25, at: 0, duration: 0.09, type: "sine", gain: 0.05 },
    { freq: 659.25, at: 0.04, duration: 0.11, type: "sine", gain: 0.045 },
    { freq: 783.99, at: 0.08, duration: 0.16, type: "sine", gain: 0.04 },
  ],
  toggle: [{ freq: 740, at: 0, duration: 0.06, type: "square", gain: 0.035 }],
  // L'allumage : une quinte qui monte, puis l'octave. Plus long que les
  // autres parce que c'est le seul son qui accompagne une image, pas un geste.
  allumage: [
    { freq: 329.63, at: 0, duration: 0.3, type: "sine", gain: 0.045 },
    { freq: 493.88, at: 0.12, duration: 0.34, type: "sine", gain: 0.04 },
    { freq: 659.25, at: 0.26, duration: 0.5, type: "sine", gain: 0.035 },
    { freq: 987.77, at: 0.42, duration: 0.6, type: "triangle", gain: 0.022 },
  ],
  refus: [{ freq: 180, at: 0, duration: 0.1, type: "sawtooth", gain: 0.035 }],
};

export function play(kind: Blip) {
  if (!sonActif()) return;
  const ctx = ouvrirContexte();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();

  const debut = ctx.currentTime;
  for (const note of partitions[kind]) {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = note.type;
    osc.frequency.setValueAtTime(note.freq, debut + note.at);

    // Enveloppe courte : attaque immédiate, extinction douce, zéro clic.
    amp.gain.setValueAtTime(0.0001, debut + note.at);
    amp.gain.exponentialRampToValueAtTime(note.gain, debut + note.at + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, debut + note.at + note.duration);

    osc.connect(amp).connect(ctx.destination);
    osc.start(debut + note.at);
    osc.stop(debut + note.at + note.duration + 0.02);
  }
}
