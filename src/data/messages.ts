export type LineTone =
  | 'text'
  | 'system'
  | 'highlight'
  | 'error'
  | 'prompt'
  | 'muted'
  | 'blank'
  | 'burst'

export interface TerminalLine {
  tone: LineTone
  text: string
  tag?: string
}

export type CommandName = 'help' | 'letter' | 'memories' | 'wish' | 'secret' | 'clear'

export interface CommandEntry {
  name: CommandName
  summary: string
  lines: TerminalLine[]
}

export interface SecretConfig {
  passphrase: string
  hint: string
  unlockedMessage: TerminalLine[]
}

export const SECRET_CONFIG: SecretConfig = {
  // Change this to your special date (e.g. "0418") or a private keyword.
  passphrase: '1225',
  hint: 'hint: four digits for the day the tree lights up.',
  unlockedMessage: [
    { tone: 'highlight', text: '— hidden note unlocked —' },
    { tone: 'blank', text: '' },
    { tone: 'text', text: 'you actually found this one.' },
    { tone: 'text', text: 'jujur, some of my favorite quiet moments this year started with you.' },
    { tone: 'text', text: 'if i could save one small wish for next december, it’s just more unhurried days with you still around.' },
    { tone: 'blank', text: '' },
    { tone: 'highlight', text: 'makasih ya, sudah jadi rumah kecil di tengah tahun yang ramai.' },
  ],
}

export const SECRET_BURST_LINE: TerminalLine = {
  tone: 'burst',
  text: '✦  *  ·  o  +  ★  access granted  ★  +  o  ·  *  ✦',
}

export const PROMPT_LABEL = 'guest@frostandyou:~$'
export const SECRET_PROMPT_LABEL = 'passphrase >'

export const BOOT_LINES: TerminalLine[] = [
  { tone: 'system', text: '> connecting to frostandyou...' },
  { tone: 'system', text: '> winter_mode: active' },
  { tone: 'muted', text: '> tap a command below or type "help"' },
]

export const QUICK_COMMANDS: CommandName[] = [
  'help',
  'letter',
  'memories',
  'wish',
  'secret',
  'clear',
]

export const COMMANDS: Record<Exclude<CommandName, 'clear'>, CommandEntry> = {
  help: {
    name: 'help',
    summary: 'list available commands',
    lines: [
      { tone: 'system', text: 'available commands:' },
      { tone: 'text', tag: 'help', text: 'list available commands' },
      { tone: 'text', tag: 'letter', text: 'read the main christmas letter' },
      { tone: 'text', tag: 'memories', text: 'short notes from this year' },
      { tone: 'text', tag: 'wish', text: 'a quiet wish for the year ahead' },
      { tone: 'text', tag: 'secret', text: 'open the locked note' },
      { tone: 'text', tag: 'clear', text: 'clear terminal output' },
    ],
  },
  letter: {
    name: 'letter',
    summary: 'read the main christmas letter',
    lines: [
      { tone: 'highlight', text: '— dec 25, somewhere quiet —' },
      { tone: 'blank', text: '' },
      { tone: 'text', text: 'hey you,' },
      { tone: 'text', text: 'selamat natal, ya. hopefully today feels gentle wherever you are.' },
      { tone: 'text', text: 'this year had its heavy days, tapi somehow things felt softer just knowing you were part of it.' },
      { tone: 'text', text: 'thank you for the small check-ins, the late laughs, and the quiet comfort you bring without even trying.' },
      { tone: 'text', text: 'semoga desember ini kasih kamu ruang buat istirahat, hangat yang cukup, dan hati yang tenang.' },
      { tone: 'blank', text: '' },
      { tone: 'highlight', text: 'merry christmas. glad it was you this year.' },
    ],
  },
  memories: {
    name: 'memories',
    summary: 'short notes from this year',
    lines: [
      { tone: 'system', text: 'git log --oneline -n 3' },
      { tone: 'text', tag: '[dec]', text: 'cold air outside, warm replies that fixed an entire tired evening.' },
      { tone: 'text', tag: '[mid]', text: 'obrolan random yang tiba-tiba jadi panjang, and neither of us noticed the clock.' },
      { tone: 'text', tag: '[always]', text: 'the quiet relief of being able to just be myself around you.' },
    ],
  },
  wish: {
    name: 'wish',
    summary: 'a quiet wish for the year ahead',
    lines: [
      { tone: 'highlight', text: 'for the holidays & the year ahead:' },
      { tone: 'text', text: 'may your mornings be unhurried and your nights actually restful.' },
      { tone: 'text', text: 'semoga semua yang kamu perjuangkan pelan-pelan nemu jalannya.' },
      { tone: 'text', text: 'less noise, kinder days, good coffee, and more reasons to smile without forcing it.' },
      { tone: 'text', text: 'tetap hangat, ya — whatever season comes next.' },
    ],
  },
  secret: {
    name: 'secret',
    summary: 'open the locked note',
    lines: [
      { tone: 'system', text: '> vault: encrypted note detected.' },
      { tone: 'muted', text: `> ${SECRET_CONFIG.hint}` },
      { tone: 'highlight', text: '> enter passphrase (or press enter to cancel):' },
    ],
  },
}

export const UNKNOWN_COMMAND_LINE = (raw: string): TerminalLine => ({
  tone: 'error',
  text: `command not found: ${raw}. type "help" to see options.`,
})

export const SECRET_CANCELLED_LINE: TerminalLine = {
  tone: 'muted',
  text: '> vault closed. come back whenever you remember.',
}

export const SECRET_MISMATCH_LINES: TerminalLine[] = [
  { tone: 'error', text: '> not quite that one — the snow keeps its secret a little longer.' },
  { tone: 'muted', text: `> ${SECRET_CONFIG.hint} (try "secret" again anytime.)` },
]
