import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { I18nContext, Language, translate, translateAroundCount } from './index';
import { messages } from '../test/dictionaries';
import { Navigation } from '../components/Navigation';
import { ThemePicker } from '../components/ThemePicker';
import { HomeDashboard } from '../components/HomeDashboard';
import { CurriculumCatalogView } from '../components/curriculum/CurriculumCatalogView';
import { CurriculumLessonView } from '../components/curriculum/CurriculumLessonView';
import { CapstoneAssessmentView } from '../components/curriculum/CapstoneAssessmentView';
import { PracticalListeningAssessment } from '../components/curriculum/PracticalListeningAssessment';
import { PracticalInputAssessment } from '../components/curriculum/PracticalInputAssessment';
import { KnowledgeExplorerView } from '../components/academy/KnowledgeExplorerView';
import { PracticeHubView } from '../components/academy/PracticeHubView';
import { ProgressDashboardView } from '../components/academy/ProgressDashboardView';
import { SettingsView } from '../components/academy/SettingsView';
import { WritingPracticeView } from '../components/WritingPracticeView';
import { DataBackupCard } from '../components/DataBackupCard';
import { CurriculumFallbackBanner } from '../components/curriculum/CurriculumFallbackBanner';
import { ALL_LEARNABLE_KANA } from '../data/kanaData';
import { LESSON_F01_WRITING_SYSTEMS } from '../data/curriculum/foundation/lessonF01WritingSystems';
import { LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT } from '../data/curriculum/foundation/lessonF24FoundationCapstoneAssessment';
import { UserProgress } from '../types';

const noop = () => {};

const SAMPLE_PROGRESS: UserProgress = {
  masteredKanaIds: ['h_a', 'h_i'],
  wrongKanaIds: ['h_sa'],
  streakDays: 3,
  lastStudyDate: '2026-11-25',
};

