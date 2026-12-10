let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.1, type = 'sine', volume = 0.08, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

let greetAudio = null;
let bgmAudio = null;

export const soundFx = {
  startBgm(enabled) {
    if (typeof Audio === 'undefined') return Promise.resolve(false);
    if (!bgmAudio) {
      bgmAudio = new Audio(`${import.meta.env.BASE_URL}audio/bgm.mp3`);
      bgmAudio.loop = true;
      bgmAudio.volume = 0.35;
    }
    if (!enabled) {
      bgmAudio.pause();
      return Promise.resolve(false);
    }
    return bgmAudio
      .play()
      .then(() => true)
      .catch(() => false);
  },
  stopBgm() {
    if (bgmAudio) {
      bgmAudio.pause();
    }
  },
  greetPet(enabled) {
    if (!enabled || typeof Audio === 'undefined') return;
    try {
      if (!greetAudio) {
        greetAudio = new Audio(`${import.meta.env.BASE_URL}audio/pet-greet.mp3`);
      }
      greetAudio.currentTime = 0;
      greetAudio.play().catch(() => {
        this.pop(enabled);
      });
    } catch {
      this.pop(enabled);
    }
  },
  pop(enabled) {
    if (!enabled) return;
    playTone(520, 0.08, 'triangle', 0.08);
    playTone(720, 0.09, 'sine', 0.06, 0.04);
  },
  feed(enabled) {
    if (!enabled) return;
    playTone(440, 0.09, 'sine', 0.08, 0);
    playTone(554, 0.09, 'sine', 0.08, 0.08);
    playTone(659, 0.14, 'triangle', 0.08, 0.16);
  },
  play(enabled) {
    if (!enabled) return;
    playTone(587, 0.08, 'triangle', 0.08, 0);
    playTone(784, 0.1, 'triangle', 0.08, 0.07);
    playTone(880, 0.14, 'sine', 0.07, 0.14);
  },
  bath(enabled) {
    if (!enabled) return;
    playTone(660, 0.07, 'sine', 0.06, 0);
    playTone(740, 0.07, 'sine', 0.06, 0.06);
    playTone(880, 0.1, 'sine', 0.06, 0.12);
    playTone(1046, 0.12, 'sine', 0.05, 0.18);
  },
  sleep(enabled) {
    if (!enabled) return;
    playTone(440, 0.16, 'sine', 0.06, 0);
    playTone(349, 0.22, 'sine', 0.05, 0.14);
  },
  coin(enabled) {
    if (!enabled) return;
    playTone(987, 0.08, 'square', 0.04, 0);
    playTone(1318, 0.16, 'sine', 0.07, 0.07);
  },
  levelUp(enabled) {
    if (!enabled) return;
    playTone(523, 0.1, 'triangle', 0.08, 0);
    playTone(659, 0.1, 'triangle', 0.08, 0.09);
    playTone(784, 0.1, 'triangle', 0.08, 0.18);
    playTone(1046, 0.24, 'sine', 0.09, 0.27);
  },
};
