import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nContext, Language, translate, translateAroundCount } from '../i18n';
import { messages } from '../test/dictionaries';
import { HomeDashboard } from './HomeDashboard';
import { Navigation } from './Navigation';
import { ReviewView } from './ReviewView';
import { ProgressDashboardView } from './academy/ProgressDashboardView';
import { WritingPracticeView } from './WritingPracticeView';
import { PracticalInputAssessment } from './curriculum/PracticalInputAssessment';
import { CapstoneAssessmentView } from './curriculum/CapstoneAssessmentView';
import { PracticalListeningAssessment } from './curriculum/PracticalListeningAssessment';
import { resetStudyProgressOnly } from './academy/SettingsView';
import { ALL_LEARNABLE_KANA } from '../data/kanaData';
import { getStoredProgress } from '../utils/storage';
import { LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT } from '../data/curriculum/foundation/lessonF24FoundationCapstoneAssessment';
import { UserProgress } from '../types';

const noop = () => {};

const createI18nValue = (lang: Language = 'zh-TW') => {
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

describe('Checkpoint 5 (UX-006, UX-007, UX-008, UX-009, UX-010, UX-012, UX-021, UX-022)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('UX-006: Navigation 作用中分頁具備 aria-current，Dashboard 晶片與 Progress 單元卡皆為原生 button，Review 卡片支援鍵盤角色', () => {
    const navHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <Navigation currentTab="curriculum" onSelectTab={noop} wrongCount={1} />
      </I18nContext.Provider>
    );
    expect(navHtml).toContain('aria-current="page"');

    const progressWithItems: UserProgress = {
      masteredKanaIds: ['h_a'],
      wrongKanaIds: ['h_ki'],
      streakDays: 2,
      lastStudyDate: '2026-11-25',
      reviewStates: {
        h_a: {
          kanaId: 'h_a',
          reviewLevel: 1,
          correctCount: 1,
          wrongCount: 0,
          lastReviewedAt: '2020-01-01T00:00:00.000Z',
          nextReviewAt: '2020-01-02T00:00:00.000Z',
        },
      },
    };
    const dashHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <HomeDashboard
          progress={progressWithItems}
          allKana={ALL_LEARNABLE_KANA}
          onNavigate={noop}
          onStartStudyKana={noop}
        />
      </I18nContext.Provider>
    );
    expect(dashHtml).toMatch(/<button[^>]*data-testid="home-weak-chip-h_ki"/);

    const progHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <ProgressDashboardView progress={progressWithItems} onNavigate={noop} />
      </I18nContext.Provider>
    );
    expect(progHtml).toMatch(/<button[^>]*data-testid="legacy-unit-toggle-u0"/);

    const reviewHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <ReviewView
          allKana={ALL_LEARNABLE_KANA}
          progress={progressWithItems}
          onProgressChange={noop}
          onStartStudyKana={noop}
        />
      </I18nContext.Provider>
    );
    expect(reviewHtml).toContain('role="button"');
    expect(reviewHtml).toContain('tabindex="0"');
  });

  it('UX-007: Capstone、PracticalListening、PracticalInput 應對齊系統 CSS 主題變數而非寫死白底與 dark: 系統偏好', () => {
    const capHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('en')}>
        <CapstoneAssessmentView
          lessonId="lesson-f24-foundation-capstone-assessment"
          items={LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.assessmentItems.slice(0, 1)}
        />
      </I18nContext.Provider>
    );
    const lisHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('en')}>
        <PracticalListeningAssessment />
      </I18nContext.Provider>
    );
    const inpHtml = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('en')}>
        <PracticalInputAssessment />
      </I18nContext.Provider>
    );

    expect(capHtml).not.toContain('bg-slate-50 dark:bg-slate-900');
    expect(lisHtml).not.toContain('bg-white dark:bg-slate-900');
    expect(inpHtml).not.toContain('bg-white dark:bg-slate-900');
    expect(lisHtml).toContain('var(--paper-bg)');
    expect(inpHtml).toContain('var(--paper-bg)');
  });

  it('UX-008: WritingPracticeView 獨立分頁提供平假名/片假名切換鈕，允許直接切換練習 92 個基本假名', () => {
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <WritingPracticeView initialKanaId="k_a" />
      </I18nContext.Provider>
    );
    expect(html).toContain('data-testid="writing-script-tab-hiragana"');
    expect(html).toContain('data-testid="writing-script-tab-katakana"');
    expect(html).toContain('ア');
  });

  it('UX-009: PracticalInputAssessment 明確標示作答模式與輸入法提示', () => {
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <PracticalInputAssessment />
      </I18nContext.Provider>
    );
    expect(html).toContain('data-testid="input-mode-banner"');
  });

  it('UX-010: HomeDashboard 7 日趨勢圖表 aria-label 應包含實際數字並附無障礙數據表格', () => {
    localStorage.setItem(
      'learning-events-v1',
      JSON.stringify([{ id: 'ev-1', type: 'quiz_answer', correct: true, timestamp: Date.now() }])
    );
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <HomeDashboard
          progress={{
            masteredKanaIds: ['h_a'],
            wrongKanaIds: [],
            streakDays: 1,
            lastStudyDate: '2026-11-25',
          }}
          allKana={ALL_LEARNABLE_KANA}
          onNavigate={noop}
          onStartStudyKana={noop}
        />
      </I18nContext.Provider>
    );
    expect(html).toContain('data-testid="trend-sr-table"');
    expect(html).toMatch(/aria-label="[^"]*\d/);
  });

  it('UX-012: 全新使用者初始 streakDays 沿用公開版預設，ProgressDashboard 顯示該天數', () => {
    const fresh = getStoredProgress();
    expect(fresh.streakDays).toBe(1);

    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <ProgressDashboardView progress={fresh} onNavigate={noop} />
      </I18nContext.Provider>
    );
    expect(html).toContain('data-testid="progress-streak-value"');
    expect(html).toContain('>1 <span');
  });

  it('UX-021: SettingsView 重置應僅清除學習進度金鑰，保留使用者語言與主題偏好', () => {
    localStorage.setItem('kana_learning_language', 'en');
    localStorage.setItem('kana-theme', 'yagaku');
    localStorage.setItem('ai_japanese_learning_progress_v1', JSON.stringify({ masteredKanaIds: ['h_a'] }));
    localStorage.setItem('curriculum_progress_v1', JSON.stringify({ completedLessons: ['f01'] }));

    resetStudyProgressOnly();

    expect(localStorage.getItem('kana_learning_language')).toBe('en');
    expect(localStorage.getItem('kana-theme')).toBe('yagaku');
    expect(localStorage.getItem('ai_japanese_learning_progress_v1')).toBeNull();
    expect(localStorage.getItem('curriculum_progress_v1')).toBeNull();
  });

  it('UX-022: 零活動新手開啟 HomeDashboard 時應收合空白分析卡並為跟讀預覽顯示羅馬音提示', () => {
    const fresh = getStoredProgress();
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <HomeDashboard
          progress={fresh}
          allKana={ALL_LEARNABLE_KANA}
          onNavigate={noop}
          onStartStudyKana={noop}
        />
      </I18nContext.Provider>
    );
    expect(html).toContain('data-testid="home-analytics-empty-collapse"');
    expect(html).not.toContain('data-testid="trend-sr-table"');
    expect(html).toContain('data-testid="shadowing-preview-romaji"');
  });
});
