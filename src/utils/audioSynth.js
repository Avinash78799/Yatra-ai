/**
 * YatraAI Web Audio Ambient Soundscape Synthesizer
 * Generates an organic, traditional Indian drone (Tanpura model)
 * and occasional soft generative flute-like melodies in the Yaman Raga scale.
 * 100% client-side synthesis. Zero network queries.
 */

export class YatraAmbientSynth {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.masterGain = null;
    this.delayNode = null;
    
    // Tanpura state
    this.tanpuraTimer = null;
    this.pluckIndex = 0;
    
    // Flute state
    this.fluteTimer = null;
    
    // Frequencies (Root C3 = 130.81Hz, Fifth G3 = 196.00Hz, Octave C4 = 261.63Hz)
    this.rootFreq = 130.81; // C3
    this.tuning = [
      196.00, // G3 (Pa)
      261.63, // C4 (Sa)
      261.63, // C4 (Sa)
      130.81  // C3 (Sa - low root)
    ];
    
    // Raga Yaman scale notes for generative flute (Root C4)
    this.fluteScale = [
      261.63, // C4 (Sa)
      293.66, // D4 (Re)
      329.63, // E4 (Ga)
      369.99, // F#4 (Teevra Ma)
      392.00, // G4 (Pa)
      440.00, // A4 (Dha)
      493.88, // B4 (Ni)
      523.25  // C5 (Sa high)
    ];

    // Speed callback for particle animation sync
    this.onActivity = null;
  }

  init() {
    if (this.ctx) return;
    
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioContextClass();
    
    // Master Gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
    
    // Ambient Delay/Reverb Effect
    this.delayNode = this.ctx.createDelay(2.0);
    this.delayNode.delayTime.value = 0.6; // 600ms echo
    
    const delayFeedback = this.ctx.createGain();
    delayFeedback.gain.value = 0.45; // moderate feedback
    
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000; // soft echo timbre
    
    // Connections: masterGain -> delayNode -> filter -> delayFeedback -> delayNode (feedback loop)
    this.masterGain.connect(this.ctx.destination);
    this.masterGain.connect(this.delayNode);
    this.delayNode.connect(filter);
    filter.connect(delayFeedback);
    delayFeedback.connect(this.delayNode);
    this.delayNode.connect(this.ctx.destination);
  }

  start() {
    this.init();
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    
    // Fade in master gain smoothly
    this.masterGain.gain.linearRampToValueAtTime(0.8, this.ctx.currentTime + 1.5);
    this.isPlaying = true;
    
    // Start plucking cycle (Tanpura strings)
    this.pluckCycle();
    
    // Start generative flute timer
    this.scheduleNextFluteSwell();
  }

  stop() {
    if (!this.isPlaying) return;
    
    // Fade out master gain smoothly to prevent pops
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1.2);
    }
    
    setTimeout(() => {
      if (this.ctx && !this.isPlaying) {
        this.ctx.suspend();
      }
    }, 1300);

    clearTimeout(this.tanpuraTimer);
    clearTimeout(this.fluteTimer);
    this.isPlaying = false;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  // Simulates plucking a single Tanpura string
  pluckString(frequency) {
    if (!this.isPlaying || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    // 1. Core String Oscillator (Rich Sawtooth / Triangle blend)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    
    osc1.type = 'sawtooth';
    osc1.frequency.value = frequency;
    
    // Detune slightly for chorusing effect (richness)
    osc2.type = 'triangle';
    osc2.frequency.value = frequency * 1.004;
    
    // Lowpass filter for warm traditional string buzz
    const stringFilter = this.ctx.createBiquadFilter();
    stringFilter.type = 'lowpass';
    stringFilter.frequency.value = 650;
    stringFilter.Q.value = 1.5;
    
    // Slow LFO to modulate filter frequency for resonance changes
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.25; // 4 seconds cycle
    lfoGain.gain.value = 150;
    
    lfo.connect(lfoGain);
    lfoGain.connect(stringFilter.frequency);
    lfo.start(now);
    
    // Envelope Node
    const gainNode = this.ctx.createGain();
    gainNode.gain.setValueAtTime(0, now);
    // Mimic soft finger pluck attack
    gainNode.gain.linearRampToValueAtTime(0.3, now + 0.12);
    // Slow decay over 4.5 seconds
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 4.5);
    
    // Connections
    osc1.connect(stringFilter);
    osc2.connect(stringFilter);
    stringFilter.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    // Playback lifecycle
    osc1.start(now);
    osc2.start(now);
    
    const stopTime = now + 4.8;
    osc1.stop(stopTime);
    osc2.stop(stopTime);
    lfo.stop(stopTime);

    // Notify particle system callback
    if (this.onActivity) {
      this.onActivity();
    }
  }

  pluckCycle() {
    if (!this.isPlaying) return;
    
    const currentFreq = this.tuning[this.pluckIndex];
    this.pluckString(currentFreq);
    
    // Move to next string in pattern (Pa-Sa-Sa-Sa style)
    this.pluckIndex = (this.pluckIndex + 1) % this.tuning.length;
    
    // Schedule next pluck in 1.4 seconds
    this.tanpuraTimer = setTimeout(() => this.pluckCycle(), 1400);
  }

  // Generative meditative flute swells
  triggerFluteSwell() {
    if (!this.isPlaying || !this.ctx) return;
    
    const now = this.ctx.currentTime;
    
    // Generate a short phrase of 3-4 notes in Yaman scale
    const notesCount = Math.floor(Math.random() * 3) + 2; // 2 to 4 notes
    let timeOffset = 0;
    
    for (let i = 0; i < notesCount; i++) {
      const randomNoteIndex = Math.floor(Math.random() * this.fluteScale.length);
      const freq = this.fluteScale[randomNoteIndex] * (Math.random() > 0.5 ? 2 : 1); // sometimes 1 octave higher
      
      const noteTime = now + timeOffset;
      const duration = Math.random() * 1.5 + 1.2; // 1.2s to 2.7s note length
      
      this.playFluteNote(freq, noteTime, duration);
      timeOffset += duration * 0.85; // slide overlap
    }
    
    // Schedule next phrase in 8-15 seconds
    this.scheduleNextFluteSwell();
  }

  playFluteNote(frequency, startTime, duration) {
    const osc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    // Sine wave is core of flute, but slight triangle blend adds breathiness
    osc.type = 'sine';
    osc.frequency.value = frequency;
    
    // Add vibrato LFO (6Hz) for warm expression
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibrato.frequency.value = 5.8;
    vibratoGain.gain.value = frequency * 0.008; // vibrato depth
    
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);
    
    filter.type = 'lowpass';
    filter.frequency.value = 2500;
    
    gainNode.gain.setValueAtTime(0, startTime);
    // Smooth swelling attack
    gainNode.gain.linearRampToValueAtTime(0.08, startTime + 0.4);
    // Sustain
    gainNode.gain.setValueAtTime(0.08, startTime + duration - 0.5);
    // Soft decay
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    
    // Connections
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.masterGain);
    
    vibrato.start(startTime);
    osc.start(startTime);
    
    vibrato.stop(startTime + duration + 0.1);
    osc.stop(startTime + duration + 0.1);
  }

  scheduleNextFluteSwell() {
    if (!this.isPlaying) return;
    
    const delay = Math.random() * 7000 + 8000; // 8s to 15s delay
    this.fluteTimer = setTimeout(() => this.triggerFluteSwell(), delay);
  }
}
