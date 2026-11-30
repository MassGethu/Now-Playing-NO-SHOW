/**
 * WCAG contrast check for every text/background pair the UI uses.
 * Reads hex values from src/shared/tokens.css. Add new pairs here when you add
 * a new text colour or surface. Exits 1 on any failure.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(join(import.meta.dirname, '..', 'src/shared/tokens.css'), 'utf8');
const tokens = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));

// [text, background, minimum ratio, where]
const PAIRS = [
  ['bone', 'ink-black', 4.5, 'body text'],
  ['bone', 'ink-raised', 4.5, 'panel text'],
  ['bone', 'ink-deep', 4.5, 'lights-out text'],
  ['bone-dim', 'ink-black', 4.5, 'muted text'],
  ['bone-dim', 'ink-raised', 4.5, 'muted text on panels'],
  ['phosphor', 'ink-black', 4.5, 'links, focus, live states'],
  ['phosphor', 'ink-raised', 4.5, 'links on panels'],
  ['phosphor', 'ink-deep', 4.5, 'secret scene title'],
  ['curtain-red', 'ink-black', 4.5, 'accent text, 404 numeral'],
  ['curtain-red', 'ink-raised', 3, 'large accent text on panels'],
  ['bulb-warm', 'ink-raised', 4.5, 'speaker names'],
  ['bulb-warm', 'curtain-deep', 4.5, 'reviews heading on curtain'],
  ['bone', 'curtain-deep', 4.5, 'curtain call text'],
  ['ink-black', 'curtain-red', 4.5, 'accent buttons / badge'],
  ['ink-black', 'phosphor', 4.5, 'home button'],
  ['ink-black', 'bone', 4.5, 'usher bubble, playbill text'],
  ['bulb-warm', 'ink-black', 4.5, 'playbill band'],
  ['bone', 'paper-aged', 4.5, 'playbill + usher text'],
  ['bone-dim', 'paper-aged', 4.5, 'playbill small italic lines'],
  ['bulb-warm', 'paper-aged', 4.5, 'playbill + usher links'],
  ['curtain-red', 'paper-aged', 3, '404 numeral (large)'],
  ['phosphor', 'paper-aged', 4.5, 'requested path chip edge case'],
  ['bulb-warm', 'ink-deep', 4.5, 'house bar brand, curtain title'],
  ['bone', 'curtain-shadow', 4.5, 'ticket button hover'],
  ['bone', 'ink-black', 4.5, 'ticket button'],
  ['curtain-shadow', 'bone', 4.5, 'usher link'],
  ['phosphor', 'curtain-deep', 4.5, 'links on curtain call'],
];

const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

let bad = 0;
for (const [fg, bg, min, where] of PAIRS) {
  if (!tokens[fg] || !tokens[bg]) {
    console.error(`  ✗ unknown token in pair ${fg}/${bg}`);
    bad++;
    continue;
  }
  const r = ratio(tokens[fg], tokens[bg]);
  const ok = r >= min;
  if (!ok) bad++;
  console.log(`  ${ok ? '✓' : '✗'} ${fg} on ${bg}: ${r.toFixed(2)}:1 (needs ${min}) — ${where}`);
}
if (bad) process.exit(1);
