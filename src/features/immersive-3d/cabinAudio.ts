export interface CabinAmbienceController {
  start: () => void;
  stop: () => void;
  isSupported: () => boolean;
}

type BrowserAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * Synthesizes a subtle, continuous 39,000 ft widebody cabin soundscape purely via Web Audio API
 * (filtered brown airflow noise + faint twin-engine sub-harmonic drone), keeping bundle weight at 0 KB.
 */
export function createCabinAmbienceController(): CabinAmbienceController {
  let ctx: AudioContext | null = null;
  let noiseSource: AudioBufferSourceNode | null = null;
  let humLow: OscillatorNode | null = null;
  let humMid: OscillatorNode | null = null;
  let masterGain: GainNode | null = null;
  let active = false;

  const resolveAudioCtor = (): typeof AudioContext | null => {
    if (typeof window === 'undefined') {
      return null;
    }
    const w = window as BrowserAudioWindow;
    return window.AudioContext ?? w.webkitAudioContext ?? null;
  };

  const cleanupNodes = (targetCtx: AudioContext | null) => {
    try {
      noiseSource?.stop();
      noiseSource?.disconnect();
    } catch {
      // Ignore already-stopped nodes
    }
    try {
      humLow?.stop();
      humLow?.disconnect();
      humMid?.stop();
      humMid?.disconnect();
    } catch {
      // Ignore already-stopped oscillators
    }
    masterGain?.disconnect();
    noiseSource = null;
    humLow = null;
    humMid = null;
    masterGain = null;
    if (targetCtx) {
      void targetCtx.close().catch(() => undefined);
    }
    ctx = null;
  };

  return {
    isSupported: () => resolveAudioCtor() !== null,
    start: () => {
      if (active) {
        return;
      }
      const AudioCtor = resolveAudioCtor();
      if (!AudioCtor) {
        return;
      }
      active = true;
      const audioCtx = new AudioCtor();
      ctx = audioCtx;
      if (audioCtx.state === 'suspended') {
        void audioCtx.resume().catch(() => undefined);
      }

      const sampleCount = audioCtx.sampleRate * 3;
      const noiseBuffer = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < sampleCount; i += 1) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.024 * white) / 1.024;
        data[i] = lastOut * 2.8;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 240;

      const noiseGain = audioCtx.createGain();
      noiseGain.gain.value = 0.72;

      const osc1 = audioCtx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 84;
      const osc1Gain = audioCtx.createGain();
      osc1Gain.gain.value = 0.09;

      const osc2 = audioCtx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.value = 126;
      const osc2Gain = audioCtx.createGain();
      osc2Gain.gain.value = 0.045;

      const master = audioCtx.createGain();
      master.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.16, audioCtx.currentTime + 0.75);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(master);

      osc1.connect(osc1Gain);
      osc1Gain.connect(master);
      osc2.connect(osc2Gain);
      osc2Gain.connect(master);

      master.connect(audioCtx.destination);
      noise.start();
      osc1.start();
      osc2.start();

      noiseSource = noise;
      humLow = osc1;
      humMid = osc2;
      masterGain = master;
    },
    stop: () => {
      if (!active) {
        return;
      }
      active = false;
      const currentCtx = ctx;
      const currentMaster = masterGain;
      if (currentCtx && currentMaster) {
        try {
          const now = currentCtx.currentTime;
          currentMaster.gain.cancelScheduledValues(now);
          currentMaster.gain.setValueAtTime(Math.max(0.0001, currentMaster.gain.value), now);
          currentMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
          window.setTimeout(() => cleanupNodes(currentCtx), 280);
          return;
        } catch {
          // Fallback to immediate cleanup
        }
      }
      cleanupNodes(currentCtx);
    },
  };
}
