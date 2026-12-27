import React from 'react';
import { ChevronLeft, Clock, ShieldCheck, AlertTriangle, Sparkles } from 'lucide-react';
import { CurriculumLesson } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';

interface LessonHeaderProps {
  lesson: CurriculumLesson;
  onBack: () => void;
}

export const LessonHeader: React.FC<LessonHeaderProps> = ({ lesson, onBack }) => {
  const { language, t } = useI18n();
  const showBetaBadge = true;

  return (
    <div className="bg-[color:var(--paper-bg)] p-6 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={onBack}
          data-testid="back-to-catalog-btn"
          className="flex items-center gap-1.5 text-[length:var(--text-control)] font-bold text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] transition-colors cursor-pointer py-1 px-2 -ml-2 rounded-lg hover:bg-[color:var(--paper-92)]"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{t('academy.backToCatalogBtn')}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {showBetaBadge ? (
            <span
              data-testid="beta-badge"
              className="inline-flex items-center gap-1 px-3 py-1 text-[length:var(--text-meta)] font-extrabold rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('academy.statusBeta')}</span>
            </span>
          ) : null}

          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[length:var(--text-meta)] font-bold rounded-full bg-[color:var(--paper-92)] text-[color:var(--ink-50)]">
            <Sparkles className="w-3 h-3 text-[color:var(--moss-50)]" />
            <span>{t('academy.origSystemBadge')}</span>
          </span>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2 text-[length:var(--text-meta)] font-extrabold text-[color:var(--moss-50)] mb-1">
          <span className="px-2 py-0.5 rounded bg-[color:var(--moss-95)] text-[color:var(--moss-50)] border border-[color:var(--moss-90)]">
            {lesson.displayCode}
          </span>
          <span className="px-2 py-0.5 rounded bg-[color:var(--paper-92)] text-[color:var(--ink-40)] font-bold">
            {lesson.level}
          </span>
          <span className="flex items-center gap-1 text-[color:var(--ink-50)] font-medium">
            <Clock className="w-3.5 h-3.5" />
            {t('academy.durationMinutes', { minutes: lesson.estimatedMinutes })}
          </span>
        </div>

        <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)] leading-tight">
          {localize(lesson.title, language)}
        </h1>

        <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] mt-2 leading-[var(--lh-cjk-body)]">
          {localize(lesson.subtitle, language)}
        </p>
      </div>
    </div>
  );
};
