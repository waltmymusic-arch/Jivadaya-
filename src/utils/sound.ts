/**
 * Continuous Background Audio Engine for Hare Krishna Mahamantra.
 * Plays the sacred Hare Krishna Mahamantra audio clip on site load / user interaction
 * and loops continuously until the site is closed.
 */

let bgAudioElement: HTMLAudioElement | null = null;
let isAudioPlaying = false;
let autoStartInitialized = false;

let audioCtx: AudioContext | null = null;
let ambientOsc1: OscillatorNode | null = null;
let ambientOsc2: OscillatorNode | null = null;
let ambientOsc3: OscillatorNode | null = null;
let ambientGain: GainNode | null = null;
let mantraTimer: number | null = null;

// Direct local & public URLs for authentic Hare Krishna Mahamantra audio clips
const MAHAMANTRA_AUDIO_URLS = [
  '/audio/mahamantra.mp3',
  '/audio/mahamantra.ogg',
  'https://upload.wikimedia.org/wikipedia/commons/2/29/Prabhupada%27s_purport_on_Hare_Krsna_mantra.ogg',
];

let currentUrlIndex = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Web Audio Synthesizer Engine for Hare Krishna Mahamantra Chanting & Harmonium
 */
function startSynthMahamantra() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ambientGain) return; // already active

    ambientGain = ctx.createGain();
    ambientGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    ambientGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 1.5);

    // Sacred Tanpura / Om drone (136.1Hz & 204.15Hz)
    ambientOsc1 = ctx.createOscillator();
    ambientOsc1.type = 'sine';
    ambientOsc1.frequency.setValueAtTime(136.1, ctx.currentTime);

    ambientOsc2 = ctx.createOscillator();
    ambientOsc2.type = 'sine';
    ambientOsc2.frequency.setValueAtTime(204.15, ctx.currentTime);

    ambientOsc3 = ctx.createOscillator();
    ambientOsc3.type = 'sine';
    ambientOsc3.frequency.setValueAtTime(432.0, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(650, ctx.currentTime);

    ambientOsc1.connect(filter);
    ambientOsc2.connect(filter);
    ambientOsc3.connect(filter);
    filter.connect(ambientGain);
    ambientGain.connect(ctx.destination);

    ambientOsc1.start();
    ambientOsc2.start();
    ambientOsc3.start();

    // Start Hare Krishna Chant Melody Loop
    startMantraMelodyLoop();
  } catch (e) {
    // Fail silently
  }
}

/**
 * Hare Krishna Mahamantra Melody Notes:
 * "Hare Krishna Hare Krishna, Krishna Krishna Hare Hare"
 * "Hare Rama Hare Rama, Rama Rama Hare Hare"
 */
const MAHAMANTRA_MELODY = [
  { freq: 329.63, dur: 0.65 }, // E4 - Hare
  { freq: 392.00, dur: 0.65 }, // G4 - Krishna
  { freq: 440.00, dur: 0.85 }, // A4 - Hare
  { freq: 392.00, dur: 0.85 }, // G4 - Krishna
  { freq: 440.00, dur: 0.65 }, // A4 - Krishna
  { freq: 493.88, dur: 0.65 }, // B4 - Krishna
  { freq: 440.00, dur: 0.85 }, // A4 - Hare
  { freq: 392.00, dur: 0.85 }, // G4 - Hare
  { freq: 523.25, dur: 0.65 }, // C5 - Hare
  { freq: 493.88, dur: 0.65 }, // B4 - Rama
  { freq: 440.00, dur: 0.85 }, // A4 - Hare
  { freq: 392.00, dur: 0.85 }, // G4 - Rama
  { freq: 440.00, dur: 0.65 }, // A4 - Rama
  { freq: 392.00, dur: 0.65 }, // G4 - Rama
  { freq: 329.63, dur: 0.85 }, // E4 - Hare
  { freq: 293.66, dur: 1.10 }, // D4 - Hare
];

