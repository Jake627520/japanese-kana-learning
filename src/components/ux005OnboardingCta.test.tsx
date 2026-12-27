import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nContext, Language, translate, translateAroundCount } from '../i18n';
import { messages } from '../test/dictionaries';
import { TodayPlanCard, resolveFirstTimePlanDestination } from './TodayPlanCard';
import { ALL_LEARNABLE_KANA } from '../data/kanaData';
import { UserProgress } from '../types';
import { markLessonCompleted, markLessonVisited } from '../utils/curriculumProgress';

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

const EMPTY_PROGRESS: UserProgress = {
  masteredKanaIds: [],
  wrongKanaIds: [],
  streakDays: 0,
  lastStudyDate: '2026-11-25',
};

describe('UX-005: 首訪導引 CTA 路由策略與公開模式隔離', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('1. 首次使用者（本機預覽模式 24 課存在）：主要 CTA 導向 F01，且先不顯示跟讀任務', () => {
    const dest = resolveFirstTimePlanDestination(EMPTY_PROGRESS, 24);
    expect(dest.mode).toBe('lesson');
    expect(dest.lessonId).toBe('lesson-f01-writing-systems');

    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <TodayPlanCard
          progress={EMPTY_PROGRESS}
          allKana={ALL_LEARNABLE_KANA}
          onNavigate={noop}
          onStartCurriculumLesson={noop}
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('data-testid="today-plan-start-f01-btn"');
    // 全新零基礎使用者在未完成任何假名或課程前不應提前出現跟讀任務
    expect(html).not.toContain('data-testid="today-plan-step-shadowing"');
  });

  it('2. 已有進度的回訪使用者（無錯題與到期複習）：導向下一課或近期課程而非重回 F01', () => {
    markLessonVisited('lesson-f01-writing-systems');
    markLessonCompleted('lesson-f01-writing-systems');
    const returningProgress: UserProgress = {
      masteredKanaIds: ['h_a', 'h_i', 'h_u', 'h_e', 'h_o'],
      wrongKanaIds: [],
      streakDays: 2,
      lastStudyDate: '2026-11-25',
    };

    const dest = resolveFirstTimePlanDestination(returningProgress, 24);
    expect(dest.mode).toBe('lesson');
    expect(dest.lessonId).not.toBe('lesson-f01-writing-systems');
  });

  it('3. 公開模式空註冊表 (authoredCount = 0)：不得導向未公開之 F01，應導向可用的五十音/單元', () => {
    const dest = resolveFirstTimePlanDestination(EMPTY_PROGRESS, 0);
    expect(dest.mode).toBe('grid');
    expect(dest.lessonId).toBeUndefined();
  });
});
