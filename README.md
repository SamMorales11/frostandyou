# frostandyou

A minimalist, retro winter ASCII terminal Christmas card built with Vue 3, Vite, TypeScript, and Tailwind CSS.

## Commands

```bash
npm install      # install dependencies
npm run dev      # start local dev server
npm run build    # typecheck and build for production (dist/)
npm run preview  # preview the production build locally
```

## Customizing Messages

All terminal copy lives in [`src/data/messages.ts`](src/data/messages.ts):

- `BOOT_LINES`: the welcome sequence printed when the page opens.
- `COMMANDS`: content for `help`, `letter`, `memories`, `wish`, and `secret`.
  - Each line has a `tone` (`text`, `system`, `highlight`, `error`, `muted`, `blank`, `burst`) and an optional `tag` (e.g. `[dec]`).
- `QUICK_COMMANDS`: order of the tappable chips below the prompt.

## Changing the Secret Passphrase

Update `SECRET_CONFIG` in [`src/data/messages.ts`](src/data/messages.ts):

```ts
export const SECRET_CONFIG: SecretConfig = {
  passphrase: '1225', // your special date or keyword (matched case-insensitively)
  hint: 'hint: four digits for the day the tree lights up.',
  unlockedMessage: [
    // lines shown after unlocking
  ],
}
```

Visitors can unlock it either by typing `secret` and entering the passphrase when prompted, or by typing `secret <passphrase>` directly.

> Because this is a static client-side site, the passphrase is visible in the built bundle — treat it as a playful keepsake gate, not real security.
