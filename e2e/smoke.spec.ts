import { expect, test, type Page } from '@playwright/test';

const VOICEVOX_CREDIT = 'VOICEVOX:四国めたん';
const DESKTOP_NAV = [
  'Home',
  'Kana Chart',
  'Kana Cards',
  'Writing Practice',
  'Kana Quiz',
  'Confusables',
  'Review Hub',
  'Special Sounds',
  'JLPT Practice',
  'Shadowing',
  'Chat Lessons',
] as const;

function isAppOrigin(url: string, origin: string): boolean {
  try {
    return new URL(url).origin === origin;
  } catch {
    return false;
  }
}

function collectRuntimeErrors(page: Page, origin: string): string[] {
  const errors: string[] = [];

  page.on('pageerror', (error) => {
    errors.push(`pageerror: ${error.message}`);
  });

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(`console.error: ${message.text()}`);
    }
  });

  page.on('requestfailed', (request) => {
    if (!isAppOrigin(request.url(), origin)) return;
    const reason = request.failure()?.errorText ?? 'failed';
    if (reason === 'net::ERR_ABORTED') return;
    errors.push(`requestfailed: ${request.url()} (${reason})`);
  });

  page.on('response', (response) => {
    if (!isAppOrigin(response.url(), origin)) return;
    if (response.status() >= 400) {
      errors.push(`http ${response.status()}: ${response.url()}`);
    }
  });

  return errors;
}

async function gotoHome(page: Page): Promise<void> {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
}

async function openDesktopTab(page: Page, label: string): Promise<void> {
  await page.locator('aside').getByRole('button', { name: label, exact: true }).click();
}

async function voicevoxOccurrenceCount(page: Page): Promise<number> {
  const bodyText = await page.locator('body').innerText();
  return bodyText.split(VOICEVOX_CREDIT).length - 1;
}

async function expectVoicevoxOnceInFooter(page: Page): Promise<void> {
  expect(await voicevoxOccurrenceCount(page)).toBe(1);
  const footerText = await page.locator('footer').innerText();
  expect(footerText.split(VOICEVOX_CREDIT).length - 1).toBe(1);
}

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  expect(overflow).toBe(true);
}

async function expectMobileBottomNav(page: Page): Promise<void> {
  const bottomNav = page.locator('div.lg\\:hidden.fixed');
  for (const label of ['Home', 'Chart', 'Quiz', 'Review'] as const) {
    await expect(bottomNav.getByRole('button', { name: label, exact: true })).toBeVisible();
  }
  await expect(page.locator('button[aria-haspopup="dialog"]')).toBeVisible();
}

async function openMobileMoreAndSelect(page: Page, label: string): Promise<void> {
  await page.locator('button[aria-haspopup="dialog"]').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: label, exact: true }).click();
  await expect(dialog).toBeHidden();
}

