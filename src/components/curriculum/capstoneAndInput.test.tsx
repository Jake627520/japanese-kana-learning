import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  calculateDomainDiagnostics,
  resolveQuestionDomain,
  CAPSTONE_DOMAINS,
} from '../../utils/capstoneDiagnostic';
import { JapaneseInputPractice } from './JapaneseInputPractice';
import { CapstoneAssessmentView } from './CapstoneAssessmentView';
import { LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT } from '../../data/curriculum/foundation/lessonF24FoundationCapstoneAssessment';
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

describe('CHG-026: Capstone Diagnostic & Interactive IME Tests', () => {
  it('calculateDomainDiagnostics 應精準計算 7 大領域得分並產出確定性補救建議', () => {
    const items = LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.assessmentItems;
    expect(items.length).toBe(30);

    // 模擬：答對所有 hiragana (5題)，答錯所有 katakana (5題)
    const selectedOptions: Record<string, string> = {};
    for (const item of items) {
      const isHiragana = item.id.startsWith('q-f24-hir');
      const correctOpt = item.options.find((o) => o.isCorrect)!;
      const wrongOpt = item.options.find((o) => !o.isCorrect)!;

      if (isHiragana) {
        selectedOptions[item.id] = correctOpt.id;
      } else {
        selectedOptions[item.id] = wrongOpt.id;
      }
    }

    const diag = calculateDomainDiagnostics(items, selectedOptions);

    expect(diag.totalQuestions).toBe(30);
    expect(diag.domainDiagnostics.hiragana.percentage).toBe(100);
    expect(diag.domainDiagnostics.hiragana.masteryLevel).toBe('MASTERY');

    expect(diag.domainDiagnostics.katakana.percentage).toBe(0);
    expect(diag.domainDiagnostics.katakana.masteryLevel).toBe('NEEDS_REVIEW');
    expect(diag.weakestDomains).toContain('katakana');

    // Katakana 推薦補救課程應包含 F11-F14
    expect(diag.domainDiagnostics.katakana.recommendedLessonIds).toContain(
      'lesson-f11-katakana-a-ka-sa-ta-rows'
    );
    expect(diag.recommendedLessonIds).toContain('lesson-f11-katakana-a-ka-sa-ta-rows');
  });

  it('resolveQuestionDomain 應正確映射題目至對應領域', () => {
    expect(resolveQuestionDomain('q-f24-hir-01')).toBe('hiragana');
    expect(resolveQuestionDomain('q-f24-kat-02')).toBe('katakana');
    expect(resolveQuestionDomain('q-f24-spe-03')).toBe('special-sounds');
    expect(resolveQuestionDomain('q-f24-lis-04')).toBe('listening-pitch');
    expect(resolveQuestionDomain('q-f24-voc-01')).toBe('vocabulary');
    expect(resolveQuestionDomain('q-f24-ime-02')).toBe('input-skills');
    expect(resolveQuestionDomain('q-f24-cnf-03')).toBe('confusable');
  });

  it('JapaneseInputPractice 應能正確渲染互動輸入練習介面', () => {
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <JapaneseInputPractice />
      </I18nContext.Provider>
    );

    expect(html).toContain('QWERTY 羅馬字鍵盤即時模擬');
    expect(html).toContain('驗證輸入 (Enter)');
    expect(html).toContain('查看輸入提示');
  });

  it('CapstoneAssessmentView 應能靜態渲染 30 題與領域篩選標籤', () => {
    const html = renderToStaticMarkup(
      <I18nContext.Provider value={createI18nValue('zh-TW')}>
        <CapstoneAssessmentView
          lessonId={LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.id}
          items={LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.assessmentItems}
        />
      </I18nContext.Provider>
    );

    expect(html).toContain('Foundation 結業形成性評量 (Stage Capstone)');
    expect(html).toContain('7 大維度 30 題概念與規則綜合診斷');
    expect(html).toContain('平假名認讀辨析');
    expect(html).toContain('片假名認讀辨析');
    expect(html).toContain('特殊音與拍數感');
    expect(html).toContain('重音與聽辨規則知識');
    expect(html).toContain('日常實用詞彙');
    expect(html).toContain('日語輸入法規則知識');
    expect(html).toContain('易混淆假名幾何');
    expect(html).toContain('Q1');
    expect(html).toContain('Q30');
  });
});
