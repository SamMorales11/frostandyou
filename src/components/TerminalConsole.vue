<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import {
  BOOT_LINES,
  COMMAND_ALIASES,
  COMMANDS,
  PROMPT_LABEL,
  QUICK_COMMANDS,
  SECRET_BURST_LINE,
  SECRET_CANCELLED_LINE,
  SECRET_CONFIG,
  SECRET_MISMATCH_LINES,
  SECRET_PROMPT_LABEL,
  UNKNOWN_COMMAND_LINE,
  type LineTone,
  type TerminalLine,
} from '../data/messages'
import { useTerminalSound } from '../composables/useTerminalSound'

interface DisplayLine extends TerminalLine {
  id: number
}

const BURST_COLORS = ['text-gold', 'text-xmas-red', 'text-pine', 'text-ice'] as const

const { playTick, playChime } = useTerminalSound()

const lines = ref<DisplayLine[]>([])
const inputValue = ref('')
const awaitingSecret = ref(false)
const isTyping = ref(false)
const outputRef = ref<HTMLDivElement | null>(null)
const inputRef = ref<HTMLInputElement | null>(null)

let nextId = 1
let runToken = 0
let timerId: number | null = null

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

function clearTimer() {
  if (timerId !== null) {
    window.clearTimeout(timerId)
    timerId = null
  }
}

function cancelTyping() {
  runToken += 1
  clearTimer()
  isTyping.value = false
}

