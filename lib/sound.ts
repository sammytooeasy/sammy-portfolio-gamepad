/**
 * Sons de l'appareil. Tout est synthétisé à la volée par WebAudio : aucun
 * fichier audio, donc rien d'emprunté à personne. Coupé par défaut.
 */

export type Blip = "move" | "page" | "open" | "back" | "home" | "toggle" | "refus";

let context: AudioContext | null = null;
let enabled = false;

export const STOCKAGE_SON = "gamepad:son";

export function setSoundEnabled(value: boolean) {
  enabled = value;
  if (value) void resume();
}

async function resume() {
  const ctx = ensureContext();
  if (ctx && ctx.state === "suspended") await ctx.resume();
}

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (context) return context;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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
  refus: [{ freq: 180, at: 0, duration: 0.1, type: "sawtooth", gain: 0.035 }],
};

export function play(kind: Blip) {
  if (!enabled) return;
  const ctx = ensureContext();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();

  const start = ctx.currentTime;
  for (const note of partitions[kind]) {
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = note.type;
    osc.frequency.setValueAtTime(note.freq, start + note.at);

    // Enveloppe courte : attaque immédiate, extinction douce, zéro clic.
    amp.gain.setValueAtTime(0.0001, start + note.at);
    amp.gain.exponentialRampToValueAtTime(note.gain, start + note.at + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + note.at + note.duration);

    osc.connect(amp).connect(ctx.destination);
    osc.start(start + note.at);
    osc.stop(start + note.at + note.duration + 0.02);
  }
}
