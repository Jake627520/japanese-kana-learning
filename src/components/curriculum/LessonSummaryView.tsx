import React from 'react';
import { Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { useI18n } from '../../i18n';

interface LessonSummaryViewProps {
  isCompleted: boolean;
  score?: number;
  onCompleteLesson?: () => void;
  onBackToCatalog: () => void;
  prevLessonTitle?: string;
  onGoToPrevLesson?: () => void;
  nextLessonTitle?: string;
  onGoToNextLesson?: () => void;
}

export const LessonSummaryView: React.FC<LessonSummaryViewProps> = ({
  isCompleted,
  score,
  onCompleteLesson,
  onBackToCatalog,
  prevLessonTitle,
  onGoToPrevLesson,
  nextLessonTitle,
  onGoToNextLesson,
}) => {
  const { t } = useI18n();
  return (
    <div
      className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs p-6 space-y-4"
      data-testid="lesson-summary-view"
    >
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
            isCompleted
              ? 'bg-[color:var(--moss-93)] text-[color:var(--moss-50)]'
              : 'bg-[color:var(--paper-92)] text-[color:var(--ink-50)]'
          }`}
        >
          {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Award className="w-5 h-5" />}
        </div>

        <div>
          <h2
            data-testid="lesson-summary-heading"
            className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)]"
          >
            {isCompleted ? t('academy.summaryCompletedHeadline') : t('academy.summarySectionTitle')}
          </h2>
          <p
            data-testid="lesson-summary-body"
            className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] mt-0.5"
          >
            {isCompleted
              ? score !== undefined
                ? t('academy.summaryCompletedPassedBody', { score })
                : t('academy.summaryCompletedDoneBody')
              : t('academy.summaryPendingBody')}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-[color:var(--paper-85)]">
        {!isCompleted && onCompleteLesson && (
          <button
            onClick={onCompleteLesson}
            className="w-full sm:w-auto px-5 py-2.5 rounded-2xl font-bold text-[length:var(--text-control)] bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] hover:opacity-95 transition-opacity cursor-pointer flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('academy.summaryMarkCompletedBtn')}</span>
          </button>
        )}

        <button
          onClick={onBackToCatalog}
          className="w-full sm:w-auto px-5 py-2.5 rounded-2xl font-bold text-[length:var(--text-control)] bg-[color:var(--paper-92)] hover:bg-[color:var(--paper-85)] text-[color:var(--ink-24)] transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <span>{t('academy.backToCatalogBtn')}</span>
        </button>

        <div className="w-full sm:w-auto sm:ml-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          {prevLessonTitle && onGoToPrevLesson && (
            <button
              type="button"
              onClick={onGoToPrevLesson}
              data-testid="prev-lesson-btn"
              className="w-full sm:w-auto px-5 py-2.5 rounded-2xl font-bold text-[length:var(--text-control)] bg-[color:var(--paper-92)] hover:bg-[color:var(--paper-85)] text-[color:var(--ink-24)] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{t('academy.prevLessonBtn')}</span>
            </button>
          )}
          {nextLessonTitle && onGoToNextLesson && (
            <button
              type="button"
              onClick={onGoToNextLesson}
              data-testid="next-lesson-btn"
              className="w-full sm:w-auto px-5 py-2.5 rounded-2xl font-bold text-[length:var(--text-control)] bg-[color:var(--moss-93)] hover:bg-[color:var(--moss-90)] text-[color:var(--moss-50)] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>{t('academy.nextLessonBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
