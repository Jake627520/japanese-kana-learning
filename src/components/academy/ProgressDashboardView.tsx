import React, { useState } from 'react';
import {
  TrendingUp,
  CheckCircle2,
  Clock,
  Award,
  BookOpen,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Layers,
  Flame,
  Calendar,
} from 'lucide-react';
import { UserProgress, NavigationTab } from '../../types';
import {
  loadCurriculumProgress,
  isLessonCompleted,
  getLessonAttempt,
  getLessonStatusSummary,
  computeCurriculumAnalytics,
  isLegacyAttemptRevision,
} from '../../utils/curriculumProgress';
import { ALL_CURRICULUM_LESSONS } from '../../data/curriculum/registry';
import { FOUNDATION_BLUEPRINT } from '@foundation-blueprint';
import { UNITS } from '../../data/unitsData';
import { getCompletedUnitIds, setUnitCompleted } from '../../utils/storage';
import { DataBackupCard } from '../DataBackupCard';
import { useI18n, localize } from '../../i18n';

interface ProgressDashboardViewProps {
  progress: UserProgress;
  onNavigate: (tab: NavigationTab) => void;
  onSelectLesson?: (lessonId: string) => void;
  onProgressChange?: () => void;
}

export const ProgressDashboardView: React.FC<ProgressDashboardViewProps> = ({
  progress,
  onNavigate,
  onSelectLesson,
  onProgressChange,
}) => {
  const { language, t } = useI18n();
  const curriculumProgress = loadCurriculumProgress();
  const [completedUnitIds, setCompletedUnitIds] = useState<string[]>(() => getCompletedUnitIds());

  const handleToggleUnit = (unitId: string) => {
    const isDone = completedUnitIds.includes(unitId);
    setUnitCompleted(unitId, !isDone);
    setCompletedUnitIds(getCompletedUnitIds());
    if (onProgressChange) onProgressChange();
  };

  const analytics = computeCurriculumAnalytics(ALL_CURRICULUM_LESSONS, curriculumProgress);
  const authoredCompletedCount = analytics.completedCount;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16" data-testid="progress-dashboard-view">
      {/* 1. Header Card */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
              {t('progressView.badgeLearnerAnalytics')}
            </span>
            <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              {t('progressView.badgeProgressLog')}
            </span>
          </div>
          <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)] tracking-tight">
            {t('progressView.title')}
          </h1>
          <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)] leading-relaxed max-w-2xl">
            {t('progressView.subtitle')}
          </p>
        </div>

        {/* Top Metric Cards Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          <div className="bg-[color:var(--paper-94)] p-4 rounded-2xl border border-[color:var(--paper-88)] space-y-1">
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>{t('progressView.statMasteredKana')}</span>
            </div>
            <div className="text-[length:var(--text-h2)] font-extrabold text-[color:var(--ink-24)]">
              {progress.masteredKanaIds.length} <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-normal">/ 104</span>
            </div>
          </div>

          <div
            className="bg-[color:var(--paper-94)] p-4 rounded-2xl border border-[color:var(--paper-88)] space-y-1"
            data-testid="curriculum-completion-rate"
          >
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t('progressView.statCompletionRate')}</span>
            </div>
            <div className="text-[length:var(--text-h2)] font-extrabold text-[color:var(--moss-50)]">
              {analytics.completionRate}%{' '}
              <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-normal">
                ({authoredCompletedCount} / {ALL_CURRICULUM_LESSONS.length})
              </span>
            </div>
          </div>

          <div
            className="bg-[color:var(--paper-94)] p-4 rounded-2xl border border-[color:var(--paper-88)] space-y-1"
            data-testid="curriculum-pass-rate"
          >
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-500" />
              <span>{t('progressView.statPassRate')}</span>
            </div>
            <div className="text-[length:var(--text-h2)] font-extrabold text-[color:var(--ink-24)]">
              {analytics.assessmentPassRate !== null ? `${analytics.assessmentPassRate}%` : '—'}{' '}
              <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-normal">
                ({analytics.passedAssessedCount} / {analytics.assessedCount})
              </span>
            </div>
          </div>

          <div
            className="bg-[color:var(--paper-94)] p-4 rounded-2xl border border-[color:var(--paper-88)] space-y-1"
            data-testid="curriculum-average-score"
          >
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-indigo-500" />
              <span>{t('progressView.statAvgScore')}</span>
            </div>
            <div className="text-[length:var(--text-h2)] font-extrabold text-[color:var(--ink-24)]">
              {analytics.averageAssessedScore !== null ? t('analytics.scoreBadge', { score: analytics.averageAssessedScore }) : '—'}
            </div>
          </div>

          <div className="bg-[color:var(--paper-94)] p-4 rounded-2xl border border-[color:var(--paper-88)] space-y-1">
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
              <RotateCcw className="w-3.5 h-3.5 text-rose-500" />
              <span>{t('progressView.weakAlertHeader')}</span>
            </div>
            <div className="text-[length:var(--text-h2)] font-extrabold text-rose-600 dark:text-rose-400">
              {progress.wrongKanaIds.length} <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-normal">{t('progressView.statWeakUnit')}</span>
            </div>
          </div>

          <div className="bg-[color:var(--paper-94)] p-4 rounded-2xl border border-[color:var(--paper-88)] space-y-1">
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-orange-500" />
              <span>{t('progressView.statStreakLabel')}</span>
            </div>
            <div className="text-[length:var(--text-h2)] font-extrabold text-orange-600 dark:text-orange-400" data-testid="progress-streak-value">
              {progress.streakDays ?? 0} <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-normal">{t('progressView.statStreakUnit')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Foundation Curriculum Assessment History */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-[length:var(--text-card-title)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[color:var(--moss-50)]" />
              <span>{t('progressView.foundationAssessTitle')}</span>
            </h2>
            <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)]">
              {t('progressView.foundationAssessSub')}
            </p>
          </div>
          <button
            onClick={() => onNavigate('curriculum')}
            className="text-[length:var(--text-control)] font-bold text-[color:var(--moss-50)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{t('progressView.browseAllCoursesBtn')}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
          {ALL_CURRICULUM_LESSONS.map((lesson) => {
            const summary = getLessonStatusSummary(lesson.id, curriculumProgress);
            const { status, attempt, completed } = summary;
            const titleText =
              localize(lesson.title, language) || lesson.title['zh-TW'] || lesson.title.en;

            return (
              <div
                key={lesson.id}
                data-testid={`dashboard-lesson-${lesson.id}`}
                className="p-4 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-88)] flex items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[length:var(--text-meta)] font-mono font-extrabold px-2 py-0.5 rounded bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
                      {lesson.displayCode || 'F'}
                    </span>
                    <span className="text-[length:var(--text-curriculum-body)] font-bold text-[color:var(--ink-24)] truncate">
                      {titleText}
                    </span>
                  </div>
                  <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] flex flex-wrap items-center gap-2">
                    {status === 'ASSESSED_PASSED' && attempt && (
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{t('progressView.statusPassedLine', { score: attempt.score })}</span>
                      </span>
                    )}
                    {status === 'ASSESSED_NOT_PASSED' && attempt && (
                      <span className="text-rose-700 dark:text-rose-400 font-bold inline-flex items-center gap-1">
                        <span>{t('progressView.statusFailedLine', { score: attempt.score })}</span>
                      </span>
                    )}
                    {status === 'MARKED_COMPLETE_NOT_ASSESSED' && (
                      <span className="text-[color:var(--moss-50)] font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{t('progressView.badgeNotAssessed')}</span>
                      </span>
                    )}
                    {status === 'IN_PROGRESS' && (
                      <span className="text-amber-700 dark:text-amber-400 font-semibold">
                        {t('progressView.statusInProgress')}
                      </span>
                    )}
                    {status === 'NOT_STARTED' && (
                      <span className="text-[color:var(--ink-50)]">{t('progressView.statusNotStarted')}</span>
                    )}
                    {attempt?.listeningResult && (
                      <span className="px-1.5 py-0.5 rounded bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] text-[length:var(--text-meta)]">
                        {t('progressView.listeningChip', { correct: attempt.listeningResult.correctCount, total: attempt.listeningResult.totalQuestions })}
                      </span>
                    )}
                    {attempt?.inputResult && (
                      <span className="px-1.5 py-0.5 rounded bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] text-[length:var(--text-meta)]">
                        {t('progressView.inputChip', { correct: attempt.inputResult.correctCount, total: attempt.inputResult.totalQuestions })}
                      </span>
                    )}
                    {isLegacyAttemptRevision(lesson.id, attempt) && (
                      <span
                        data-testid={`legacy-revision-badge-${lesson.id}`}
                        className="px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-[length:var(--text-meta)] font-mono"
                      >
                        {t('progressView.legacyRevisionTag', {
                          rev: attempt?.assessmentRevision ?? t('progressView.legacyRevisionUnknown'),
                        })}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onNavigate('curriculum');
                    if (onSelectLesson) onSelectLesson(lesson.id);
                  }}
                  className="px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold bg-[color:var(--paper-bg)] text-[color:var(--ink-33)] hover:text-[color:var(--moss-50)] border border-[color:var(--paper-88)] hover:border-[color:var(--moss-50)] cursor-pointer shrink-0 transition-colors"
                >
                  {completed ? t('progressView.reviewActionBtn') : t('progressView.startActionBtn')}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Legacy Units Progress (U0–U13) */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-[length:var(--text-card-title)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[color:var(--moss-50)]" />
              <span>{t('progressView.legacyUnitsTitle')}</span>
            </h2>
            <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)]">
              {t('progressView.legacyUnitsDesc')}
            </p>
          </div>
          <button
            onClick={() => onNavigate('curriculum')}
            className="text-[length:var(--text-control)] font-bold text-[color:var(--moss-50)] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>{t('progressView.openUnitsModeBtn')}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 pt-2">
          {UNITS.map((unit) => {
            const isDone = completedUnitIds.includes(unit.id);
            const titleLocalized = localize(unit.title, language) || unit.title.en;

            return (
              <button
                type="button"
                key={unit.id}
                data-testid={`legacy-unit-toggle-${unit.id}`}
                aria-pressed={isDone}
                onClick={() => handleToggleUnit(unit.id)}
                className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 text-left w-full ${
                  isDone
                    ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-800 dark:text-emerald-300'
                    : 'bg-[color:var(--paper-94)] border-[color:var(--paper-88)] text-[color:var(--ink-40)] hover:border-[color:var(--ink-50)]'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[length:var(--text-meta)] font-mono font-bold uppercase">{unit.id}</div>
                  <div className="text-[length:var(--text-sub)] font-bold truncate">{titleLocalized}</div>
                </div>
                <div
                  className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 ${
                    isDone
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'border-[color:var(--paper-85)] bg-[color:var(--paper-bg)]'
                  }`}
                >
                  {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Data Portability / Backup & Restore */}
      <DataBackupCard />
    </div>
  );
};
