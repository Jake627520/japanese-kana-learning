import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PracticeLinksView } from './PracticeLinksView';
import { WritingPracticeView } from '../WritingPracticeView';
import { ConfusableView } from '../ConfusableView';
import { ShadowingView } from '../ShadowingView';
import { PILOT_VOWELS_LESSON } from '../../data/curriculum/pilots/pilotVowels';
import { PracticeContext } from '../../types';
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

describe('Contextual Practice Integration (Part C)', () => {
  it('PracticeLinksView 應能正確渲染練習工坊連結', () => {
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <PracticeLinksView
          practiceActivities={PILOT_VOWELS_LESSON.practiceActivities}
          onNavigate={noop}
          lesson={PILOT_VOWELS_LESSON}
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('整合練習工坊');
    expect(html).toContain('五十音圖');
    expect(html).toContain('手寫畫布');
    expect(html).toContain('易混辨析');
    expect(html).toContain('跟讀工坊');
  });

  it('WritingPracticeView 在傳入 allowedKanaIds 時正確過濾並呈現返回按鈕', () => {
    const onBack = vi.fn();
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <WritingPracticeView
          allowedKanaIds={['k_a', 'k_i', 'k_u', 'k_e', 'k_o']}
          onBackToLesson={onBack}
          sourceLessonTitle="第 11 課：ア〜タ行片假名"
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('課程脈絡手寫練習');
    expect(html).toContain('來源課程：第 11 課：ア〜タ行片假名');
    expect(html).toContain('返回課程：第 11 課：ア〜タ行片假名');
    // Total count should be 5 (filtered to the 5 katakana)
    expect(html).toContain('1 / 5');
  });

  it('ConfusableView 在傳入 onBackToLesson 時正確呈現課程返回按鈕', () => {
    const onBack = vi.fn();
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <ConfusableView
          onBackToLesson={onBack}
          sourceLessonTitle="第 13 課：ヤ〜ワ行與特殊片假名"
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('易混辨析');
    expect(html).toContain('第 13 課：ヤ〜ワ行與特殊片假名');
    expect(html).toContain('返回課程：第 13 課：ヤ〜ワ行與特殊片假名');
  });

  it('WritingPracticeView 在傳入全無效 allowedKanaIds 時呈現空狀態而非靜默回退', () => {
    const onBack = vi.fn();
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <WritingPracticeView
          allowedKanaIds={['invalid_nonexistent_1', 'invalid_nonexistent_2']}
          onBackToLesson={onBack}
          sourceLessonTitle="無效課程測試"
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('未找到指定之課程假名項目');
    expect(html).toContain('返回課程：無效課程測試');
  });

  it('ShadowingView 在傳入 onBackToLesson 時正確呈現課程返回按鈕', () => {
    const onBack = vi.fn();
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <ShadowingView
          onBackToLesson={onBack}
          sourceLessonTitle="第 22 課：影子跟讀工作坊"
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('跟讀練習');
    expect(html).toContain('第 22 課：影子跟讀工作坊');
    expect(html).toContain('返回課程：第 22 課：影子跟讀工作坊');
  });
});
