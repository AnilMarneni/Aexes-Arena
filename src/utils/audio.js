// Web Audio API Synth: Zero-Asset Retro Chiptune & Sci-Fi SFX Engine

class SoundSystem {
  constructor() {
    this.ctx = null
    this.sfxMuted = false
    this.bgmMuted = false
    this.bgmPlaying = false
    this.tempo = 136 // BPM
    this.step = 0
    this.timerId = null
    this.bgmGain = null
    this.masterGain = null

    // Restore music preference
    try {
      this.bgmMuted = localStorage.getItem('arena_bgm_muted') === 'true'
      this.sfxMuted = localStorage.getItem('arena_sfx_muted') === 'true'
    } catch {}
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
        this.masterGain = this.ctx.createGain()
        this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime)
        this.masterGain.connect(this.ctx.destination)

        this.bgmGain = this.ctx.createGain()
        this.bgmGain.gain.setValueAtTime(this.bgmMuted ? 0 : 0.12, this.ctx.currentTime)
        this.bgmGain.connect(this.masterGain)
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  // ================= SFX CONTROLS =================

  toggleSfx() {
    this.sfxMuted = !this.sfxMuted
    try {
      localStorage.setItem('arena_sfx_muted', String(this.sfxMuted))
    } catch {}
    return this.sfxMuted
  }

  isSfxMuted() {
    return this.sfxMuted
  }

