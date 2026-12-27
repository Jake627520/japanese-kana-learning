import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen,
  GraduationCap,
  Clock,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Layers,
  ListOrdered,
  Layout,
  Search,
  Lock,
  ChevronRight,
} from 'lucide-react';
import { ALL_CURRICULUM_LESSONS, getLessonById } from '../../data/curriculum/registry';
import { CurriculumLesson } from '../../data/curriculum/types';
import { NavigationTab, PracticeContext } from '../../types';
import { CurriculumFallbackBanner } from './CurriculumFallbackBanner';

export function canLaunchCurriculumLesson(_env: Record<string, unknown> = import.meta.env): boolean {
  return true;
}

const LazyCurriculumLessonView = React.lazy(() =>
  import('./CurriculumLessonView').then((m) => ({
    default: m.CurriculumLessonView,
  })),
);
import {
  FOUNDATION_BLUEPRINT,
  FOUNDATION_MODULES,
  BlueprintLesson,
} from '@foundation-blueprint';
import { isLessonCompleted, getLessonAttempt } from '../../utils/curriculumProgress';
import { useI18n, localize } from '../../i18n';

interface CurriculumCatalogViewProps {
  onNavigate: (tab: NavigationTab) => void;
  initialLessonId?: string;
  onLessonSelect?: (lessonId: string | null) => void;
  onNavigateToPractice?: (context: PracticeContext) => void;
}

