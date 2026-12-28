import React, { useState, useEffect, useMemo, lazy, Suspense, startTransition } from 'react';
import { UserProgress, KanaItem, NavigationTab, KanaType, PracticeContext } from './types';
import { HIRAGANA_DATA, KATAKANA_DATA, DAKUTEN_DATA, HANDAKUTEN_DATA, YOUON_DATA, ALL_LEARNABLE_KANA } from './data/kanaData';
import { getStoredProgress, getDueReviewItems } from './utils/storage';
import { canonicalizeLessonId } from './utils/curriculumProgress';
import { HomeDashboard } from './components/HomeDashboard';
import { Navigation } from './components/Navigation';
import { I18nProvider, Language, Messages, useI18n } from './i18n';
import { loadJlptExplanations } from './data/jlpt/explanations';

const VALID_TABS: NavigationTab[] = [
  'home',
  'curriculum',
  'knowledge',
  'practice',
  'progress',
  'grid',
  'study',
  'writing',
  'quiz',
  'confusable',
  'review',
  'special',
  'jlpt',
  'shadowing',
  'chat',
  'settings',
];

// 首頁與導覽列以外的分頁改為按需載入，縮小首屏 JS（JLPT 題庫、單字等資料只進各自的 chunk）
const tabLoaders = {
  grid: () => import('./components/GojuuonGrid'),
  study: () => import('./components/KanaCardView'),
  quiz: () => import('./components/QuizView'),
  review: () => import('./components/ReviewView'),
  special: () => import('./components/SpecialSoundsView'),
  jlpt: () => import('./components/JlptPracticeView'),
  shadowing: () => import('./components/ShadowingView'),
  chat: () => import('./components/ChatTutorView'),
  writing: () => import('./components/WritingPracticeView'),
  confusable: () => import('./components/ConfusableView'),
  curriculum: () => import('./components/curriculum/CurriculumCatalogView'),
  knowledge: () => import('./components/academy/KnowledgeExplorerView'),
  practice: () => import('./components/academy/PracticeHubView'),
  progress: () => import('./components/academy/ProgressDashboardView'),
  settings: () => import('./components/academy/SettingsView'),
};

const GojuuonGrid = lazy(() => tabLoaders.grid().then((m) => ({ default: m.GojuuonGrid })));
const KanaCardView = lazy(() => tabLoaders.study().then((m) => ({ default: m.KanaCardView })));
const QuizView = lazy(() => tabLoaders.quiz().then((m) => ({ default: m.QuizView })));
const ReviewView = lazy(() => tabLoaders.review().then((m) => ({ default: m.ReviewView })));
const SpecialSoundsView = lazy(() => tabLoaders.special().then((m) => ({ default: m.SpecialSoundsView })));
const JlptPracticeView = lazy(() => tabLoaders.jlpt().then((m) => ({ default: m.JlptPracticeView })));
const ShadowingView = lazy(() => tabLoaders.shadowing().then((m) => ({ default: m.ShadowingView })));
const ChatTutorView = lazy(() => tabLoaders.chat().then((m) => ({ default: m.ChatTutorView })));
const WritingPracticeView = lazy(() => tabLoaders.writing().then((m) => ({ default: m.WritingPracticeView })));
const ConfusableView = lazy(() => tabLoaders.confusable().then((m) => ({ default: m.ConfusableView })));
const CurriculumCatalogView = lazy(() => tabLoaders.curriculum().then((m) => ({ default: m.CurriculumCatalogView })));
const KnowledgeExplorerView = lazy(() => tabLoaders.knowledge().then((m) => ({ default: m.KnowledgeExplorerView })));
const PracticeHubView = lazy(() => tabLoaders.practice().then((m) => ({ default: m.PracticeHubView })));
const ProgressDashboardView = lazy(() => tabLoaders.progress().then((m) => ({ default: m.ProgressDashboardView })));
const SettingsView = lazy(() => tabLoaders.settings().then((m) => ({ default: m.SettingsView })));

function prefetchForOffline(language: Language) {
  Object.values(tabLoaders).forEach((load) => load().catch(() => {}));
  loadJlptExplanations(language).catch(() => {});
}

function TabLoadingFallback() {
  return <div className="min-h-[60vh]" aria-busy="true" />;
}

