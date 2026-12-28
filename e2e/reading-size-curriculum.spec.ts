import { expect, test, type Locator, type Page } from '@playwright/test';

const LESSON_HASH = '#curriculum/lesson-f01-writing-systems';
const CATALOG_HASH = '#curriculum';

async function fontSizePx(locator: Locator): Promise<number> {
  await expect(locator).toBeVisible();
  const raw = await locator.evaluate((el) => getComputedStyle(el).fontSize);
  const px = Number.parseFloat(raw);
  expect(Number.isFinite(px), `unreadable font-size: ${raw}`).toBe(true);
  return px;
}

async function curriculumBodyPx(page: Page): Promise<number> {
  return page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    const token = style.getPropertyValue('--text-curriculum-body').trim();
    const value = Number.parseFloat(token);
    if (token.endsWith('rem')) return value * Number.parseFloat(style.fontSize);
    if (token.endsWith('px')) return value;
    return Number.NaN;
  });
}

async function openWithReadingSize(page: Page, size: 'standard' | 'large', hash: string): Promise<void> {
  await page.goto(`./?readingSize=${size}${hash}`);
  await expect.poll(() => page.evaluate(() => document.documentElement.getAttribute('data-reading-size'))).toBe(size);
}

test.describe('Curriculum reading-size font scaling', () => {
  test('defaults to standard 16px, still switches tiers, and respects a stored preference', async ({
    page,
  }) => {
    await page.goto(`./${LESSON_HASH}`);
    const root = page.locator('html');
    await expect(root).toHaveAttribute('data-reading-size', 'standard');
    await expect.poll(() => curriculumBodyPx(page)).toBe(16);
    await expect(page.getByTestId('reading-size-standard')).toHaveAttribute('aria-pressed', 'true');

    await page.getByTestId('reading-size-comfort').click();
    await expect.poll(() => curriculumBodyPx(page)).toBe(18);

    await page.getByTestId('reading-size-large').click();
    await expect.poll(() => curriculumBodyPx(page)).toBe(20);

    await page.evaluate(() => localStorage.setItem('kana-reading-size', 'comfort'));
    await page.reload();
    await expect(page.getByTestId('reading-size-comfort')).toHaveAttribute('aria-pressed', 'true');
    await expect(root).not.toHaveAttribute('data-reading-size');
    await expect.poll(() => curriculumBodyPx(page)).toBe(18);
  });

  test('prerequisite heading, card title, and description grow from standard to large', async ({
    page,
  }) => {
    await openWithReadingSize(page, 'standard', LESSON_HASH);
    await expect(page.getByTestId('curriculum-lesson-view')).toBeVisible();
    await expect(page.getByTestId('prerequisite-list')).toBeVisible();

    const standard = {
      heading: await fontSizePx(page.getByTestId('prerequisite-list-heading')),
      title: await fontSizePx(page.getByTestId('prerequisite-card-title').first()),
      desc: await fontSizePx(page.getByTestId('prerequisite-card-desc').first()),
    };

    await openWithReadingSize(page, 'large', LESSON_HASH);
    await expect(page.getByTestId('prerequisite-list')).toBeVisible();

    const large = {
      heading: await fontSizePx(page.getByTestId('prerequisite-list-heading')),
      title: await fontSizePx(page.getByTestId('prerequisite-card-title').first()),
      desc: await fontSizePx(page.getByTestId('prerequisite-card-desc').first()),
    };

    expect(large.heading, 'prerequisite heading').toBeGreaterThan(standard.heading);
    expect(large.title, 'prerequisite card title').toBeGreaterThan(standard.title);
    expect(large.desc, 'prerequisite card description').toBeGreaterThan(standard.desc);
  });

  test('lesson summary, practice links, and catalog card description also scale', async ({
    page,
  }) => {
    await openWithReadingSize(page, 'standard', LESSON_HASH);
    await expect(page.getByTestId('lesson-summary-view')).toBeVisible();
    const standard = {
      summary: await fontSizePx(page.getByTestId('lesson-summary-heading')),
      summaryBody: await fontSizePx(page.getByTestId('lesson-summary-body')),
      practice: await fontSizePx(page.getByTestId('practice-links-heading')),
      catalogDesc: 0,
    };

    await openWithReadingSize(page, 'standard', CATALOG_HASH);
    await expect(page.getByTestId('curriculum-catalog-view')).toBeVisible();
    standard.catalogDesc = await fontSizePx(page.getByTestId('catalog-card-desc').first());

    await openWithReadingSize(page, 'large', LESSON_HASH);
    await expect(page.getByTestId('lesson-summary-view')).toBeVisible();
    const large = {
      summary: await fontSizePx(page.getByTestId('lesson-summary-heading')),
      summaryBody: await fontSizePx(page.getByTestId('lesson-summary-body')),
      practice: await fontSizePx(page.getByTestId('practice-links-heading')),
      catalogDesc: 0,
    };

    await openWithReadingSize(page, 'large', CATALOG_HASH);
    await expect(page.getByTestId('curriculum-catalog-view')).toBeVisible();
    large.catalogDesc = await fontSizePx(page.getByTestId('catalog-card-desc').first());

    expect(large.summary, 'lesson summary heading').toBeGreaterThan(standard.summary);
    expect(large.summaryBody, 'lesson summary body').toBeGreaterThan(standard.summaryBody);
    expect(large.practice, 'practice links heading').toBeGreaterThan(standard.practice);
    expect(large.catalogDesc, 'catalog card description').toBeGreaterThan(standard.catalogDesc);
  });
});
