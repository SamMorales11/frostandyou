<script setup lang="ts">
type SegKind =
  | 'sky'
  | 'banner-gold'
  | 'banner-ice'
  | 'garland'
  | 'bell'
  | 'star'
  | 'tree'
  | 'trunk'
  | 'gift'
  | 'snowman'
  | 'sleigh'
  | 'cabin'
  | 'pine-bg'
  | 'snow'

type Seg = [SegKind, string]

interface TreeCell {
  char: string
  className: string
  style?: Record<string, string>
}

const RAW_PANORAMA: Seg[][] = [
  // Row 0: Sky bursts + top garland
  [
    ['sky', '  * . : + *   '],
    ['garland', '*--o--*--o--*--o--*--o--*--o--*--o--*--o--*'],
    ['sky', '   * + : . *  '],
  ],
  // Row 1: Dangling light drops & sky sparkles
  [
    ['sky', '     ·  ❄   +    |      ·     *     ❄     *     ·      |    +   ❄  ·   '],
  ],
  // Row 2: MERRY CHRISTMAS banner line 1 + bells top
  [
    ['bell', '  _  '],
    ['banner-gold', '█▄ ▄█ █▀▀ █▀█ █▀█ █ █   '],
    ['banner-ice', '▄▀▀ █ █ █▀█ ▀█▀ █▀▀ ▀█▀ █▄ ▄█ ▄▀▄ █▀▀'],
    ['bell', '  _  '],
  ],
  // Row 3: MERRY CHRISTMAS banner line 2 + flanking /=\ bells
  [
    ['bell', ' /=\\ '],
    ['banner-gold', '█ ▀ █ █▀▀ █▀▄ █▀▄ ▀▄▀   '],
    ['banner-ice', '█   █▀█ █▀▄  █  ▀▀█  █  █ ▀ █ █▀█ ▀▀█'],
    ['bell', ' /=\\ '],
  ],
  // Row 4: MERRY CHRISTMAS banner line 3 + bell clappers
  [
    ['bell', '  "  '],
    ['banner-gold', '▀   ▀ ▀▀▀ ▀ ▀ ▀ ▀  ▀    '],
    ['banner-ice', ' ▀▀ ▀ ▀ ▀ ▀ ▀▀▀ ▀▀▀  ▀  ▀   ▀ ▀ ▀ ▀▀▀'],
    ['bell', '  "  '],
  ],
  // Row 5: Lower garlands + bursts above central tree
  [
    ['garland', ' *--o--*--o--*'],
    ['sky', '   .   *  :  +       ·       +  :  *   .   '],
    ['garland', '*--o--*--o--* '],
  ],
  // Row 6: Central star + sky
  [
    ['sky', '   ❄     ·     +     ·     *       '],
    ['star', '★'],
    ['sky', '       *     ·     +     ·     ❄   '],
  ],
  // Row 7
  [
    ['sky', ' *   :     *       .      ·       '],
    ['tree', '/|\\'],
    ['sky', '       ·      .       *     :   * '],
  ],
  // Row 8
  [
    ['sky', '   ·    +      ❄      *          '],
    ['tree', '/*~^\\'],
    ['sky', '          *      ❄      +    ·   '],
  ],
  // Row 9
  [
    ['sky', '     *     .        ·           '],
    ['tree', '/^o^+~\\'],
    ['sky', '           ·        .     *     '],
  ],
  // Row 10
  [
    ['sky', '  ·     +     *         ❄      '],
    ['tree', '/_~^@o^_\\'],
    ['sky', '      ❄         *     +     ·  '],
  ],
  // Row 11
  [
    ['sky', '    ❄      ·       *            '],
    ['tree', '/^+^*~\\'],
    ['sky', '            *       ·      ❄    '],
  ],
  // Row 12
  [
    ['sky', '  *     ·     +       ·        '],
    ['tree', '/o^~^+^~\\'],
    ['sky', '        ·       +     ·     *  '],
  ],
  // Row 13
  [
    ['sky', '    .      *     ·       +    '],
    ['tree', '/^*^~@^^o^\\'],
    ['sky', '    +       ·     *      .    '],
  ],
  // Row 14
  [
    ['sky', '  +     ·      ❄      *      '],
    ['tree', '/^~^+^^*^~^+\\'],
    ['sky', '      *      ❄      ·     +  '],
  ],
  // Row 15: Companion tree stars at cols 13 & 57
  [
    ['sky', '     ❄       '],
    ['star', '★'],
    ['sky', '       ·      '],
    ['tree', '/_^o^~@^+*^~^_\\'],
    ['sky', '      ·       '],
    ['star', '★'],
    ['sky', '       ❄     '],
  ],
  // Row 16
  [
    ['sky', '  *    ·    '],
    ['tree', '/|\\'],
    ['sky', '      *       '],
    ['tree', '/^~o^+^*^~@^\\'],
    ['sky', '       *      '],
    ['tree', '/|\\'],
    ['sky', '    ·    *  '],
  ],
  // Row 17
  [
    ['sky', '    +      '],
    ['tree', '/*~^\\'],
    ['sky', '   ·    ❄   '],
    ['tree', '/^@^~^*^~^o^+^\\'],
    ['sky', '   ❄    ·   '],
    ['tree', '/^~*\\'],
    ['sky', '      +    '],
  ],
  // Row 18
  [
    ['sky', '  ·   *   '],
    ['tree', '/^o^+~\\'],
    ['sky', '    +     '],
    ['tree', '/o^+^~^@^~^+^~*^\\'],
    ['sky', '     +    '],
    ['tree', '/~+^o^\\'],
    ['sky', '   *   ·  '],
  ],
  // Row 19: Cabin smoke + right outer pine tip
  [
    ['sky', ' '],
    ['cabin', '    ~'],
    ['sky', '   '],
    ['tree', '/_~^*+~_\\'],
    ['sky', '        '],
    ['tree', '/^*^~^o^+^~^@^~^o^\\'],
    ['sky', '        '],
    ['tree', '/_^o@^~_\\'],
    ['sky', ' '],
    ['pine-bg', '   ^   '],
    ['sky', ' '],
  ],
  // Row 20: Cabin roof + snowman hat + central tier + right outer pine
  [
    ['sky', ' '],
    ['cabin', ' /^\\#'],
    ['sky', '   '],
    ['tree', '/^~+^*^~\\'],
    ['sky', ' '],
    ['snowman', '  _  '],
    ['sky', '   '],
    ['tree', '/^*^~^o^+^~^@^~^\\'],
    ['sky', '         '],
    ['tree', '/~^*+~o^\\'],
    ['sky', ' '],
    ['pine-bg', '  /^\\  '],
    ['sky', ' '],
  ],
  // Row 21: Cabin eaves + snowman hat + central tier + right outer pine
  [
    ['sky', ' '],
    ['cabin', '/___\\'],
    ['sky', '   '],
    ['tree', '/o^+~^@^\\'],
    ['sky', ' '],
    ['snowman', ' |_| '],
    ['sky', '  '],
    ['tree', '/^~^+^*^~^o^~^+^*^\\'],
    ['sky', '        '],
    ['tree', '/^o^~^*+\\'],
    ['sky', ' '],
    ['pine-bg', ' /^^^\\ '],
    ['sky', ' '],
  ],
  // Row 22: Cabin window + snowman face + sleigh top + right outer pine
  [
    ['sky', ' '],
    ['cabin', '|[+]|'],
    ['sky', '   '],
    ['tree', '/^*^o^+~\\'],
    ['sky', ' '],
    ['snowman', '(o.o)'],
    ['sky', ' '],
    ['tree', '/o^@^~^*^~^+^~^o^@^~\\'],
    ['sky', ' '],
    ['sleigh', ' _/\\ '],
    ['sky', ' '],
    ['tree', '/~^+^o^*\\'],
    ['sky', ' '],
    ['pine-bg', '/^^^^^\\'],
    ['sky', ' '],
  ],
  // Row 23: Cabin walls + companion bases + snowman torso + central base + sleigh body
  [
    ['sky', ' '],
    ['cabin', '|===|'],
    ['sky', '   '],
    ['tree', '/_o_*_+_\\'],
    ['sky', ' '],
    ['snowman', '( : )'],
    ['sky', ' '],
    ['tree', '/_o_+__*__@__*__+_o_\\'],
    ['sky', ' '],
    ['sleigh', '\\___>'],
    ['sky', ' '],
    ['tree', '/_+_*_o_\\'],
    ['sky', ' '],
    ['pine-bg', '/_____\\'],
    ['sky', ' '],
  ],
  // Row 24: Snowy ground horizon (cabin, trunks, snowman, gifts, sleigh runners, outer pine)
  [
    ['snow', '_'],
    ['cabin', '|___|'],
    ['snow', '______'],
    ['trunk', '|#|'],
    ['snow', '____'],
    ['snowman', '(___)'],
    ['gift', '[###][X]'],
    ['snow', ' '],
    ['trunk', '|###|'],
    ['snow', ' '],
    ['gift', '[=🎁=]'],
    ['snow', '__'],
    ['sleigh', '_/=\\_'],
    ['snow', '____'],
    ['trunk', '|#|'],
    ['snow', '_______'],
    ['pine-bg', '|'],
    ['snow', '____'],
  ],
  // Row 25: Foreground snow drift
  [
    ['snow', '  ~ . * ~ . ·  ~  *  .   ~  .  * '],
    ['trunk', '|___|'],
    ['snow', ' *  .  ~   .  *  ~  · . ~ * . ~  '],
  ],
]

