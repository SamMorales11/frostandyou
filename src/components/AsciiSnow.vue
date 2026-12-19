<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

interface Flake {
  x: number
  y: number
  char: string
  color: string
  opacity: number
  size: number
  speedY: number
  swayAmp: number
  swayFreq: number
  phase: number
}

const CHARS = ['.', '*', '+', '·', '❄'] as const
const COLORS = ['#A5F3FC', '#7DD3FC', '#E0F2FE'] as const

const canvasRef = ref<HTMLCanvasElement | null>(null)

let ctx: CanvasRenderingContext2D | null = null
let rafId: number | null = null
let lastTime = 0
let width = 0
let height = 0
let flakes: Flake[] = []
let motionQuery: MediaQueryList | null = null

const rand = (min: number, max: number) => min + Math.random() * (max - min)
const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]

function createFlake(randomY: boolean): Flake {
  const char = pick(CHARS)
  const isIcon = char === '❄'
  const isMobile = width < 640
  const speedScale = isMobile ? 0.85 : 1
  return {
    x: rand(0, width),
    y: randomY ? rand(-20, height) : rand(-30, -8),
    char,
    color: pick(COLORS),
    opacity: isIcon ? rand(0.18, 0.36) : rand(0.16, 0.45),
    size: isIcon ? rand(11, 14) : rand(10, 15),
    speedY: (isIcon ? rand(14, 24) : rand(18, 40)) * speedScale,
    swayAmp: rand(8, isMobile ? 16 : 24),
    swayFreq: rand(0.35, 0.85),
    phase: rand(0, Math.PI * 2),
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = window.innerWidth
  height = window.innerHeight
  canvas.width = Math.floor(width * dpr)
  canvas.height = Math.floor(height * dpr)
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`
  ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'center'
  }

  const minCount = width < 480 ? 22 : 34
  const maxCount = width < 640 ? 38 : width < 1024 ? 58 : 85
  const targetCount = Math.min(maxCount, Math.max(minCount, Math.round((width * height) / 18000)))
  if (flakes.length === 0) {
    flakes = Array.from({ length: targetCount }, () => createFlake(true))
  } else if (flakes.length < targetCount) {
    while (flakes.length < targetCount) flakes.push(createFlake(true))
  } else if (flakes.length > targetCount) {
    flakes.length = targetCount
  }

  if (motionQuery?.matches) {
    drawFrame(0)
  }
}

function drawFrame(elapsedSec: number) {
  if (!ctx) return
  ctx.clearRect(0, 0, width, height)

  for (const f of flakes) {
    const swayX = Math.sin(elapsedSec * f.swayFreq + f.phase) * f.swayAmp
    ctx.globalAlpha = f.opacity
    ctx.fillStyle = f.color
    ctx.font = `${f.size}px "JetBrains Mono", ui-monospace, monospace`
    ctx.fillText(f.char, f.x + swayX, f.y)
  }
  ctx.globalAlpha = 1
}

function tick(now: number) {
  if (!lastTime) lastTime = now
  const dt = Math.min((now - lastTime) / 1000, 0.05)
  lastTime = now

  for (const f of flakes) {
    f.y += f.speedY * dt
    if (f.y > height + 24) {
      f.y = rand(-28, -8)
      f.x = rand(0, width)
    }
  }

  drawFrame(now / 1000)
  rafId = requestAnimationFrame(tick)
}

function startLoop() {
  stopLoop()
  lastTime = 0
  rafId = requestAnimationFrame(tick)
}

function stopLoop() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId)
    rafId = null
  }
}

function handleMotionChange() {
  if (motionQuery?.matches) {
    stopLoop()
    drawFrame(0)
  } else {
    startLoop()
  }
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  resize()
  window.addEventListener('resize', resize, { passive: true })
  window.addEventListener('orientationchange', resize, { passive: true })
  motionQuery.addEventListener('change', handleMotionChange)

  if (motionQuery.matches) {
    drawFrame(0)
  } else {
    startLoop()
  }
})

onBeforeUnmount(() => {
  stopLoop()
  window.removeEventListener('resize', resize)
  window.removeEventListener('orientationchange', resize)
  motionQuery?.removeEventListener('change', handleMotionChange)
})
</script>

<template>
  <canvas
    ref="canvasRef"
    aria-hidden="true"
    class="pointer-events-none fixed inset-0 z-0"
  />
</template>
