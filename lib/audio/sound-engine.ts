/**
 * Erster Mond — sound engine.
 *
 * The ambience is one locally hosted track, decoded once and rebuilt into a
 * seamless loop with an equal-power crossfade at the seam. The very quiet
 * interaction cues are still synthesised, so the only asset is the ambient
 * recording itself.
 *
 * Nothing here touches an AudioContext or downloads the track until `enable()`
 * is called. The provider starts it on mount, and if the browser's autoplay
 * policy blocks that, the provider retries on the first user gesture.
 */

/**
 * Why `enable()` ended the way it did. `blocked` means the browser wants a user
 * gesture before audio may run; it is not a failure and should be retried.
 */
export type EnableResult = "running" | "blocked" | "failed" | "cancelled";

export type SoundCue =
  | "menu-open"
  | "menu-close"
  | "page"
  | "tap"
  | "toggle-on"
  | "toggle-off";

const AMBIENT_TRACK_URL = "/audio/u_7hpxkdroz2-space-461600.mp3";
const AMBIENT_LEVEL = 1;
const SFX_LEVEL = 0.9;

/** Quiet background level, expressed as the RMS the loop should sit at. */
const AMBIENT_TARGET_RMS = 0.022;

/**
 * Length of the crossfade that hides the loop seam, in seconds. The source is
 * 54.6s long, so each pass of the loop is about 50.6s.
 */
const LOOP_CROSSFADE_SECONDS = 4;

/** Crossfade used for every ambient fade in/out, in seconds. */
const AMBIENT_FADE_IN = 3.2;
const AMBIENT_FADE_OUT = 2.4;

/** How long to wait for a blocked AudioContext to start before retrying later. */
const RESUME_TIMEOUT_MS = 1200;

const MIN_SFX_GAP = 0.07;
const MIN_PAGE_GAP = 0.42;

type Random = () => number;

/**
 * Small deterministic PRNG so the generated cues are stable between reloads.
 */
function createRandom(seed: number): Random {
  let value = seed >>> 0;
  return () => {
    value += 0x6d2b79f5;
    let next = value;
    next = Math.imul(next ^ (next >>> 15), next | 1);
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Rebuild a decoded track as a seamless loop. The last `fadeSeconds` of the
 * recording are equal-power crossfaded into its head, so the buffer can run on
 * `loop = true` without a dip or a click at the seam.
 */
function createSeamlessLoop(
  context: AudioContext,
  source: AudioBuffer,
  fadeSeconds: number,
): AudioBuffer {
  const rate = source.sampleRate;
  const fade = Math.min(
    Math.floor(rate * fadeSeconds),
    Math.floor(source.length / 3),
  );

  if (fade < 64) return source;

  const length = source.length - fade;
  const loop = context.createBuffer(source.numberOfChannels, length, rate);

  for (let channel = 0; channel < source.numberOfChannels; channel += 1) {
    const input = source.getChannelData(channel);
    const output = loop.getChannelData(channel);

    output.set(input.subarray(0, length));

    for (let i = 0; i < fade; i += 1) {
      const theta = (i / fade) * Math.PI * 0.5;
      output[i] =
        input[i] * Math.sin(theta) + input[length + i] * Math.cos(theta);
    }
  }

  return loop;
}

/**
 * Pick a gain that keeps the recording at a background level no matter how hot
 * the supplied file is, with headroom for its loudest peak.
 */
function ambientGainFor(buffer: AudioBuffer): number {
  const step = 13;
  let sum = 0;
  let count = 0;
  let peak = 0;

  for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
    const data = buffer.getChannelData(channel);
    for (let i = 0; i < data.length; i += step) {
      const value = data[i];
      sum += value * value;
      count += 1;
      if (Math.abs(value) > peak) peak = Math.abs(value);
    }
  }

  if (count === 0 || peak === 0) return 0.06;

  const rms = Math.sqrt(sum / count);
  const gain = AMBIENT_TARGET_RMS / Math.max(rms, 1e-6);
  return Math.min(0.5, Math.max(0.02, Math.min(gain, 0.6 / peak)));
}

/** A soft, dark room for the ambience and cues. */
function createImpulse(context: AudioContext): AudioBuffer {
  const rate = context.sampleRate;
  const seconds = 2.8;
  const length = Math.floor(rate * seconds);
  const impulse = context.createBuffer(2, length, rate);
  const random = createRandom(0x4d4f4f4e);

  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    let smoothed = 0;

    for (let i = 0; i < length; i += 1) {
      const progress = i / length;
      const decay = Math.pow(1 - progress, 2.4) * Math.exp(-progress * 2.1);
      const white = random() * 2 - 1;
      smoothed = smoothed * 0.72 + white * 0.28;
      data[i] = smoothed * decay * 0.62;
    }
  }

  return impulse;
}

