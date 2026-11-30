# Now Playing: No Show: the project story

*The page didn't show. The ghosts did.*

**World:** Haunted. **Live:** https://now-playing-no-show.netlify.app (try `/ghost` or `/deep/lost/page`).

**Walkthrough (61s):** [media/walkthrough.mp4](./media/walkthrough.mp4), recorded from the live site at `/ghost`.

## The world

Real theatres leave a single bulb burning on an empty stage overnight: the **ghost light**. Folklore says it gives the ghosts their turn in the spotlight. Our original location inside the Haunted world is the **Ghost Light Theatre**, an old house that only performs shows nobody booked.

The theatre's one rule is that everything is a production. Every odd thing that happens has a theatrical cause: a prop malfunctions, an actor misses a cue, a stagehand drops a backdrop, the audience reacts. Nothing is random. It's all a show going wrong.

## What the lost destination represents

A missing page is a show that was announced but never written. When you ask for a URL that doesn't exist, the theatre treats it as tonight's title. It goes up in lights on a marquee, and the resident ghosts have to perform a play about it with no script, because the page never existed. Your lost URL is quite literally the name of the show.

## What happens when you get lost

1. **A true 404.** The server answers with HTTP 404, and the top bar says in plain words: *This page doesn't exist.* It shows the address you asked for, suggests the real page you probably meant, and keeps a Home button in the top-left at all times.
2. **The intro.** A giant 404 rises out of the fog. Both 4s are ghosts and the 0 is the ghost light. The usher drifts over ("Lost? Don't stand there. Your show's starting."), shoves you through a trapdoor, and you tumble down the theatre's velvet pipes (down, left, right, down) before sliding into a velvet seat. What happens next depends on how you got lost. **Followed a broken link?** You were expecting a page, so you get a show: the four doors hold for a beat, then the usher ("Oh no you don't. Now you're doomed.") shoves you through the door to your own show. **Typed a lost address yourself?** Then you choose: the usher looms in front of the four doors like a reaper with a scythe and tells you to move along and pick one, while the marquees beckon in turn. You can skip the intro, and with reduced motion it's replaced by a caption.
3. **The show.** You're the stage manager. Over three acts you hand props, call cues and give directions to a cast of hopeless ghost actors, who perform them badly. The house curtain closes between acts. A dust-sheeted audience of ghost spectators reacts in plain view: applause, "HA", "BOO", tomatoes arcing onto the stage, walkouts. Their mood decides one of three endings: Standing Ovation, Riot or Empty House. Each ending gets its own curtain call.
4. **Bad Reviews.** Every failed gag is written up by the Critic, who sits in the front row with a monocle, and pinned to a wall you can replay from.
5. **The hallway.** Four doors and four genres: a Musical, a Courtroom Drama (the missing page on trial for failing to appear), a Heist (the vault is empty) and a Cooking Show (the ingredients are HTML tags). Each keyhole shows a looping glimpse of its play.
6. **The hidden discovery.** There's a lamp at the end of the hallway. Switch the ghost light off, and the theatre's *real* residents come out for a slow waltz of their own.

The tone is **eerie at rest, ridiculous when touched**. At rest the ghosts are translucent and hollow-eyed, and the house is near-black, lit only by the ghost light, the cracks under the doors and one spotlight. When you interact, the cast goes full slapstick. There are no jumpscares, sound is off until you turn it on, and the Home button is never part of the game.

## How we built it

- **Stack:** Vite + TypeScript, vanilla DOM/SVG/CSS, and the Web Animations API. There's no framework, no animation library, no images, no fonts and no audio files. All art is hand-written SVG and every sound is synthesised in the browser.
- **The true 404:** a static multi-page build with `404.html` at the publish root. Netlify serves it with status 404 for any missing path at any depth. There's no SPA rewrite, all asset paths are absolute, and Home is `href="/"`.
- **One engine, plays as data:** each play is a typed script listing its acts, choices, escalating outcomes, captions, mood changes, Bad Reviews and named animations. The engine handles the stage, captions (`aria-live`), audience, mood, endings, the reduced-motion still frames, Skip and sound. A validator proves all three endings of every play can be reached.
- **Accessibility:**
  - The `<h1>` and Home link come first, and every interaction is a real button or link.
  - Stage-direction captions carry all the meaning, so the experience works fully without sound or motion.
  - The on-page Motion toggle overrides the operating system's setting in both directions.
  - Every text colour pair meets WCAG AA (checked in CI), touch targets are at least 44px, and it works at 360px.
- **Verification:** `npm run verify` runs HEAD checks against the live site (404 for missing paths, 200 for real ones, every asset loads), then typecheck, lint, the contrast check and play validation. It finishes with Playwright on the hallway and every play: it fails on any console error or failed request, runs an axe scan, plays a whole show on an emulated iPhone, checks the accessibility tree, and takes screenshots at 360, 1024 and 1280px.
- **Inspiration (structure only):** the "pick an option, watch it go hilariously wrong" rhythm of choice-driven comedy games. No names, characters, art or UI from any existing work are used.

## AI disclosure

Built with **Claude Code** (Anthropic), including parallel Claude Code sub-agents for the intro sequence, the theatre view and the lobby pages, and **Codex** (OpenAI), which wrote the Courtroom, Heist and Cooking plays against the frozen engine API. A human directed and reviewed the work throughout. Full log: [CREDITS.md](./CREDITS.md). Third-party assets: none.
