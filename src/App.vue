<script setup lang="ts">
import AsciiSnow from './components/AsciiSnow.vue'
import AsciiTree from './components/AsciiTree.vue'
import TerminalConsole from './components/TerminalConsole.vue'
import { useTerminalSound } from './composables/useTerminalSound'

const { soundEnabled, toggleSound } = useTerminalSound()
</script>

<template>
  <AsciiSnow />

  <main class="app-safe-pad relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-x-hidden font-mono text-frost">
    <div class="relative w-full max-w-3xl overflow-hidden rounded-lg border border-ice-border bg-surface shadow-2xl shadow-black/40 backdrop-blur-md">
      <div class="terminal-crt pointer-events-none absolute inset-0 z-20" aria-hidden="true" />

      <header class="relative z-10 flex items-center justify-between gap-2 border-b border-ice-border px-3 py-1.5 text-xs select-none sm:px-4 sm:py-2 sm:text-sm">
        <span class="min-w-0 truncate text-ice">merry christmas, my prettiest girl</span>
        <div class="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            :aria-pressed="soundEnabled"
            :aria-label="soundEnabled ? 'Mute terminal sound' : 'Unmute terminal sound'"
            class="inline-flex min-h-[36px] cursor-pointer items-center rounded px-2 text-xs transition-all duration-150 active:scale-[0.96] focus:outline-none focus-visible:ring-1 focus-visible:ring-ice/70 sm:min-h-[30px]"
            :class="
              soundEnabled
                ? 'text-gold hover:bg-gold/10'
                : 'text-muted hover:bg-ice/10 hover:text-ice/90'
            "
            @click="toggleSound"
          >
            [♪ {{ soundEnabled ? 'ON' : 'OFF' }}]
          </button>
          <span class="tracking-normal text-muted sm:tracking-wider" aria-hidden="true">
            <span class="hidden min-[420px]:inline">[_][□]</span><span>[x]</span>
          </span>
        </div>
      </header>

      <div class="relative z-10 flex flex-col gap-3.5 p-3 sm:gap-5 sm:p-6">
        <section
          aria-label="ASCII Christmas tree"
          class="flex min-h-[14rem] items-center justify-center rounded border border-ice/10 bg-midnight/30 px-1 py-4 sm:min-h-[21rem] sm:px-4 sm:py-5"
        >
          <AsciiTree />
        </section>

        <section
          aria-label="Terminal console"
          class="rounded border border-ice-border bg-midnight/35 p-3 sm:p-4"
        >
          <TerminalConsole />
        </section>
      </div>
    </div>
  </main>
</template>
