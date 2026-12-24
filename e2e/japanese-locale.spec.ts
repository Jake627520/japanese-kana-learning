import { expect, test, type Page } from '@playwright/test';

const VOICEVOX_CREDIT = 'VOICEVOX:四国めたん';
const RAW_I18N_KEYS = [
  'nav.home',
  'nav.grid',
  'nav.jlpt',
  'nav.shadowing',
  'header.selectLanguage',
  'jlpt.explainTitle',
  'footer.voicevoxName',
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

async function expectNoRawI18nKeys(page: Page): Promise<void> {
  const bodyText = await page.locator('body').innerText();
  for (const key of RAW_I18N_KEYS) {
    expect(bodyText, `raw i18n key visible: ${key}`).not.toContain(key);
  }
}

async function expectHtmlLang(page: Page, lang: string): Promise<void> {
  await expect.poll(() => page.evaluate(() => document.documentElement.lang)).toBe(lang);
}

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  expect(overflow).toBe(true);
}

async function switchToJapanese(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Select Language' }).click();
  await page.getByRole('option', { name: /日本語/ }).click();
  await expectHtmlLang(page, 'ja');
}

test.describe('Japanese UI locale', () => {
  let runtimeErrors: string[] = [];

  test.beforeEach(async ({ page, baseURL }) => {
    const origin = new URL(baseURL ?? 'http://127.0.0.1:4173/japanese-kana-learning/').origin;
    runtimeErrors = collectRuntimeErrors(page, origin);
  });

  test.afterEach(() => {
    expect(runtimeErrors, runtimeErrors.join('\n')).toEqual([]);
  });

  test('switching to 日本語 updates lang, nav, and keeps the rest of the app usable', async ({
    page,
  }) => {
    await gotoHome(page);
    await expect(page.locator('aside').getByRole('button', { name: 'Select Language' })).toContainText('English');

    await switchToJapanese(page);

    await expect(page.locator('aside').getByRole('button', { name: '言語を選択' })).toContainText('日本語');
    for (const label of ['ホーム', '五十音図', 'JLPT練習', 'シャドーイング'] as const) {
      await expect(page.locator('aside').getByRole('button', { name: label, exact: true })).toBeVisible();
    }
    await expectNoRawI18nKeys(page);
    await expectVoicevoxOnceInFooter(page);

    await openDesktopTab(page, '五十音図');
    await expect(page.getByRole('heading', { name: 'ひらがな 五十音図', exact: true })).toBeVisible();
    await expectNoRawI18nKeys(page);

    await openDesktopTab(page, 'シャドーイング');
    await expect(page.getByRole('heading', { name: '日本語シャドーイング', exact: true })).toBeVisible();
    await expectVoicevoxOnceInFooter(page);
    await expectNoRawI18nKeys(page);

    await openDesktopTab(page, 'JLPT練習');
    await expect(page.getByText('JLPT文法問題集', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'JLPT N5 トピックを選ぶ', exact: true })).toBeVisible();

    const main = page.locator('main');
    await main.getByRole('button', { name: '文法クイズを始める (10)', exact: true }).click();
    await expect(page.getByText('問題: 1 / 10', { exact: true })).toBeVisible();

    const options = main.getByRole('button', { name: /^[1-4]\s/ });
    await expect(options).toHaveCount(4);
    await options.first().click();

    await expect(page.getByText('解説とメモ', { exact: true })).toBeVisible();
    const explanationCard = page.locator('main div.rounded-2xl').filter({ hasText: '解説とメモ' });
    await expect(explanationCard).toBeVisible();
    await expect
      .poll(async () => (await explanationCard.innerText()).replace('解説とメモ', '').trim().length)
      .toBeGreaterThan(20);
    await expect(page.getByText('解説を読み込めませんでした。')).toHaveCount(0);
    await expectNoRawI18nKeys(page);
    await expectVoicevoxOnceInFooter(page);
  });
});

test.describe('Japanese browser locale', () => {
  test.use({ locale: 'ja-JP' });

  let runtimeErrors: string[] = [];

  test.beforeEach(async ({ page, baseURL }) => {
    const origin = new URL(baseURL ?? 'http://127.0.0.1:4173/japanese-kana-learning/').origin;
    runtimeErrors = collectRuntimeErrors(page, origin);
  });

  test.afterEach(() => {
    expect(runtimeErrors, runtimeErrors.join('\n')).toEqual([]);
  });

  test('a ja-JP browser with no saved preference starts in Japanese', async ({ page }) => {
    await gotoHome(page);
    await expectHtmlLang(page, 'ja');
    await expect(page.locator('aside').getByRole('button', { name: 'ホーム', exact: true })).toBeVisible();
    await expect(page.locator('aside').getByRole('button', { name: 'JLPT練習', exact: true })).toBeVisible();
    await expectNoRawI18nKeys(page);
    await expectVoicevoxOnceInFooter(page);
  });
});

test.describe('Japanese mobile layout', () => {
  test.use({ viewport: { width: 428, height: 926 }, isMobile: true, hasTouch: true });

  let runtimeErrors: string[] = [];

  test.beforeEach(async ({ page, baseURL }) => {
    const origin = new URL(baseURL ?? 'http://127.0.0.1:4173/japanese-kana-learning/').origin;
    runtimeErrors = collectRuntimeErrors(page, origin);
  });

  test.afterEach(() => {
    expect(runtimeErrors, runtimeErrors.join('\n')).toEqual([]);
  });

  test('mobile 428x926 in Japanese has no horizontal overflow', async ({ page }) => {
    await gotoHome(page);
    await switchToJapanese(page);
    await expectNoHorizontalOverflow(page);

    const bottomNav = page.locator('div.lg\\:hidden.fixed');
    for (const label of ['ホーム', '五十音', 'クイズ', '復習'] as const) {
      await expect(bottomNav.getByRole('button', { name: label, exact: true })).toBeVisible();
    }
    await expectNoRawI18nKeys(page);
    expect(await voicevoxOccurrenceCount(page)).toBe(1);

    await bottomNav.getByRole('button', { name: '五十音', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'ひらがな 五十音図', exact: true })).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.locator('button[aria-haspopup="dialog"]').click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'シャドーイング', exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('heading', { name: '日本語シャドーイング', exact: true })).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.locator('button[aria-haspopup="dialog"]').click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'JLPT練習', exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('heading', { name: 'JLPT N5 トピックを選ぶ', exact: true })).toBeVisible();
    await expectNoHorizontalOverflow(page);
    await expectNoRawI18nKeys(page);
  });
});
