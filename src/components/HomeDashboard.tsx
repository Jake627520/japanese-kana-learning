import React, { useMemo } from 'react';
import { UserProgress, KanaItem, NavigationTab } from '../types';
import { getDueReviewItems } from '../utils/storage';
import { getLearningEvents } from '../utils/learningEvents';
import {
  getTodayStats,
  getWeakKanaRanking,
  getSevenDayTrend,
  getAIRecommendation,
  getListeningWeaknesses,
  getConfusionWeaknesses,
  getConfusionMasterySummary,
} from '../utils/analytics';
import { CONFUSABLE_GROUPS } from '../data/confusableData';
import { HeaderStats } from './HeaderStats';
import { DataBackupCard } from './DataBackupCard';
import { LearningPathCard } from './LearningPathCard';
import { KanaMasteryMap } from './KanaMasteryMap';
import { SectionHeading } from './SectionHeading';
import { TodayPlanCard } from './TodayPlanCard';
import { WeakKanaShadowingCard } from './WeakKanaShadowingCard';
import { getShadowingProgress, getTodaySentences } from '../lib/shadowingProgress';
import { useI18n } from '../i18n';
import {
  ArrowRight,
  RefreshCw,
  Sparkles,
  Headphones,
  Activity,
  TrendingUp,
  Target,
  PenLine,
  BookOpen,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Ear,
  Eye,
  Zap,
} from 'lucide-react';

// 沒有資料（null / undefined）時顯示「—」，不要用 0% 或 100% 頂替
const formatPercent = (v: number | null | undefined) => (v == null ? '—' : `${Math.round(v * 100)}%`);
const formatSignedPercent = (v: number | null | undefined) =>
  v == null ? '—' : `${v >= 0 ? '+' : ''}${Math.round(v * 100)}%`;

interface HomeDashboardProps {
  progress: UserProgress;
  allKana: KanaItem[];
  onNavigate: (tab: NavigationTab) => void;
  onStartStudyKana: (kana: KanaItem) => void;
  onStartCurriculumLesson?: (lessonId: string) => void;
  onPracticeWriting?: (kana: KanaItem) => void;
  onPracticeConfusionGroup?: (groupId: string) => void;
}

