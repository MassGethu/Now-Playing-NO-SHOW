# 404hackathon_master_context.md

> **Read this file first.** It is the single source of truth for the project. Every agent (Claude Code, Codex) and every human contributor works from it. If something here conflicts with a later instruction, ask before deviating. If the official brief changes, update Section 1 first.

---

## 0. One-paragraph summary

**Project name: _Now Playing: No Show_** (styled as a marquee: NOW PLAYING: NO SHOW). The world's location is **the Ghost Light Theatre**; the ghost light itself is the hidden discovery.

**Now Playing: No Show** is our entry to the haX.baby 404 Hackathon (World: **Haunted**). Any missing URL on our site returns a true HTTP 404 and drops the visitor into the corridor of an old haunted theatre where every lost URL becomes a show. Four doors line the hallway; each marquee shows a different lost URL, and one of them shows **the visitor's own URL in lights**. Inside, the visitor plays **stage manager**: they hand props, cues and directions to a cast of incompetent ghost actors, who perform them badly, while a ghost audience reacts (applause, boos, tomatoes, walkouts). Audience mood decides the ending. Failures are collected as "Bad Reviews" for replay. A visible EXIT sign and Home button are always on screen, and a grumpy ghost usher suggests the real page the visitor probably meant.

**Tagline:** *The page didn't show. The ghosts did.* (Alternate: *Every lost page gets a show.*)

---

## 1. The official brief (facts — do not reinterpret)

Source: https://hax.baby/hack404/problem and https://unstop.com/hackathons/404-hackathon-hax-baby-1793392

### 1.1 Mandatory requirements
1. **True HTTP 404.** Missing top-level routes (`/ghost`) and nested routes (`/deep/lost/page`) must return document status **404**. Redirecting to `/404` with 200, or an SPA catch-all returning 200, is **not allowed**.
2. **Commit to one world.** We chose **Haunted**. Adopt its visual and writing style and invent an original location within it. Sample themes (Lunar, Clover Lane, Side B) and starter ideas (lunar forecast, lighthouse log, railway departure board) are inspiration only — **do not copy them**.
3. **One hidden discovery.** A memorable interaction. Start silent; if there is sound, provide a visible mute. Provide a reduced-motion path.
4. **Clear escape route.** Explain the error in plain language and provide a visible Home / Back / suggested-route link that works in a **fresh tab with no history**. Visitors who skip the interaction must still understand the error and how to leave.

### 1.2 Haunted world guidance (File 04-A)
- Official premise: a missing URL is the last frequency of a silent station. (We are inventing our own location within the Haunted world — a theatre — which is permitted.)
- **Palette:** blackout cabinet `#12090c`, station lettering `#f1e6d6`, recording ink `#ff5c61`, tuning phosphor `#9dff7a`.
- **Do:** restraint, slow drift, tactile controls, legible contrast.
- **Avoid:** cheap jumpscares, loud unmuted audio, black-on-black text.

### 1.3 Judging (100 points)
| Criterion | Pts | What judges look for |
|---|---|---|
| Weirdness & originality | 30 | Clear, original idea with its **own internal logic** |
| Helpfulness while lost | 20 | Visible way home, human-language explanation, true 404 status |
| Craft & code quality | 20 | Clean repo, working README, no console errors or broken assets, works on phone and laptop |
| Delight & interaction | 15 | Something to explore, timed motion/sound/copy, a screenshot-worthy moment |
| Accessibility & performance | 15 | Keyboard and screen-reader support, reduced motion, contrast, fast loading |

**Tie-breakers:** Weirdness & originality, then Helpfulness while lost.

### 1.4 Containment gates (fail any → entry cannot be ranked)
1. Missing routes render our custom 404.
2. Document status is HTTP 404 (Network panel or `curl`).
3. The build happens within the 24-hour sprint.
4. AI tools and third-party assets are honestly disclosed (or "None").