/**
 * Resume a context, but do not wait forever: Safari can leave the promise
 * pending when autoplay is blocked, which would stop later gestures from
 * retrying.
 */
function resumeContext(context: AudioContext): Promise<boolean> {
  if (context.state === "running") return Promise.resolve(true);

  return new Promise((resolve) => {
    let settled = false;

    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve(ok && context.state === "running");
    };

    const timer = window.setTimeout(() => finish(false), RESUME_TIMEOUT_MS);

    try {
      void context.resume().then(
        () => finish(true),
        () => finish(false),
      );
    } catch {
      finish(false);
    }
  });
}

export class SoundEngine {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambientBus: GainNode | null = null;
  private sfxBus: GainNode | null = null;
  private convolver: ConvolverNode | null = null;

  private ambientBuffer: AudioBuffer | null = null;
  private ambientLoad: Promise<AudioBuffer | null> | null = null;
  private ambientSource: AudioBufferSourceNode | null = null;
  private ambientLevel: GainNode | null = null;
  private sfxClicks: AudioBuffer | null = null;

  private ambientStopTimer: number | null = null;
  private timers = new Set<number>();

  private enabled = false;
  private disposed = false;
  private session = 0;
  private lastSfxAt = -1e9;
  private activeVoices = 0;

  get isRunning(): boolean {
    return (
      this.enabled &&
      this.context !== null &&
      this.context.state === "running" &&
      !this.disposed
    );
  }

  /**
   * Create/resume the graph, load the track once, then fade it in. Called on
   * mount and again on the first gesture if the browser blocked autoplay.
   */
  async enable(): Promise<EnableResult> {
    if (this.disposed) return "cancelled";

    const context = this.ensureContext();
    if (!context) return "failed";

    const session = this.session;

    if (!(await resumeContext(context))) {
      return session === this.session && !this.disposed ? "blocked" : "cancelled";
    }

    if (session !== this.session || this.disposed) return "cancelled";

    this.enabled = true;

    if (this.ambientStopTimer !== null) {
      window.clearTimeout(this.ambientStopTimer);
      this.timers.delete(this.ambientStopTimer);
      this.ambientStopTimer = null;
    }

    const buffer = await this.loadAmbient(context);

    if (session !== this.session || this.disposed) return "cancelled";

    if (!buffer) {
      this.enabled = false;
      const failedContext = this.context;
      if (failedContext && failedContext.state === "running") {
        void failedContext.suspend().catch(() => undefined);
      }
      return "failed";
    }

    if (!this.ambientSource) this.startAmbient(context, buffer);
    this.fadeAmbientTo(AMBIENT_LEVEL, AMBIENT_FADE_IN);

    return "running";
  }

  /** Fade the track out, then release its nodes. */
  disable(fadeSeconds = AMBIENT_FADE_OUT): void {
    this.session += 1;

    if (!this.context || !this.enabled) return;

    this.enabled = false;
    this.fadeAmbientTo(0.0001, fadeSeconds);

    if (this.ambientStopTimer !== null) {
      window.clearTimeout(this.ambientStopTimer);
      this.timers.delete(this.ambientStopTimer);
    }

    const timer = window.setTimeout(() => {
      this.timers.delete(timer);
      this.ambientStopTimer = null;
      if (this.enabled) return;

      this.stopAmbientSource();

      const context = this.context;
      if (context && context.state === "running") {
        void context.suspend().catch(() => undefined);
      }
    }, fadeSeconds * 1000 + 220);

    this.ambientStopTimer = timer;
    this.timers.add(timer);
  }

  /** Used when the tab is hidden or the page is being frozen. */
  pause(): void {
    const context = this.context;
    if (!context || this.disposed) return;
    if (context.state === "running") {
      void context.suspend().catch(() => undefined);
    }
  }

  /** Resume only if the user has already opted in. */
  async resume(): Promise<void> {
    const context = this.context;
    if (!context || !this.enabled || this.disposed) return;
    if (context.state !== "suspended") return;

    try {
      await context.resume();
    } catch {
      // Still waiting for a gesture. The next interaction will retry.
    }
  }

