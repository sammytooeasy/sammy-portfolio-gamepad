/**
 * Le moteur sonore de l'appareil.
 *
 * Tout est synthétisé à la volée par WebAudio : aucun fichier audio, donc
 * rien d'emprunté à personne, et rien à télécharger. La réverbération
 * elle-même est fabriquée ici, à partir de bruit qui décroît — c'est ce qui
 * donne aux bips l'impression d'être dans une pièce plutôt que collés à
 * l'oreille.
 *
 * Trois bus : les effets, l'ambiance, et le maître qui les réunit. Les deux
 * premiers ont leur propre volume, réglable et retenu ; le son est coupé par
 * défaut, et il ne démarre jamais sans un geste du visiteur — c'est d'ailleurs
 * ce que les navigateurs exigent.
 *
 * Ce module est aussi le dépôt de l'état « son » : il s'abonne comme un store
 * externe, ce qui évite de recopier la valeur dans un état React et de
 * désynchroniser le rendu serveur (toujours coupé) du rendu client.
 */

export type Blip = "move" | "page" | "open" | "back" | "home" | "toggle" | "refus" | "allumage";

/** Les deux voies dont le volume se règle séparément. */
export type Voie = "effets" | "ambiance";

export const STOCKAGE_SON = "gamepad:son";
export const STOCKAGE_VOLUME = "gamepad:volume";

/* ------------------------------------------------------------------ dépôt */

type Reglages = { actif: boolean; effets: number; ambiance: number };

const PAR_DEFAUT: Reglages = { actif: false, effets: 0.7, ambiance: 0.5 };

let reglages: Reglages | null = null;
const abonnes = new Set<() => void>();

function lireStockage(): Reglages {
  try {
    const actif = window.localStorage.getItem(STOCKAGE_SON) === "1";
    const brut = window.localStorage.getItem(STOCKAGE_VOLUME);
    if (!brut) return { ...PAR_DEFAUT, actif };
    const lu = JSON.parse(brut) as Partial<Reglages>;
    return {
      actif,
      effets: borne(lu.effets ?? PAR_DEFAUT.effets),
      ambiance: borne(lu.ambiance ?? PAR_DEFAUT.ambiance),
    };
  } catch {
    // Navigation privée, stockage bloqué, valeur abîmée : on repart du défaut.
    return { ...PAR_DEFAUT };
  }
}

const borne = (valeur: number) => Math.min(1, Math.max(0, Number.isFinite(valeur) ? valeur : 0));

function etat(): Reglages {
  if (typeof window === "undefined") return PAR_DEFAUT;
  if (reglages === null) reglages = lireStockage();
  return reglages;
}

function retenir() {
  const { effets, ambiance } = etat();
  try {
    window.localStorage.setItem(STOCKAGE_SON, etat().actif ? "1" : "0");
    window.localStorage.setItem(STOCKAGE_VOLUME, JSON.stringify({ effets, ambiance }));
  } catch {
    // Le son marche quand même pour la session en cours.
  }
}

function diffuser() {
  for (const onChange of abonnes) onChange();
}

export function abonnerSon(onChange: () => void): () => void {
  abonnes.add(onChange);
  return () => {
    abonnes.delete(onChange);
  };
}

/** Lu à chaque rendu client : la valeur retenue, sinon « coupé ». */
export function sonActif(): boolean {
  return etat().actif;
}

/** Le serveur ne connaît pas le choix du visiteur : il rend toujours « coupé ». */
export const sonActifServeur = (): boolean => false;

export function volume(voie: Voie): number {
  return etat()[voie];
}

export const volumeServeur = (voie: Voie): number => PAR_DEFAUT[voie];

export function reglerVolume(voie: Voie, valeur: number) {
  const suivant = borne(valeur);
  if (etat()[voie] === suivant) return;
  reglages = { ...etat(), [voie]: suivant };
  retenir();
  appliquerVolumes();
  if (voie === "effets" && etat().actif) play("move");
  diffuser();
}

export function basculerSon() {
  reglages = { ...etat(), actif: !etat().actif };
  retenir();

  if (etat().actif) {
    void reprendre();
    appliquerVolumes();
    play("toggle");
    // L'ambiance reprend au niveau que l'état de la console demandait déjà :
    // sans ça, elle n'arriverait qu'au prochain changement d'écran.
    ambianceVers(cible);
  } else {
    couperAmbiance();
  }
  appliquerVolumes();
  diffuser();
}