export function HomeDashboard({
  progress,
  allKana,
  onNavigate,
  onStartStudyKana,
  onStartCurriculumLesson,
  onPracticeWriting,
  onPracticeConfusionGroup,
}: HomeDashboardProps) {
  const { t } = useI18n();
  const dueItems = getDueReviewItems(allKana, progress);
  const wrongKanaList = allKana.filter((k) => progress.wrongKanaIds.includes(k.id));

  // Compute analytics data purely from event stream & progress state
  const learningEvents = useMemo(() => getLearningEvents(), []);
  const todayStats = useMemo(() => getTodayStats(learningEvents), [learningEvents]);
  const sevenDayTrend = useMemo(() => getSevenDayTrend(learningEvents), [learningEvents]);
  const weakRanking = useMemo(() => getWeakKanaRanking(learningEvents, 3, 3), [learningEvents]);
  const listeningWeaknesses = useMemo(
    () => getListeningWeaknesses(learningEvents),
    [learningEvents]
  );
  const confusionWeaknesses = useMemo(
    () => getConfusionWeaknesses(learningEvents, CONFUSABLE_GROUPS),
    [learningEvents]
  );
  const confusionMastery = useMemo(
    () => getConfusionMasterySummary(learningEvents, CONFUSABLE_GROUPS),
    [learningEvents]
  );
  const aiRecommendation = useMemo(
    () => getAIRecommendation(progress, learningEvents, CONFUSABLE_GROUPS),
    [progress, learningEvents]
  );

  const shadowingProg = getShadowingProgress();
  const todayShadowingSentences = getTodaySentences();
  const shadowingDoneCount = shadowingProg.todayIds.filter(
    (id) => (shadowingProg.practiceCount[id] ?? 0) > 0
  ).length;

  const handleStartTodayShadowing = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('shadowing-open-today', '1');
    }
    onNavigate('shadowing');
  };

  const handleRecommendationAction = () => {
    if (aiRecommendation.recommendedAction === 'listening_confusion') {
      if (aiRecommendation.targetConfusionGroupId && onPracticeConfusionGroup) {
        onPracticeConfusionGroup(aiRecommendation.targetConfusionGroupId);
        return;
      }
      onNavigate('confusable');
    } else if (aiRecommendation.recommendedAction === 'writing') {
      if (aiRecommendation.targetKanaId && onPracticeWriting) {
        const target = allKana.find((k) => k.id === aiRecommendation.targetKanaId);
        if (target) {
          onPracticeWriting(target);
          return;
        }
      }
      onNavigate('writing');
    } else if (aiRecommendation.recommendedAction === 'review') {
      onNavigate('review');
    } else if (aiRecommendation.recommendedAction === 'shadowing') {
      onNavigate('shadowing');
    } else {
      onNavigate('quiz');
    }
  };

  // Find max activity count in 7-day trend for responsive SVG scaling
  const maxTrendCount = Math.max(...sevenDayTrend.map((d) => d.count), 5);
  const hasAnyAnalyticsData =
    learningEvents.length > 0 ||
    progress.masteredKanaIds.length > 0 ||
    progress.wrongKanaIds.length > 0;
  const showRomajiPreview = progress.masteredKanaIds.length < 10;
  const sevenDayAriaLabel = `${t('analytics.sevenDayTrend')}: ${sevenDayTrend
    .map((d) => `${d.displayDate} ${d.count}`)
    .join(', ')}`;

  return (
    <div className="space-y-7">
      {/* Top Banner */}
      <div className="bg-[linear-gradient(150deg,var(--ai-39)_0%,var(--ai-36)_55%,var(--ai-32)_100%)] rounded-3xl p-6 sm:p-8 text-[color:var(--paper-95)] elev-3 rise-in relative overflow-hidden">
        <div
          aria-hidden
          className="absolute top-0 -right-10 opacity-[0.08] text-[110px] sm:text-[150px] font-extrabold leading-[0.9] tracking-wide whitespace-nowrap select-none text-right pointer-events-none [mask-image:linear-gradient(to_left,black_25%,transparent_75%)]"
        >
          あかさたな
          <br />
          アカサタナ
        </div>
        <div aria-hidden className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        <div className="relative z-10 space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[color:var(--paper-bg)]/20 rounded-full text-xs font-bold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            {t('home.hero.tag')}
          </div>
          <h2 className="text-[length:var(--text-h1)] font-display font-bold tracking-tight leading-tight">
            {t('home.hero.title')}
          </h2>
          <p className="text-[color:var(--paper-95)]/85 text-[length:var(--text-dashboard-desc)] leading-relaxed">
            {t('home.hero.desc')}
          </p>
        </div>
      </div>

      {/* AI 智能學習建議 (AI Recommendation Card) */}
      <div className="bg-gradient-to-br from-white to-[color:var(--paper-96)] p-6 rounded-3xl border border-[color:var(--moss-79)] shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[color:var(--moss-93)] text-[color:var(--moss-50)] rounded-full text-xs font-extrabold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            {t('analytics.recommendation')}
          </div>
          {aiRecommendation.priority === 'high' && (
            <span className="text-[11px] font-bold text-[color:var(--kincha-47)] bg-[color:var(--paper-92a)] border border-[color:var(--kincha-86a)] px-2.5 py-0.5 rounded-full">
              {t('analytics.highPriority')}
            </span>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] flex items-center gap-2">
              {aiRecommendation.recommendedAction === 'listening_confusion' && <Headphones className="w-5 h-5 text-[color:var(--kincha-51)]" />}
              {aiRecommendation.recommendedAction === 'writing' && <PenLine className="w-5 h-5 text-[color:var(--moss-50)]" />}
              {aiRecommendation.recommendedAction === 'review' && <BookOpen className="w-5 h-5 text-[color:var(--moss-50)]" />}
              {aiRecommendation.recommendedAction === 'shadowing' && <Headphones className="w-5 h-5 text-[color:var(--moss-50)]" />}
              {aiRecommendation.recommendedAction === 'quiz' && <Target className="w-5 h-5 text-[color:var(--moss-50)]" />}
              {t(aiRecommendation.titleKey)}
            </h3>
            <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)] leading-relaxed">
              {t(aiRecommendation.reasonKey, aiRecommendation.reasonParams)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleRecommendationAction}
            className="w-full sm:w-auto px-5 py-3 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] font-extrabold text-[length:var(--text-nav)] rounded-xl btn-lift elev-green cursor-pointer flex items-center justify-center gap-2 shrink-0"
          >
            <span>{t('analytics.startAction')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* C1.4 推薦可解釋性面板 (Recommendation Evidence) */}
        {aiRecommendation.evidence && (
          <div className="pt-3 border-t border-[color:var(--moss-89)]/80 space-y-2">
            <div className="text-[11px] font-extrabold text-[color:var(--moss-50)] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('analytics.recommendationWhy')}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[color:var(--paper-bg)]/80 p-3 rounded-2xl border border-[color:var(--moss-89)] text-center">
              <div>
                <div className="text-[10px] font-bold text-[color:var(--ink-50)]">{t('analytics.recommendationEvidenceListening')}</div>
                <div className="text-xs font-black text-[color:var(--kincha-47)] mt-0.5">
                  {Math.round((aiRecommendation.evidence.listeningAccuracy ?? 0) * 100)}%
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-[color:var(--ink-50)]">{t('analytics.recommendationEvidenceVisual')}</div>
                <div className="text-xs font-black text-[color:var(--moss-50)] mt-0.5">
                  {formatPercent(aiRecommendation.evidence.visualAccuracy)}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-[color:var(--ink-50)]">{t('analytics.recommendationEvidenceGap')}</div>
                <div className="text-xs font-black text-rose-600 mt-0.5">
                  {formatSignedPercent(aiRecommendation.evidence.gap)}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-[color:var(--ink-50)]">{t('analytics.recommendationEvidenceAttempts')}</div>
                <div className="text-xs font-black text-[color:var(--ink-24)] mt-0.5">
                  {aiRecommendation.evidence.recentAttempts ?? 0}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 今日學習 */}
      <TodayPlanCard
        progress={progress}
        allKana={allKana}
        onNavigate={onNavigate}
        onStartCurriculumLesson={onStartCurriculumLesson}
      />

      {/* 今日學習統計與 7 日趨勢 (Analytics Dashboard) - 零活動時漸進式收合 */}
      {!hasAnyAnalyticsData ? (
        <div
          data-testid="home-analytics-empty-collapse"
          className="bg-[color:var(--paper-bg)] p-5 rounded-3xl border border-[color:var(--paper-85)] shadow-xs flex items-center gap-3.5"
        >
          <div className="w-10 h-10 rounded-2xl bg-[color:var(--moss-93)] text-[color:var(--moss-50)] flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <div className="text-[length:var(--text-card-title)] font-extrabold text-[color:var(--ink-24)]">
              {t('analytics.emptyCollapseTitle')}
            </div>
            <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)] leading-relaxed">
              {t('analytics.emptyCollapseDesc')}
            </p>
          </div>
        </div>
      ) : (
        <>
      <div className="space-y-3">
        <SectionHeading>{t('analytics.today')}</SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* 今日學習數據細分 */}
          <div className="bg-[color:var(--paper-bg)] p-5 rounded-3xl border border-[color:var(--paper-85)] shadow-xs flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[color:var(--moss-50)]" />
                {t('analytics.today')}
              </span>
              <span className="text-xs font-extrabold text-[color:var(--moss-50)] bg-[color:var(--moss-93)] px-2.5 py-0.5 rounded-full">
                {t('analytics.total')}: {todayStats.totalActions}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-3 bg-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--paper-92)]">
                <div className="text-[11px] font-bold text-[color:var(--ink-50)]">{t('analytics.quiz')}</div>
                <div className="text-xl font-extrabold text-[color:var(--ink-24)] mt-0.5">{todayStats.quizCount}</div>
              </div>
              <div className="p-3 bg-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--paper-92)]">
                <div className="text-[11px] font-bold text-[color:var(--ink-50)]">{t('analytics.review')}</div>
                <div className="text-xl font-extrabold text-[color:var(--ink-24)] mt-0.5">{todayStats.reviewCount}</div>
              </div>
              <div className="p-3 bg-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--paper-92)]">
                <div className="text-[11px] font-bold text-[color:var(--ink-50)]">{t('analytics.writing')}</div>
                <div className="text-xl font-extrabold text-[color:var(--ink-24)] mt-0.5">{todayStats.writingCount}</div>
              </div>
              <div className="p-3 bg-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--paper-92)]">
                <div className="text-[11px] font-bold text-[color:var(--ink-50)]">{t('analytics.shadowing')}</div>
                <div className="text-xl font-extrabold text-[color:var(--ink-24)] mt-0.5">{todayStats.shadowingCount}</div>
              </div>
            </div>
          </div>

          {/* 7 日趨勢原生 SVG 圖表 (Zero Dependency) */}
          <div className="lg:col-span-2 bg-[color:var(--paper-bg)] p-5 rounded-3xl border border-[color:var(--paper-85)] shadow-xs flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[color:var(--ink-50)] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[color:var(--moss-50)]" />
                {t('analytics.sevenDayTrend')}
              </span>
              <span className="text-[11px] text-[color:var(--ink-62)]">{t('analytics.past7Days')}</span>
            </div>

            {/* 原生 SVG 響應式柱狀圖 + 無障礙數值讀表 */}
            <div className="w-full pt-2">
              <div
                className="grid grid-cols-7 gap-2 items-end h-28 px-2"
                role="img"
                aria-label={sevenDayAriaLabel}
              >
                {sevenDayTrend.map((item, idx) => {
                  const heightPercent = Math.max(8, Math.round((item.count / maxTrendCount) * 100));
                  const isToday = idx === 6;
                  return (
                    <div key={item.date} className="flex flex-col items-center gap-1.5 h-full justify-end group">
                      <span className="text-[10px] font-bold text-[color:var(--ink-50)]">
                        {item.count}
                      </span>
                      <div className="w-full bg-[color:var(--paper-92)] rounded-lg h-full max-h-20 flex items-end overflow-hidden">
                        <div
                          className={`w-full rounded-lg transition-all duration-500 ${
                            isToday ? 'bg-[color:var(--moss-50)]' : 'bg-[color:var(--moss-66)]/80 group-hover:bg-[color:var(--moss-50)]'
                          }`}
                          style={{ height: `${heightPercent}%` }}
                          title={t('analytics.actionsTooltip', { date: item.date, count: item.count })}
                        />
                      </div>
                      <span className={`text-[10px] font-bold ${isToday ? 'text-[color:var(--moss-50)]' : 'text-[color:var(--ink-62)]'}`}>
                        {item.displayDate}
                      </span>
                    </div>
                  );
                })}
              </div>
              <table className="sr-only" data-testid="trend-sr-table">
                <caption>{t('analytics.sevenDayTrend')}</caption>
                <thead>
                  <tr>
                    <th scope="col">Date</th>
                    <th scope="col">{t('analytics.total')}</th>
                  </tr>
                </thead>
                <tbody>
                  {sevenDayTrend.map((item) => (
                    <tr key={item.date}>
                      <td>{item.date}</td>
                      <td>{item.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* 聽力弱點智能診斷 (Listening Weakness Intelligence Card) */}
      <div className="space-y-3">
        <SectionHeading>{t('analytics.listeningWeaknessTitle')}</SectionHeading>

        <div className="bg-[color:var(--paper-bg)] p-5 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
          {listeningWeaknesses.filter((w) => w.attempts >= 3).length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {listeningWeaknesses
                .filter((w) => w.attempts >= 3)
                .slice(0, 3)
                .map((w, idx) => {
                  const kanaObj = allKana.find((k) => k.id === w.kanaId);
                  const confusedObj = w.topConfusionKanaId
                    ? allKana.find((k) => k.id === w.topConfusionKanaId)
                    : undefined;

                  const matchedGroup =
                    CONFUSABLE_GROUPS.find(
                      (g) =>
                        g.members.includes(w.kanaId) &&
                        (w.topConfusionKanaId ? g.members.includes(w.topConfusionKanaId) : true) &&
                        (g.modality === 'both' || g.modality === 'listening')
                    ) ||
                    CONFUSABLE_GROUPS.find(
                      (g) =>
                        g.members.includes(w.kanaId) &&
                        (g.modality === 'both' || g.modality === 'listening')
                    );

                  return (
                    <div
                      key={w.kanaId}
                      className="p-4 bg-gradient-to-b from-[color:var(--paper-bg)] to-white rounded-2xl border border-[color:var(--kincha-86a)]/80 flex flex-col justify-between gap-3.5 shadow-2xs"
                    >
                      {/* Header: Kana badge & Confidence */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl bg-[color:var(--paper-92a)] text-amber-800 font-extrabold text-xl flex items-center justify-center border border-[color:var(--kincha-86a)]">
                            {kanaObj?.kana || w.kanaId}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[color:var(--ink-24)]">
                              #{idx + 1} {kanaObj?.romaji.toUpperCase()}
                            </div>
                            <div className="text-[10px] text-[color:var(--ink-50)]">
                              {t('analytics.scoreBadge', { score: w.score })}
                            </div>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${
                            w.confidence === 'high'
                              ? 'bg-amber-100 text-amber-800 border-amber-300'
                              : w.confidence === 'medium'
                              ? 'bg-sky-100 text-sky-800 border-sky-300'
                              : 'bg-[color:var(--paper-92)] text-[color:var(--ink-50)] border-slate-300'
                          }`}
                        >
                          {w.confidence === 'high'
                            ? t('analytics.confidenceHigh')
                            : w.confidence === 'medium'
                            ? t('analytics.confidenceMedium')
                            : t('analytics.confidenceLow')}
                        </span>
                      </div>

                      {/* Evidence: Metrics 3-Grid */}
                      <div className="grid grid-cols-3 gap-1.5 p-2 bg-[color:var(--paper-93)] rounded-xl border border-[color:var(--paper-92)] text-center">
                        <div>
                          <div className="text-[10px] font-bold text-[color:var(--ink-50)]">
                            {t('analytics.listeningAccuracyLabel')}
                          </div>
                          <div className="text-xs font-extrabold text-[color:var(--kincha-47)] mt-0.5">
                            {Math.round(w.listeningAccuracy * 100)}%
                          </div>
                          <div className="text-[9px] text-[color:var(--ink-62)]">
                            ({w.attempts - w.wrongCount}/{w.attempts})
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-[color:var(--ink-50)]">
                            {t('analytics.visualAccuracyLabel')}
                          </div>
                          <div className="text-xs font-extrabold text-[color:var(--moss-50)] mt-0.5">
                            {formatPercent(w.visualAccuracy)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-bold text-[color:var(--ink-50)]">
                            {t('analytics.modalityGapLabel')}
                          </div>
                          <div className="text-xs font-extrabold text-rose-600 mt-0.5">
                            {formatSignedPercent(w.gap)}
                          </div>
                        </div>
                      </div>

                      {/* Diagnosis: Top Confusion */}
                      {confusedObj ? (
                        <div className="text-[11px] font-medium text-[color:var(--ink-43)] bg-[color:var(--paper-92a)]/60 px-2.5 py-1.5 rounded-lg border border-amber-100 flex items-center justify-between">
                          <span className="text-[color:var(--ink-50)] text-[10px] font-bold">{t('analytics.mostConfusedWith')}:</span>
                          <span className="font-extrabold text-amber-900">
                            {kanaObj?.kana} → <span className="text-rose-600 font-black">{confusedObj.kana}</span> ({confusedObj.romaji})
                          </span>
                        </div>
                      ) : (
                        <div className="text-[10px] text-[color:var(--ink-62)] italic px-1">
                          {t('analytics.generalListeningWeakness')}
                        </div>
                      )}

                      {/* Action Button */}
                      <button
                        type="button"
                        onClick={() => {
                          if (matchedGroup && onPracticeConfusionGroup) {
                            onPracticeConfusionGroup(matchedGroup.id);
                          } else {
                            onNavigate('confusable');
                          }
                        }}
                        className="w-full py-2 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] font-extrabold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1.5 transition-all shadow-xs"
                      >
                        <Headphones className="w-3.5 h-3.5" />
                        <span>{t('analytics.startConfusionDrill')}</span>
                      </button>
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="p-6 text-center text-xs font-bold text-[color:var(--ink-50)] flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[color:var(--moss-50)]" />
              {t('analytics.noListeningWeakness')}
            </div>
          )}
        </div>
      </div>

      {/* 混淆特訓長期成效 (Confusion Training Long-term Trends) */}
      <div className="space-y-3">
        <SectionHeading>{t('analytics.masterySummaryTitle')}</SectionHeading>

        <div className="bg-[color:var(--paper-bg)] p-5 sm:p-6 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-5">
          {confusionMastery.totalGroupsEvaluated > 0 ? (
            <div className="space-y-4">
              {/* Summary KPIs */}
              <div className="grid grid-cols-2 gap-3 p-4 bg-[color:var(--paper-93)] rounded-2xl border border-[color:var(--paper-85)] text-center">
                <div>
                  <div className="text-xs font-bold text-[color:var(--ink-50)]">
                    {t('analytics.masteryResolvedGroups')}
                  </div>
                  <div className="text-2xl font-black text-[color:var(--moss-50)] mt-1">
                    {confusionMastery.resolvedCount} / {confusionMastery.totalGroupsEvaluated}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-[color:var(--ink-50)]">
                    {t('analytics.masteryAvgImprovement')}
                  </div>
                  <div
                    className={`text-2xl font-black mt-1 ${
                      confusionMastery.averageImprovement >= 0
                        ? 'text-[color:var(--moss-50)]'
                        : 'text-rose-600'
                    }`}
                  >
                    {confusionMastery.averageImprovement >= 0 ? '+' : ''}
                    {Math.round(confusionMastery.averageImprovement * 100)}%
                  </div>
                </div>
              </div>

              {/* Two columns: Resolved vs Active Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Resolved Groups */}
                <div className="space-y-2">
                  <div className="text-xs font-extrabold text-[color:var(--moss-50)] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t('analytics.masteryResolvedList')}</span>
                  </div>

                  {confusionMastery.groupOutcomes.filter((g) => g.isResolved).length > 0 ? (
                    <div className="space-y-2">
                      {confusionMastery.groupOutcomes
                        .filter((g) => g.isResolved)
                        .map((g) => {
                          const confGroup = CONFUSABLE_GROUPS.find((cg) => cg.id === g.groupId);
                          const titleDisplay = confGroup
                            ? confGroup.members.map((id) => allKana.find((k) => k.id === id)?.kana || id).join(' / ')
                            : g.groupTitle || g.groupId;

                          return (
                            <div
                              key={g.groupId}
                              className="p-3 bg-[color:var(--moss-93)]/60 rounded-xl border border-[color:var(--moss-79)] flex items-center justify-between"
                            >
                              <div>
                                <div className="text-xs font-bold text-[color:var(--ink-24)]">
                                  {titleDisplay}
                                </div>
                                <div className="text-[10px] text-[color:var(--ink-50)]">
                                  {t('analytics.masteryRecentAccuracy')}:{' '}
                                  <span className="font-extrabold text-[color:var(--moss-50)]">
                                    {Math.round(g.recentAccuracy * 100)}%
                                  </span>
                                </div>
                              </div>
                              <span className="text-xs font-black text-[color:var(--moss-50)] bg-[color:var(--paper-bg)] px-2 py-0.5 rounded-lg border border-[color:var(--moss-79)]">
                                +{Math.round(g.improvement * 100)}%
                              </span>
                            </div>
                          );
                        })}
                    </div>
                  ) : (
                    <div className="p-4 bg-[color:var(--paper-93)] rounded-xl border border-slate-200 text-center text-xs text-[color:var(--ink-62)] italic">
                      {t('common.empty')}
                    </div>
                  )}
                </div>

                {/* Active Weak Groups */}
                <div className="space-y-2">
                  <div className="text-xs font-extrabold text-[color:var(--kincha-47)] flex items-center gap-1.5">
                    <Target className="w-4 h-4" />
                    <span>{t('analytics.masteryActiveWeakList')}</span>
                  </div>

                  {confusionMastery.groupOutcomes.filter((g) => !g.isResolved).length > 0 ? (
                    <div className="space-y-2">
                      {confusionMastery.groupOutcomes
                        .filter((g) => !g.isResolved)
                        .map((g) => {
                          const confGroup = CONFUSABLE_GROUPS.find((cg) => cg.id === g.groupId);
                          const titleDisplay = confGroup
                            ? confGroup.members.map((id) => allKana.find((k) => k.id === id)?.kana || id).join(' / ')
                            : g.groupTitle || g.groupId;

                          const targetObj = g.remainingTopDirection
                            ? allKana.find((k) => k.id === g.remainingTopDirection?.target)
                            : undefined;
                          const selectedObj = g.remainingTopDirection
                            ? allKana.find((k) => k.id === g.remainingTopDirection?.selected)
                            : undefined;

                          return (
                            <div
                              key={g.groupId}
                              className="p-3 bg-[color:var(--paper-92a)]/60 rounded-xl border border-[color:var(--kincha-86a)] flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0 flex-1 space-y-0.5">
                                <div className="text-xs font-bold text-[color:var(--ink-24)] truncate">
                                  {titleDisplay}
                                </div>
                                <div className="text-[10px] text-[color:var(--ink-50)]">
                                  {t('analytics.masteryRecentAccuracy')}:{' '}
                                  <span className="font-bold text-amber-800">
                                    {Math.round(g.recentAccuracy * 100)}%
                                  </span>
                                  {targetObj && selectedObj && (
                                    <span className="ml-1.5 text-[10px] text-[color:var(--ink-50)]">
                                      ({targetObj.kana} → <span className="text-rose-600 font-bold">{selectedObj.kana}</span>)
                                    </span>
                                  )}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  if (onPracticeConfusionGroup) {
                                    onPracticeConfusionGroup(g.groupId);
                                  } else {
                                    onNavigate('confusable');
                                  }
                                }}
                                className="px-2.5 py-1 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] font-extrabold text-[11px] rounded-lg cursor-pointer transition-all shadow-xs shrink-0"
                              >
                                {t('analytics.masteryPracticeAgain')}
                              </button>
                            </div>
                          );
                        })}
                    </div>
                  ) : (
                    <div className="p-4 bg-[color:var(--moss-93)]/60 rounded-xl border border-[color:var(--moss-79)] text-center text-xs text-[color:var(--moss-50)] font-bold">
                      {t('analytics.trainingOutcomeResolved')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 text-center text-xs text-[color:var(--ink-50)] flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              {t('analytics.masteryNoEvaluatedGroups')}
            </div>
          )}
        </div>
      </div>

      {/* 弱點假名排行 (Weak Kana Ranking Card) */}
      <div className="space-y-3">
        <SectionHeading>{t('analytics.weakKana')}</SectionHeading>

        <div className="bg-[color:var(--paper-bg)] p-5 rounded-3xl border border-[color:var(--paper-85)] shadow-xs">
          {weakRanking.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {weakRanking.map((w, idx) => {
                const kanaObj = allKana.find((k) => k.id === w.kanaId);
                const percent = Math.round(w.wrongRate * 100);
                return (
                  <div
                    key={w.kanaId}
                    className="p-4 bg-[color:var(--paper-bg)] rounded-2xl border border-red-100 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[color:var(--shu-91)] text-[color:var(--shu-52a)] font-extrabold text-xl flex items-center justify-center border border-[color:var(--shu-81)]">
                        {kanaObj?.kana || w.kanaId}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[color:var(--ink-24)]">
                          #{idx + 1} {kanaObj?.romaji.toUpperCase()}
                        </div>
                        <div className="text-[11px] text-[color:var(--ink-50)]">
                          {w.wrongCount} / {w.attempts} {t('analytics.attempts')}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-extrabold text-[color:var(--shu-52a)]">{percent}%</div>
                      <div className="text-[10px] text-[color:var(--ink-62)]">{t('analytics.errorRate')}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center text-xs font-bold text-[color:var(--ink-50)] flex items-center justify-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[color:var(--moss-50)]" />
              {t('analytics.noWeakKana')}
            </div>
          )}
        </div>
      </div>
        </>
      )}

      {/* 今日概況 */}
      <div className="space-y-3">
        <SectionHeading>{t('home.sections.todayOverview')}</SectionHeading>
        <HeaderStats progress={progress} totalKana={allKana.length} />
        <KanaMasteryMap masteredIds={progress.masteredKanaIds} onNavigate={onNavigate} />
      </div>

      {/* 針對你的建議 */}
      <div className="space-y-3">
        <SectionHeading>{t('home.sections.recommendations')}</SectionHeading>
        <WeakKanaShadowingCard wrongKanaIds={progress.wrongKanaIds} onNavigate={onNavigate} />
        <LearningPathCard onNavigate={onNavigate} />
      </div>

      {/* 其他練習 */}
      <SectionHeading>{t('home.sections.otherPractices')}</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Today Shadowing 3 Sentences Card */}
        <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] elev-1 card-lift overflow-hidden flex flex-col">
          <div aria-hidden className="h-1 bg-gradient-to-r from-[color:var(--moss-50)] to-[color:var(--moss-66)]" />
          <div className="p-6 flex flex-col justify-between gap-4 flex-1">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[color:var(--moss-50)] bg-[color:var(--moss-93)] px-3 py-1 rounded-full flex items-center gap-1">
                  <Headphones className="w-3 h-3" />
                  {t('nav.shadowing')}
                </span>
                <span className="text-xs font-bold text-[color:var(--ink-50)]">{shadowingDoneCount} / 3</span>
              </div>
              <h3 className="text-lg font-display font-bold text-[color:var(--ink-24)]">{t('home.shadowingCard.title')}</h3>
              <p className="text-xs text-[color:var(--ink-50)]">
                {t('home.shadowingCard.desc')}
              </p>
            </div>

            <div className="space-y-1.5 my-1">
              {todayShadowingSentences.map((s) => {
                const isDone = (shadowingProg.practiceCount[s.id] ?? 0) > 0;
                return (
                  <div
                    key={s.id}
                    className="flex items-center gap-2 text-xs text-[color:var(--ink-33)] bg-[color:var(--paper-bg)] px-3 py-2 rounded-xl border border-[color:var(--paper-92)]"
                  >
                    <span className={`font-extrabold ${isDone ? 'text-[color:var(--moss-50)]' : 'text-[color:var(--ink-50)]'}`}>
                      {isDone ? '✓' : '•'}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{s.japanese}</span>
                      {showRomajiPreview && s.romaji && (
                        <span
                          className="block text-[10px] font-mono text-[color:var(--ink-50)] truncate"
                          data-testid="shadowing-preview-romaji"
                        >
                          {s.romaji}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleStartTodayShadowing}
              className="w-full py-3 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] font-extrabold text-[length:var(--text-nav)] rounded-xl btn-lift elev-green cursor-pointer flex items-center justify-center gap-2"
            >
              <Headphones className="w-4 h-4" />
              {t('home.shadowingCard.btnStart')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Due Review Card */}
        <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] elev-1 card-lift overflow-hidden flex flex-col">
          <div aria-hidden className="h-1 bg-gradient-to-r from-blue-500 to-indigo-400" />
          <div className="p-6 flex flex-col justify-between gap-4 flex-1">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full flex items-center gap-1">
                  <RefreshCw className="w-3 h-3" />
                  {t('nav.review')}
                </span>
                <span className="text-xs font-bold text-[color:var(--ink-50)]">{dueItems.length}</span>
              </div>
              <h3 className="text-lg font-display font-bold text-[color:var(--ink-24)]">{t('review.dueTab')}</h3>
              <p className="text-xs text-[color:var(--ink-50)]">
                {dueItems.length > 0 ? `${t('home.todayPlan.dueCount')}: ${dueItems.length}` : t('review.noDueTitle')}
              </p>
            </div>

            {dueItems.length > 0 && (
              <div className="flex flex-wrap gap-2 my-1">
                {dueItems.slice(0, 6).map((k) => (
                  <button
                    type="button"
                    key={k.id}
                    data-testid={`home-due-chip-${k.id}`}
                    onClick={() => onStartStudyKana(k)}
                    className="w-10 h-10 bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-xl flex items-center justify-center font-extrabold text-base text-[color:var(--ink-24)] hover:border-[color:var(--moss-50)] cursor-pointer"
                  >
                    {k.kana}
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={() => onNavigate('review')}
              className="w-full py-3 bg-[color:var(--paper-bg)] hover:bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] hover:border-[color:var(--moss-50)] text-[color:var(--ink-24)] font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4 text-[color:var(--moss-50)]" />
              {t('home.reviewCard.btnStart')}
              <ArrowRight className="w-3.5 h-3.5 text-[color:var(--ink-50)]" />
            </button>
          </div>
        </div>

        {/* Weak Kana Card */}
        <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] elev-1 card-lift overflow-hidden flex flex-col">
          <div aria-hidden className="h-1 bg-gradient-to-r from-red-500 to-red-300" />
          <div className="p-6 flex flex-col justify-between gap-4 flex-1">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[color:var(--shu-52a)] bg-[color:var(--shu-91)] px-3 py-1 rounded-full">
                  {t('header.weak')}
                </span>
                <span className="text-xs font-bold text-[color:var(--ink-50)]">{wrongKanaList.length}</span>
              </div>
              <h3 className="text-lg font-display font-bold text-[color:var(--ink-24)]">{t('header.weak')}</h3>
              <p className="text-xs text-[color:var(--ink-50)]">
                {wrongKanaList.length > 0 ? `${t('quiz.reviewWrongCount')}: ${wrongKanaList.length}` : t('review.noWeakTitle')}
              </p>
            </div>

            {wrongKanaList.length > 0 && (
              <div className="flex flex-wrap gap-2 my-1">
                {wrongKanaList.slice(0, 6).map((k) => (
                  <button
                    type="button"
                    key={k.id}
                    data-testid={`home-weak-chip-${k.id}`}
                    onClick={() => onStartStudyKana(k)}
                    className="w-10 h-10 bg-[color:var(--paper-bg)] border border-[color:var(--shu-81)] rounded-xl flex items-center justify-center font-extrabold text-base text-[color:var(--shu-52a)] hover:border-red-400 cursor-pointer"
                  >
                    {k.kana}
                  </button>
                ))}
              </div>
            )}

            <button
              onClick={() => onNavigate('review')}
              className="w-full py-3 bg-[color:var(--paper-bg)] hover:bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] hover:border-red-400 text-[color:var(--ink-24)] font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {t('home.quizCard.btnStart')}
              <ArrowRight className="w-3.5 h-3.5 text-[color:var(--ink-50)]" />
            </button>
          </div>
        </div>
      </div>

      {/* 資料與備份 */}
      <div className="space-y-3">
        <SectionHeading>{t('home.backup.title')}</SectionHeading>
        <DataBackupCard />
      </div>
    </div>
  );
}
