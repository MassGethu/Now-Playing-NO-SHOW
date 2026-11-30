import { expect, test } from '@playwright/test';
import { BY_LINK, expectAccessible, shoot, skipIntro, toHallway, watchErrors, WIDTHS } from './helpers.ts';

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
  test(`missing ${path} → true 404, plain notice + Home visible from the first frame`, async ({ page }) => {
    const check = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(/This page doesn.t exist/);
    await expect(h1).toBeInViewport();
    await expect(page.locator('#requested-path')).toHaveText(path);
    const home = page.locator('.house-bar__home');
    await expect(home).toBeInViewport();
    await expect(home).toHaveAttribute('href', '/');
    await expect(page.locator('.error-panel__suggest')).toBeVisible();
    // The notice comes before the theatre in the DOM.
    expect(await page.evaluate(() => {
      const n = document.querySelector('.notice');
      const t = document.querySelector('.theatre');
      return !!n && !!t && !!(n.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING);
    })).toBe(true);
    await expectAccessible(page, `${path} (intro)`);
    await toHallway(page);
    await expect(page.locator('.door--visitor .marquee__url')).toHaveText(path);
    await expectAccessible(page, `${path} (hallway)`);
    check();
  });
}

test('followed a link: intro plays, the hallway holds, then the usher shoves the visitor into their own show', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const check = watchErrors(page);
  await page.goto('/ghost', BY_LINK);
  const skip = page.locator('#intro-host').getByRole('button', { name: /skip/i });
  await expect(skip).toBeVisible();
  // Home stays visible and clickable above the intro.
  await expect(page.locator('.house-bar__home')).toBeInViewport();
  expect(await page.evaluate(() => {
    const r = document.querySelector('.house-bar__home')!.getBoundingClientRect();
    return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('.house-bar__home') !== null;
  })).toBe(true);
  // After the intro the four doors are on screen for a beat (no flash), with the usher's shove line.
  await expect(page.locator('.usher__line')).toContainText('doomed', { timeout: 20_000 });
  await expect(page.locator('.door--chosen')).toBeVisible();
  await expect(page.locator('.play')).toBeVisible({ timeout: 5_000 });
  await expect(page.locator('#intro-host')).toBeEmpty();
  const genre = await page.locator('.play').getAttribute('class');
  await page.locator('.play__exit').click();
  const visitor = await page.locator('.door--visitor').getAttribute('data-genre');
  expect(genre).toContain(`play--${visitor}`);
  check();
});

test('typed a lost address: the intro drops you in the hallway and the reaper usher makes you pick a door', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  const check = watchErrors(page);
  await page.goto('/ghost');
  await expect(page.locator('#intro-host')).toBeEmpty({ timeout: 20_000 });
  await expect(page.locator('.door')).toHaveCount(4);
  await expect(page.locator('.usher')).toHaveClass(/usher--reaper/);
  await expect(page.locator('.usher__line')).toContainText('Pick a door');
  await page.waitForTimeout(2500);
  await expect(page.locator('.play')).toHaveCount(0);
  await page.locator('.door--visitor').click();
  await expect(page.locator('.play')).toBeVisible({ timeout: 5_000 });
  check();
});

test('Skip intro and Escape both skip ahead (link → show, typed → doors)', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/ghost', BY_LINK);
  await page.locator('#intro-host').getByRole('button', { name: /skip/i }).click();
  await expect(page.locator('.play')).toBeVisible({ timeout: 5000 });
  await page.goto('/ghost/again');
  await page.locator('#intro-host').getByRole('button', { name: /skip/i }).waitFor();
  await page.keyboard.press('Escape');
  await expect(page.locator('.door')).toHaveCount(4, { timeout: 3000 });
  await expect(page.locator('.play')).toHaveCount(0);
});

test('reduced motion: no intro animation; link → straight into the show, typed → the doors', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ghost', BY_LINK);
  await expect(page.locator('.play')).toBeVisible({ timeout: 3000 });
  await expect(page.locator('#intro-host')).toBeEmpty();
  await page.goto('/ghost/typed');
  await expect(page.locator('.door')).toHaveCount(4, { timeout: 3000 });
  await expect(page.locator('.usher__line')).toContainText('Pick a door');
});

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
  expect(await page.locator('body img').count()).toBe(0);
  check();
});

test('keyboard: skip link, Home; ghost light hidden discovery', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const check = watchErrors(page);
  await page.goto('/ghost');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.house-bar__home')).toBeFocused();
  await toHallway(page);

  const light = page.getByRole('button', { name: 'Ghost light' });
  await light.focus();
  await page.keyboard.press('Enter');
  await expect(light).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-lights', 'out');
  await expect(page.locator('.secret')).toBeVisible();
  await expect(page.locator('#caption-bar')).toContainText('ghost light goes out');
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
  await toHallway(page);
  check();
});

test('every door opens a finished play and has a keyhole glimpse', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/a', '/bb', '/deep/lost/page']) {
    await page.goto(path);
    await toHallway(page);
    await expect(page.locator('.door--visitor')).toHaveCount(1);
    await expect(page.locator('.door--rehearsal')).toHaveCount(0);
  }
  await expect(page.locator('.door .keyhole')).toHaveCount(4);
});

const cssRunning = (page: import('@playwright/test').Page) =>
  page.evaluate(() => getComputedStyle(document.querySelector('.theatre__curtain') as Element).animationName !== 'none');

test('Motion toggle overrides the OS: OS reduce + toggle on → intro and play animate', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/ghost');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  expect(await cssRunning(page)).toBe(false);
  await page.locator('[data-control="motion"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  expect(await cssRunning(page)).toBe(true);
  await page.goto('/ghost', BY_LINK);
  await expect(page.locator('#intro-host').getByRole('button', { name: /skip/i })).toBeVisible();
  await skipIntro(page);
  await page.locator('.choice').first().click({ timeout: 10_000 });
  await expect.poll(() => page.evaluate(() => document.getAnimations().some((a) => a.playState === 'running' && Number(a.effect?.getTiming().duration) > 300))).toBe(true);
});

test('Motion toggle overrides the OS: OS full motion + toggle off → no intro, everything still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/ghost');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  expect(await cssRunning(page)).toBe(true);
  await page.locator('[data-control="motion"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off');
  expect(await cssRunning(page)).toBe(false);
  await page.goto('/ghost', BY_LINK);
  await expect(page.locator('.play')).toBeVisible({ timeout: 3000 });
  await expect(page.locator('#intro-host')).toBeEmpty();
  await page.locator('.choice').first().click();
  await page.waitForTimeout(100);
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0);
});

for (const w of WIDTHS) {
  test(`intro + hallway screenshots at ${w.label}px`, async ({ page }) => {
    await page.setViewportSize({ width: w.width, height: w.height });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const check = watchErrors(page);
    await page.goto('/deep/lost/page');
    await page.waitForTimeout(2600);
    await page.screenshot({ path: `qa-screenshots/intro-404-${w.label}.png` });
    await page.waitForTimeout(3200);
    await page.screenshot({ path: `qa-screenshots/intro-fall-${w.label}.png` });
    await toHallway(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow, 'no horizontal scroll').toBe(false);
    await shoot(page, `hallway-${w.label}`);
    check();
  });
}