/* ------------------------------------------------------------------ graphe */

type Graphe = {
  ctx: AudioContext;
  maitre: GainNode;
  effets: GainNode;
  ambiance: GainNode;
  /** Le départ vers la réverbération, pour les effets seulement. */
  echo: GainNode;
};

let graphe: Graphe | null = null;

/**
 * Une réverbération fabriquée : du bruit qui décroît exponentiellement, en
 * stéréo. Deux secondes suffisent pour donner une pièce sans noyer les bips.
 */
function impulsion(ctx: AudioContext): AudioBuffer {
  const duree = 1.8;
  const longueur = Math.floor(ctx.sampleRate * duree);
  const tampon = ctx.createBuffer(2, longueur, ctx.sampleRate);

  for (let canal = 0; canal < 2; canal += 1) {
    const donnees = tampon.getChannelData(canal);
    for (let i = 0; i < longueur; i += 1) {
      const avancement = i / longueur;
      donnees[i] = (Math.random() * 2 - 1) * Math.pow(1 - avancement, 2.6);
    }
  }
  return tampon;
}

function ouvrirGraphe(): Graphe | null {
  if (typeof window === "undefined") return null;
  if (graphe) return graphe;

  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  const ctx = new Ctor();

  const maitre = ctx.createGain();
  maitre.gain.value = 1;
  maitre.connect(ctx.destination);

  const effets = ctx.createGain();
  effets.connect(maitre);

  const ambiance = ctx.createGain();
  ambiance.gain.value = 0;
  ambiance.connect(maitre);

  const reverb = ctx.createConvolver();
  reverb.buffer = impulsion(ctx);
  const retour = ctx.createGain();
  retour.gain.value = 0.5;
  reverb.connect(retour).connect(maitre);

  const echo = ctx.createGain();
  echo.gain.value = 0.22;
  echo.connect(reverb);

  graphe = { ctx, maitre, effets, ambiance, echo };
  appliquerVolumes();
  return graphe;
}

function appliquerVolumes() {
  if (!graphe) return;
  const { actif, effets, ambiance } = etat();
  const t = graphe.ctx.currentTime;
  graphe.effets.gain.setTargetAtTime(actif ? effets : 0, t, 0.02);
  // L'ambiance garde son propre fondu : on ne touche ici qu'à son plafond.
  graphe.maitre.gain.setTargetAtTime(actif ? 1 : 0, t, 0.05);
  void ambiance;
}

async function reprendre() {
  const g = ouvrirGraphe();
  if (g && g.ctx.state === "suspended") await g.ctx.resume();
}

/* ------------------------------------------------------------------ effets */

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
  // L'allumage : une quinte qui monte, puis l'octave. Plus long que les
  // autres parce que c'est le seul son qui accompagne une image, pas un geste.
  allumage: [
    { freq: 329.63, at: 0, duration: 0.3, type: "sine", gain: 0.045 },
    { freq: 493.88, at: 0.12, duration: 0.34, type: "sine", gain: 0.04 },
    { freq: 659.25, at: 0.26, duration: 0.5, type: "sine", gain: 0.035 },
    { freq: 987.77, at: 0.42, duration: 0.6, type: "triangle", gain: 0.022 },
  ],
};

export function play(kind: Blip) {
  if (!sonActif()) return;
  const g = ouvrirGraphe();
  if (!g) return;
  if (g.ctx.state === "suspended") void g.ctx.resume();

  const debut = g.ctx.currentTime;
  for (const note of partitions[kind]) {
    const osc = g.ctx.createOscillator();
    const amp = g.ctx.createGain();
    osc.type = note.type;
    osc.frequency.setValueAtTime(note.freq, debut + note.at);

    // Enveloppe courte : attaque immédiate, extinction douce, zéro clic.
    amp.gain.setValueAtTime(0.0001, debut + note.at);
    amp.gain.exponentialRampToValueAtTime(note.gain, debut + note.at + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, debut + note.at + note.duration);

    osc.connect(amp);
    amp.connect(g.effets);
    amp.connect(g.echo);
    osc.start(debut + note.at);
    osc.stop(debut + note.at + note.duration + 0.02);
  }
}

/* ---------------------------------------------------------------- ambiance */

