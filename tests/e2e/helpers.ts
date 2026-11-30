import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';
import { mkdirSync } from 'node:fs';

/** Collect console errors, page errors and failed/broken requests. The lost page's own 404 document is expected. */
export function watchErrors(page: Page): () => void {
  const problems: string[] = [];
  const lostDocuments = new Set<string>();
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    // Chrome logs the intended 404 of the lost page itself as a console error. That one is the point.
    if (m.text().startsWith('Failed to load resource') && lostDocuments.has(m.location().url)) return;
    problems.push(`console: ${m.text()} @ ${m.location().url}`);
  });
  page.on('response', (r) => {
    if (r.request().resourceType() === 'document' && r.status() === 404) lostDocuments.add(r.url());
  });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  page.on('requestfailed', (r) => problems.push(`requestfailed: ${r.url()} ${r.failure()?.errorText ?? ''}`));
  page.on('response', (r) => {
    if (r.status() >= 400 && r.request().resourceType() !== 'document') problems.push(`HTTP ${r.status()}: ${r.url()}`);
  });
  return () => expect(problems, problems.join('\n')).toEqual([]);
}

/** axe scan; fails on serious or critical violations. */
export async function expectAccessible(page: Page, label: string): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  const bad = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(bad.map((v) => `${label}: ${v.id} — ${v.help} (${v.nodes.map((n) => n.target.join(' ')).join(', ')})`)).toEqual([]);
}

export async function shoot(page: Page, name: string): Promise<void> {
  mkdirSync('qa-screenshots', { recursive: true });
  await page.screenshot({ path: `qa-screenshots/${name}.png`, fullPage: true });
}

export const WIDTHS = [
  { label: '360', width: 360, height: 780 },
  { label: '1024', width: 1024, height: 768 },
  { label: '1280', width: 1280, height: 800 },
] as const;

/** Skip the intro if it is running, wait for the auto-entered show, then walk back out to the hallway. */
/** Navigate as if a link was followed (the browser sends a referrer): those visitors get shoved into a show. */
export const BY_LINK = { referer: 'https://example.com/an-old-blog-post' };

/** Typed arrivals stop in the hallway after the intro; leave a show if one is open. */
export async function toHallway(page: Page): Promise<void> {
  await skipIntro(page);
  await expect(page.locator('.door')).toHaveCount(4, { timeout: 15_000 });
  if (await page.locator('.play__exit').count()) await page.locator('.play__exit').click();
  await expect(page.locator('.door')).toHaveCount(4);
}

export async function skipIntro(page: Page): Promise<void> {
  const skip = page.locator('#intro-host').getByRole('button', { name: /skip/i });
  if (await skip.count()) await skip.click();
}
