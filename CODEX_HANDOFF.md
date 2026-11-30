# CODEX_HANDOFF.md: building the remaining plays

> Read [`404hackathon_master_context.md`](./404hackathon_master_context.md) in full first. This file covers how to build a play; the context file decides what is in it.

## 1. Project summary

**Now Playing: No Show** is a haX.baby 404 Hackathon entry (World: Haunted). Every missing URL returns a real HTTP 404 and opens the hallway of the **Ghost Light Theatre**: a plain-language error panel with a Home button and a fuzzy-matched real page, then four doors. Each door's marquee shows a lost URL, and one shows the **visitor's own URL**. Behind each door is a play in a different genre. The visitor is the **stage manager**: they pick props, cues and directions, the ghost cast performs them badly, and the ghost audience's mood decides one of three endings. Every failed gag unlocks a **Bad Review** from the Critic.

- Live: https://now-playing-no-show.netlify.app (try `/ghost`, `/deep/lost/page`)
- Repo: https://github.com/MassGethu/Now-Playing-NO-SHOW (branch `main`)
- Done in Phase 0: routing + true 404, shared tokens + ghost component, engine, hallway, the ghost-light secret scene, **The Musical** (reference play), and the `npm run verify` gate.
- Still to build: **The Courtroom Drama**, **The Heist**, **The Cooking Show**. Until each lands, its door shows "Rehearsal in progress", which is a deliberate gag and not a broken door.

Submissions close **30 Nov 2026, 17:17 IST, sharp**. A polished play beats a thin one. If time runs short, ship fewer plays; an unfinished door is fine.

## 2. Rules for workers (non-negotiable)

1. **You own only `src/plays/<your-genre>/`.** Create files only there.
2. **Never edit** `src/engine/`, `src/shared/`, `src/hallway/`, `package.json`, `package-lock.json`, configs, tests or scripts. Don't add dependencies.
3. If you need an engine or shared change (a new ghost accessory, a new sound, a new token colour), **write it in [`REQUESTS.md`](./REQUESTS.md)** and work around it in your folder meanwhile.
4. Your play must be **pure data** that only imports from `src/engine/index.ts` (`definePlay` and types). No DOM access, no `innerHTML`, no storage, no audio calls, no timers, no CSS files.
5. **Colours:** only hex values that already exist in `src/shared/tokens.css` may appear in your set markup. The validator fails anything else.
6. **No existing IP**, no jumpscares, no gore, nothing explicit or hateful. Every gag must be explainable as *the production going wrong* (context §2.1, §3).
7. **Log AI/asset use in [`CREDITS.md`](./CREDITS.md) as you go**: one row per tool or asset, with date, tool, who/where and what it did. "None" is a valid answer for assets. This is a hackathon containment gate, so an entry missing from the log can get the whole submission disqualified.
8. `npm run verify` must be green before you ask for a merge. Always run it with **your own port** (`E2E_PORT`, see §5) so parallel worktrees don't collide.
9. **Never commit `qa-screenshots/`.** Verify regenerates them locally; leave them unstaged (`git restore qa-screenshots` if they show as modified). Only the integrator regenerates and commits them, after merging.
10. **Nobody but Claude Code deploys.** The Codex orchestrator merges and runs verify but never runs `netlify deploy`. The final deploy is done by Claude Code.
11. **Merge cutoff: 16:15 IST.** Anything not merged and green on `main` by then stays "Rehearsal in progress". Submissions close at 17:17 IST.

## 3. The frozen engine API

A play is **one default export** from `src/plays/<genre>/index.ts`:

```ts
import { definePlay } from '../../engine/index.ts';
export default definePlay({ /* PlayScript */ });
```

The hallway discovers it automatically (`import.meta.glob('../plays/*/index.ts')`) and lazy-loads it when its door is opened. No registry to edit. You may split data into sibling files in your folder, as the Musical does with `set.ts`.

