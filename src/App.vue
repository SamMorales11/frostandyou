<script setup lang="ts">
import AsciiSnow from './components/AsciiSnow.vue'
import AsciiTree from './components/AsciiTree.vue'
</script>

<template>
  <AsciiSnow />

  <main class="relative z-10 flex min-h-[100dvh] w-full items-center justify-center p-4 font-mono text-frost sm:p-6 md:p-8">
    <div class="w-full max-w-3xl overflow-hidden rounded-lg border border-ice/15 bg-surface shadow-2xl shadow-black/40 backdrop-blur-md">
      <header class="flex items-center justify-between border-b border-ice/15 px-4 py-2.5 text-xs select-none sm:text-sm">
        <span class="truncate text-ice">frostandyou.sh — dec 25</span>
        <span class="shrink-0 pl-3 tracking-wider text-muted" aria-hidden="true">[_][□][x]</span>
      </header>

      <div class="flex flex-col gap-5 p-4 sm:p-6">
        <section
          aria-label="ASCII Christmas tree"
          class="flex min-h-[18rem] items-center justify-center rounded border border-ice/10 bg-midnight/30 px-2 py-6 sm:min-h-[22rem] sm:p-6"
        >
          <AsciiTree />
        </section>

        <section
          aria-label="Terminal console"
          class="min-h-[8rem] rounded border border-dashed border-ice/15 p-4 text-xs text-muted sm:min-h-[9rem] sm:text-sm"
        >
          <span>[ terminal console ]</span>
        </section>
      </div>
    </div>
  </main>
</template>