function writeHashForTab(tab: NavigationTab, lessonId?: string | null) {
  const nextHash =
    tab === 'curriculum'
      ? lessonId
        ? `#curriculum/${lessonId}`
        : '#curriculum'
      : tab === 'home'
        ? ''
        : `#${tab}`;
  if (window.location.hash !== nextHash) {
    if (nextHash) window.location.hash = nextHash;
    else history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
  }
}

function AppContent() {
  const { t, language } = useI18n();
  const [progress, setProgress] = useState<UserProgress>(getStoredProgress());
  const [currentTab, setCurrentTabState] = useState<NavigationTab>('home');
  const setCurrentTab = (tab: NavigationTab) => startTransition(() => setCurrentTabState(tab));
  const [currentKanaCategory, setCurrentKanaCategory] = useState<'basic' | 'dakuten' | 'handakuten' | 'youon'>('basic');
  const [currentKanaType, setCurrentKanaType] = useState<KanaType>('hiragana');
  const [selectedKana, setSelectedKana] = useState<KanaItem>(HIRAGANA_DATA[0]);
  const [targetWritingKanaId, setTargetWritingKanaId] = useState<string | null>(null);
  const [targetConfusionGroupId, setTargetConfusionGroupId] = useState<string | null>(null);
  const [targetCurriculumLessonId, setTargetCurriculumLessonId] = useState<string | null>(null);
  const [practiceContext, setPracticeContext] = useState<PracticeContext | null>(null);

  useEffect(() => {
    const handleUrlRoute = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      const search = new URLSearchParams(window.location.search);

      const lessonParam = search.get('lesson');
      const tabParam = search.get('tab') as NavigationTab | null;

      if (lessonParam) {
        setTargetCurriculumLessonId(canonicalizeLessonId(lessonParam));
        setCurrentTabState('curriculum');
        return;
      }
      if (tabParam && VALID_TABS.includes(tabParam)) {
        setCurrentTabState(tabParam);
        return;
      }

      const match =
        path.match(/\/curriculum\/([a-zA-Z0-9_-]+)/) ||
        hash.match(/#\/?curriculum\/([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        setTargetCurriculumLessonId(canonicalizeLessonId(match[1]));
        setCurrentTabState('curriculum');
        return;
      }

      const rawHash = hash.replace(/^#\/?/, '').split('/')[0] as NavigationTab;
      if (VALID_TABS.includes(rawHash)) {
        if (rawHash === 'curriculum') {
          setTargetCurriculumLessonId(null);
        }
        setCurrentTabState(rawHash);
      } else if (!hash || hash === '#') {
        setCurrentTabState('home');
      }
    };

    handleUrlRoute();
    window.addEventListener('popstate', handleUrlRoute);
    window.addEventListener('hashchange', handleUrlRoute);
    return () => {
      window.removeEventListener('popstate', handleUrlRoute);
      window.removeEventListener('hashchange', handleUrlRoute);
    };
  }, []);

  const currentKanaData = useMemo(() => {
    if (currentKanaCategory === 'dakuten') {
      return DAKUTEN_DATA.filter((k) => k.type === currentKanaType);
    }
    if (currentKanaCategory === 'handakuten') {
      return HANDAKUTEN_DATA.filter((k) => k.type === currentKanaType);
    }
    if (currentKanaCategory === 'youon') {
      return YOUON_DATA.filter((k) => k.type === currentKanaType);
    }
    return currentKanaType === 'hiragana' ? HIRAGANA_DATA : KATAKANA_DATA;
  }, [currentKanaCategory, currentKanaType]);

  const refreshProgress = () => {
    setProgress(getStoredProgress());
  };

  useEffect(() => {
    refreshProgress();
  }, [currentTab]);

  useEffect(() => {
    const prefetch = () => prefetchForOffline(language);
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(prefetch, { timeout: 5000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(prefetch, 2000);
    return () => clearTimeout(id);
  }, [language]);

  const handleStartStudyKana = (kana: KanaItem) => {
    setSelectedKana(kana);
    setCurrentTab('study');
    writeHashForTab('study');
  };

  const handleSelectTab = (tab: NavigationTab) => {
    setTargetWritingKanaId(null);
    setTargetConfusionGroupId(null);
    if (tab !== 'curriculum') {
      setTargetCurriculumLessonId(null);
    }
    setPracticeContext(null);
    setCurrentTab(tab);
    writeHashForTab(tab, tab === 'curriculum' ? targetCurriculumLessonId : null);
  };

  const handleNavigateToPractice = (context: PracticeContext) => {
    setPracticeContext(context);
    if (context.initialKanaId) {
      setTargetWritingKanaId(context.initialKanaId);
    }
    if (context.initialGroupId) {
      setTargetConfusionGroupId(context.initialGroupId);
    }
    setCurrentTab(context.activityType);
    writeHashForTab(context.activityType);
  };

  const handleBackToLesson = () => {
    if (practiceContext?.sourceLessonId) {
      const sourceId = practiceContext.sourceLessonId;
      setTargetCurriculumLessonId(sourceId);
      window.location.hash = `#curriculum/${sourceId}`;
      setCurrentTab('curriculum');
      setPracticeContext(null);
    }
  };

  const dueItems = getDueReviewItems(ALL_LEARNABLE_KANA, progress);
  const reviewBadgeCount = new Set([
    ...dueItems.map((k) => k.id),
    ...progress.wrongKanaIds,
  ]).size;

  return (
    <div className="min-h-screen bg-[color:var(--paper-91)] text-[color:var(--ink-24)] font-sans antialiased selection:bg-[color:var(--aotake-50)]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
          <Navigation
            currentTab={currentTab}
            onSelectTab={handleSelectTab}
            wrongCount={reviewBadgeCount}
          />

          <main className="flex-1 w-full min-w-0 pb-24 lg:pb-8">
            <Suspense fallback={<TabLoadingFallback />}>
              {currentTab === 'home' && (
                <HomeDashboard
                  progress={progress}
                  allKana={ALL_LEARNABLE_KANA}
                  onNavigate={handleSelectTab}
                  onStartStudyKana={handleStartStudyKana}
                  onStartCurriculumLesson={(lessonId) => {
                    setTargetCurriculumLessonId(lessonId);
                    setCurrentTab('curriculum');
                    writeHashForTab('curriculum', lessonId);
                  }}
                  onPracticeWriting={(kana) => {
                    setTargetWritingKanaId(kana.id);
                    setCurrentTab('writing');
                    writeHashForTab('writing');
                  }}
                  onPracticeConfusionGroup={(groupId) => {
                    setTargetConfusionGroupId(groupId);
                    setCurrentTab('confusable');
                    writeHashForTab('confusable');
                  }}
                />
              )}

              {currentTab === 'grid' && (
                <GojuuonGrid
                  allKana={currentKanaData}
                  progress={progress}
                  kanaCategory={currentKanaCategory}
                  onKanaCategoryChange={(cat) => setCurrentKanaCategory(cat)}
                  kanaType={currentKanaType}
                  onKanaTypeChange={(type) => setCurrentKanaType(type)}
                  onSelectKana={handleStartStudyKana}
                />
              )}

              {currentTab === 'study' && (
                <KanaCardView
                  currentKana={selectedKana}
                  allKana={currentKanaData}
                  masteredIds={progress.masteredKanaIds}
                  onProgressChange={refreshProgress}
                  onBackToGrid={() => handleSelectTab('grid')}
                  onSelectKana={(kana) => setSelectedKana(kana)}
                />
              )}

              {currentTab === 'quiz' && (
                <QuizView
                  allKana={ALL_LEARNABLE_KANA}
                  onProgressChange={refreshProgress}
                  onFinish={() => handleSelectTab('home')}
                  onNavigateToReview={() => handleSelectTab('review')}
                  onPracticeWriting={(kana) => {
                    setTargetWritingKanaId(kana.id);
                    setCurrentTab('writing');
                    writeHashForTab('writing');
                  }}
                />
              )}

              {currentTab === 'review' && (
                <ReviewView
                  allKana={ALL_LEARNABLE_KANA}
                  progress={progress}
                  onProgressChange={refreshProgress}
                  onStartStudyKana={handleStartStudyKana}
                />
              )}

              {currentTab === 'special' && <SpecialSoundsView />}

              {currentTab === 'jlpt' && <JlptPracticeView />}

              {currentTab === 'shadowing' && (
                <ShadowingView
                  onBackToLesson={practiceContext?.sourceLessonId ? handleBackToLesson : undefined}
                  sourceLessonTitle={practiceContext?.lessonTitle}
                />
              )}

              {currentTab === 'chat' && <ChatTutorView onProgressChange={refreshProgress} />}

              {currentTab === 'writing' && (
                <WritingPracticeView
                  initialKanaId={targetWritingKanaId}
                  onProgressChange={refreshProgress}
                  allowedKanaIds={practiceContext?.activityType === 'writing' ? practiceContext?.kanaIds : undefined}
                  onBackToLesson={practiceContext?.sourceLessonId ? handleBackToLesson : undefined}
                  sourceLessonTitle={practiceContext?.lessonTitle}
                />
              )}

              {currentTab === 'confusable' && (
                <ConfusableView
                  initialGroupId={targetConfusionGroupId}
                  onProgressChange={refreshProgress}
                  onBackToLesson={practiceContext?.sourceLessonId ? handleBackToLesson : undefined}
                  sourceLessonTitle={practiceContext?.lessonTitle}
                />
              )}

              {currentTab === 'curriculum' && (
                <CurriculumCatalogView
                  onNavigate={handleSelectTab}
                  initialLessonId={targetCurriculumLessonId || undefined}
                  onLessonSelect={(lessonId) => {
                    setTargetCurriculumLessonId(lessonId);
                    const targetHash = lessonId ? `#curriculum/${lessonId}` : '#curriculum';
                    if (window.location.hash !== targetHash) {
                      window.location.hash = lessonId ? `#curriculum/${lessonId}` : '#curriculum';
                    }
                  }}
                  onNavigateToPractice={handleNavigateToPractice}
                />
              )}

              {currentTab === 'knowledge' && (
                <KnowledgeExplorerView
                  onNavigate={handleSelectTab}
                  onNavigateToLesson={(lessonId) => {
                    setTargetCurriculumLessonId(lessonId);
                    setCurrentTab('curriculum');
                    writeHashForTab('curriculum', lessonId);
                  }}
                />
              )}

              {currentTab === 'practice' && (
                <PracticeHubView
                  onNavigate={handleSelectTab}
                  progress={progress}
                />
              )}

              {currentTab === 'progress' && (
                <ProgressDashboardView
                  progress={progress}
                  onNavigate={handleSelectTab}
                  onSelectLesson={(lessonId) => {
                    setTargetCurriculumLessonId(lessonId);
                    setCurrentTab('curriculum');
                    writeHashForTab('curriculum', lessonId);
                  }}
                  onProgressChange={refreshProgress}
                />
              )}

              {currentTab === 'settings' && (
                <SettingsView onResetData={refreshProgress} />
              )}
            </Suspense>
          </main>
        </div>

        <footer className="mt-10 pt-6 border-t border-[color:var(--paper-85)] pb-28 lg:pb-8">
          <div className="max-w-md mx-auto flex flex-col items-center gap-4 text-center">
            <p className="text-[11px] text-[color:var(--ink-62)]">
              {t('footer.voicevoxPrefix')}
              <span className="font-semibold text-[color:var(--ink-50)]">{t('footer.voicevoxName')}</span>
              <span className="mx-1.5">·</span>
              {t('footer.browserSpeechNote')}
            </p>

            <div className="w-full flex flex-col gap-2.5">
              <p className="text-[11px] text-[color:var(--ink-62)] leading-[1.9] text-pretty">
                {t('footer.noInstallNeeded')}
                <span className="font-semibold text-[color:var(--ink-50)]">{t('footer.noInstallNeededBold')}</span>
                {t('footer.noInstallNeededSuffix')}
              </p>
              <p className="text-[11px] text-[color:var(--ink-62)] leading-[1.9] text-pretty">
                {t('footer.iphoneMuteTipPrefix')}
                <span className="font-semibold text-[color:var(--ink-50)]">{t('footer.iphoneMuteTipBold')}</span>
                {t('footer.iphoneMuteTipSuffix')}
              </p>
            </div>

            <p className="text-[11px] text-[color:var(--ink-62)] pt-3 border-t border-[color:var(--paper-92)] w-full">
              {t('footer.siteTitle')}
              <span className="mx-1.5">·</span>
              {t('footer.mitLicense')}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function App({ messages }: { messages: Messages }) {
  return (
    <I18nProvider initial={messages}>
      <AppContent />
    </I18nProvider>
  );
}
