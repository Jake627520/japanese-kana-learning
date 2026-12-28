import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { WritingPracticeView } from './WritingPracticeView';
import { I18nContext, translate, translateAroundCount } from '../i18n';
import { messages } from '../test/dictionaries';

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

function renderHtml(ui: React.ReactElement, lang: 'zh-TW' | 'en' = 'zh-TW') {
  return renderToStaticMarkup(
    <I18nContext.Provider value={createI18nValue(lang)}>
      {ui}
    </I18nContext.Provider>
  );
}

describe('WritingPracticeView Component & Vector Stroke Renderer Gate', () => {
  it('renders vector stroke renderer for Hiragana "あ" with full step controls and attribution', () => {
    const html = renderHtml(<WritingPracticeView initialKanaId="h_a" />);

    // Character and romaji
    expect(html).toContain('a');

    // SVG vector exists
    expect(html).toContain('data-testid="kana-stroke-vector-svg"');
    expect(html).toContain('viewBox="0 0 109 109"');

    // Control buttons exist
    expect(html).toContain('data-testid="stroke-prev-btn"');
    expect(html).toContain('data-testid="stroke-next-btn"');
    expect(html).toContain('data-testid="stroke-play-all-btn"');
    expect(html).toContain('data-testid="stroke-replay-btn"');
    expect(html).toContain('data-testid="stroke-toggle-numbers-btn"');
    expect(html).toContain('data-testid="stroke-speed-btn"');

    // Step indicator: Hiragana "あ" has 3 strokes
    expect(html).toContain('data-testid="stroke-step-indicator"');
    expect(html).toContain('筆畫進度：3 / 3');

    // Number dots rendered
    expect(html).toContain('序號');

    // Legal attribution to KanjiVG & Ulrich Apel
    expect(html).toContain('KanjiVG (CC BY-SA 3.0)');
    expect(html).toContain('Ulrich Apel');
  });

  it('renders vector stroke renderer for Katakana "ア" with KanjiVG vector paths', () => {
    const html = renderHtml(
      <WritingPracticeView
        allowedKanaIds={['k_a', 'k_i', 'k_u', 'k_e', 'k_o']}
        initialKanaId="k_a"
      />
    );

    // Indicator: Katakana "ア" has 2 strokes
    expect(html).toContain('data-testid="stroke-step-indicator"');
    expect(html).toContain('筆畫進度：2 / 2');

    // SVG vector exists
    expect(html).toContain('data-testid="kana-stroke-vector-svg"');

    // Shows Katakana stroke notice and KanjiVG badge
    expect(html).toContain('KanjiVG 授權');
    expect(html).toContain('筆畫數：2 畫');
    expect(html).toContain('KanjiVG (CC BY-SA 3.0)');
  });

  it('maintains zero automated stroke scoring policy on canvas', () => {
    const html = renderHtml(<WritingPracticeView initialKanaId="h_a" />);

    // Canvas exists and has crosshair touch-none class
    expect(html).toContain('<canvas');
    expect(html).toContain('touch-none');

    // Strict pedagogical policy: No automated scoring percentages or AI grading badges
    expect(html).not.toContain('自動評分');
    expect(html).not.toContain('辨識度：');
    expect(html).not.toContain('準確率：');
    expect(html).not.toContain('評分門檻');

    // Self-directed mark as mastered button exists
    expect(html).toContain('標記為已精通');
  });

  it('preserves contextual return button when onBackToLesson is provided', () => {
    const html = renderHtml(
      <WritingPracticeView
        allowedKanaIds={['h_a', 'h_i']}
        onBackToLesson={() => {}}
        sourceLessonTitle="第 5 課：あ・か行平假名"
      />
    );

    expect(html).toContain('課程脈絡手寫練習');
    expect(html).toContain('來源課程：第 5 課：あ・か行平假名');
    expect(html).toContain('返回課程：第 5 課：あ・か行平假名');
    expect(html).toContain('1 / 2');
  });

  it('renders proper empty state when allowedKanaIds has no matches', () => {
    const html = renderHtml(
      <WritingPracticeView
        allowedKanaIds={['invalid_target_1']}
        onBackToLesson={() => {}}
        sourceLessonTitle="無效課程"
      />
    );

    expect(html).toContain('未找到指定之課程假名項目');
    expect(html).toContain('返回課程：無效課程');
  });
});