export const CurriculumCatalogView: React.FC<CurriculumCatalogViewProps> = ({
  onNavigate,
  initialLessonId,
  onLessonSelect,
  onNavigateToPractice,
}) => {
  const { language, t } = useI18n();
  const [selectedLesson, setSelectedLesson] = useState<CurriculumLesson | null>(null);
  const [invalidLessonError, setInvalidLessonError] = useState<string | null>(null);
  const [selectedModule, setSelectedModule] = useState<number | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Handle initial deep-linking and browser back/forward sync
  useEffect(() => {
    if (initialLessonId) {
      const matched = getLessonById(initialLessonId);
      if (matched) {
        setSelectedLesson(matched);
        setInvalidLessonError(null);
      } else {
        setSelectedLesson(null);
        setInvalidLessonError(initialLessonId);
      }
    } else {
      setSelectedLesson(null);
      setInvalidLessonError(null);
    }
  }, [initialLessonId]);

  // Synchronize internal selection with parent
  const handleSelectLesson = (lesson: CurriculumLesson | null) => {
    setSelectedLesson(lesson);
    setInvalidLessonError(null);
    if (onLessonSelect) {
      onLessonSelect(lesson ? lesson.id : null);
    }
  };

  // If a lesson is currently open, render the 8-step orchestrator (local or Public Beta preview)
  if (selectedLesson && LazyCurriculumLessonView) {
    return (
      <React.Suspense fallback={null}>
        <LazyCurriculumLessonView
          lesson={selectedLesson}
          onBack={() => handleSelectLesson(null)}
          onNavigate={onNavigate}
          onSelectLesson={(l) => handleSelectLesson(l)}
          onNavigateToPractice={onNavigateToPractice}
        />
      </React.Suspense>
    );
  }

  const invalidBanner = (invalidLessonError || (initialLessonId && !getLessonById(initialLessonId))) ? (
    <div
      data-testid="invalid-lesson-error"
      role="alert"
      className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-[length:var(--text-body)] font-medium"
    >
      找不到指定的課程識別碼（Course ID: <code>{invalidLessonError || initialLessonId}</code>），請從下方課程列表選擇有效課程。
    </div>
  ) : null;

  // If in public build mode (ALL_CURRICULUM_LESSONS is empty)
  if (ALL_CURRICULUM_LESSONS.length === 0) {
    return (
      <div className="max-w-3xl mx-auto space-y-6" data-testid="public-catalog-empty">
        <div className="bg-[color:var(--paper-bg)] p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs text-center space-y-4">
          <div className="w-14 h-14 rounded-3xl bg-[color:var(--moss-93)] text-[color:var(--moss-50)] flex items-center justify-center mx-auto">
            <GraduationCap className="w-7 h-7" />
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)]">
              {t('academy.publicCatalogTitle')}
            </h1>
            <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)] leading-relaxed">
              {t('academy.publicCatalogDesc')}
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('grid')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-[length:var(--text-control)] bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] hover:opacity-95 transition-opacity cursor-pointer shadow-xs"
            >
              <ListOrdered className="w-4 h-4" />
              <span>{t('academy.publicCatalogCta')}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Filter lessons based on module and search query
  const filteredLessons = FOUNDATION_BLUEPRINT.filter((lesson) => {
    if (selectedModule !== 'all' && lesson.module !== selectedModule) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const titleZh = lesson.title['zh-TW']?.toLowerCase() || '';
      const titleCn = lesson.title['zh-CN']?.toLowerCase() || '';
      const titleEn = lesson.title.en?.toLowerCase() || '';
      const code = lesson.code.toLowerCase();
      const canDo = lesson.canDo.toLowerCase();
      return titleZh.includes(q) || titleCn.includes(q) || titleEn.includes(q) || code.includes(q) || canDo.includes(q);
    }
    return true;
  });

  const authoredCount = ALL_CURRICULUM_LESSONS.length;
  const completedCount = ALL_CURRICULUM_LESSONS.filter((l) => isLessonCompleted(l.id)).length;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16" data-testid="curriculum-catalog-view">
      {invalidBanner}
      {/* 0. Fallback Disclosure */}
      <CurriculumFallbackBanner />

      {/* 1. Header Banner & Progress Overview */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
                {t('academy.foundationBadge')}
              </span>
              <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                {t('academy.statusBeta')}
              </span>
            </div>
            <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)] tracking-tight leading-tight">
              {t('academy.catalogTitle')}
            </h1>
            <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)] leading-relaxed max-w-2xl">
              {t('academy.catalogSubtitle')}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-center shrink-0">
            <div className="bg-[color:var(--paper-94)] p-3 rounded-2xl border border-[color:var(--paper-88)] text-right">
              <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] uppercase">{t('academy.authoredCompletionLabel')}</div>
              <div className="text-[length:var(--text-card-title)] font-extrabold text-[color:var(--moss-50)]">
                {completedCount} <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">/ {authoredCount} {t('academy.lessonsUnit')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="space-y-2 pt-2 border-t border-[color:var(--paper-88)]">
          <div className="flex justify-between items-center text-[length:var(--text-meta)]">
            <span className="font-bold text-[color:var(--ink-33)]">
              {t('academy.globalProgressLabel', { authored: authoredCount, remaining: 24 - authoredCount })}
            </span>
            <span className="font-extrabold text-[color:var(--moss-50)]">
              {Math.round((completedCount / 24) * 100)}%
            </span>
          </div>
          <div className="h-2 w-full bg-[color:var(--paper-88)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[color:var(--moss-50)] to-teal-500 rounded-full transition-all duration-500"
              style={{ width: `${Math.max(4, Math.round((completedCount / 24) * 100))}%` }}
            />
          </div>
        </div>
      </div>

      {/* 2. Filter Bar & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Module Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedModule('all')}
            className={`px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold whitespace-nowrap cursor-pointer transition-all ${
              selectedModule === 'all'
                ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] shadow-xs'
                : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] border border-[color:var(--paper-85)]'
            }`}
          >
            {t('academy.allModulesCount')}
          </button>
          {FOUNDATION_MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedModule(m.id)}
              className={`px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold whitespace-nowrap cursor-pointer transition-all ${
                selectedModule === m.id
                  ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] shadow-xs'
                  : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] border border-[color:var(--paper-85)]'
              }`}
            >
              {t('academy.moduleLabel', { id: m.id })} ({m.lessonCodes.length})
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[200px]">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--ink-50)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('academy.searchCatalogPlaceholder')}
            className="w-full pl-8 pr-3 py-1.5 text-[length:var(--text-control)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-xl text-[color:var(--ink-24)] focus:outline-none focus:border-[color:var(--moss-50)]"
          />
        </div>
      </div>

      {/* 3. 24 Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLessons.map((item) => {
          // Resolve if authored
          const authoredLesson =
            (item.canonicalLessonId && getLessonById(item.canonicalLessonId)) ||
            getLessonById(item.id) ||
            getLessonById(item.code);

          const isAuthored = Boolean(authoredLesson);
          const completed = authoredLesson ? isLessonCompleted(authoredLesson.id) : false;
          const attempt = authoredLesson ? getLessonAttempt(authoredLesson.id) : undefined;

          const titleText =
            localize(item.title, language) || item.title['zh-TW'] || item.title.en;

          return (
            <div
              key={item.code}
              data-testid={`lesson-card-${item.canonicalLessonId || item.id}`}
              className={`group rounded-3xl p-5 border transition-all flex flex-col justify-between ${
                isAuthored
                  ? 'bg-[color:var(--paper-bg)] border-[color:var(--paper-85)] hover:border-[color:var(--moss-50)]/50 shadow-xs'
                  : 'bg-[color:var(--paper-94)]/70 border-[color:var(--paper-88)] opacity-90'
              }`}
            >
              <div className="space-y-3">
                {/* Card Header: Code, Badges, Duration */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[length:var(--text-meta)] font-mono font-extrabold px-2.5 py-0.5 rounded-lg ${
                        isAuthored
                          ? 'bg-[color:var(--moss-93)] text-[color:var(--moss-50)]'
                          : 'bg-[color:var(--paper-88)] text-[color:var(--ink-50)]'
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)]">
                      {t('academy.moduleLabel', { id: item.module })}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {completed && (
                      <span className="inline-flex items-center gap-1 text-[length:var(--text-meta)] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{attempt !== undefined ? t('academy.completedScoreBadge', { score: attempt.score }) : t('academy.completedBadge')}</span>
                      </span>
                    )}

                    {isAuthored ? (
                      <span className="text-[length:var(--text-meta)] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                        {t('academy.statusBeta')}
                      </span>
                    ) : (
                      <span className="text-[length:var(--text-meta)] font-semibold px-2 py-0.5 rounded-full bg-stone-500/10 text-stone-600 dark:text-stone-400">
                        {t('academy.statusOutlining')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <h2 className="text-[length:var(--text-card-title)] font-display font-bold text-[color:var(--ink-24)] group-hover:text-[color:var(--moss-50)] transition-colors leading-snug">
                    {titleText}
                  </h2>
                </div>

                {/* Can-Do Objective */}
                <p
                  data-testid="catalog-card-desc"
                  className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] leading-relaxed line-clamp-2"
                >
                  {authoredLesson?.canDoObjectives?.[0]
                    ? localize(authoredLesson.canDoObjectives[0], language) ||
                      authoredLesson.canDoObjectives[0].en ||
                      t('academy.canDoFallback')
                    : localize(item.title, language) || t('academy.canDoFallback')}
                </p>

                {/* Metadata Pills */}
                <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-meta)] text-[color:var(--ink-50)] pt-1">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{t('academy.durationMinutes', { minutes: item.durationMinutes })}</span>
                  </span>
                  <span>·</span>
                  <span>{t('academy.kpCount', { count: item.knowledgePointIds.length })}</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 mt-2 border-t border-[color:var(--paper-88)] flex items-center justify-between">
                {isAuthored && authoredLesson ? (
                  <button
                    onClick={() => handleSelectLesson(authoredLesson)}
                    data-testid={`enter-lesson-btn-${item.canonicalLessonId || item.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-[length:var(--text-control)] font-bold bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] hover:opacity-95 transition-all shadow-xs cursor-pointer"
                  >
                    <span>{completed ? t('academy.reviewLessonBtn') : t('academy.startLessonBtn')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    disabled
                    aria-disabled="true"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-[length:var(--text-control)] font-semibold bg-[color:var(--paper-88)] text-[color:var(--ink-40)] cursor-not-allowed opacity-80"
                  >
                    <Lock className="w-3 h-3" />
                    <span>{t('academy.comingSoonBtn')}</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