### 1.5 Optional side quests (no separate points; strengthen criteria)
Guestbook for future lost visitors · guess the intended URL and offer it · ambient sound with visible mute · offline support · hidden secret for curious visitors · help text in three languages.

### 1.6 Rules
- Teams of 1–3, each with a haX.baby account.
- Planning and tool setup may happen before kickoff; **submitted design and code must be created after kickoff**. Any web stack.
- **Conduct:** no malware, trackers, crypto miners, pop-up traps, or hateful, gory or explicit content. **Audio silent until the visitor clicks.**
- **Accessibility baseline:** test at **360px width**, keyboard-only navigation, readable contrast, `prefers-reduced-motion`.

### 1.7 Timeline (IST)
- 29 Nov 17:17 — sprint starts
- 30 Nov 05:17 — submissions open (any teammate can update)
- **30 Nov 17:17 — submissions close sharp**
- December 2026 — judging, prizes, Hall of Fame

### 1.8 Submission checklist
- Public live site with a working home route and assets
- Verified 404 for single and nested missing routes on the same host
- Public repo with a runnable README and routing setup notes
- Short project story (world, what the lost destination represents, how we built it)
- AI disclosure and open-source/asset credits
- Optional 60-second walkthrough video

### 1.9 Prizes
1st ₹50,000 + certificate + Hall of Fame · 2nd ₹25,000 · 3rd ₹10,000 · all valid participants: share of ₹4,00,000 .cv domain pool + certificate.

---

## 2. The concept

### 2.1 Location: The Ghost Light Theatre
An old theatre that stays open only for shows nobody booked. Real theatres leave a single bulb — the **ghost light** — burning on an empty stage overnight; folklore says it is so the ghosts can have their turn in the spotlight. In our theatre, every time someone requests a page that doesn't exist, the ghosts get a show to perform: **a play about the missing page.** They have no script, because the page doesn't exist. They improvise. Badly.

**Internal logic (the rule everything obeys):** *Everything is a production.* Every absurd event has a theatrical cause — a prop malfunctioning, an actor missing a cue, a stagehand dropping a backdrop, the audience reacting. Nothing is random; it is all a show going wrong. Use this rule to judge every new idea: if a gag cannot be explained as "the production going wrong," it doesn't belong.

### 2.2 The visitor's role
The visitor is the **stage manager**. They don't act; they run the show: choose props, call cues, direct actors, pull levers. The cast obeys — incorrectly.

### 2.3 Flow
1. **Arrival (the lobby/hallway).** A true 404. A plain-language error panel is immediately visible: what happened, the requested path, a **Home** button, and a **suggested real page**. The theatre corridor is visible behind/around it.
2. **The hallway.** Four doors, each with a marquee showing a lost URL and a genre. **One door shows the visitor's own requested path in lights**; the ghost usher points them to it. The other three show other lost URLs.
3. **Enter a play.** The visitor plays stage manager through 3 acts.
4. **Ending.** Audience mood decides the ending. The final curtain reveals the usher's grudging route suggestion.
5. **Back to the hallway** or exit. Other doors remain open for replay.

Exploration is optional at every step. The Home button and EXIT sign are always visible.

### 2.4 The hallway (must be impressive on its own)
Judges may only see one play. The hallway must carry delight even for visitors who never enter a door.
- Marquees with lost URLs; the visitor's own URL is the brightest.
- Each door leaks its genre: muffled singing, a gavel, a safe dial clicking, a pan sizzling (all silent until audio enabled; visual hints always present).
- **Keyholes** to peek through (short looping glimpses of the play).
- Ghosts sneaking between doors, a stagehand carrying a ladder the wrong way, etc.
- An optional **"Rehearsal in progress"** door state for any play that isn't finished — ghosts rehearsing badly through a window. Unfinished work becomes a gag, never a broken door.
- The **ghost light** itself stands at the end of the hallway (see 2.8).

### 2.5 The four plays
Each play is a different genre. The **title** is always a lost URL. The visitor's URL picks which genre their door gets (deterministic hash of the path → one of the four). The remaining three doors get the other genres with seeded lost URLs.