test.describe('Japanese kana learning smoke', () => {
  let runtimeErrors: string[] = [];

  test.beforeEach(async ({ page, baseURL }) => {
    const origin = new URL(baseURL ?? 'http://127.0.0.1:4173/japanese-kana-learning/').origin;
    runtimeErrors = collectRuntimeErrors(page, origin);
  });

  test.afterEach(() => {
    expect(runtimeErrors, runtimeErrors.join('\n')).toEqual([]);
  });

  test('home loads with kana navigation and no console errors', async ({ page }) => {
    await gotoHome(page);

    const aside = page.locator('aside');
    for (const label of ['Home', 'Kana Chart', 'JLPT Practice', 'Shadowing'] as const) {
      await expect(aside.getByRole('button', { name: label, exact: true })).toBeVisible();
    }
    for (const label of DESKTOP_NAV) {
      await expect(aside.getByRole('button', { name: label, exact: true })).toBeVisible();
    }

    await openDesktopTab(page, 'Kana Chart');
    await expect(
      page.getByRole('heading', { name: 'Hiragana Kana Chart', exact: true }),
    ).toBeVisible();

    const kanaCells = page.locator('main [role="button"][tabindex="0"]');
    await expect(kanaCells.first()).toBeVisible();
    expect(await kanaCells.count()).toBeGreaterThanOrEqual(46);
  });

  test('VOICEVOX attribution appears exactly once, in the footer, on home and shadowing', async ({
    page,
  }) => {
    await gotoHome(page);
    await expectVoicevoxOnceInFooter(page);

    await openDesktopTab(page, 'Shadowing');
    await expect(
      page.getByRole('heading', { name: 'Japanese Shadowing Drill', exact: true }),
    ).toBeVisible();
    await expectVoicevoxOnceInFooter(page);
  });

  test('shadowing view renders without errors', async ({ page }) => {
    await gotoHome(page);
    await openDesktopTab(page, 'Shadowing');

    await expect(
      page.getByRole('heading', { name: 'Japanese Shadowing Drill', exact: true }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'All Sentences (18)', exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: "Today's Picks (3)", exact: true })).toBeVisible();
    await expect(
      page.getByRole('button', { name: '1. Listen to Native Clip', exact: true }),
    ).toBeVisible();
  });

  test('JLPT quiz: N5–N3 levels, start quiz and answer an option', async ({ page }) => {
    await gotoHome(page);
    await openDesktopTab(page, 'JLPT Practice');
    await expect(page.getByText('JLPT Grammar Bank', { exact: true })).toBeVisible();

    const main = page.locator('main');
    for (const level of ['N5', 'N4', 'N3'] as const) {
      await main.getByRole('button', { name: level, exact: true }).click();
      await expect(
        page.getByRole('heading', { name: `JLPT ${level} Select Topic`, exact: true }),
      ).toBeVisible();
    }

    await main.getByRole('button', { name: 'Start Grammar Quiz (10)', exact: true }).click();
    await expect(page.getByText('Questions: 1 / 10', { exact: true })).toBeVisible();

    const options = main.getByRole('button', { name: /^[1-4]\s/ });
    await expect(options).toHaveCount(4);
    await options.first().click();

    await expect(page.getByText(/^(Correct|Incorrect\.)/)).toBeVisible();
    await expect(page.getByRole('button', { name: /Next Question/ })).toBeVisible();
    await expect(options.nth(0)).toBeDisabled();
    await expect(options.nth(1)).toBeDisabled();
    await expect(options.nth(2)).toBeDisabled();
    await expect(options.nth(3)).toBeDisabled();
  });

  test('curriculum catalog shows 24 Foundation lessons', async ({ page }) => {
    await gotoHome(page);
    await openDesktopTab(page, 'Curriculum');
    await expect(page.getByTestId('curriculum-catalog-view')).toBeVisible();
    await expect(page.getByTestId('enter-lesson-btn-lesson-f01-writing-systems')).toBeVisible();
    await expect(page.locator('[data-testid^="lesson-card-"]')).toHaveCount(24);
    await expect(page.locator('[data-testid^="enter-lesson-btn-"]')).toHaveCount(24);
  });

  test('opening Lesson F01 from the catalog works', async ({ page }) => {
    await gotoHome(page);
    await openDesktopTab(page, 'Curriculum');
    await page.getByTestId('enter-lesson-btn-lesson-f01-writing-systems').click();
    await expect(page.getByTestId('curriculum-lesson-view')).toBeVisible();
    await expect(
      page.getByRole('heading', {
        name: 'Lesson 1: Japanese Writing Systems: Roles of Kanji, Hiragana & Katakana',
      }),
    ).toBeVisible();
    await expect(page.getByTestId('beta-badge')).toBeVisible();
  });
});

test.describe('mobile layout', () => {
  test.use({ viewport: { width: 428, height: 926 }, isMobile: true, hasTouch: true });

  let runtimeErrors: string[] = [];

  test.beforeEach(async ({ page, baseURL }) => {
    const origin = new URL(baseURL ?? 'http://127.0.0.1:4173/japanese-kana-learning/').origin;
    runtimeErrors = collectRuntimeErrors(page, origin);
  });

  test.afterEach(() => {
    expect(runtimeErrors, runtimeErrors.join('\n')).toEqual([]);
  });

  test('mobile 428x926 renders without horizontal overflow and navigation stays usable', async ({
    page,
  }) => {
    await gotoHome(page);
    await expectNoHorizontalOverflow(page);
    await expectMobileBottomNav(page);
    expect(await voicevoxOccurrenceCount(page)).toBe(1);

    await page
      .locator('div.lg\\:hidden.fixed')
      .getByRole('button', { name: 'Chart', exact: true })
      .click();
    await expect(
      page.getByRole('heading', { name: 'Hiragana Kana Chart', exact: true }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await expectMobileBottomNav(page);
    expect(await voicevoxOccurrenceCount(page)).toBe(1);

    await openMobileMoreAndSelect(page, 'Shadowing');
    await expect(
      page.getByRole('heading', { name: 'Japanese Shadowing Drill', exact: true }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await expectMobileBottomNav(page);
    expect(await voicevoxOccurrenceCount(page)).toBe(1);

    await openMobileMoreAndSelect(page, 'JLPT Practice');
    await expect(
      page.getByRole('heading', { name: 'JLPT N5 Select Topic', exact: true }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await expectMobileBottomNav(page);
    expect(await voicevoxOccurrenceCount(page)).toBe(1);
  });
});
