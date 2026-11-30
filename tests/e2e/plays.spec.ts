import { expect, test, type Page } from '@playwright/test';
import { GENRES } from '../../src/engine/types.ts';
import { expectAccessible, shoot, toHallway, watchErrors, WIDTHS } from './helpers.ts';

/** Play one full performance: every gag once per act, then the advancing choice. */
async function playThrough(page: Page, opts: { gags: boolean; skip: boolean }): Promise<void> {
  for (let act = 1; act <= 3; act++) {
    await expect(page.locator('.play__act')).toContainText(`Act ${act} of 3`);
    const choices = page.locator('.play__choices .choice');
    await expect(choices.first()).toBeVisible({ timeout: 15_000 });
    const count = await choices.count();
    expect(count).toBeGreaterThanOrEqual(3);
    expect(count).toBeLessThanOrEqual(4);
    if (opts.gags) {
      for (let i = 0; i < count; i++) {
        const c = page.locator('.play__choices .choice').nth(i);
        if (await c.evaluate((el) => el.classList.contains('choice--advance'))) continue;
        const captionBefore = await page.locator('#caption-bar').textContent();
        await c.click();
        await expect(page.locator('#caption-bar')).not.toHaveText(captionBefore ?? '');
        await expect(page.locator('.play__choices .choice').nth(i)).toBeFocused({ timeout: 15_000 });
      }
    }
    const advance = page.locator('.choice--advance');
    await advance.click();
    if (opts.skip) {
      const skip = page.locator('.play__skip');
      if (await skip.isVisible()) await skip.click();
    }
  }
  await expect(page.locator('.play__ending')).toBeVisible({ timeout: 20_000 });
  await expect(page.locator('.play__ending')).toBeFocused();
  await expect(page.locator('.play__curtain a')).toHaveAttribute('href', /^\//);
}

for (const genre of GENRES) {
  test.describe(`play: ${genre}`, () => {
    test(`${genre}: full keyboard-reachable run (reduced motion), reviews recorded, no errors`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      const check = watchErrors(page);
      await page.goto('/some/lost/show');
      await toHallway(page);
      const door = page.locator(`.door[data-genre="${genre}"]`);
      if (await door.evaluate((el) => el.classList.contains('door--rehearsal'))) {
        await door.click();
        await expect(page.getByRole('heading', { name: /Rehearsal in progress/ })).toBeFocused();
        await page.getByRole('button', { name: 'Back to the hallway' }).click();
        await expect(door).toBeFocused();
        check();
        return;
      }
      await door.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('.play')).toBeVisible();
      await expect(page.locator('.house-bar__home')).toBeVisible();
      await expectAccessible(page, `${genre} act 1`);
      await playThrough(page, { gags: true, skip: false });
      await expect(page.locator('.play__reviews li').first()).toBeVisible();
      await expectAccessible(page, `${genre} ending`);
      await page.locator('.play__actions').getByRole('button', { name: 'Back to the hallway' }).click();
      await expect(door).toBeFocused();
      await page.locator('.reviews-wall summary').click();
      await expect(page.locator('.reviews-wall__list li').first()).not.toHaveText(/Nothing yet/);
      check();
    });

    test(`${genre}: animated run with Skip`, async ({ page }) => {
      const check = watchErrors(page);
      await page.goto('/another/lost/show');
      await toHallway(page);
      const door = page.locator(`.door[data-genre="${genre}"]`);
      test.skip(await door.evaluate((el) => el.classList.contains('door--rehearsal')), 'rehearsal in progress');
      await door.click();
      await playThrough(page, { gags: false, skip: true });
      check();
    });

    for (const w of WIDTHS) {
      test(`${genre}: screenshot at ${w.label}px`, async ({ page }) => {
        await page.setViewportSize({ width: w.width, height: w.height });
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const check = watchErrors(page);
        await page.goto('/the/lost/premiere');
        await toHallway(page);
        const door = page.locator(`.door[data-genre="${genre}"]`);
        test.skip(await door.evaluate((el) => el.classList.contains('door--rehearsal')), 'rehearsal in progress');
        await door.click();
        await expect(page.locator('.play__choices .choice').first()).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        expect(overflow, 'no horizontal scroll').toBe(false);
        await shoot(page, `play-${genre}-${w.label}`);
        await page.locator('.play__choices .choice').first().click();
        await shoot(page, `play-${genre}-gag-${w.label}`);
        check();
      });
    }
  });
}
