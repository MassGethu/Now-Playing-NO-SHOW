# Now Playing: No Show

*The page didn't show. The ghosts did.*

Our entry to the haX.baby 404 Hackathon (World: **Haunted**). Any missing URL on this site returns a **real HTTP 404**. A giant 404 made of ghosts rises out of the fog in the hallway of the Ghost Light Theatre, the usher shoves you through a trapdoor, you tumble down the theatre's pipes and slide into a seat. Followed a broken link? The usher shoves you straight into your show. Typed the address yourself? The usher stands over the four doors like a reaper and makes you pick one. Either way, your lost URL is tonight's show. You play the stage manager; a cast of incompetent ghost actors performs your cues badly; the ghost audience decides the ending. The plain-language error and the Home button sit in the top bar from the very first frame, the intro is skippable (Skip / Escape), and with reduced motion it's replaced by a caption.

**Live:** https://now-playing-no-show.netlify.app · try https://now-playing-no-show.netlify.app/ghost or https://now-playing-no-show.netlify.app/deep/lost/page

**Story:** [STORY.md](./STORY.md) · **Walkthrough (61s):** [media/walkthrough.mp4](./media/walkthrough.mp4)

## Run locally

```bash
npm ci
npm run dev          # Vite dev server (note: the dev server does not emulate 404 status)
npm run build        # → dist/
node scripts/serve-dist.mjs 4404   # serve dist/ with real 404s, like Netlify
npm run verify       # the full gate (see below)
```

Requires Node 22+ (the play validator runs TypeScript directly via Node's type stripping).

## How the true 404 works (Netlify)

- Static multi-page Vite build. Real pages: `/`, `/programme/`, `/about/`, `/credits/`.
- The experience is `404.html` at the publish root (`dist/404.html`). Netlify serves it with status **404** for any path that has no file, at any depth.
- There is **no** SPA rewrite (`/* /index.html 200`) anywhere. Don't add one: it would turn missing pages into 200s.
- All asset URLs are absolute (`/assets/...`), so nested paths like `/deep/lost/page` load correctly.
- The Home link is `href="/"`, never `history.back()`, so it works in a fresh tab.

Verify by hand:

```bash
curl -I https://now-playing-no-show.netlify.app/ghost            # HTTP/2 404
curl -I https://now-playing-no-show.netlify.app/deep/lost/page   # HTTP/2 404
curl -I https://now-playing-no-show.netlify.app/                 # HTTP/2 200
```

## `npm run verify`

1. HEAD checks against the deployed site (`SITE_URL`, default above): real routes 200; `/ghost`, `/deep/lost/page` and a random path 404; every `/assets/` file referenced by the nested 404 loads. `SKIP_REMOTE=1` skips this offline.
2. `tsc --noEmit` · 3. ESLint (bans `innerHTML`/`outerHTML`/`insertAdjacentHTML`) · 4. WCAG AA contrast of every token pair · 5. play-script validation (schema, captions, reviews, animation targets, palette-only colours, `{url}` usage, **all three endings reachable**) · 6. build
7. Playwright on a local 404-aware server: hallway, every play (keyboard + reduced motion, animated run with Skip), fails on any console error or failed request; axe scan; screenshots at 360px and 1280px into `qa-screenshots/`. Set `E2E_BASE_URL` to run the same suite against a deployed site.

## Layout

```
404.html, index.html, programme/, about/, credits/   pages
src/shared/    tokens.css (the only palette), base.css, ghost.ts (6 expressions), routes.ts
src/engine/    play engine, stage animations, captions (aria-live), audio (off by default), motion, storage, mood, reviews
src/hallway/   error panel wiring, fuzzy route suggestion, doors, usher, ghost light, rehearsal state
src/plays/<genre>/index.ts   plays as data (auto-discovered, lazy-loaded)
scripts/       verify, serve-dist, contrast, validate-plays
tests/e2e/     Playwright + axe
```

## Accessibility & behaviour

Plain-language error panel and Home button visible on load and in every state · real `<h1>` · keyboard-only play with visible phosphor focus ring · stage-direction captions announced via `aria-live` · `prefers-reduced-motion` honoured plus an on-page Motion toggle (still final frames + captions) · Skip for animations over 2s · Sound off by default with a visible toggle; all sound synthesised in the browser · the URL is inserted with `textContent` only · works with `localStorage` blocked.

## Hidden discovery

There is a ghost light at the end of the hallway. It is a lamp. You could switch it off.

## Story, AI disclosure and credits

See [STORY](./404hackathon_master_context.md) (sections 0 and 2) and [CREDITS.md](./CREDITS.md). AI tools: Claude Code and Codex. Third-party assets: none.