The engine does all of this for you:
- renders your set SVG and drops a shared ghost into every `data-slot`
- shows acts, choice cards, dialogue, and stage-direction captions (visible bar plus `aria-live`)
- runs your named animations with the Web Animations API; with reduced motion it jumps to the final frame; Skip appears when an animation is over 2s
- applies escalating outcomes (1st click → `outcomes[0]`, 2nd → `outcomes[1]`, …, the last one repeats)
- updates mood, runs the audience reaction, records Bad Reviews, and picks the ending: mood ≥ 65 gives **ovation**, mood < 30 gives **riot**, anything between gives **empty**
- shows the usher's real-route suggestion at the curtain call; replaces `{url}` with the lost URL as plain text

### 3.1 Schema (`src/engine/types.ts`, frozen)

```ts
type Genre = 'musical' | 'courtroom' | 'heist' | 'cooking';
type EndingId = 'ovation' | 'riot' | 'empty';
type ChoiceKind = 'prop' | 'cue' | 'direction';
type AudienceReaction = 'applause' | 'laugh' | 'gasp' | 'boo' | 'tomatoes' | 'walkout' | 'silence';
type Expression = 'neutral' | 'smug' | 'panicked' | 'offended' | 'fake-dead' | 'asleep';
type SoundKey = 'applause' | 'boo' | 'laugh' | 'gasp' | 'sting' | 'thud' | 'chord' | 'buzz' | 'bell' | 'click';

interface PlayScript {
  genre: Genre;                 // must equal your folder name
  genreLabel: string;           // "A Courtroom Drama"
  defaultUrl: string;           // lost URL when this isn't the visitor's door
  premise: string;
  doorHint: string;
  set: { viewBox: string; markup: string; description: string };   // description = screen-reader text
  cast: Record<string, CastMember>;   // id → ghost; placed at <g data-slot="id">
  moodStart: number;            // 0–100, use 50
  acts: [Act, Act, Act];
  endings: Record<EndingId, Ending>;
  animations: Record<string, StageAnimation>;
}
interface CastMember { name: string; expression: Expression;
  accessory?: 'none'|'bowtie'|'cap'|'top-hat'|'monocle'|'chef-hat'|'wig'|'mask'; tone?: 'bone'|'phosphor'|'dim' }
interface Act { id: string; title: string; setting: string; lines: Line[]; animation?: string; choices: Choice[] }
interface Choice { id: string; label: string; kind: ChoiceKind; advances?: boolean; outcomes: [Outcome, ...Outcome[]] }
interface Outcome { caption: string; lines?: Line[]; mood: number; animation?: string; audience?: AudienceReaction; review?: string }
interface Ending { title: string; caption: string; lines: Line[]; animation?: string; audience: AudienceReaction }
interface Line { speaker: string; text: string }        // speaker = cast id (or 'critic' / 'usher')
interface StageAnimation { steps: AnimationStep[]; expressions?: ExpressionCue[]; sound?: SoundKey }
interface AnimationStep { target: string; keyframes: Keyframe[]; duration: number; delay?: number; easing?: string; iterations?: number }
  // target = a data-part name in your set, or "ghost:<castId>"
interface ExpressionCue { ghost: string; expression: Expression; at: number }   // ms offset
```

### 3.2 What the validator enforces (`node scripts/validate-plays.ts`)

- exactly 3 acts, 3–4 choices each, **exactly one** `advances: true` per act
- every outcome has a `caption` and an `animation` (every interaction needs a visual payoff)
- every gag (non-advancing) outcome has a `review`
- every animation key used is defined, every defined one is used, and every target exists in the set or cast
- every cast id has a `data-slot` in the set
- only token hex colours in markup; no `<script>`, `on*=`, or `javascript:`
- `{url}` appears at least 3 times across acts and endings
- **all three endings are reachable**, checked by exhaustive search over choices and mood

### 3.3 Set markup conventions (learn from `src/plays/musical/set.ts`)

- `viewBox="0 0 640 360"` (16:9). Stage floor at about y = 250. Draw it as a theatre stage: curtains, floor, wings.
- **Animated parts must not carry their own `transform` attribute.** Wrap them: `<g transform="translate(x y)"><g data-part="name" style="transform-box:fill-box;transform-origin:center">…</g></g>`. The animation owns the inner transform.
- Hidden props start with `style="opacity:0"` and are revealed by keyframes. The engine uses `fill: 'both'`, so each animation's last frame persists. That is how a prop stays broken, which the context file asks for.
- Ghost slots: `<g transform="translate(x y) scale(s)"><g data-slot="castId"></g></g>`. A ghost is 100×120 units with its origin at the top-left. `ghost:<id>` animations transform the ghost's body, with the origin at the bottom centre (squash and stretch).
- Keep off-stage props off-stage (y < 0 or y > 360) until they are needed. Use ids in `<defs>` prefixed with your genre (`crt-`, `hst-`, `ck-`).
- Lead ghosts only: sheet-shaped, no limbs. Skeletons, props and furniture are drawn in your markup.