  play(cue: SoundCue): void {
    const context = this.context;
    if (!context || !this.isRunning) return;

    const now = context.currentTime;
    const minGap = cue === "page" ? MIN_PAGE_GAP : MIN_SFX_GAP;
    if (now - this.lastSfxAt < minGap) return;
    if (this.activeVoices >= 5) return;

    this.lastSfxAt = now;

    switch (cue) {
      case "menu-open":
        this.cueMenuOpen(context, now);
        break;
      case "menu-close":
        this.cueMenuClose(context, now);
        break;
      case "page":
        this.cuePage(context, now);
        break;
      case "tap":
        this.cueTap(context, now);
        break;
      case "toggle-on":
        this.cueToggle(context, now, true);
        break;
      case "toggle-off":
        this.cueToggle(context, now, false);
        break;
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.enabled = false;

    for (const timer of this.timers) window.clearTimeout(timer);
    this.timers.clear();
    this.ambientStopTimer = null;

    this.stopAmbientSource();

    const context = this.context;
    this.context = null;
    this.master = null;
    this.ambientBus = null;
    this.sfxBus = null;
    this.convolver = null;
    this.ambientBuffer = null;
    this.ambientLoad = null;
    this.sfxClicks = null;

    if (context && context.state !== "closed") {
      void context.close().catch(() => undefined);
    }
  }

  private ensureContext(): AudioContext | null {
    if (this.disposed) return null;
    if (this.context) return this.context;
    if (typeof window === "undefined") return null;

    const AudioConstructor =
      window.AudioContext ??
      (
        window as Window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioConstructor) return null;

    let context: AudioContext;
    try {
      context = new AudioConstructor({ latencyHint: "playback" });
    } catch {
      return null;
    }

    const master = context.createGain();
    master.gain.value = 0.9;

    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -12;
    limiter.knee.value = 20;
    limiter.ratio.value = 4;
    limiter.attack.value = 0.008;
    limiter.release.value = 0.3;

    master.connect(limiter);
    limiter.connect(context.destination);

    const convolver = context.createConvolver();
    convolver.buffer = createImpulse(context);

    const wet = context.createGain();
    wet.gain.value = 0.34;
    convolver.connect(wet);
    wet.connect(master);

    const ambientBus = context.createGain();
    ambientBus.gain.value = 0.0001;
    ambientBus.connect(master);

    const ambientSend = context.createGain();
    ambientSend.gain.value = 0.1;
    ambientBus.connect(ambientSend);
    ambientSend.connect(convolver);

    const sfxBus = context.createGain();
    sfxBus.gain.value = SFX_LEVEL;
    sfxBus.connect(master);

    const sfxSend = context.createGain();
    sfxSend.gain.value = 0.34;
    sfxBus.connect(sfxSend);
    sfxSend.connect(convolver);

    this.context = context;
    this.master = master;
    this.ambientBus = ambientBus;
    this.sfxBus = sfxBus;
    this.convolver = convolver;

    return context;
  }

  private async loadAmbient(
    context: AudioContext,
  ): Promise<AudioBuffer | null> {
    if (this.ambientBuffer) return this.ambientBuffer;
    if (this.ambientLoad) return this.ambientLoad;

    const load = (async () => {
      try {
        const response = await fetch(AMBIENT_TRACK_URL);
        if (!response.ok) {
          throw new Error(`Ambient track request failed: ${response.status}`);
        }

        const data = await response.arrayBuffer();
        const decoded = await context.decodeAudioData(data);
        const loop = createSeamlessLoop(
          context,
          decoded,
          LOOP_CROSSFADE_SECONDS,
        );

        this.ambientBuffer = loop;
        return loop;
      } catch (error) {
        if (process.env.NODE_ENV !== "production") {
          console.warn("[sound] ambient track could not be loaded", error);
        }
        return null;
      } finally {
        this.ambientLoad = null;
      }
    })();

    this.ambientLoad = load;
    return load;
  }

  private startAmbient(context: AudioContext, buffer: AudioBuffer): void {
    const bus = this.ambientBus;
    if (!bus) return;

    this.stopAmbientSource();

    const source = context.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const level = context.createGain();
    level.gain.value = ambientGainFor(buffer);

    source.connect(level);
    level.connect(bus);
    source.start(context.currentTime + 0.02);

    this.ambientSource = source;
    this.ambientLevel = level;
  }

  private fadeAmbientTo(level: number, seconds: number): void {
    const context = this.context;
    const bus = this.ambientBus;
    if (!context || !bus) return;

    const now = context.currentTime;
    const target = Math.max(level, 0.0001);
    const parameter = bus.gain;

    if (typeof parameter.cancelAndHoldAtTime === "function") {
      parameter.cancelAndHoldAtTime(now);
    } else {
      parameter.cancelScheduledValues(now);
      parameter.setValueAtTime(Math.max(parameter.value, 0.0001), now);
    }

    parameter.exponentialRampToValueAtTime(target, now + seconds);
  }

  private stopAmbientSource(): void {
    const source = this.ambientSource;
    this.ambientSource = null;

    if (source) {
      try {
        source.stop();
      } catch {
        // already stopped
      }
      try {
        source.disconnect();
      } catch {
        // already detached
      }
    }

    if (this.ambientLevel) {
      try {
        this.ambientLevel.disconnect();
      } catch {
        // already detached
      }
      this.ambientLevel = null;
    }

    if (this.ambientBus) {
      this.ambientBus.gain.cancelScheduledValues(
        this.context?.currentTime ?? 0,
      );
      this.ambientBus.gain.value = 0.0001;
    }
  }

  private getSfxNoise(context: AudioContext): AudioBuffer {
    if (!this.sfxClicks) {
      const rate = context.sampleRate;
      const length = Math.floor(rate * 2.6);
      const buffer = context.createBuffer(1, length, rate);
      const data = buffer.getChannelData(0);
      const random = createRandom(0x636c69636b);
      for (let i = 0; i < length; i += 1) {
        data[i] = random() * 2 - 1;
      }
      this.sfxClicks = buffer;
    }
    return this.sfxClicks;
  }

  private makeNoiseVoice(
    context: AudioContext,
    start: number,
    offset = 0,
  ): { source: AudioBufferSourceNode; output: AudioNode } {
    const source = context.createBufferSource();
    source.buffer = this.getSfxNoise(context);
    source.start(start, offset);
    return { source, output: source };
  }

  private voice(
    nodes: AudioNode[],
    sources: AudioScheduledSourceNode[],
    duration: number,
  ): void {
    this.activeVoices += 1;

    const timer = window.setTimeout(
      () => {
        this.timers.delete(timer);
        this.activeVoices = Math.max(0, this.activeVoices - 1);

        for (const source of sources) {
          try {
            source.stop();
          } catch {
            // already stopped
          }
          try {
            source.disconnect();
          } catch {
            // already detached
          }
        }

        for (const node of nodes) {
          try {
            node.disconnect();
          } catch {
            // already detached
          }
        }
      },
      Math.max(80, duration * 1000 + 160),
    );

    this.timers.add(timer);
  }

  private cueMenuOpen(context: AudioContext, start: number): void {
    const bus = this.sfxBus;
    if (!bus) return;

    const duration = 1.05;
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];

    const noise = this.makeNoiseVoice(context, start, 0.2);
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.8;
    band.frequency.setValueAtTime(330, start);
    band.frequency.exponentialRampToValueAtTime(2500, start + 0.72);

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.072, start + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.96);

