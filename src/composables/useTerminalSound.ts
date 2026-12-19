import { ref } from 'vue'

const soundEnabled = ref(false)
let audioCtx: AudioContext | null = null
let lastTickAt = 0

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctor) return null
  if (!audioCtx) audioCtx = new Ctor()
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function useTerminalSound() {
  function toggleSound() {
    soundEnabled.value = !soundEnabled.value
    if (soundEnabled.value) {
      getContext()
    }
  }

  function playTick() {
    if (!soundEnabled.value) return
    const nowMs = performance.now()
    if (nowMs - lastTickAt < 48) return
    lastTickAt = nowMs

    const ctx = getContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(920 + Math.random() * 140, now)
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.018)

    gain.gain.setValueAtTime(0.016, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.025)
  }

  function playChime() {
    if (!soundEnabled.value) return
    const ctx = getContext()
    if (!ctx) return

    const notes = [523.25, 659.25, 783.99, 1046.5]
    const base = ctx.currentTime
    notes.forEach((freq, idx) => {
      const start = base + idx * 0.09
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, start)

      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.linearRampToValueAtTime(0.04, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(start)
      osc.stop(start + 0.68)
    })
  }

  return {
    soundEnabled,
    toggleSound,
    playTick,
    playChime,
  }
}
