import { ref } from 'vue'

const soundEnabled = ref(false)
let audioCtx: AudioContext | null = null
let bgmAudio: HTMLAudioElement | null = null
let lastTickAt = 0

function getBgmAudio(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null
  if (!bgmAudio) {
    bgmAudio = new Audio('/bmp.mp3')
    bgmAudio.loop = true
    bgmAudio.preload = 'auto'
    bgmAudio.volume = 0.4
  }
  return bgmAudio
}

function getOrCreateContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!audioCtx) {
    audioCtx = new Ctor()
  }
  return audioCtx
}

async function ensureRunningContext(): Promise<AudioContext | null> {
  const ctx = getOrCreateContext()
  if (!ctx) return null
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume()
    } catch {
      return null
    }
  }
  return ctx.state === 'running' ? ctx : null
}

function playTone(
  ctx: AudioContext,
  options: {
    type: OscillatorType
    startFreq: number
    endFreq?: number
    startTime: number
    duration: number
    peakGain: number
    attack?: number
  },
) {
  const { type, startFreq, endFreq, startTime, duration, peakGain, attack = 0.004 } = options
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(startFreq, startTime)
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration)
  }

  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.linearRampToValueAtTime(peakGain, startTime + attack)
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.onended = () => {
    osc.disconnect()
    gain.disconnect()
  }

  osc.start(startTime)
  osc.stop(startTime + duration + 0.01)
}

export function useTerminalSound() {
  // Initialize early on client so preload="auto" buffers /bmp.mp3 before first click.
  getBgmAudio()

  function toggleSound() {
    const next = !soundEnabled.value
    soundEnabled.value = next

    const bgm = getBgmAudio()
    if (next) {
      if (bgm) {
        void bgm.play().catch((err: unknown) => {
          const isAbort = err instanceof DOMException && err.name === 'AbortError'
          if (!isAbort && soundEnabled.value) {
            soundEnabled.value = false
          }
        })
      }
      // Unlock Web Audio inside the same user gesture for typing ticks & unlock chime.
      const ctx = getOrCreateContext()
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume().catch(() => {})
      }
    } else {
      bgm?.pause()
    }
  }

  function playTick() {
    if (!soundEnabled.value) return
    const nowMs = performance.now()
    if (nowMs - lastTickAt < 48) return
    lastTickAt = nowMs

    const ctx = getOrCreateContext()
    if (!ctx) return
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {})
      return
    }

    playTone(ctx, {
      type: 'triangle',
      startFreq: 960 + Math.random() * 160,
      endFreq: 420,
      startTime: ctx.currentTime + 0.002,
      duration: 0.028,
      peakGain: 0.06,
      attack: 0.002,
    })
  }

  async function playChime() {
    if (!soundEnabled.value) return
    const ctx = await ensureRunningContext()
    if (!ctx || !soundEnabled.value) return

    const notes = [523.25, 659.25, 783.99, 1046.5]
    const base = ctx.currentTime + 0.005
    notes.forEach((freq, idx) => {
      playTone(ctx, {
        type: 'sine',
        startFreq: freq,
        startTime: base + idx * 0.09,
        duration: 0.6,
        peakGain: 0.11,
        attack: 0.015,
      })
    })
  }

  return {
    soundEnabled,
    toggleSound,
    playTick,
    playChime,
  }
}