    const pan = context.createStereoPanner();
    pan.pan.setValueAtTime(-0.32, start);
    pan.pan.linearRampToValueAtTime(0.32, start + 0.92);

    noise.output.connect(band);
    band.connect(gain);
    gain.connect(pan);
    pan.connect(bus);

    nodes.push(band, gain, pan);
    sources.push(noise.source);

    const tone = context.createOscillator();
    tone.type = "sine";
    tone.frequency.setValueAtTime(55, start);
    tone.frequency.exponentialRampToValueAtTime(82.41, start + 0.82);

    const toneGain = context.createGain();
    toneGain.gain.setValueAtTime(0.0001, start);
    toneGain.gain.exponentialRampToValueAtTime(0.028, start + 0.3);
    toneGain.gain.exponentialRampToValueAtTime(0.0001, start + 1);

    const toneFilter = context.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.value = 210;

    tone.connect(toneGain);
    toneGain.connect(toneFilter);
    toneFilter.connect(bus);
    tone.start(start);
    tone.stop(start + duration + 0.1);

    nodes.push(toneGain, toneFilter);
    sources.push(tone);

    this.voice(nodes, sources, duration);
  }

  private cueMenuClose(context: AudioContext, start: number): void {
    const bus = this.sfxBus;
    if (!bus) return;

    const duration = 0.82;
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];

    const noise = this.makeNoiseVoice(context, start, 1.1);
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.75;
    band.frequency.setValueAtTime(2250, start);
    band.frequency.exponentialRampToValueAtTime(360, start + 0.58);

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.058, start + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.76);

    const pan = context.createStereoPanner();
    pan.pan.setValueAtTime(0.26, start);
    pan.pan.linearRampToValueAtTime(-0.26, start + 0.7);

    noise.output.connect(band);
    band.connect(gain);
    gain.connect(pan);
    pan.connect(bus);

    nodes.push(band, gain, pan);
    sources.push(noise.source);

    const tone = context.createOscillator();
    tone.type = "sine";
    tone.frequency.setValueAtTime(82.41, start);
    tone.frequency.exponentialRampToValueAtTime(55, start + 0.66);

    const toneGain = context.createGain();
    toneGain.gain.setValueAtTime(0.0001, start);
    toneGain.gain.exponentialRampToValueAtTime(0.022, start + 0.16);
    toneGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.78);

    const toneFilter = context.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.value = 190;

    tone.connect(toneGain);
    toneGain.connect(toneFilter);
    toneFilter.connect(bus);
    tone.start(start);
    tone.stop(start + duration + 0.1);

    nodes.push(toneGain, toneFilter);
    sources.push(tone);

    this.voice(nodes, sources, duration);
  }

  private cuePage(context: AudioContext, start: number): void {
    const bus = this.sfxBus;
    if (!bus) return;

    const duration = 1.9;
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];

    const noise = this.makeNoiseVoice(context, start, 0.8);
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.6;
    band.frequency.setValueAtTime(1500, start);
    band.frequency.exponentialRampToValueAtTime(520, start + 1.45);

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.03, start + 0.42);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.76);

    const pan = context.createStereoPanner();
    pan.pan.setValueAtTime(0.18, start);
    pan.pan.linearRampToValueAtTime(-0.18, start + 1.4);

    noise.output.connect(band);
    band.connect(gain);
    gain.connect(pan);
    pan.connect(bus);

    nodes.push(band, gain, pan);
    sources.push(noise.source);

    const tone = context.createOscillator();
    tone.type = "sine";
    tone.frequency.setValueAtTime(110, start);
    tone.frequency.exponentialRampToValueAtTime(82.41, start + 1.5);

    const toneGain = context.createGain();
    toneGain.gain.setValueAtTime(0.0001, start);
    toneGain.gain.exponentialRampToValueAtTime(0.014, start + 0.55);
    toneGain.gain.exponentialRampToValueAtTime(0.0001, start + 1.82);

    const toneFilter = context.createBiquadFilter();
    toneFilter.type = "lowpass";
    toneFilter.frequency.value = 175;

    tone.connect(toneGain);
    toneGain.connect(toneFilter);
    toneFilter.connect(bus);
    tone.start(start);
    tone.stop(start + duration + 0.1);

    nodes.push(toneGain, toneFilter);
    sources.push(tone);

    this.voice(nodes, sources, duration);
  }

  private cueTap(context: AudioContext, start: number): void {
    const bus = this.sfxBus;
    if (!bus) return;

    const duration = 0.2;
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];

    const tone = context.createOscillator();
    tone.type = "triangle";
    tone.frequency.setValueAtTime(410, start);
    tone.frequency.exponentialRampToValueAtTime(290, start + 0.09);

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.038, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);

    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1050;
    filter.Q.value = 0.6;

    tone.connect(gain);
    gain.connect(filter);
    filter.connect(bus);
    tone.start(start);
    tone.stop(start + duration + 0.05);

    nodes.push(gain, filter);
    sources.push(tone);

    const dust = this.makeNoiseVoice(context, start, 1.9);
    const dustFilter = context.createBiquadFilter();
    dustFilter.type = "highpass";
    dustFilter.frequency.value = 3200;

    const dustGain = context.createGain();
    dustGain.gain.setValueAtTime(0.0001, start);
    dustGain.gain.exponentialRampToValueAtTime(0.008, start + 0.01);
    dustGain.gain.exponentialRampToValueAtTime(0.0001, start + 0.055);

    dust.output.connect(dustFilter);
    dustFilter.connect(dustGain);
    dustGain.connect(bus);

    nodes.push(dustFilter, dustGain);
    sources.push(dust.source);

    this.voice(nodes, sources, duration);
  }

  private cueToggle(
    context: AudioContext,
    start: number,
    opening: boolean,
  ): void {
    const bus = this.sfxBus;
    if (!bus) return;

    const duration = 0.62;
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];

    const noise = this.makeNoiseVoice(context, start, opening ? 0.3 : 1.5);
    const band = context.createBiquadFilter();
    band.type = "bandpass";
    band.Q.value = 0.65;
    band.frequency.setValueAtTime(opening ? 900 : 2600, start);
    band.frequency.exponentialRampToValueAtTime(
      opening ? 2600 : 900,
      start + 0.46,
    );

    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.034, start + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.56);

    noise.output.connect(band);
    band.connect(gain);
    gain.connect(bus);

    nodes.push(band, gain);
    sources.push(noise.source);

    this.voice(nodes, sources, duration);
  }
}