function playMantraNote(freq: number, duration: number, delay: number = 0, isCymbal: boolean = false) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = isCymbal ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    const volume = isCymbal ? 0.012 : 0.035;
    noteGain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    noteGain.gain.linearRampToValueAtTime(volume, ctx.currentTime + delay + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isCymbal ? 2500 : 900, ctx.currentTime + delay);

    osc.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(ctx.destination);

    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.1);
  } catch (e) {
    // Fail silently
  }
}

function startMantraMelodyLoop() {
  if (mantraTimer) clearInterval(mantraTimer);

  const stepTime = 0.72;
  const loopTimeMs = MAHAMANTRA_MELODY.length * stepTime * 1000 + 800;

  const playSequence = () => {
    if (!isAudioPlaying) return;

    MAHAMANTRA_MELODY.forEach((note, idx) => {
      const delay = idx * stepTime;
      playMantraNote(note.freq, note.dur, delay, false);

      // Kartal / Manjira temple bell sound every 4 beats
      if (idx % 4 === 0) {
        playMantraNote(1760.00, 1.4, delay, true);
      }
    });
  };

  playSequence();
  mantraTimer = window.setInterval(playSequence, loopTimeMs);
}

function stopSynthMahamantra() {
  if (mantraTimer) {
    clearInterval(mantraTimer);
    mantraTimer = null;
  }

  if (ambientGain) {
    const ctx = getAudioContext();
    if (ctx) {
      ambientGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
      setTimeout(() => {
        ambientOsc1?.stop();
        ambientOsc2?.stop();
        ambientOsc3?.stop();
        ambientOsc1 = null;
        ambientOsc2 = null;
        ambientOsc3 = null;
        ambientGain = null;
      }, 500);
    }
  }
}

/**
 * Background ambient audio has been permanently disabled per user request.
 */
export function startAmbientSound(): boolean {
  return false;
}

export function stopAmbientSound(): boolean {
  isAudioPlaying = false;
  if (bgAudioElement) {
    try {
      bgAudioElement.pause();
    } catch (e) {}
  }
  stopSynthMahamantra();
  return false;
}

export function toggleAmbientSound(): boolean {
  return false;
}

export function isAmbientOn(): boolean {
  return false;
}

export function initAutoAmbientSound(_onStatusChange?: (active: boolean) => void) {
  // Permanently disabled
}

/**
 * Helper tone for singing bowl chime
 */
export function playSingingBowlSound() {
  return; // all UI sounds permanently disabled per user request
  // eslint-disable-next-line no-unreachable
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(432, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(108, ctx.currentTime + 2.5);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.5);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 2.6);
  } catch (e) {
    // Silent catch
  }
}

/**
 * Helper tone for page turn sound
 */
export function playPageTurnSound() {
  return; // all UI sounds permanently disabled per user request
  // eslint-disable-next-line no-unreachable
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.02, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.13);
  } catch (e) {
    // Silent catch
  }
}

/**
 * Delightful crystal chime sound when a book flies into the cart
 */
export function playCartChimeSound() {
  return; // all UI sounds permanently disabled per user request
  // eslint-disable-next-line no-unreachable
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();

    // Arpeggiated twin harmonic crystal notes: 587Hz (D5), 880Hz (A5), 1174Hz (D6)
    const notes = [
      { freq: 587.33, start: 0, dur: 0.45, vol: 0.04 },
      { freq: 880.0, start: 0.08, dur: 0.55, vol: 0.05 },
      { freq: 1174.66, start: 0.16, dur: 0.75, vol: 0.06 },
      { freq: 1760.0, start: 0.24, dur: 0.85, vol: 0.03 },
    ];

    notes.forEach(({ freq, start, dur, vol }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);

      gain.gain.setValueAtTime(0.0001, ctx.currentTime + start);
      gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.05);
    });
  } catch (e) {
    // Silent catch
  }
}