### 3.4 Worked example: The Musical (`src/plays/musical/`)

Use it as the pattern: one act from it, cut down.

```ts
{
  id: 'big-number', title: 'The Big Number',
  setting: 'A painted moon is lowered over the stage. The big number is called “{url} (I Can’t Find You)”.',
  lines: [{ speaker: 'lead', text: 'This one goes out to {url}. Wherever you are. Which is nowhere.' }],
  animation: 'act2-open',
  choices: [
    { id: 'moon', label: 'Lower the moon a little further', kind: 'prop', outcomes: [
        { caption: 'The moon, which is a balloon, slips its string and escapes stage left. A skeleton stagehand chases it with a broom.',
          mood: 7, animation: 'moon-escapes', audience: 'laugh',
          review: 'One star. The moon was a balloon. I have never felt so betrayed.' },
        { caption: 'The stagehand returns with a replacement moon. It is a dinner plate. …',   // 2nd click escalates
          lines: [{ speaker: 'lead', text: 'Fly me to the… plate.' }],
          mood: 4, animation: 'moon-plate', audience: 'laugh',
          review: 'The plate gave the most grounded performance of the night.' } ] },
    // … two more gags …
    { id: 'confetti', label: 'Drop the confetti', kind: 'prop', advances: true, outcomes: [
        { caption: 'The rope marked CONFETTI drops a sandbag instead. …', mood: 4, animation: 'sandbag', audience: 'gasp' } ] },
  ],
}
```

and one animation:

```ts
'moon-escapes': {
  steps: [
    { target: 'moon', keyframes: [{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 0, transform: 'translate(-560px,-120px) rotate(-20deg)' }], duration: 2200, easing: 'ease-in' },
    { target: 'stagehand', keyframes: [{ transform: 'translateX(0)' }, { transform: 'translateX(780px)' }], duration: 2000, delay: 600, easing: 'linear' },
  ],
  expressions: [{ ghost: 'lead', expression: 'panicked', at: 400 }],
  sound: 'gasp',
},
```

**Mood budget that worked:** start at 50. Gags range from −12 to +12 and advancing choices from 0 to +6. Pure advance-only play lands at about 60 (empty house). Include at least three gags worth +7 or more (for ovation) and three worth −8 or less (for riot). The validator tells you if an ending is unreachable.

**Interaction shape** (context §2.6): ordinary setup → brief anticipation → unexpected theatrical failure → visual punchline → consequence (mood, a prop left broken, a face that stays offended). No reused animation with a different object swapped in.

## 4. Task cards

Each card is a brief. Write your own lines and gags in the house voice: deadpan, theatrical, short sentences. The premise, act structure and endings are fixed. The example lines are suggestions.