function scrollToBottom() {
  nextTick(() => {
    const el = outputRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

function toneClass(tone: LineTone): string {
  switch (tone) {
    case 'prompt':
      return 'text-pine'
    case 'system':
      return 'text-ice'
    case 'highlight':
      return 'text-gold'
    case 'error':
      return 'text-error'
    case 'muted':
      return 'text-muted'
    default:
      return 'text-frost/90'
  }
}

function tagClass(tag: string): string {
  return tag.startsWith('[') ? 'text-gold' : 'text-ice'
}

function burstCharClass(index: number): string {
  return BURST_COLORS[index % BURST_COLORS.length]
}

function maskSecret(value: string): string {
  return '•'.repeat(Math.min(value.length, 16))
}

function typeLines(newLines: TerminalLine[], charDelay = 12, linePause = 75) {
  cancelTyping()
  const token = runToken

  if (prefersReducedMotion()) {
    for (const line of newLines) {
      lines.value.push({ id: nextId++, ...line })
    }
    scrollToBottom()
    return
  }

  isTyping.value = true
  let lineIdx = 0
  let charIdx = 0
  let activeId: number | null = null

  const step = () => {
    if (token !== runToken) return
    if (lineIdx >= newLines.length) {
      isTyping.value = false
      return
    }

    const source = newLines[lineIdx]

    if (source.tone === 'blank' || source.tone === 'burst' || source.text.length === 0) {
      lines.value.push({ id: nextId++, ...source })
      lineIdx += 1
      charIdx = 0
      activeId = null
      scrollToBottom()
      timerId = window.setTimeout(step, source.tone === 'burst' ? 180 : linePause)
      return
    }

    if (activeId === null) {
      const entry: DisplayLine = {
        id: nextId++,
        tone: source.tone,
        tag: source.tag,
        text: '',
      }
      lines.value.push(entry)
      activeId = entry.id
    }

    const target = lines.value[lines.value.length - 1]
    const chunk = source.text.length > 70 ? 3 : 2
    charIdx = Math.min(charIdx + chunk, source.text.length)
    target.text = source.text.slice(0, charIdx)
    playTick()
    scrollToBottom()

    if (charIdx >= source.text.length) {
      lineIdx += 1
      charIdx = 0
      activeId = null
      timerId = window.setTimeout(step, linePause)
    } else {
      timerId = window.setTimeout(step, charDelay)
    }
  }

  step()
}

function handleSecretAttempt(guess: string) {
  const normalized = guess.trim().toLowerCase()
  const expected = SECRET_CONFIG.passphrase.trim().toLowerCase()

  if (normalized === expected) {
    playChime()
    typeLines([
      SECRET_BURST_LINE,
      { tone: 'blank', text: '' },
      ...SECRET_CONFIG.unlockedMessage,
    ])
  } else {
    typeLines(SECRET_MISMATCH_LINES, 11, 60)
  }
}

function runCommand(rawInput: string) {
  const trimmed = rawInput.trim()

  if (awaitingSecret.value) {
    awaitingSecret.value = false
    lines.value.push({
      id: nextId++,
      tone: 'prompt',
      text: `${SECRET_PROMPT_LABEL} ${trimmed ? maskSecret(trimmed) : ''}`,
    })
    scrollToBottom()

    if (!trimmed) {
      typeLines([SECRET_CANCELLED_LINE], 10, 40)
    } else {
      handleSecretAttempt(trimmed)
    }
    return
  }

  if (!trimmed) return

  const parts = trimmed.split(/\s+/)
  const rawCmd = parts[0].toLowerCase()
  const cmd = COMMAND_ALIASES[rawCmd]
  const arg = parts.slice(1).join(' ')

  if (cmd === 'clear' && !arg) {
    cancelTyping()
    lines.value = []
    return
  }

  if (cmd === 'secret' && arg) {
    lines.value.push({
      id: nextId++,
      tone: 'prompt',
      text: `${PROMPT_LABEL} ${parts[0]} ${maskSecret(arg)}`,
    })
    scrollToBottom()
    handleSecretAttempt(arg)
    return
  }

  lines.value.push({
    id: nextId++,
    tone: 'prompt',
    text: `${PROMPT_LABEL} ${trimmed}`,
  })
  scrollToBottom()

  if (cmd && cmd !== 'clear' && !arg) {
    const entry = COMMANDS[cmd]
    if (cmd === 'secret') {
      awaitingSecret.value = true
    }
    typeLines(entry.lines)
  } else {
    typeLines([UNKNOWN_COMMAND_LINE(trimmed)], 10, 40)
  }
}

function handleSubmit() {
  const value = inputValue.value
  inputValue.value = ''
  runCommand(value)
}

function handleChip(label: string) {
  awaitingSecret.value = false
  inputValue.value = ''
  runCommand(label)
  inputRef.value?.focus()
}

onMounted(() => {
  typeLines(BOOT_LINES, 14, 110)
})

onBeforeUnmount(() => {
  cancelTyping()
})
</script>

<template>
  <div class="flex flex-col gap-3">
    <div
      ref="outputRef"
      role="log"
      aria-live="polite"
      aria-label="Terminal output"
      class="terminal-scroll block h-[min(15.5rem,38dvh)] space-y-1.5 overflow-y-auto overscroll-contain pr-1 text-xs leading-relaxed sm:h-[17rem] sm:text-sm"
    >
      <div
        v-for="(line, idx) in lines"
        :key="line.id"
        class="block w-full leading-relaxed break-words whitespace-pre-wrap"
        :class="[
          toneClass(line.tone),
          line.tone === 'blank' ? 'h-2.5' : 'min-h-[1.25em]',
        ]"
      >
        <template v-if="line.tone === 'burst'">
          <span class="burst-shimmer inline-flex flex-wrap justify-center tracking-wide">
            <span
              v-for="(ch, cIdx) in Array.from(line.text)"
              :key="cIdx"
              :class="ch === ' ' ? '' : burstCharClass(cIdx)"
            >{{ ch }}</span>
          </span>
        </template>
        <template v-else>
          <span
            v-if="line.tag"
            :class="[tagClass(line.tag), line.tag.startsWith('[') ? 'mr-2' : 'mr-2 inline-block w-20']"
            class="font-medium"
          >{{ line.tag }}</span>
          <span>{{ line.text }}</span>
        </template>
        <span
          v-if="isTyping && idx === lines.length - 1"
          aria-hidden="true"
          class="cursor-blink ml-0.5 inline-block h-[1em] w-1.5 bg-ice/80 align-text-bottom"
        />
      </div>
    </div>

    <form
      class="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-ice/15 pt-3 text-xs sm:flex-nowrap sm:text-sm"
      @submit.prevent="handleSubmit"
    >
      <label
        for="terminal-input"
        class="shrink-0 select-none"
        :class="awaitingSecret ? 'text-gold' : 'text-pine'"
      >
        {{ awaitingSecret ? SECRET_PROMPT_LABEL : PROMPT_LABEL }}
      </label>
      <div class="relative flex min-w-[8rem] flex-1 items-center">
        <span
          v-if="inputValue.length === 0"
          aria-hidden="true"
          class="cursor-blink pointer-events-none absolute left-0 text-base font-bold sm:text-sm"
          :class="awaitingSecret ? 'text-gold' : 'text-ice'"
        >_</span>
        <input
          id="terminal-input"
          ref="inputRef"
          v-model="inputValue"
          :type="awaitingSecret ? 'password' : 'text'"
          autocomplete="off"
          autocapitalize="none"
          spellcheck="false"
          :aria-label="awaitingSecret ? 'Passphrase input' : 'Terminal command input'"
          :placeholder="awaitingSecret ? '  passphrase...' : '  ketik di sini atau klik tombol...'"
          class="min-w-0 flex-1 bg-transparent py-1.5 text-base text-frost placeholder:text-muted/55 focus:outline-none sm:py-0.5 sm:text-sm"
          :class="inputValue.length === 0 ? 'caret-transparent' : 'caret-ice'"
        />
      </div>
    </form>

    <div
      class="flex flex-wrap gap-2 pt-0.5"
      role="group"
      aria-label="Quick commands"
    >
      <button
        v-for="item in QUICK_COMMANDS"
        :key="item.cmd"
        type="button"
        class="inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded border border-ice/25 bg-midnight/40 px-3 py-1.5 text-xs text-ice/90 transition-all duration-150 hover:border-ice/60 hover:bg-ice/10 hover:text-ice active:scale-[0.96] active:bg-ice/20 focus:outline-none focus-visible:border-ice focus-visible:ring-1 focus-visible:ring-ice/70 focus-visible:ring-offset-1 focus-visible:ring-offset-midnight sm:min-h-[32px] sm:px-2.5 sm:py-1"
        @click="handleChip(item.label)"
      >
        [{{ item.label }}]
      </button>
    </div>
  </div>
</template>