const ORNAMENTS = new Set(['o', '@', '*', '+'])
const FROST = new Set(['~', '.'])
const SKY_SPARKLES = new Set(['*', '+'])

function cellFor(kind: SegKind, char: string, col: number, ornamentIdxRef: { value: number }): TreeCell {
  if (char === ' ') return { char, className: '' }

  switch (kind) {
    case 'banner-gold':
      return { char, className: 'banner-gold text-gold' }
    case 'banner-ice':
      return { char, className: 'banner-ice text-ice' }
    case 'bell':
    case 'star':
      return { char, className: 'tree-star text-gold' }
    case 'trunk':
      return { char, className: 'text-amber-600' }
    case 'pine-bg':
      return { char, className: 'text-pine/55' }
    case 'cabin':
      if (char === '+') return { char, className: 'tree-star text-gold' }
      if (char === '~') return { char, className: 'text-frost/60' }
      if (char === '#') return { char, className: 'text-xmas-red/80' }
      return { char, className: 'text-amber-500/90' }
    case 'snowman':
      if (char === '_' || char === '|') return { char, className: 'text-xmas-red/90' }
      if (char === 'o') return { char, className: 'text-ice' }
      return { char, className: 'text-frost' }
    case 'sleigh':
      if (char === '=') return { char, className: 'text-gold' }
      return { char, className: 'text-xmas-red/90' }
    case 'gift':
      if (char === '#') return { char, className: 'text-xmas-red' }
      if (char === 'X') return { char, className: 'text-pine' }
      if (char === '[' || char === ']' || char === '=') return { char, className: 'text-gold' }
      return { char, className: '' }
    case 'snow':
      return { char, className: char === '*' ? 'text-ice/80' : 'text-frost/55' }
    case 'sky':
      if (char === '❄') return { char, className: 'text-ice/90' }
      if (char === '|') return { char, className: 'text-muted/60' }
      if (SKY_SPARKLES.has(char)) {
        const delay = -((col * 0.37) % 3.6)
        return {
          char,
          className: 'sky-twinkle text-sky-ice',
          style: { animationDelay: `${delay.toFixed(2)}s` },
        }
      }
      return { char, className: 'text-sky-ice/55' }
    case 'garland':
    case 'tree':
      if (ORNAMENTS.has(char)) {
        const idx = ornamentIdxRef.value++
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
      if (FROST.has(char)) return { char, className: 'text-ice/75' }
      return { char, className: 'text-pine' }
  }
}

const rows: TreeCell[][] = (() => {
  const ornamentIdxRef = { value: 0 }
  return RAW_PANORAMA.map((segments) => {
    const cells: TreeCell[] = []
    let col = 0
    for (const [kind, text] of segments) {
      for (const char of Array.from(text)) {
        cells.push(cellFor(kind, char, col++, ornamentIdxRef))
      }
    }
    return cells
  })
})()
</script>

<template>
  <div class="flex w-full items-center justify-center overflow-x-auto">
    <pre
      aria-label="ASCII Christmas panorama with Merry Christmas banner, twinkling trees, snowman, sleigh, cabin, and gifts"
      class="m-0 text-left font-mono text-[clamp(7px,1.6vw,12px)] leading-[1.18] tracking-normal whitespace-pre select-none"
    ><template v-for="(row, rIdx) in rows" :key="rIdx"><span
      v-for="(cell, cIdx) in row"
      :key="cIdx"
      :class="cell.className"
      :style="cell.style"
    >{{ cell.char }}</span><template v-if="rIdx < rows.length - 1">{{ '\n' }}</template></template></pre>
  </div>
</template>

<style scoped>
.banner-gold {
  text-shadow:
    0 0 6px rgba(250, 204, 21, 0.7),
    0 0 12px rgba(250, 204, 21, 0.35);
}

.banner-ice {
  text-shadow:
    0 0 6px rgba(165, 243, 252, 0.7),
    0 0 12px rgba(165, 243, 252, 0.35);
}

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

.sky-twinkle {
  animation: sky-glow 3.4s ease-in-out infinite;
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

@keyframes sky-glow {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 0.95;
    text-shadow: 0 0 6px rgba(125, 211, 252, 0.55);
  }
}

@media (prefers-reduced-motion: reduce) {
  .tree-star,
  .tree-ornament,
  .sky-twinkle {
    animation: none;
  }
}
</style>
