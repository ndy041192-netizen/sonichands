import * as Tone from 'tone';

export type InstrumentType = 'piano' | 'drums' | 'violin' | 'guitar' | 'flute' | 'xylophone' | 'synth' | 'cello';

class SoundEngine {
  private instruments: Partial<Record<InstrumentType, any>> = {};
  private currentInstrument: InstrumentType = 'piano';
  private lastPlayed: Map<number, number> = new Map(); // handIndex -> timestamp
  private lastPlayedY: Map<number, number> = new Map(); // handIndex -> last Y pos
  private isStarted = false;

  constructor() {
    this.init();
  }

  private async init() {
    // Improved Piano (More complex envelope and harmonics)
    this.instruments.piano = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope: { attack: 0.005, decay: 0.1, sustain: 0.3, release: 1.2 }
    }).toDestination();
    // Add a subtle filter to piano
    const pianoFilter = new Tone.Filter(1500, "lowpass").toDestination();
    this.instruments.piano.connect(pianoFilter);

    // Improved Drums (Multiple components)
    this.instruments.drums = {
      kick: new Tone.MembraneSynth({ pitchDecay: 0.05, octaves: 10, oscillator: { type: 'sine' } }).toDestination(),
      snare: new Tone.NoiseSynth({ noise: { type: 'white' }, envelope: { attack: 0.001, decay: 0.2, sustain: 0 } }).toDestination(),
      bass: new Tone.MembraneSynth({ pitchDecay: 0.1, octaves: 4, oscillator: { type: 'sine' } }).toDestination(),
      cymbal: new Tone.MetalSynth({ envelope: { attack: 0.001, decay: 1, release: 0.1 }, harmonicity: 5.1, modulationIndex: 32, resonance: 4000, octaves: 1.5 }).toDestination()
    };

    // Improved Violin (Vibrato and slow attack)
    this.instruments.violin = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sawtooth' },
      envelope: { attack: 0.4, decay: 0.2, sustain: 0.8, release: 1.5 }
    }).toDestination();
    const violinVibrato = new Tone.Vibrato(5, 0.1).toDestination();
    this.instruments.violin.connect(violinVibrato);

    // Improved Guitar
    this.instruments.guitar = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'pulse', width: 0.2 },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 1 }
    }).toDestination();

    // Flute (Breathier sound)
    this.instruments.flute = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope: { attack: 0.1, decay: 0.2, sustain: 0.8, release: 0.5 }
    }).toDestination();
    const fluteNoise = new Tone.NoiseSynth({
      noise: { type: 'white' },
      envelope: { attack: 0.1, decay: 0.1, sustain: 0, release: 0.1 }
    }).toDestination();
    // We'll trigger noise manually in playNote for flute

    // Xylophone (Percussive and bright)
    this.instruments.xylophone = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sine' },
      envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.1 }
    }).toDestination();

    // Modern Synth
    this.instruments.synth = new Tone.PolySynth(Tone.FMSynth, {
      harmonicity: 3,
      modulationIndex: 10,
      oscillator: { type: 'sine' },
      envelope: { attack: 0.01, decay: 0.2, sustain: 0.5, release: 1 }
    }).toDestination();

    // Cello (Deep and rich)
    this.instruments.cello = new Tone.PolySynth(Tone.Synth, {
      oscillator: { type: 'sawtooth' },
      envelope: { attack: 0.5, decay: 0.3, sustain: 0.9, release: 2 }
    }).toDestination();
  }

  public setInstrument(type: InstrumentType) {
    this.currentInstrument = type;
  }

  public async start() {
    if (this.isStarted) return;
    await Tone.start();
    this.isStarted = true;
  }

  public playNote(handIndex: number, x: number, y: number, isPinching: boolean) {
    if (!this.isStarted) return;
    const inst = this.instruments[this.currentInstrument];
    if (!inst) return;

    const now = Date.now();
    const last = this.lastPlayed.get(handIndex) || 0;
    const lastY = this.lastPlayedY.get(handIndex) || y;
    this.lastPlayedY.set(handIndex, y);

    if (this.currentInstrument === 'drums') {
      // Drum trigger: Detect a "strike" (fast downward movement)
      // Or if they are at the bottom, but let's prioritize the "strike" motion
      const velocityY = y - lastY;
      
      if (now - last > 150 && velocityY > 0.05) {
        // 4 Vertical Columns
        if (x < 0.25) inst.kick.triggerAttackRelease('C1', '8n');
        else if (x < 0.5) inst.snare.triggerAttackRelease('8n');
        else if (x < 0.75) inst.bass.triggerAttackRelease('G1', '8n');
        else inst.cymbal.triggerAttackRelease('8n');
        this.lastPlayed.set(handIndex, now);
      }
    } else {
      if (isPinching && now - last > 150) {
        const octaves = 3; // 3 octaves range
        const baseFreq = 110; // A2
        const freq = baseFreq * Math.pow(2, (1 - y) * octaves);
        
        inst.triggerAttackRelease(freq, '8n');
        this.lastPlayed.set(handIndex, now);
      }
    }
  }
}

export const soundEngine = new SoundEngine();