  playMove() {
    if (this.sfxMuted) return
    this.init()
    if (!this.ctx) return

    try {
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      const now = this.ctx.currentTime

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.04)
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.08)

      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)

      osc.connect(gain)
      gain.connect(this.masterGain)

      osc.start(now)
      osc.stop(now + 0.08)
    } catch {}
  }

  playPickup(shardType = 'plasma', combo = 1) {
    if (this.sfxMuted) return
    this.init()
    if (!this.ctx) return

    try {
      const now = this.ctx.currentTime
      const baseFreq =
        shardType === 'quantum' ? 659.25 : shardType === 'overdrive' ? 523.25 : 392.0
      const pitchMultiplier = 1 + (Math.min(combo, 8) - 1) * 0.1

      const notes = [1, 1.25, 1.5, 2]
      notes.forEach((ratio, i) => {
        const osc = this.ctx.createOscillator()
        const gain = this.ctx.createGain()
        const noteTime = now + i * 0.04

        osc.type = shardType === 'quantum' ? 'sawtooth' : 'sine'
        osc.frequency.setValueAtTime(baseFreq * ratio * pitchMultiplier, noteTime)

        gain.gain.setValueAtTime(0.14, noteTime)
        gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 0.15)

        osc.connect(gain)
        gain.connect(this.masterGain)

        osc.start(noteTime)
        osc.stop(noteTime + 0.15)
      })
    } catch {}
  }

  playJoin() {
    if (this.sfxMuted) return
    this.init()
    if (!this.ctx) return

    try {
      const now = this.ctx.currentTime
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()

      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(120, now)
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.35)

      gain.gain.setValueAtTime(0.1, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35)

      osc.connect(gain)
      gain.connect(this.masterGain)

      osc.start(now)
      osc.stop(now + 0.35)
    } catch {}
  }

  playComboFanfare() {
    if (this.sfxMuted) return
    this.init()
    if (!this.ctx) return

    try {
      const now = this.ctx.currentTime
      const freqs = [523.25, 659.25, 783.99, 1046.5]
      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator()
        const gain = this.ctx.createGain()
        const startTime = now + idx * 0.07

        osc.type = 'square'
        osc.frequency.setValueAtTime(freq, startTime)

        gain.gain.setValueAtTime(0.09, startTime)
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.25)

        osc.connect(gain)
        gain.connect(this.masterGain)

        osc.start(startTime)
        osc.stop(startTime + 0.25)
      })
    } catch {}
  }

  // ================= RETRO CHIPTUNE BGM ENGINE =================

  startBgm() {
    this.init()
    if (!this.ctx || this.bgmPlaying) return

    this.bgmPlaying = true
    this.step = 0
    const stepDuration = 60 / this.tempo / 4 // 16th notes (seconds)

    const chords = [
      { bass: 130.81, arp: [261.63, 311.13, 392.0, 523.25], lead: 523.25 }, // C min
      { bass: 116.54, arp: [233.08, 293.66, 349.23, 466.16], lead: 466.16 }, // Bb
      { bass: 103.83, arp: [207.65, 261.63, 311.13, 415.3], lead: 392.0 }, // Ab
      { bass: 98.0, arp: [196.0, 246.94, 293.66, 392.0], lead: 493.88 } // G
    ]

    const melodyNotes = [
      523.25, 0, 587.33, 659.25, 0, 783.99, 0, 659.25,
      523.25, 587.33, 0, 523.25, 466.16, 0, 392.0, 466.16
    ]

    const tick = () => {
      if (!this.bgmPlaying || !this.ctx) return

      const now = this.ctx.currentTime
      const stepIn16 = this.step % 16
      const barIndex = Math.floor((this.step % 64) / 16)
      const currentChord = chords[barIndex]

      if (!this.bgmMuted) {
        try {
          // 1. Kick Drum (Beats 1, 5, 9, 13)
          if (stepIn16 % 4 === 0) {
            const kickOsc = this.ctx.createOscillator()
            const kickGain = this.ctx.createGain()
            kickOsc.frequency.setValueAtTime(130, now)
            kickOsc.frequency.exponentialRampToValueAtTime(35, now + 0.08)
            kickGain.gain.setValueAtTime(0.2, now)
            kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08)
            kickOsc.connect(kickGain)
            kickGain.connect(this.bgmGain)
            kickOsc.start(now)
            kickOsc.stop(now + 0.08)
          }

          // 2. Hi-hat Noise Tick (every 16th note, accented offbeats)
          const isOffbeat = stepIn16 % 2 === 1
          const bufLen = Math.floor(this.ctx.sampleRate * 0.025)
          const buffer = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate)
          const data = buffer.getChannelData(0)
          for (let i = 0; i < bufLen; i++) {
            data[i] = Math.random() * 2 - 1
          }
          const noise = this.ctx.createBufferSource()
          noise.buffer = buffer
          const noiseFilter = this.ctx.createBiquadFilter()
          noiseFilter.type = 'highpass'
          noiseFilter.frequency.setValueAtTime(7000, now)
          const noiseGain = this.ctx.createGain()
          noiseGain.gain.setValueAtTime(isOffbeat ? 0.05 : 0.02, now)
          noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025)
          noise.connect(noiseFilter)
          noiseFilter.connect(noiseGain)
          noiseGain.connect(this.bgmGain)
          noise.start(now)

          // 3. Retro 16th-note Synth Bassline
          if (stepIn16 % 2 === 0) {
            const bassOsc = this.ctx.createOscillator()
            const bassGain = this.ctx.createGain()
            const bassFilter = this.ctx.createBiquadFilter()
            bassOsc.type = 'sawtooth'
            bassOsc.frequency.setValueAtTime(currentChord.bass, now)
            bassFilter.type = 'lowpass'
            bassFilter.frequency.setValueAtTime(500, now)
            bassFilter.frequency.exponentialRampToValueAtTime(150, now + 0.1)
            bassGain.gain.setValueAtTime(0.12, now)
            bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)
            bassOsc.connect(bassFilter)
            bassFilter.connect(bassGain)
            bassGain.connect(this.bgmGain)
            bassOsc.start(now)
            bassOsc.stop(now + 0.1)
          }

          // 4. Arpeggiator Channel (8-bit Pulse Chords)
          const arpFreq = currentChord.arp[stepIn16 % 4]
          const arpOsc = this.ctx.createOscillator()
          const arpGain = this.ctx.createGain()
          arpOsc.type = 'square'
          arpOsc.frequency.setValueAtTime(arpFreq, now)
          arpGain.gain.setValueAtTime(0.035, now)
          arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
          arpOsc.connect(arpGain)
          arpGain.connect(this.bgmGain)
          arpOsc.start(now)
          arpOsc.stop(now + 0.06)

          // 5. Melody Lead Voice
          const melodyFreq = melodyNotes[this.step % 16]
          if (melodyFreq > 0) {
            const leadOsc = this.ctx.createOscillator()
            const leadGain = this.ctx.createGain()
            leadOsc.type = 'triangle'
            leadOsc.frequency.setValueAtTime(melodyFreq, now)
            leadGain.gain.setValueAtTime(0.08, now)
            leadGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
            leadOsc.connect(leadGain)
            leadGain.connect(this.bgmGain)
            leadOsc.start(now)
            leadOsc.stop(now + 0.18)
          }
        } catch {}
      }

      this.step++
    }

    this.timerId = setInterval(tick, stepDuration * 1000)
  }

  stopBgm() {
    this.bgmPlaying = false
    if (this.timerId) {
      clearInterval(this.timerId)
      this.timerId = null
    }
  }

  toggleBgm() {
    this.init()
    this.bgmMuted = !this.bgmMuted
    try {
      localStorage.setItem('arena_bgm_muted', String(this.bgmMuted))
    } catch {}

    if (this.bgmGain && this.ctx) {
      this.bgmGain.gain.setValueAtTime(this.bgmMuted ? 0 : 0.12, this.ctx.currentTime)
    }

    if (!this.bgmPlaying && !this.bgmMuted) {
      this.startBgm()
    }
    return this.bgmMuted
  }

  isBgmMuted() {
    return this.bgmMuted
  }
}

export const sounds = new SoundSystem()
