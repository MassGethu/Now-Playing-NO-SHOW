import { devices, expect, test } from '@playwright/test';
import { BY_LINK, expectAccessible, watchErrors } from './helpers.ts';

/*
 * Emulated phone (touch, small screen, mobile UA) and an accessibility-tree
 * check standing in for a screen-reader pass. Neither replaces a real device or
 * real VoiceOver/NVDA, but both run on every verify.
 */
test.describe('phone (emulated iPhone 13, touch only)', () => {
  const { defaultBrowserType: _ignored, ...iphone } = devices['iPhone 13'];
  void _ignored;
  test.use(iphone);

  test('intro, then a full show played with taps only', async ({ page }) => {
    const check = watchErrors(page);
    const res = await page.goto('/lost/on/my/phone', BY_LINK);
    expect(res?.status()).toBe(404);
    await expect(page.locator('.house-bar__home')).toBeInViewport();
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
    await page.locator('#intro-host').getByRole('button', { name: /skip/i }).tap();
    for (let act = 1; act <= 3; act++) {
      await expect(page.locator('.play__act')).toContainText(`Act ${act} of 3`, { timeout: 15_000 });
      const advance = page.locator('.choice--advance');
      await advance.waitFor({ timeout: 15_000 });
      const gag = page.locator('.play__choices .choice:not(.choice--advance)').first();
      await gag.tap();
      await expect(page.locator('.play__choices .choice:not(.choice--advance)').first()).toBeEnabled({ timeout: 15_000 });
      await page.locator('.choice--advance').tap();
      const skip = page.locator('.play__skip');
      if (await skip.isVisible()) await skip.tap();
    }
    await expect(page.locator('.play__ending')).toBeVisible({ timeout: 25_000 });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('button, a[href]')]
        .filter((e) => (e as HTMLElement).offsetParent !== null)
        // WCAG 2.5.8 exempts links inline in a sentence.
        .filter((e) => !(e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.parentElement?.closest('p')))
        .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 24 || r.width < 24); })
        .map((e) => `${e.tagName}.${e.className}:${e.textContent?.trim().slice(0, 30)}`),
    );
    expect(small, 'no tiny tap targets').toEqual([]);
    await expectAccessible(page, 'phone ending');
    check();
  });
});

test('accessibility tree: error heading first, Home link, live captions, labelled choices', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ghost', BY_LINK);
  await page.locator('.play__choices .choice').first().waitFor();
  const firstHeading = await page.evaluate(() => {
    const h = document.querySelector('h1, h2, h3');
    return h ? `${h.tagName}:${h.textContent}` : '';
  });
  expect(firstHeading).toMatch(/^H1:This page doesn.t exist/);
  await expect(page.getByRole('link', { name: 'Home', exact: true }).first()).toBeVisible();
  await expect(page.locator('[aria-live="polite"]')).toHaveCount(1);
  const tree = await page.locator('body').ariaSnapshot();
  expect(tree).toContain('heading "This page doesn’t exist." [level=1]');
  expect(tree).toMatch(/group "Stage manager choices"/);
  expect(tree).toMatch(/meter "Audience mood"/);
  expect(tree).toMatch(/link "Home"/);
  // Decorative theatre (curtains, intro art, audience seats) stays out of the tree.
  expect(tree).not.toMatch(/BRAVO|Now Playing\n/);
  // Captions are announced: a choice updates the live region.
  await page.locator('.play__choices .choice').first().click();
  await expect(page.locator('#stage-live')).not.toBeEmpty();
});