| # | Genre | Premise sketch | Visual signature |
|---|---|---|---|
| 1 | **The Musical** | The cast must sing a show about the missing page. Nobody knows the words. | Spotlights, a ghost chorus line, a sheet-music prop |
| 2 | **The Courtroom Drama** | The missing page is on trial for disappearing. The visitor manages the courtroom. | Judge's bench, a gavel, a skeleton jury |
| 3 | **The Heist** | The cast attempts to steal the missing page from a vault. The vault is empty. | Safe, laser grid made of string, a getaway cart |
| 4 | **The Cooking Show** | The ghost chef bakes the missing page from scratch. | Oven, ingredients that are HTML tags, a timer |

**Lines must reference the specific URL** (e.g., "Ladies and ghosts, tonight's tragedy: */about-usss*. Three s's. One dream."). Treat the URL as text only (see 7.4).

### 2.6 Play structure (per play)
- **3 acts.** Each act presents **3–4 choice cards** (props, cues, directions).
- **Most choices are standalone gags** (Stickmin-style): the actor performs it badly, a payoff animation plays, the audience reacts, and the visitor returns to the same choice point. **One choice per act advances** the show.
- Wrong/absurd choices are not "game over" — they're the content. Each one unlocks a **Bad Review** (collectible).
- **Audience mood meter** (hidden or diegetic — e.g., the audience's glow, the number of ghosts still in seats) shifts with every choice.
- **Endings (3 per play):** Standing Ovation · Riot (tomatoes, ghosts storming the stage) · Empty House (everyone walked out; one ghost asleep). Plus the secret ending (2.8).

Each interaction should follow: ordinary setup → brief anticipation → unexpected theatrical failure → visual punchline → a consequence (mood shift, a prop that stays broken, a character that remembers).

### 2.7 Recurring characters (all original — no existing IP)
- **The Lead Ghost** — a vain, dramatic actor who hates improvising and takes credit for everything. Fakes his own death when booed. Goes on strike ("UNDERPAID. OVERHAUNTED.").
- **The Usher** — grumpy, deadpan, secretly helpful. Delivers the real route suggestion as if it's a personal inconvenience: "Fine. You probably meant this one. Don't tell anyone I helped."
- **The Stagehands** — skeletons who panic, rebuild collapsed sets, drop things.
- **The Audience** — ghosts in the seats. They react to everything. Includes a **Critic** ghost who writes the Bad Reviews.

Ghost design note: ghosts are sheet-shaped — no limbs — so animation is squash/stretch, eyes, mouth and drift. This is intentional: it keeps animation cheap and the style consistent.

### 2.8 The hidden discovery (mandatory requirement #3)
**Switch off the ghost light.** The bulb at the end of the hallway is clickable/focusable but not announced as a feature. Turning it off plunges the theatre into darkness; the *real* ghosts — the ones who live here, not the actors — come out for their own show. This unlocks a **secret ending/scene**. Must have a non-motion, captioned equivalent, and the error panel + Home button must stay visible and legible in the dark state.

### 2.9 Replay systems
- **Bad Reviews wall** — every failure collected, written by the Critic ("One star. The moon was a balloon. I have never felt so betrayed.").
- **The audience of the lost** — audience seats are labelled with past lost URLs; when the visitor leaves, their URL takes a seat. (Implementation: seeded list + visitor's own visits in localStorage. A real shared guestbook is **optional** and must be moderated — see 7.5.)
- **Visit memory (localStorage):** visit 2 — the usher: "You again?"; visit 3+ — a reserved seat with the visitor's URL; prop states or a character remembering an earlier disaster.
- **Rare nights** (~1 in 8 visits): understudy night (a chicken replaces the Lead Ghost), fire drill, stagehands' union meeting (the show never starts), the Critic reviewing the visitor's clicking.
- **Escalating props:** first click, second click and third click on the same thing produce different results.

### 2.10 Helpfulness (20 pts — never compromise)
- The error panel is visible on load without any interaction: **"This page doesn't exist."** + the requested path + a one-line plain explanation.
- **Home** button (`href="/"`) is always visible, in every state (hallway, inside plays, dark mode, during animations).
- **Suggested route:** fuzzy-match the requested path against the real site routes (Levenshtein / token match). Shown in the error panel **and** delivered by the usher. Only suggest routes that actually exist.
- A small list of real site sections.
- The theatre's **EXIT** sign is a decorative duplicate; the real Home button is never part of the game and never stolen, hidden, or obscured.

---

## 3. Creative rules (non-negotiable)
1. Every gag obeys the internal logic: **a production going wrong.**
2. Every major interaction has a **visual** payoff — not just a funny line of text.
3. The visitor should rarely be able to predict the outcome, but should always be able to explain it afterwards ("the actor missed the cue").
4. No reused animation with a different object swapped in.
5. **No jumpscares.** No face rushing at the screen, no sudden loud sound. Theatrical, not scary.
6. **No existing IP.** Do not use or reference the Joker or "Why so serious?", Henry Stickmin (name, characters, art style or UI), Disney, etc. Stickmin is an acknowledged **structural** inspiration only and may be mentioned as such in the project story.
7. No hateful, gory or explicit content (house rule). Keep all humour suitable for any audience.
8. Restraint in the atmosphere, chaos in the comedy. The theatre looks beautiful and eerie; the cast ruins it.
9. Fewer, better gags. A polished play beats four thin ones.

---

## 4. Visual & audio direction

### 4.1 Palette
Base on the Haunted palette; extend only with tints/shades of these, defined once in the shared tokens file.

| Token | Hex | Use |
|---|---|---|
| `--ink-black` | `#12090c` | Background, darkness |
| `--bone` | `#f1e6d6` | Primary text, marquee lettering |
| `--curtain-red` | `#ff5c61` | Curtains, accents, warnings, the visitor's marquee |
| `--phosphor` | `#9dff7a` | Ghost glow, interactive focus, "live" states |

Additional derived tokens (e.g., warm bulb glow, curtain shadow) must be added to the tokens file, not hard-coded. **Every text/background pair must meet WCAG AA (4.5:1 body, 3:1 large text).** Verify — don't assume.

### 4.2 Style
- 2D layered stage with light parallax depth (not scroll-jacked), SVG + CSS transforms preferred.
- One consistent illustration style across the hallway and all four plays. Ghosts share one component with an expression set (neutral, smug, panicked, offended, dead-faking, asleep).
- Typography: one display face for marquees, one readable body face. Self-host fonts or use system fallbacks; no layout shift.

### 4.3 Audio
- **Muted by default.** Audio loads only after the visitor enables it.
- Visible, keyboard-accessible mute toggle in a fixed position.
- Light ambience per area (hallway murmur, muffled shows), short comedic stings, audience reactions.
- Everything must be fully understandable with audio off (captions carry all meaning).

---

## 5. Accessibility (15 pts — designed in, not patched on)
- **All interactions are buttons/links** with clear accessible names. No pointer-only or hover-only interactions.
- Full **keyboard** play: Tab/Shift+Tab, Enter/Space; visible focus ring (phosphor). Logical focus order; focus moves sensibly between acts and back to the hallway.
- **Stage directions as captions.** Every outcome has a caption in theatrical style, e.g. *[The moon, which is a balloon, escapes stage left.]* Announced through an `aria-live="polite"` region. These captions are also the reduced-motion content.
- **`prefers-reduced-motion`:** replace animations with a still "final frame" + caption. Also provide an on-page motion toggle.
- **Skip** any animation longer than ~2 seconds.
- The decorative "404"/marquees can be `aria-hidden`; a real, unchanging `<h1>` states the error.
- **360px** layout works: stage scales, choice cards stack, Home button and mute remain reachable.
- Touch targets ≥ 44×44px.
- Language: `lang="en"`. Optional side quest: help text in three languages (e.g., English, Hindi, Tamil) for the error panel only.

---

## 6. Technical architecture

### 6.1 Principles
- **One play engine, plays as data.** Each play is a script file (JSON or TS data): acts, choices, outcomes, captions, mood deltas, animation keys, review text. The engine, accessibility, captions, audio and state are written once.
- Lazy-load each play's assets only when its door is entered (or its keyhole is peeked).
- No backend required for the core experience.

### 6.2 Suggested stack
- **Vite + TypeScript**, vanilla DOM/SVG/CSS (or a light framework if both agents agree — decide once, before code starts, and record it here).
- Animation: CSS + Web Animations API; optionally a small library (e.g., GSAP) — must be credited.
- Hosting: **Netlify or Vercel**, static.
- **Decided (Phase 0, 30 Nov):** vanilla TypeScript + DOM/SVG + Web Animations API, no UI framework, no animation library. System font stacks (no downloaded fonts). Sound is synthesised with Web Audio (no audio files). Hosted on **Netlify** (`now-playing-no-show.netlify.app`), deployed manually with the Netlify CLI. Plays are auto-discovered from `src/plays/*/index.ts`; see `CODEX_HANDOFF.md`.
- **Decided (30 Nov, hallway redesign):** the visitor's door is hashed over **finished** plays only, so it always opens a real show; unbuilt genres keep their seeded URL and show "Rehearsal in progress". The 404 page is a full-viewport theatre with the error as a pinned playbill card (first in the DOM). The on-page Motion toggle overrides the OS reduced-motion setting in both directions (`html[data-motion]`). Added tokens: `--font-playbill` (system Didot/Bodoni stack), `--paper`, `--paper-ink`, `--paper-accent`.
- **Decided (30 Nov, Haunted pass):** *eerie at rest, ridiculous when touched.* Ghosts rest translucent and hollow-eyed (`createGhost({ rest: true })`, `setAwake()`); the engine wakes the cast for each gag and lets them sink back after. Light only from the ghost light, door cracks and one spotlight. Audience = eyes in the dark over dust-sheeted seats. New tokens: `--paper-aged`. New sounds (opt-in only): `creak`, `distant-applause`, room tone.

### 6.3 Routing & the true 404 (gate-critical)
- The real site has a home page (`/`) and a few real routes (e.g., `/programme`, `/about`, `/credits`) — these exist so the fuzzy suggestion has real targets.
- The 404 experience is built to **`404.html` at the publish root**. The host serves it with status 404 for any missing path.
- **Never** add SPA rewrites like `/* /index.html 200`. If the host or framework adds a catch-all, remove it.
- **Absolute asset paths only** (`/assets/...`). Relative paths break on nested routes like `/deep/lost/page`.
- Home link is `href="/"`, never `history.back()`.
- The requested path is read client-side from `location.pathname`.

### 6.4 Verification (run before every submission update)
```bash
curl -I https://<site>/ghost             # expect HTTP/2 404
curl -I https://<site>/deep/lost/page    # expect HTTP/2 404
curl -I https://<site>/                  # expect 200
```
Plus DevTools → Network → filter **Doc** → status 404, **zero console errors**, no failed asset requests, for both shallow and nested paths. Test in a fresh tab (no history).

### 6.5 State
- Session state: current play, act, mood, prop states.
- `localStorage` (wrapped in try/catch; the experience must work if storage is blocked): visit count, Bad Reviews collected, visitor's past URLs for the audience seats, rare-night seed.

### 6.6 Performance budget
- Initial 404 load (hallway): **≤ 200 KB** gzipped JS+CSS, compressed SVG/WebP images, fonts subset.
- Each play's assets load on demand.
- LCP < 2.5s on a mid-range phone; no layout shift on load.
- No video files for core gags; animate SVG.

### 6.7 Security
- Treat the requested path as untrusted text. Insert with **`textContent`** only, never `innerHTML`. Truncate very long paths for display (show full path in an accessible element).
- No third-party trackers or analytics.

### 6.8 Optional backend (only if everything else is polished)
A tiny serverless function for a shared "audience of the lost" guestbook. Requirements: rate limiting, length limits, profanity/abuse filtering, and never rendering raw user input as HTML. If moderation can't be done properly, don't ship it — seeded URLs + local visits are enough.

---

## 7. Repository conventions
- `README.md`: what it is, live link, how to run locally, how the true 404 works on the chosen host, verification commands, AI disclosure, asset credits.
- `STORY.md` (or a README section): chosen world, what the lost destination represents, how we built it.
- Suggested layout:
  ```
  /src
    /engine        # play engine, state, captions, audio, a11y helpers
    /hallway       # hallway scene, doors, keyholes, ghost light, usher
    /plays
      /musical     # script + assets
      /courtroom
      /heist
      /cooking
    /shared        # tokens.css, ghost component, typography, icons
  /public          # static assets (absolute paths)
  index.html       # real home page
  404.html         # the experience
  ```
- No dead code, no commented-out blocks, no unused assets. Lint and format consistently.
- Commit history shows the work happening during the sprint.

---

## 8. Priorities (build in this order)

### P0 — must exist and be polished
- True 404 on shallow + nested paths, verified
- Error panel: plain explanation, requested path, Home button, fuzzy route suggestion
- Hallway with 4 doors and URL marquees; the visitor's URL door highlighted
- Play engine + **one complete play** (3 acts, choices, audience reactions, 3 endings) with captions, reduced motion, keyboard, mobile
- Hidden discovery: the ghost light
- Mute toggle, audio off by default
- README, story, AI disclosure, credits

### P1 — the differentiators
- Plays 2–4 (each completed to P0 quality before the next starts; unfinished doors use the "Rehearsal in progress" state)
- Bad Reviews wall
- Keyholes and hallway life
- Visit memory and audience-of-the-lost seats
- Usher dialogue variations

### P2 — extras
- Rare nights
- Escalating props across all plays
- Three-language error panel
- Offline support (service worker that never interferes with 404 status)
- Shared moderated guestbook

---

## 9. Agent workflow (Claude Code + Codex)
- Both agents read this file before every task.
- **Ownership split to avoid conflicts** (adjust as needed, record changes here):
  - Agent A: `/engine`, `/hallway`, routing, deployment, verification, accessibility infrastructure.
  - Agent B: `/plays/*` scripts and per-play assets, using only the engine API and `/shared` components.
- `/shared/tokens.css` and the ghost component are created **first** and changed only deliberately.
- Neither agent introduces new colours, fonts, libraries or routes without updating this file.
- After each task: run the verification commands, check the console, check 360px and keyboard-only.
- Log every AI tool and third-party asset used, as you go, in `CREDITS.md` (feeds the mandatory disclosure).

---

## 10. Definition of done (per play)
- [ ] All acts playable by mouse, touch and keyboard only
- [ ] Every outcome has a stage-direction caption announced via `aria-live`
- [ ] Reduced-motion version shows still frames + captions
- [ ] Works at 360px and on laptop
- [ ] Zero console errors; no broken asset requests
- [ ] Home button visible and working throughout
- [ ] All 3 endings reachable; Bad Reviews recorded
- [ ] Lines reference the URL safely (`textContent`)
- [ ] Audio muted by default; mute toggle works
- [ ] Assets lazy-loaded; within performance budget

## 11. Final pre-submission checklist
- [ ] `curl -I` shallow and nested missing paths → 404; home → 200
- [ ] Custom 404 renders on both
- [ ] Fresh-tab test: Home link works with no history
- [ ] Keyboard-only full run; screen-reader spot check
- [ ] `prefers-reduced-motion` on: experience still understandable
- [ ] 360px check
- [ ] Contrast check on all text pairs
- [ ] No console errors on hallway and every play
- [ ] Public repo, README runs, routing notes included
- [ ] Project story written
- [ ] AI disclosure (Claude Code, Codex, any image/audio tools) and asset credits complete
- [ ] Optional 60-second walkthrough recorded