### Definition of Done (all plays, context §10)
- [ ] All acts playable by mouse, touch and keyboard only
- [ ] Every outcome has a stage-direction caption (announced via `aria-live` by the engine)
- [ ] Reduced-motion version reads well: each caption alone explains the final frame
- [ ] Works at 360px and on a laptop (look at your local `qa-screenshots/play-<genre>-*.png`, but don't commit them)
- [ ] Zero console errors; no broken requests (Playwright enforces this)
- [ ] Home button visible throughout (the engine guarantees it, so don't fight it)
- [ ] All 3 endings reachable (validator); Bad Reviews on every gag
- [ ] Lines reference `{url}` at least 3 times, and one ending names it
- [ ] No audio calls of your own (sound comes only from `sound:` keys)
- [ ] Bundle: your play chunk ≤ 40 KB raw (the Musical is about 35 KB). No images, fonts or audio files.
- [ ] `CREDITS.md` updated; `npm run verify` green

---

### Card A: The Courtroom Drama (`src/plays/courtroom/`, branch `play/courtroom`)

**Premise:** The missing page is on trial for disappearing. The visitor manages the courtroom. The page itself is absent, so the defendant's chair is empty, which everyone treats as contempt of court.
**Set:** a judge's bench (high, centre-back), a gavel, the empty defendant's chair with a little spotlight, a skeleton jury box (6 skeletons, one asleep), a witness stand, and a court stenographer ghost.
**Cast:** `judge` (the Lead Ghost in a `wig`, vain, smug; insists on being called "Your Spookiness"), `prosecutor` (`bowtie`, offended by everything), `stenographer` (`dim`, types everything literally), `witness` (`cap`; the usher, very reluctant).
**Door URL:** `/terms-and-conditions-v2-FINAL` · **door hint:** "A gavel, banging off-beat."

| Act | Title | Setting (caption) | Choices: gags + **advance** |
|---|---|---|---|
| 1 | All Rise (Most of Them) | Court is in session. The case: *The Internet v. {url}*. The defendant has not shown up, which is the whole problem. | **prop** Hand the judge the gavel: he bangs it, the bench collapses; 2nd click, he bangs more gently, and a jury skeleton's jaw falls off · **direction** "Call the defendant!": everyone turns to the empty chair, which slowly spins · **cue** Cue dramatic music: the stenographer types "DUN DUN DUNNN" and reads it aloud · **advance (cue)** Swear in the jury: six skeletons raise six hands, one of them someone else's |
| 2 | Exhibit A (There Is No Exhibit A) | The prosecution presents its evidence against {url}: an empty frame. | **prop** Reveal Exhibit A: the cloth is lifted, the frame is empty, and the jury gasps anyway · **direction** "Cross-examine the witness!": the usher-witness answers every question with directions to the real page · **cue** Cue the surprise witness: a ghost bursts through the doors, realises it's the wrong trial and leaves · **advance (prop)** Hand the judge the case file: it's a 404 error printed in very small type, which he reads with a monocle |
| 3 | The Verdict | The jury deliberates on {url}. One skeleton deliberates with his eyes closed. | **direction** "Order in the court!": the judge bangs the gavel so hard he sinks through the bench · **cue** Cue the closing argument: the prosecutor argues so passionately that his sheet comes off; there is no one underneath · **prop** Pass the verdict note: it gets passed along the jury and comes back as a paper aeroplane · **advance (cue)** Read the verdict |

**Endings:** *Ovation*: "Not guilty, by reason of never having existed." Jurors throw their hats (and one skull). *Riot*: the jury storms the bench, the judge goes on strike ("UNDERPAID. OVERHAUNTED."), and papers fly. *Empty House*: the court adjourns itself, everyone drifts out, and the stenographer types "and then everyone left" to an empty room.
**URL lines:** "The defendant, {url}, is charged with failure to appear. Ever." / "Does {url} have anything to say for itself? … Let the record show: nothing."
**Bad Review examples:** "The gavel had better comic timing than the judge." · "Exhibit A was an empty frame. So was the plot." · "Justice is blind. The jury was asleep. Close enough."

---

### Card B: The Heist (`src/plays/heist/`, branch `play/heist`)

**Premise:** The cast attempts to steal the missing page from a vault. The vault is empty, because the page doesn't exist, and nobody has told the crew.
**Set:** a big round safe door (a dial with a `data-part` that spins), a laser grid made of red string, a getaway shopping cart, a ventilation duct, a security camera on a pole that is visibly a desk lamp, and a guard skeleton asleep in a chair.
**Cast:** `mastermind` (Lead Ghost, `mask`, smug, explains the plan far too long), `safecracker` (`monocle`, panicked), `lookout` (`cap`, asleep at the worst moments), `driver` (`dim`, only ever seen in the cart).
**Door URL:** `/vault/old-password` · **door hint:** "A safe dial, clicking nervously."

| Act | Title | Setting | Choices |
|---|---|---|---|
| 1 | The Plan | The crew gathers round a blueprint of the vault holding {url}. The blueprint is a napkin. | **prop** Hand over the blueprint: they hold it upside down and plan to rob the ceiling · **direction** "Synchronise watches!": nobody owns a watch, so they synchronise with a cuckoo clock that won't stop · **cue** Cue the dramatic lighting: the lighting rig turns on the house lights and the audience waves · **advance (direction)** "Go go go!" |
| 2 | The Lasers | A grid of lasers guards the vault. They are clearly red string. Everyone acts as if they aren't. | **direction** "Limbo under it!": ghosts have no spine to limbo with, so they drift straight through and set off a bicycle bell · **prop** Hand over the mirror: it reflects the laser into the lookout, who wakes up and screams "I'M AWAKE" · **cue** Cue the guard's patrol: the guard skeleton sleepwalks across and tidies the strings into a neat bow · **advance (prop)** Pass the stethoscope to the safecracker |
| 3 | The Vault | The safe swings open. Inside, where {url} should be: nothing. Just a small note reading "404". | **direction** "Grab the loot!": they grab the nothing very carefully and carry it out like glass · **cue** Cue the alarm: the alarm is a stagehand with a kazoo going "weeoo"; 2nd click, he's out of breath · **prop** Hand over the getaway bag: the cart's wheel falls off and it spins in circles · **advance (cue)** Cue the getaway |

**Endings:** *Ovation*: the crew escapes with the empty bag, holds it aloft, and the audience cheers for nothing, quite literally. *Riot*: the security camera (a desk lamp) turns on, tomatoes fly, and the mastermind is "arrested" by the usher. *Empty House*: the crew argue about splitting the nothing four ways until the audience leaves; the lookout is asleep in the safe.
**URL lines:** "Inside that vault: {url}. The most valuable page that never existed." / "We're in. Grab {url}! … Which one is it? … Is it the air?"
**Bad Review examples:** "The lasers were string. So was the tension." · "A heist where the only thing stolen was my evening." · "The getaway vehicle had one wheel and no ambition."

---

### Card C: The Cooking Show (`src/plays/cooking/`, branch `play/cooking`)

**Premise:** The ghost chef bakes the missing page from scratch, live, on a cooking show. The ingredients are HTML tags.
**Set:** a stage kitchen counter, an oven with a glass door (a `data-part` that glows), a big kitchen timer, ingredient jars labelled `<div>`, `<p>`, `<a href>` and `</>`, a mixing bowl, a smoke-alarm prop on the ceiling, and a "tasting panel" table.
**Cast:** `chef` (Lead Ghost, `chef-hat`, vain, calls every dish "my masterpiece"), `souschef` (`bowtie`, panicked), `taster` (`monocle`, the Critic's cousin, offended), `assistant` (`dim`, holds things the wrong way round).
**Door URL:** `/recipes/grandmas-cookies` · **door hint:** "Something sizzling. Something burning."

| Act | Title | Setting | Choices |
|---|---|---|---|
| 1 | Mise en Place | Welcome to *Haunted Kitchen*. Today's recipe: {url}, from scratch. The recipe card is blank. | **prop** Hand the chef a `<div>`: he nests it inside another div, then another, until the bowl overflows with divs · **direction** "Preheat the oven!": the oven preheats to 404 degrees and the timer reads ERROR · **cue** Cue the studio audience: the applause sign lights up but it says "APPLESAUCE", and they throw applesauce · **advance (prop)** Hand over the mixing bowl |
| 2 | Mixing | Add ingredients until it looks like {url}. Nobody knows what {url} looks like. | **prop** Add a pinch of `<a href>`: the batter links to itself and loops · **direction** "Fold gently!": the sous-chef folds the chef in half · **cue** Cue the stand mixer: it spins up and the chef's hat lifts off like a helicopter; 2nd click, the hat lands on the taster · **advance (direction)** "Into the oven!" |
| 3 | The Bake | The timer ticks. The oven glows. Something inside is becoming {url}. Possibly. | **cue** Open the oven early: a puff of smoke spells "404" · **prop** Hand over the oven gloves: the assistant puts them on its head like ears · **direction** "Garnish it!": a single `</>` balanced on top, and it's beautiful, then it falls off · **advance (cue)** Ding! Serve it |

**Endings:** *Ovation*: the dish is a perfectly baked blank page, the taster declares it "minimalist" with a single tear, and confetti falls in the shape of angle brackets. *Riot*: the smoke alarm goes off, the tasters throw the dish back, and the chef goes on strike ("UNDERPAID. OVERHAUNTED. UNDERBAKED."). *Empty House*: the audience leaves for a snack; the chef serves {url} to the empty seats and eats a slice himself.
**URL lines:** "Today, we bake {url}. No recipe. No page. No problem." / "And voilà: {url}, golden brown and completely missing."
**Bad Review examples:** "Seven layers of nested divs and not one of them had flavour." · "Baked at 404 degrees. Served at room temperature. Missing entirely." · "The garnish was the best part, and it left."

## 5. Git workflow: one worktree and branch per worker

From the main checkout (integrator runs these once per worker):

```bash
git fetch origin && git switch main && git pull
git worktree add ../nps-courtroom -b play/courtroom
git worktree add ../nps-heist     -b play/heist
git worktree add ../nps-cooking   -b play/cooking
```

Each worker gets a fixed Playwright port so parallel runs never collide:

| Worker | Branch | Worktree | `E2E_PORT` |
|---|---|---|---|
| Courtroom | `play/courtroom` | `../nps-courtroom` | **4405** |
| Heist | `play/heist` | `../nps-heist` | **4406** |
| Cooking | `play/cooking` | `../nps-cooking` | **4407** |
| Integrator (`main`) | `main` | main checkout | 4404 (default) |

Each worker, inside their worktree (Courtroom example; use your own genre and port):

```bash
npm ci
npm run dev -- --port 5175                      # open http://localhost:5175/some/lost/page and click your door
E2E_PORT=4405 SKIP_REMOTE=1 npm run verify      # full gate, minus the deployed-site check
git add src/plays/courtroom CREDITS.md REQUESTS.md   # never qa-screenshots/
git commit -m "Add courtroom play: …"
git push -u origin play/courtroom
```

Heist: `E2E_PORT=4406 SKIP_REMOTE=1 npm run verify`. Cooking: `E2E_PORT=4407 SKIP_REMOTE=1 npm run verify`.

Commit early and often; the commit history must show the work happening during the sprint. Before asking for a merge, run `git diff --stat main...HEAD`. It should list only `src/plays/<genre>/**`, `CREDITS.md` and `REQUESTS.md`. If `qa-screenshots/` appears, remove it from the branch before asking for a merge.

## 6. Merge order (Codex orchestrator = integrator)

The Codex orchestrator merges and verifies. **It never deploys.** The final production deploy is done by Claude Code.

**Merge cutoff: 16:15 IST.** After that, no more play merges. Claude Code then does the final verify and deploy before submissions close at 17:17 IST.

Merge **one at a time**, in this order: **courtroom → heist → cooking**. Whichever is actually finished first may jump the queue. Never merge an unfinished play: its door is better left as "Rehearsal in progress". After **each** merge:

```bash
git switch main && git merge --no-ff play/<genre>
npm ci && SKIP_REMOTE=1 npm run verify        # local gate on main; if red, revert the merge (git revert -m 1 HEAD)
git add qa-screenshots && git commit -m "Regenerate QA screenshots after merging <genre>"
git push origin main
```

Skip `SKIP_REMOTE=1` only if you want to recheck the live site as it is now. The live site won't show merged plays until Claude Code deploys.

`CREDITS.md` conflicts are expected. Resolve them by keeping every row from both sides. Only the integrator commits `qa-screenshots/`, and only in the step above.

**Final deploy (Claude Code only, after the cutoff):**

```bash
git switch main && git pull && npm ci
npm run build && npx netlify-cli deploy --prod --dir dist --no-build
npm run verify                                  # now including the deployed-site 404 checks
```

## 7. AI / asset disclosure (CREDITS.md)

Every agent or human who uses an AI tool or a third-party asset adds a row to `CREDITS.md` **in the same commit as the work**:

```
| 2026-11-30 | Codex (OpenAI) | worker: play/heist | Drafted the Heist script and set SVG from the task card; human-reviewed. |
```

Assets: name, source URL, licence, where it's used. If you used none, don't add an asset row (the table already says None). Never delete earlier rows.
