import { expect, test } from '@playwright/test';
import { expectAccessible, shoot, watchErrors, WIDTHS } from './helpers.ts';

for (const path of ['/', '/programme/', '/about/', '/credits/']) {
  test(`real route ${path} returns 200`, async ({ page }) => {
    const check = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expectAccessible(page, path);
    check();
  });
}

for (const path of ['/ghost', '/deep/lost/page']) {
  test(`missing ${path} → true 404 with plain error panel`, async ({ page }) => {
    const check = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/This page doesn.t exist/);
    await expect(page.locator('#requested-path')).toHaveText(path);
    const home = page.getByRole('link', { name: 'Home', exact: true });
    await expect(home).toBeVisible();
    await expect(home).toHaveAttribute('href', '/');
    await expect(page.locator('.error-panel__suggest')).toBeVisible();
    await expect(page.locator('.door')).toHaveCount(4);
    await expect(page.locator('.door--visitor')).toHaveCount(1);
    await expect(page.locator('.door--visitor .marquee__url')).toHaveText(path);
    await expectAccessible(page, path);
    check();
  });
}

test('fuzzy suggestion points to a real route', async ({ page }) => {
  await page.goto('/abuot-us');
  await expect(page.locator('#suggest-link')).toHaveAttribute('href', '/about/');
  await page.goto('/program');
  await expect(page.locator('#suggest-link')).toHaveAttribute('href', '/programme/');
});

test('URL is inserted as text, never markup', async ({ page }) => {
  const check = watchErrors(page);
  await page.goto('/%3Cimg%20src=x%20onerror=alert(1)%3E');
  await expect(page.locator('#requested-path')).toHaveText('/<img src=x onerror=alert(1)>');
  expect(await page.locator('main img').count()).toBe(0);
  check();
});

test('keyboard: skip link, Home and doors reachable; ghost light hidden discovery', async ({ page }) => {
  const check = watchErrors(page);
  await page.goto('/ghost');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.house-bar__home')).toBeFocused();

  const light = page.getByRole('button', { name: 'Ghost light' });
  await light.focus();
  await page.keyboard.press('Enter');
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-lights', 'out');
  await expect(page.locator('.secret')).toBeVisible();
  await expect(page.locator('#caption-bar')).toContainText('ghost light goes out');
  // Error panel and Home stay visible and legible in the dark.
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('.house-bar__home')).toBeVisible();
  await expectAccessible(page, 'lights out');
  await shoot(page, 'hallway-lights-out-1280');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-lights', 'on');
  check();
});

test('sound is off by default and the toggle works', async ({ page }) => {
  await page.goto('/ghost');
  const sound = page.locator('[data-control="sound"]');
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  await sound.click();
  await expect(sound).toHaveAttribute('aria-pressed', 'true');
  await sound.click();
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
});

test('works with storage blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } });
  });
  const check = watchErrors(page);
  await page.goto('/ghost');
  await expect(page.locator('.door')).toHaveCount(4);
  check();
});

for (const w of WIDTHS) {
  test(`hallway screenshot at ${w.label}px`, async ({ page }) => {
    await page.setViewportSize({ width: w.width, height: w.height });
    const check = watchErrors(page);
    await page.goto('/deep/lost/page');
    await expect(page.locator('.door')).toHaveCount(4);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, 'no horizontal scroll').toBe(false);
    await shoot(page, `hallway-${w.label}`);
    check();
  });
}