const createI18nValue = (lang: Language) => {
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

function renderWithLang(lang: Language, node: React.ReactElement): string {
  return renderToStaticMarkup(
    <I18nContext.Provider value={createI18nValue(lang)}>{node}</I18nContext.Provider>
  );
}

const UNTRANSLATED_ZH_CHROME_FORBIDDEN_IN_NON_ZH = [
  '知識庫探索',
  '練習中心',
  '學習歷程',
  '偏好設定',
  '風格 / Theme',
  '學程與知識庫',
  '原版・和紙',
  '藍染',
  '夜学（深色）',
  '隨堂理解度評量',
  '本機研發預覽・審查中',
  '返回課程目錄',
  'Can-Do 學習目標與核心能力',
  '關聯知識點與先修概念',
  '原創教學例詞與完整語境例句',
  '初學者常見誤區與對比矯正',
  '整合練習工坊',
  '標記單元已完成',
  '確認作答',
  '實戰假名聽辨',
  '日語文字輸入實戰評量',
  '已掌握假名',
  '課程完成率',
  '評量通過率',
  '連續學習',
  '清除學習進度與本機快取',
  '動態筆順演示',
  '筆畫進度：',
  '9 大實戰模組',
  '81 個自主語言學知識點',
];

describe('UX-002 & UX-003: 六語系 Runtime UI 在地化完整性與公開治理檢驗', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  const nonZhLocales: Language[] = ['en', 'ko', 'es', 'pt-BR'];

  it.each(nonZhLocales)(
    '在非中文語系 (%s) 下，核心導覽與主要視圖框架不應殘留寫死的繁中 UI 文案',
    (lang) => {
      const surfaces = [
        renderWithLang(lang, <Navigation currentTab="curriculum" onSelectTab={noop} wrongCount={1} />),
        renderWithLang(lang, <ThemePicker />),
        renderWithLang(lang, <CurriculumCatalogView onNavigate={noop} />),
        renderWithLang(
          lang,
          <CurriculumLessonView
            lesson={LESSON_F01_WRITING_SYSTEMS}
            onBack={noop}
            onNavigate={noop}
          />
        ),
        renderWithLang(
          lang,
          <CapstoneAssessmentView
            lessonId="lesson-f24-foundation-capstone-assessment"
            items={LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.assessmentItems.slice(0, 2)}
          />
        ),
        renderWithLang(lang, <PracticalListeningAssessment />),
        renderWithLang(lang, <PracticalInputAssessment />),
        renderWithLang(lang, <KnowledgeExplorerView onNavigate={noop} />),
        renderWithLang(lang, <PracticeHubView onNavigate={noop} progress={SAMPLE_PROGRESS} />),
        renderWithLang(lang, <ProgressDashboardView progress={SAMPLE_PROGRESS} onNavigate={noop} />),
        renderWithLang(lang, <SettingsView />),
        renderWithLang(lang, <WritingPracticeView initialKanaId="h_a" />),
        renderWithLang(lang, <DataBackupCard />),
      ].join('\n');

      for (const zhPhrase of UNTRANSLATED_ZH_CHROME_FORBIDDEN_IN_NON_ZH) {
        expect(surfaces, `[${lang}] still contains hardcoded zh chrome: ${zhPhrase}`).not.toContain(
          zhPhrase
        );
      }
    }
  );

  it('zh-TW 下 HomeDashboard 不應出現未本地化的硬編碼英文碎片 (High Priority / Past 7 Days / General Listening Weakness / Score )', () => {
    localStorage.setItem(
      'learning-events-v1',
      JSON.stringify(
        Array.from({ length: 4 }, (_, i) => ({
          id: `ev-${i}`,
          type: 'listening_quiz',
          kanaId: 'h_a',
          correct: false,
          timestamp: Date.now() - i * 1000,
        }))
      )
    );
    const html = renderWithLang(
      'zh-TW',
      <HomeDashboard
        progress={SAMPLE_PROGRESS}
        allKana={ALL_LEARNABLE_KANA}
        onNavigate={noop}
        onStartStudyKana={noop}
      />
    );
    expect(html).not.toContain('High Priority');
    expect(html).not.toContain('Past 7 Days');
    expect(html).not.toContain('General Listening Weakness');
    expect(html).not.toMatch(/>\s*Score\s+\d+/);
  });

  it('zh-CN 應使用簡體中文框架術語而非繁體殘留', () => {
    const html = [
      renderWithLang('zh-CN', <Navigation currentTab="curriculum" onSelectTab={noop} wrongCount={1} />),
      renderWithLang('zh-CN', <SettingsView />),
      renderWithLang('zh-CN', <PracticeHubView onNavigate={noop} progress={SAMPLE_PROGRESS} />),
      renderWithLang('zh-CN', <ProgressDashboardView progress={SAMPLE_PROGRESS} onNavigate={noop} />),
    ].join('\n');

    expect(html).toContain('学习历程');
    expect(html).toContain('偏好设置');
    expect(html).toContain('练习中心');
    expect(html).not.toContain('學習歷程');
    expect(html).not.toContain('偏好設定');
    expect(html).not.toContain('練習中心');
  });

  it('ko / es / pt-BR 各自渲染獨立字典內容，並於教材介面誠實顯示英文教材 Fallback 揭露（與 UI 分離）', () => {
    for (const lang of ['ko', 'es', 'pt-BR'] as const) {
      const navHtml = renderWithLang(
        lang,
        <Navigation currentTab="knowledge" onSelectTab={noop} wrongCount={0} />
      );
      const bannerHtml = renderWithLang(lang, <CurriculumFallbackBanner />);
      expect(bannerHtml).toContain('data-testid="curriculum-locale-fallback-notice"');

      if (lang === 'ko') {
        expect(navHtml).toContain(messages('ko').dictionary.nav.knowledge);
      } else if (lang === 'es') {
        expect(navHtml).toContain(messages('es').dictionary.nav.knowledge);
      } else {
        expect(navHtml).toContain(messages('pt-BR').dictionary.nav.knowledge);
      }
    }

    // 主要教材語系 (zh-TW / zh-CN / en) 不渲染 fallback notice
    for (const primaryLang of ['zh-TW', 'zh-CN', 'en'] as const) {
      expect(renderWithLang(primaryLang, <CurriculumFallbackBanner />)).toBe('');
    }
  });

  it('合法日語假名與例詞內容（如 あ, 切手, きって, コーヒー）在英文模式下仍應完整保留，不應被過度清洗或破壞', () => {
    const lessonHtml = renderWithLang(
      'en',
      <CurriculumLessonView
        lesson={LESSON_F01_WRITING_SYSTEMS}
        onBack={noop}
        onNavigate={noop}
      />
    );
    expect(lessonHtml).toContain(LESSON_F01_WRITING_SYSTEMS.originalExamples[0].japanese);

    const writeHtml = renderWithLang('en', <WritingPracticeView initialKanaId="h_a" />);
    expect(writeHtml).toContain('あ');
  });

  it('UX-003: 六語系公開模式文案均須忠實呈現公開範圍（既有 14 核心單元、五十音與筆順），不得殘留繁中或虛構全課程承諾', () => {
    const allLocales: Language[] = ['zh-TW', 'zh-CN', 'en', 'ko', 'es', 'pt-BR'];
    for (const lang of allLocales) {
      const dict = messages(lang).dictionary;
      expect(dict.academy.publicCatalogTitle.length).toBeGreaterThan(0);
      expect(dict.academy.publicCatalogDesc.length).toBeGreaterThan(0);
      expect(dict.academy.publicCatalogCta).toContain('14');
      if (lang !== 'zh-TW' && lang !== 'zh-CN') {
        expect(dict.academy.publicCatalogDesc).not.toContain('原創課程');
        expect(dict.academy.publicCatalogCta).not.toContain('前往既有單元');
      }
    }
  });
});
