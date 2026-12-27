import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { I18nProvider } from '../i18n';
import type { Language } from '../i18n/types';
import { CommonMistakesView } from '../components/curriculum/CommonMistakesView';
import { ALL_CURRICULUM_LESSONS } from '../data/curriculum/localCurriculum';
import { LESSON_F01_WRITING_SYSTEMS } from '../data/curriculum/foundation/lessonF01WritingSystems';
import { LESSON_F14_KATAKANA_LOANWORDS_EXTENDED } from '../data/curriculum/foundation/lessonF14KatakanaLoanwordsExtended';
import { PILOT_SPECIAL_SOUNDS_LESSON } from '../data/curriculum/pilots/pilotSpecialSounds';
import { zhTW } from '../i18n/zh-TW';
import { zhCN } from '../i18n/zh-CN';
import { en } from '../i18n/en';
import { ko } from '../i18n/ko';
import { es } from '../i18n/es';
import { ptBR } from '../i18n/pt-BR';
import { ja } from '../i18n/ja';

const LOCALE_DICTS: Record<Language, Record<string, any>> = {
  'zh-TW': zhTW,
  'zh-CN': zhCN,
  en,
  ko,
  es,
  'pt-BR': ptBR,
  ja,
};
const ALL_SIX_LOCALES: Language[] = ['zh-TW', 'zh-CN', 'en', 'ko', 'es', 'pt-BR'];

function renderMistakesHtml(mistakes: typeof LESSON_F01_WRITING_SYSTEMS.commonMistakes, lang: Language): string {
  return renderToStaticMarkup(
    <I18nProvider initial={{ language: lang, dictionary: LOCALE_DICTS[lang] as any }}>
      <CommonMistakesView mistakes={mistakes} />
    </I18nProvider>
  );
}

describe('CHG-038 — Common Mistakes Localization & Compatibility', () => {
  it('renders English explanatory prose (no Traditional Chinese leakage) on F01 and F14 while preserving Japanese', () => {
    const f01En = renderMistakesHtml(LESSON_F01_WRITING_SYSTEMS.commonMistakes, 'en');
    expect(f01En).not.toContain('平假名與片假名');
    expect(f01En).not.toContain('[object Object]');
    expect(f01En).toMatch(/Hiragana|Katakana|Romaji/i);

    const f14En = renderMistakesHtml(LESSON_F14_KATAKANA_LOANWORDS_EXTENDED.commonMistakes, 'en');
    expect(f14En).not.toContain('誤以為所有片假名');
    expect(f14En).not.toContain('[object Object]');
    expect(f14En).toMatch(/loanwords|Katakana/i);
  });

  it('renders Simplified Chinese prose (no Traditional Chinese leakage) in zh-CN while preserving Japanese examples', () => {
    const f01Cn = renderMistakesHtml(LESSON_F01_WRITING_SYSTEMS.commonMistakes, 'zh-CN');
    expect(f01Cn).not.toContain('平假名與片假名');
    expect(f01Cn).not.toContain('羅馬字');
    expect(f01Cn).not.toContain('[object Object]');
    expect(f01Cn).toContain('平假名与片假名');

    const f16Cn = renderMistakesHtml(PILOT_SPECIAL_SOUNDS_LESSON.commonMistakes, 'zh-CN');
    expect(f16Cn).not.toContain('讀「きって」');
    expect(f16Cn).toContain('きって');
    expect(f16Cn).toContain('ほん');
    expect(f16Cn).toContain('にほん');
    expect(f16Cn).toContain('てんき');
  });

  it('preserves backward compatibility for legacy plain-string commonMistakes without [object Object]', () => {
    const legacyMistake = [
      {
        id: 'legacy-test-01',
        incorrect: 'Legacy plain string wrong example (あ)',
        correct: 'Legacy plain string right example (い)',
        explanation: { 'zh-TW': '說明', 'zh-CN': '说明', en: 'Explanation' },
        remedyTip: { 'zh-TW': '建議', 'zh-CN': '建议', en: 'Tip' },
      },
    ];
    const html = renderMistakesHtml(legacyMistake as any, 'en');
    expect(html).toContain('Legacy plain string wrong example (あ)');
    expect(html).toContain('Legacy plain string right example (い)');
    expect(html).not.toContain('[object Object]');
  });

  it('ensures all 96 commonMistakes fields across all 24 lessons have zh-TW, zh-CN, and en translations', () => {
    let totalFields = 0;
    for (const lesson of ALL_CURRICULUM_LESSONS) {
      for (const m of lesson.commonMistakes) {
        for (const field of ['incorrect', 'correct'] as const) {
          totalFields += 1;
          const val = m[field] as unknown;
          expect(typeof val, `${lesson.displayCode}:${m.id}.${field} should be localized object`).toBe('object');
          const obj = val as Record<string, string>;
          expect(obj['zh-TW']?.trim(), `${lesson.displayCode}:${m.id}.${field} missing zh-TW`).toBeTruthy();
          expect(obj['zh-CN']?.trim(), `${lesson.displayCode}:${m.id}.${field} missing zh-CN`).toBeTruthy();
          expect(obj.en?.trim(), `${lesson.displayCode}:${m.id}.${field} missing en`).toBeTruthy();
        }
      }
    }
    expect(totalFields).toBe(96);
  });

  it('provides localized knowledge.publicEmptyNotice across all 6 UI locales', () => {
    for (const locale of ALL_SIX_LOCALES) {
      const dict = LOCALE_DICTS[locale];
      const val = dict?.knowledge?.publicEmptyNotice;
      expect(typeof val, `Missing knowledge.publicEmptyNotice for ${locale}`).toBe('string');
      expect(val.trim().length, `Empty knowledge.publicEmptyNotice for ${locale}`).toBeGreaterThan(20);
    }
  });
});
