/**
 * npm run verify — the single gate every merge must pass.
 *   1. curl-style status checks against the DEPLOYED site (true 404 gate)
 *   2. typecheck   3. lint   4. palette contrast   5. play-script validation
 *   6. production build   7. Playwright (hallway + every play, console/request
 *      errors fail, axe scan, screenshots at 360px and 1280px → qa-screenshots/)
 *
 * Env: SITE_URL (default https://now-playing-no-show.netlify.app)
 *      SKIP_REMOTE=1 to skip step 1 when offline.
 *      E2E_PORT (default 4404) local port for the Playwright server.
 */
import { spawnSync } from 'node:child_process';

const SITE = (process.env.SITE_URL ?? 'https://now-playing-no-show.netlify.app').replace(/\/$/, '');
const E2E_PORT = process.env.E2E_PORT ?? '4404';
const results = [];

function step(name, fn) {
  process.stdout.write(`\n▶ ${name}\n`);
  const t = Date.now();
  let ok = false;
  try {
    ok = fn();
  } catch (e) {
    console.error(e);
  }
  results.push({ name, ok, ms: Date.now() - t });
  if (!ok) summary(1);
}

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32', env: { ...process.env, E2E_PORT } });
  return r.status === 0;
}

async function remoteChecks() {
  const expectations = [
    ['/', 200],
    ['/programme/', 200],
    ['/about/', 200],
    ['/credits/', 200],
    ['/ghost', 404],
    ['/deep/lost/page', 404],
    [`/verify-${Date.now()}`, 404],
  ];
  let ok = true;
  for (const [path, want] of expectations) {
    const res = await fetch(SITE + path, { method: 'HEAD', redirect: 'manual' });
    const pass = res.status === want;
    ok &&= pass;
    console.log(`  ${pass ? '✓' : '✗'} HEAD ${path} → ${res.status} (want ${want})`);
  }
  // Nested 404 must load its assets from absolute paths.
  const html = await (await fetch(`${SITE}/deep/lost/page`)).text();
  const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  if (!assets.length) {
    console.log('  ✗ no /assets/ references found in the 404 document');
    ok = false;
  }
  for (const a of assets) {
    const r = await fetch(SITE + a, { method: 'HEAD' });
    ok &&= r.status === 200;
    console.log(`  ${r.status === 200 ? '✓' : '✗'} asset ${a} → ${r.status}`);
  }
  return ok;
}

function summary(code) {
  console.log('\n──── verify summary ────');
  for (const r of results) console.log(`${r.ok ? '✓' : '✗'} ${r.name} (${(r.ms / 1000).toFixed(1)}s)`);
  process.exit(code);
}

if (process.env.SKIP_REMOTE) {
  console.log('▶ remote 404 checks skipped (SKIP_REMOTE=1)');
} else {
  process.stdout.write(`\n▶ remote status checks: ${SITE}\n`);
  const t = Date.now();
  const ok = await remoteChecks().catch((e) => (console.error(e), false));
  results.push({ name: `remote 404 checks (${SITE})`, ok, ms: Date.now() - t });
  if (!ok) summary(1);
}
step('typecheck', () => run('npx', ['tsc', '--noEmit']));
step('lint', () => run('npx', ['eslint', '.']));
step('contrast (WCAG AA)', () => run('node', ['scripts/contrast.mjs']));
step('play scripts (schema + reachable endings)', () => run('node', ['scripts/validate-plays.ts']));
step('build', () => run('npx', ['vite', 'build']));
step(`playwright + axe + screenshots (port ${E2E_PORT})`, () => run('npx', ['playwright', 'test']));
summary(0);
