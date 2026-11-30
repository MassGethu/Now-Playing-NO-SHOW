/**
 * Static checks for every play script (run by `npm run verify`):
 *  - schema shape: 3 acts, 3–4 choices each, exactly one advancing choice per act
 *  - every outcome has a caption; every gag outcome has a Bad Review
 *  - every animation key exists; every animation target exists in the set or cast
 *  - {url} is referenced in the script's lines
 *  - only palette colours (from tokens.css) appear in set markup
 *  - all three endings are reachable (exhaustive search over choices + mood)
 * Run: node scripts/validate-plays.ts
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { clampMood, endingFor } from '../src/engine/mood.ts';
import type { EndingId, PlayScript } from '../src/engine/types.ts';

const root = join(import.meta.dirname, '..');
const playsDir = join(root, 'src/plays');
const tokens = readFileSync(join(root, 'src/shared/tokens.css'), 'utf8');
const palette = new Set([...tokens.matchAll(/#[0-9a-f]{6}\b/gi)].map((m) => m[0].toLowerCase()));

let failures = 0;
const fail = (play: string, msg: string) => {
  failures++;
  console.error(`  ✗ [${play}] ${msg}`);
};

function reachableEndings(s: PlayScript): Set<EndingId> {
  const found = new Set<EndingId>();
  const seen = new Set<string>();
  // State: act index, mood, click counts of gags in the current act (capped at outcome count).
  const walk = (act: number, mood: number, counts: number[]) => {
    const key = `${act}|${mood}|${counts.join(',')}`;
    if (seen.has(key)) return;
    seen.add(key);
    const a = s.acts[act];
    if (!a) return;
    a.choices.forEach((c, i) => {
      const n = counts[i] ?? 0;
      if (c.advances) {
        const next = clampMood(mood + c.outcomes[0].mood);
        if (act === s.acts.length - 1) found.add(endingFor(next));
        else walk(act + 1, next, (s.acts[act + 1]?.choices ?? []).map(() => 0));
      } else {
        const o = c.outcomes[Math.min(n, c.outcomes.length - 1)];
        if (!o) return;
        const nextCounts = [...counts];
        nextCounts[i] = Math.min(n + 1, c.outcomes.length + 1);
        walk(act, clampMood(mood + o.mood), nextCounts);
      }
    });
  };
  walk(0, clampMood(s.moodStart), (s.acts[0]?.choices ?? []).map(() => 0));
  return found;
}

function check(name: string, s: PlayScript): void {
  if (s.genre !== name) fail(name, `genre "${s.genre}" must match folder name`);
  if (s.acts.length !== 3) fail(name, 'must have exactly 3 acts');
  const parts = new Set([...s.set.markup.matchAll(/data-part="([^"]+)"/g)].map((m) => m[1]));
  const slots = new Set([...s.set.markup.matchAll(/data-slot="([^"]+)"/g)].map((m) => m[1]));
  for (const id of Object.keys(s.cast)) if (!slots.has(id)) fail(name, `cast "${id}" has no <g data-slot="${id}"> in the set`);
  for (const hex of s.set.markup.match(/#[0-9a-f]{6}\b/gi) ?? []) {
    if (!palette.has(hex.toLowerCase())) fail(name, `colour ${hex} is not a token in src/shared/tokens.css`);
  }
  if (/<script|on\w+=|javascript:/i.test(s.set.markup)) fail(name, 'set markup must not contain scripts or event handlers');

  const usedAnims = new Set<string>();
  const ids = new Set<string>();
  s.acts.forEach((act, ai) => {
    if (act.choices.length < 3 || act.choices.length > 4) fail(name, `act ${ai + 1} needs 3–4 choices (has ${act.choices.length})`);
    const adv = act.choices.filter((c) => c.advances).length;
    if (adv !== 1) fail(name, `act ${ai + 1} needs exactly one advancing choice (has ${adv})`);
    if (act.animation) usedAnims.add(act.animation);
    for (const c of act.choices) {
      if (ids.has(c.id)) fail(name, `duplicate choice id "${c.id}"`);
      ids.add(c.id);
      for (const o of c.outcomes) {
        if (!o.caption.trim()) fail(name, `choice "${c.id}" has an outcome without a caption`);
        if (!c.advances && !o.review) fail(name, `gag choice "${c.id}" has an outcome without a Bad Review`);
        if (!o.animation) fail(name, `choice "${c.id}" has an outcome without a visual payoff (animation)`);
        if (o.animation) usedAnims.add(o.animation);
      }
    }
  });
  for (const e of Object.values(s.endings)) if (e.animation) usedAnims.add(e.animation);
  for (const key of usedAnims) {
    const anim = s.animations[key];
    if (!anim) { fail(name, `animation "${key}" is used but not defined`); continue; }
    for (const step of anim.steps) {
      const t = step.target;
      if (t.startsWith('ghost:') ? !s.cast[t.slice(6)] : !parts.has(t)) fail(name, `animation "${key}" targets missing "${t}"`);
    }
    for (const cue of anim.expressions ?? []) if (!s.cast[cue.ghost]) fail(name, `animation "${key}" cues unknown ghost "${cue.ghost}"`);
  }
  for (const key of Object.keys(s.animations)) if (!usedAnims.has(key)) fail(name, `animation "${key}" is defined but never used`);

  const urlRefs = JSON.stringify(s.acts).split('{url}').length - 1 + JSON.stringify(s.endings).split('{url}').length - 1;
  if (urlRefs < 3) fail(name, `lines should reference {url} at least 3 times (found ${urlRefs})`);

  const endings = reachableEndings(s);
  for (const e of ['ovation', 'riot', 'empty'] as const) if (!endings.has(e)) fail(name, `ending "${e}" is not reachable`);
}

const genres = readdirSync(playsDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
for (const g of genres) {
  const file = join(playsDir, g, 'index.ts');
  if (!existsSync(file)) {
    console.log(`  · ${g}: no index.ts yet (door shows “Rehearsal in progress”)`);
    continue;
  }
  const mod = (await import(pathToFileURL(file).href)) as { default: PlayScript };
  const before = failures;
  check(g, mod.default);
  if (failures === before) console.log(`  ✓ ${g}: schema OK, all 3 endings reachable`);
}
if (failures) {
  console.error(`\n${failures} play-script problem(s).`);
  process.exit(1);
}
