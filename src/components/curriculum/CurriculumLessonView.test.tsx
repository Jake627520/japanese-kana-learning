import { describe, it, expect, vi, beforeEach } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CurriculumLessonView } from './CurriculumLessonView';
import { CurriculumCatalogView } from './CurriculumCatalogView';
import { PILOT_VOWELS_LESSON } from '../../data/curriculum/pilots/pilotVowels';
import { PILOT_SPECIAL_SOUNDS_LESSON } from '../../data/curriculum/pilots/pilotSpecialSounds';
import { I18nContext, translate, translateAroundCount } from '../../i18n';
import { messages } from '../../test/dictionaries';

const noop = () => {};

const createI18nValue = (lang: 'zh-TW' | 'en' = 'zh-TW') => {
  const dict = messages(lang);
  return {
    language: lang,
    setLanguage: noop,
    pendingLanguage: null,
    failedLanguage: null,
    dismissLanguageError: noop,
    t: (path: string, params?: Record<string, string | number>) => translate(dict, path, params),
    tAroundCount: (path: string, count: number) => translateAroundCount(dict, path, count),
  };
};

const renderCurriculumLesson = (lesson = PILOT_VOWELS_LESSON, lang: 'zh-TW' | 'en' = 'zh-TW') => {
  const value = createI18nValue(lang);
  return renderToStaticMarkup(
    createElement(
      I18nContext.Provider,
      { value },
      createElement(CurriculumLessonView, {
        lesson,
        onBack: noop,
        onNavigate: noop,
        onSelectLesson: noop,
      })
    )
  );
};

const renderCurriculumCatalog = (lang: 'zh-TW' | 'en' = 'zh-TW') => {
  const value = createI18nValue(lang);
  return renderToStaticMarkup(
    createElement(
      I18nContext.Provider,
      { value },
      createElement(CurriculumCatalogView, {
        onNavigate: noop,
      })
    )
  );
};

describe('CurriculumLessonView 引導式課程渲染器', () => {
  it('正確渲染課程標題、副標題與審核中標記', () => {
    const html = renderCurriculumLesson(PILOT_VOWELS_LESSON);
    expect(html).toContain('五大基礎母音');
    expect(html).toContain('Beta');
    expect(html).toContain('FOUNDATION');
  });

  it('渲染所有 8 個教學步驟區塊', () => {
    const html = renderCurriculumLesson(PILOT_SPECIAL_SOUNDS_LESSON);
    // 1. Header
    expect(html).toContain('第 16 課：特殊音入門');
    // 2. Can-Do
    expect(html).toContain('Can-Do 學習目標與核心能力');
    // 3. Prerequisites & Taxonomy
    expect(html).toContain('關聯知識點與先修概念');
    // 4. Teaching Sections
    expect(html).toContain('發音生理與口型');
    // 5. Original Examples & Sentences
    expect(html).toContain('原創教學例詞與完整語境例句');
    expect(html).toContain('完整語境例句');
    expect(html).toContain('きって');
    expect(html).toContain('きって を かいます。');
    // 6. Common Mistakes
    expect(html).toContain('初學者常見誤區與對比矯正');
    expect(html).toContain('典型混淆／錯誤');
    expect(html).toContain('正確認知／發音');
    // 7. Practice Toolkit Links
    expect(html).toContain('整合練習工坊');
    expect(html).toContain('五十音圖');
    // 8. Assessment & Summary
    expect(html).toContain('隨堂理解度評量');
    expect(html).toContain('課程複習與結業標記');
  });

  it('英文環境下正確退回或呈現英文內容', () => {
    const html = renderCurriculumLesson(PILOT_VOWELS_LESSON, 'en');
    expect(html).toContain('Five Core Vowels');
    expect(html).toContain('FOUNDATION');
  });
});

describe('CurriculumCatalogView 課程目錄渲染', () => {
  it('在本地環境中渲染試點課程卡片', () => {
    const html = renderCurriculumCatalog('zh-TW');
    expect(html).toContain('Japanese Learning Academy 課程體系');
    expect(html).toContain('Beta');
    expect(html).toContain('lesson-pilot-vowels');
    expect(html).toContain('lesson-pilot-special-sounds');
    expect(html).toContain('lesson-pilot-confusable');
  });
});
