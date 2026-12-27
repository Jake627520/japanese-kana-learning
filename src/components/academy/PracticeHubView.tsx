import React from 'react';
import {
  Grid,
  PenLine,
  Layers,
  Headphones,
  GraduationCap,
  RefreshCw,
  BookOpen,
  AudioLines,
  MessagesSquare,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { NavigationTab, UserProgress } from '../../types';
import { useI18n } from '../../i18n';

interface PracticeHubViewProps {
  onNavigate: (tab: NavigationTab) => void;
  progress: UserProgress;
}

interface PracticeMode {
  id: NavigationTab;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  badge?: string;
  colorClass: string;
}

export const PracticeHubView: React.FC<PracticeHubViewProps> = ({ onNavigate, progress }) => {
  const { t } = useI18n();
  const modes: PracticeMode[] = [
    {
      id: 'grid',
      title: t('practiceHub.modeGridTitle'),
      subtitle: t('practiceHub.modeGridSub'),
      description: t('practiceHub.modeGridDesc'),
      icon: Grid,
      colorClass: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'writing',
      title: t('practiceHub.modeWritingTitle'),
      subtitle: t('practiceHub.modeWritingSub'),
      description: t('practiceHub.modeWritingDesc'),
      icon: PenLine,
      colorClass: 'from-purple-600 to-pink-600',
    },
    {
      id: 'confusable',
      title: t('practiceHub.modeConfusableTitle'),
      subtitle: t('practiceHub.modeConfusableSub'),
      description: t('practiceHub.modeConfusableDesc'),
      icon: Layers,
      colorClass: 'from-amber-500 to-orange-600',
    },
    {
      id: 'shadowing',
      title: t('practiceHub.modeShadowingTitle'),
      subtitle: t('practiceHub.modeShadowingSub'),
      description: t('practiceHub.modeShadowingDesc'),
      icon: Headphones,
      colorClass: 'from-emerald-600 to-teal-700',
    },
    {
      id: 'jlpt' as NavigationTab,
      title: t('practiceHub.modeJlptTitle'),
      subtitle: t('practiceHub.modeJlptSub'),
      description: t('practiceHub.modeJlptDesc'),
      icon: GraduationCap,
      colorClass: 'from-rose-600 to-red-700',
    },
    {
      id: 'review',
      title: t('practiceHub.modeReviewTitle'),
      subtitle: t('practiceHub.modeReviewSub'),
      description: t('practiceHub.modeReviewDesc'),
      icon: RefreshCw,
      badge: progress.wrongKanaIds.length > 0 ? t('practiceHub.reviewPendingBadge', { count: progress.wrongKanaIds.length }) : undefined,
      colorClass: 'from-cyan-600 to-blue-700',
    },
    {
      id: 'study',
      title: t('practiceHub.modeStudyTitle'),
      subtitle: t('practiceHub.modeStudySub'),
      description: t('practiceHub.modeStudyDesc'),
      icon: BookOpen,
      colorClass: 'from-teal-600 to-emerald-600',
    },
    {
      id: 'special',
      title: t('practiceHub.modeSpecialTitle'),
      subtitle: t('practiceHub.modeSpecialSub'),
      description: t('practiceHub.modeSpecialDesc'),
      icon: AudioLines,
      colorClass: 'from-violet-600 to-purple-700',
    },
    {
      id: 'chat',
      title: t('practiceHub.modeChatTitle'),
      subtitle: t('practiceHub.modeChatSub'),
      description: t('practiceHub.modeChatDesc'),
      icon: MessagesSquare,
      badge: t('practiceHub.aiPlannedBadge'),
      colorClass: 'from-amber-600 to-yellow-600',
    },
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16" data-testid="practice-hub-view">
      {/* 1. Header Card */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
                {t('practiceHub.badgeMultiModal')}
              </span>
              <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                {t('practiceHub.badge9Modules')}
              </span>
            </div>
            <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)] tracking-tight leading-tight">
              {t('practiceHub.title')}
            </h1>
            <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)] leading-relaxed max-w-2xl">
              {t('practiceHub.subtitle')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="bg-[color:var(--paper-94)] p-3 rounded-2xl border border-[color:var(--paper-88)] text-right">
              <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] uppercase">{t('practiceHub.masteredKanaLabel')}</div>
              <div className="text-[length:var(--text-card-title)] font-extrabold text-[color:var(--moss-50)]">
                {progress.masteredKanaIds.length} <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">/ 104</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Practice Modes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {modes.map((mode) => {
          const Icon = mode.icon;

          return (
            <div
              key={mode.id}
              className="bg-[color:var(--paper-bg)] rounded-3xl p-5 border border-[color:var(--paper-85)] shadow-xs flex flex-col justify-between space-y-4 hover:border-[color:var(--moss-50)]/50 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${mode.colorClass} text-white flex items-center justify-center shadow-xs`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  {mode.badge && (
                    <span className="text-[length:var(--text-meta)] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 animate-pulse">
                      {mode.badge}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-[length:var(--text-card-title)] font-display font-bold text-[color:var(--ink-24)] group-hover:text-[color:var(--moss-50)] transition-colors leading-snug">
                    {mode.title}
                  </h3>
                  <div className="text-[length:var(--text-meta)] font-medium text-[color:var(--ink-50)]">
                    {mode.subtitle}
                  </div>
                </div>

                <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)] leading-relaxed line-clamp-3">
                  {mode.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[color:var(--paper-88)]">
                <button
                  onClick={() => onNavigate(mode.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-[length:var(--text-control)] font-bold bg-[color:var(--paper-92)] hover:bg-[color:var(--moss-50)] hover:text-white text-[color:var(--ink-33)] transition-all cursor-pointer"
                >
                  <span>{t('practiceHub.enterPracticeBtn')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
