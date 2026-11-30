# CLAUDE.md

Read [`404hackathon_master_context.md`](./404hackathon_master_context.md) in full before any task. It is the single source of truth (brief, concept, creative rules, accessibility, architecture).

Then:
- Building or reviewing a play → read [`CODEX_HANDOFF.md`](./CODEX_HANDOFF.md): frozen engine API, play schema, rules, task cards.
- Run `npm run verify` before every commit you intend to merge. It must be green.
- Log every AI tool / third-party asset in [`CREDITS.md`](./CREDITS.md) as you use it.
- Engine/shared changes needed by a play go in [`REQUESTS.md`](./REQUESTS.md), not in the play.
- Never add an SPA rewrite or anything that turns a missing path into a 200.