/**
 * L'ambiance : un accord très bas, trois voix légèrement désaccordées qui
 * passent dans un filtre dont la fréquence respire. Rien n'en sort de
 * reconnaissable — c'est une nappe, pas une mélodie, et c'est voulu : une
 * musique qu'on remarque devient vite une musique qu'on coupe.
 *
 * Par-dessus, de loin en loin, une note cristalline prise dans une gamme
 * pentatonique. L'intervalle est tiré au hasard entre six et quatorze
 * secondes, donc elle ne tombe jamais en rythme et ne devient pas une boucle.
 */
const ACCORD = [110, 164.81, 220.5, 329.1];
const CLOCHES = [659.25, 739.99, 880, 987.77, 1174.66];

type Ambiance = {
  voix: OscillatorNode[];
  lfo: OscillatorNode;
  filtre: BiquadFilterNode;
  niveau: GainNode;
  minuteur: number | null;
};

let nappe: Ambiance | null = null;
let cible = 0;

function monterAmbiance(g: Graphe): Ambiance {
  if (nappe) return nappe;

  const filtre = g.ctx.createBiquadFilter();
  filtre.type = "lowpass";
  filtre.frequency.value = 520;
  filtre.Q.value = 0.8;

  const niveau = g.ctx.createGain();
  niveau.gain.value = 0;
  filtre.connect(niveau).connect(g.ambiance);

  const voix = ACCORD.map((freq, index) => {
    const osc = g.ctx.createOscillator();
    osc.type = index === 0 ? "sine" : "triangle";
    osc.frequency.value = freq;
    // Un désaccord minuscule : c'est lui qui fait battre la nappe lentement.
    osc.detune.value = (index - 1.5) * 6;
    const amp = g.ctx.createGain();
    amp.gain.value = index === 0 ? 0.08 : 0.035;
    osc.connect(amp).connect(filtre);
    osc.start();
    return osc;
  });

  // La respiration du filtre : un cycle toutes les vingt secondes.
  const lfo = g.ctx.createOscillator();
  lfo.frequency.value = 0.05;
  const profondeur = g.ctx.createGain();
  profondeur.gain.value = 180;
  lfo.connect(profondeur).connect(filtre.frequency);
  lfo.start();

  nappe = { voix, lfo, filtre, niveau, minuteur: null };
  programmerCloche();
  return nappe;
}

function programmerCloche() {
  if (!nappe) return;
  const delai = 6000 + Math.random() * 8000;
  nappe.minuteur = window.setTimeout(() => {
    sonnerCloche();
    programmerCloche();
  }, delai);
}

function sonnerCloche() {
  const g = graphe;
  if (!g || !nappe || cible <= 0 || !sonActif()) return;

  const freq = CLOCHES[Math.floor(Math.random() * CLOCHES.length)];
  const debut = g.ctx.currentTime;
  const osc = g.ctx.createOscillator();
  const amp = g.ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, debut);
  amp.gain.setValueAtTime(0.0001, debut);
  amp.gain.exponentialRampToValueAtTime(0.03 * cible, debut + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, debut + 2.4);
  osc.connect(amp);
  amp.connect(g.ambiance);
  amp.connect(g.echo);
  osc.start(debut);
  osc.stop(debut + 2.5);
}

/**
 * Où en est l'ambiance : 1 sur le menu, un peu moins quand on lit une app,
 * 0 en veille ou pendant l'allumage. Le fondu dure quelques secondes, pour
 * qu'on ne l'entende jamais s'allumer ni s'éteindre.
 */
export function ambianceVers(part: number) {
  cible = Math.min(1, Math.max(0, part));

  if (!sonActif()) {
    if (nappe && graphe) nappe.niveau.gain.setTargetAtTime(0, graphe.ctx.currentTime, 0.4);
    return;
  }

  const g = ouvrirGraphe();
  if (!g) return;
  if (g.ctx.state === "suspended") void g.ctx.resume();

  const ambiance = monterAmbiance(g);
  const t = g.ctx.currentTime;
  g.ambiance.gain.setTargetAtTime(etat().ambiance, t, 0.2);
  ambiance.niveau.gain.setTargetAtTime(cible, t, 1.2);
}

function couperAmbiance() {
  if (!nappe || !graphe) return;
  nappe.niveau.gain.setTargetAtTime(0, graphe.ctx.currentTime, 0.25);
}
