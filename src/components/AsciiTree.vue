<script setup lang="ts">
type RowKind = 'star' | 'tree' | 'trunk' | 'snow'

interface TreeCell {
  char: string
  className: string
  style?: Record<string, string>
}

interface TreeRow {
  kind: RowKind
  cells: TreeCell[]
}

const RAW_ROWS: { kind: RowKind; text: string }[] = [
  { kind: 'star', text: '              ★              ' },
  { kind: 'tree', text: '             /|\\             ' },
  { kind: 'tree', text: '            /*~^\\            ' },
  { kind: 'tree', text: '           /^o^+~\\           ' },
  { kind: 'tree', text: '          /_~^@o^_\\          ' },
  { kind: 'tree', text: '           /^+^*~\\           ' },
  { kind: 'tree', text: '          /o^~^+^~\\          ' },
  { kind: 'tree', text: '         /^*^~@^^o^\\         ' },
  { kind: 'tree', text: '        /^~^+^^*^~^+\\        ' },
  { kind: 'tree', text: '       /_^o^~@^+*^~^_\\       ' },
  { kind: 'tree', text: '         /^*^~o^^+^\\         ' },
  { kind: 'tree', text: '        /^@^~^*^~^o^\\        ' },
  { kind: 'tree', text: '       /o^+^~^@^~^+^~\\       ' },
  { kind: 'tree', text: '      /^*^~^o^+^~^@^~^\\      ' },
  { kind: 'tree', text: '     /^~^+^*^~^o^~^+^*^\\     ' },
  { kind: 'tree', text: '    /___o___+___*___@___\\    ' },
  { kind: 'trunk', text: '            |###|            ' },
  { kind: 'trunk', text: '            |###|            ' },
  { kind: 'snow', text: '  ~ . * ~ . |___| . ~ * . ~  ' },
  { kind: 'snow', text: '    .  ~  *  .  ~  *  ~  .   ' },
]

const ORNAMENTS = new Set(['o', '@', '*', '+'])
const FROST = new Set(['~', '.'])

const rows: TreeRow[] = (() => {
  let ornamentIndex = 0
  return RAW_ROWS.map((row) => {
    const cells: TreeCell[] = Array.from(row.text).map((char, col) => {
      if (char === ' ') {
        return { char, className: '' }
      }
      if (row.kind === 'star') {
        return { char, className: 'tree-star text-gold' }
      }
      if (row.kind === 'trunk') {
        return { char, className: 'text-amber-600' }
      }
      if (row.kind === 'snow') {
        if (char === '|' || char === '_') {
          return { char, className: 'text-amber-600' }
        }
        return {
          char,
          className: char === '*' ? 'text-ice/80' : 'text-frost/55',
        }
      }
      if (ORNAMENTS.has(char)) {
        const idx = ornamentIndex++
        const delay = -((idx * 0.73 + col * 0.19) % 4.5)
        const duration = 3.2 + (idx % 4) * 0.55
        return {
          char,
          className: 'tree-ornament',
          style: {
            animationDelay: `${delay.toFixed(2)}s`,
            animationDuration: `${duration.toFixed(2)}s`,
          },
        }
      }
      if (FROST.has(char)) {
        return { char, className: 'text-ice/75' }
      }
      return { char, className: 'text-pine' }
    })
    return { kind: row.kind, cells }
  })
})()
</script>

<template>
  <div class="flex w-full items-center justify-center overflow-x-auto">
    <pre
      aria-label="ASCII Christmas tree with twinkling lights"
      class="m-0 text-left font-mono text-[clamp(0.58rem,2.5vw,0.875rem)] leading-[1.18] tracking-normal whitespace-pre select-none"
    ><template v-for="(row, rIdx) in rows" :key="rIdx"><span
      v-for="(cell, cIdx) in row.cells"
      :key="cIdx"
      :class="cell.className"
      :style="cell.style"
    >{{ cell.char }}</span><template v-if="rIdx < rows.length - 1">{{ '\n' }}</template></template></pre>
  </div>
</template>

<style scoped>
.tree-star {
  text-shadow:
    0 0 6px rgba(250, 204, 21, 0.85),
    0 0 14px rgba(250, 204, 21, 0.45);
  animation: star-pulse 2.8s ease-in-out infinite;
}

.tree-ornament {
  color: var(--color-xmas-red);
  animation-name: ornament-twinkle;
  animation-timing-function: ease-in-out;
  animation-iteration-count: infinite;
}

@keyframes ornament-twinkle {
  0%,
  100% {
    color: var(--color-xmas-red);
    text-shadow: 0 0 6px rgba(239, 68, 68, 0.65);
  }
  33% {
    color: var(--color-gold);
    text-shadow: 0 0 6px rgba(250, 204, 21, 0.65);
  }
  66% {
    color: var(--color-ice);
    text-shadow: 0 0 6px rgba(165, 243, 252, 0.65);
  }
}

@keyframes star-pulse {
  0%,
  100% {
    opacity: 0.92;
    text-shadow:
      0 0 6px rgba(250, 204, 21, 0.8),
      0 0 12px rgba(250, 204, 21, 0.4);
  }
  50% {
    opacity: 1;
    text-shadow:
      0 0 8px rgba(250, 204, 21, 1),
      0 0 18px rgba(250, 204, 21, 0.6);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tree-star,
  .tree-ornament {
    animation: none;
  }
}
</style>
