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

export interface QuickCommandItem {
  cmd: CommandName
  label: string
}

export const PROMPT_LABEL = 'for-you@xmas:~$'
export const SECRET_PROMPT_LABEL = 'passphrase >'

export const BOOT_LINES: TerminalLine[] = [
  { tone: 'system', text: '> merry christmas, sayang!' },
  { tone: 'system', text: '> i wrote a few notes for you here.' },
  { tone: 'muted', text: '> tinggal klik tombol di bawah buat mulai ↓' },
]

export const QUICK_COMMANDS: QuickCommandItem[] = [
  { cmd: 'help', label: 'panduan' },
  { cmd: 'letter', label: 'surat' },
  { cmd: 'memories', label: 'kenangan' },
  { cmd: 'wish', label: 'harapan' },
  { cmd: 'secret', label: 'rahasia' },
  { cmd: 'clear', label: 'ulang' },
]

export const COMMAND_ALIASES: Record<string, CommandName> = {
  help: 'help',
  panduan: 'help',
  letter: 'letter',
  surat: 'letter',
  memories: 'memories',
  kenangan: 'memories',
  wish: 'wish',
  harapan: 'wish',
  secret: 'secret',
  rahasia: 'secret',
  clear: 'clear',
  ulang: 'clear',
}

export const COMMANDS: Record<Exclude<CommandName, 'clear'>, CommandEntry> = {
  help: {
    name: 'help',
    summary: 'list available commands',
    lines: [
      { tone: 'system', text: 'menu yang bisa kamu buka:' },
      { tone: 'text', tag: 'panduan', text: 'lihat daftar menu yang ada (panduan)' },
      { tone: 'text', tag: 'surat', text: 'baca surat natal utama buat kamu (surat)' },
      { tone: 'text', tag: 'kenangan', text: 'catatan kecil dari tahun ini (kenangan)' },
      { tone: 'text', tag: 'harapan', text: 'harapan buat kamu di tahun depan (harapan)' },
      { tone: 'text', tag: 'rahasia', text: 'buka pesan rahasia yang dikunci (rahasia)' },
      { tone: 'text', tag: 'ulang', text: 'bersihin layar dari awal lagi (ulang)' },
    ],
  },
  letter: {
    name: 'letter',
    summary: 'read the main christmas letter',
    lines: [
      { tone: 'highlight', text: '- dec 25, just for you, octa -' },
      { tone: 'blank', text: '' },
      { tone: 'text', text: 'hai cantikku, merry christmas yaa!' },
      {
        tone: 'text',
        text: 'jujur, punya kamu di tahun ini tuh salah satu hadiah paling spesial di natalku kali ini. like, genuinely the best gift i could ask for.',
      },
      {
        tone: 'text',
        text: 'makasih banyak ya sayangku udah selalu ada—from all the random chats, late-night laughs, sampai cara kamu bikin hari-hari beratku kerasa jauh lebih ringan tanpa kamu sadari.',
      },
      {
        tone: 'text',
        text: 'semoga desember ini dan tahun-tahun ke depan ngasih kamu banyak tenang, hangat, dan semua hal baik yang kamu pantas dapetin.',
      },
      { tone: 'blank', text: '' },
      { tone: 'highlight', text: "merry christmas, cintaku. so grateful it's you, octa." },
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
  text: `command not found: ${raw}. type "panduan" or "help" to see options.`,
})

export const SECRET_CANCELLED_LINE: TerminalLine = {
  tone: 'muted',
  text: '> vault closed. come back whenever you remember.',
}

export const SECRET_MISMATCH_LINES: TerminalLine[] = [
  { tone: 'error', text: '> not quite that one — the snow keeps its secret a little longer.' },
  { tone: 'muted', text: `> ${SECRET_CONFIG.hint} (try "rahasia" / "secret" again anytime.)` },
]
