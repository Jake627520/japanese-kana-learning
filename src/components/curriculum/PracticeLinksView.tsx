import React from 'react';
import { Grid, PenLine, Layers, Headphones } from 'lucide-react';
import { NavigationTab, PracticeContext } from '../../types';
import { CurriculumLesson } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';

interface PracticeLinksViewProps {
  practiceActivities: string[];
  onNavigate: (tab: NavigationTab) => void;
  lesson?: CurriculumLesson;
  context?: PracticeContext;
  onNavigateToPractice?: (context: PracticeContext) => void;
}

export const PracticeLinksView: React.FC<PracticeLinksViewProps> = ({
  practiceActivities,
  onNavigate,
  lesson,
  context,
  onNavigateToPractice,
}) => {
  const { language, t } = useI18n();

  const handleAction = (tab: NavigationTab) => {
    if (onNavigateToPractice && (lesson || context)) {
      const sourceId = context?.sourceLessonId || lesson?.id || '';
      const kanaIds = context?.kanaIds || lesson?.kanaIds;
      const lessonTitle = context?.lessonTitle || (lesson ? localize(lesson.title, language) : undefined);
      const returnRoute = context?.returnRoute || (sourceId ? `#curriculum/${sourceId}` : undefined);

      const pContext: PracticeContext = {
        sourceLessonId: sourceId,
        activityType: tab,
        kanaIds,
        initialKanaId: tab === 'writing' ? (context?.initialKanaId || kanaIds?.[0]) : undefined,
        initialGroupId: tab === 'confusable' ? context?.initialGroupId : undefined,
        returnRoute,
        lessonTitle,
      };
      onNavigateToPractice(pContext);
    } else {
      onNavigate(tab);
    }
  };

  return (
    <div
      className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden"
      data-testid="practice-links-view"
    >
      <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-2">
        <h2
          data-testid="practice-links-heading"
          className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2"
        >
          <Grid className="w-4 h-4 text-[color:var(--moss-50)]" />
          <span>{t('academy.practiceLinksTitle')}</span>
        </h2>
        <span className="text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-50)]">
          {t('academy.practiceQuickSwitch')}
        </span>
      </div>

      <div className="p-6 space-y-4">
        {practiceActivities.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {practiceActivities.map((act, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full text-[length:var(--text-meta)] font-medium bg-[color:var(--paper-92)] text-[color:var(--ink-33)] border border-[color:var(--paper-85)]"
              >
                ✓ {act}
              </span>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <button
            onClick={() => handleAction('grid')}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] hover:border-[color:var(--moss-50)] hover:bg-[color:var(--moss-95)] transition-all cursor-pointer text-center group"
          >
            <Grid className="w-5 h-5 text-[color:var(--moss-50)] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[length:var(--text-control)] font-bold text-[color:var(--ink-24)]">{t('academy.practiceGridBtn')}</span>
            <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">{t('academy.practiceGridSub')}</span>
          </button>

          <button
            onClick={() => handleAction('writing')}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] hover:border-[color:var(--moss-50)] hover:bg-[color:var(--moss-95)] transition-all cursor-pointer text-center group"
          >
            <PenLine className="w-5 h-5 text-[color:var(--moss-50)] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[length:var(--text-control)] font-bold text-[color:var(--ink-24)]">{t('academy.practiceWritingBtn')}</span>
            <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">{t('academy.practiceWritingSub')}</span>
          </button>

          <button
            onClick={() => handleAction('confusable')}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] hover:border-[color:var(--moss-50)] hover:bg-[color:var(--moss-95)] transition-all cursor-pointer text-center group"
          >
            <Layers className="w-5 h-5 text-[color:var(--kincha-47)] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[length:var(--text-control)] font-bold text-[color:var(--ink-24)]">{t('academy.practiceConfusableBtn')}</span>
            <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">{t('academy.practiceConfusableSub')}</span>
          </button>

          <button
            onClick={() => handleAction('shadowing')}
            className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] hover:border-[color:var(--moss-50)] hover:bg-[color:var(--moss-95)] transition-all cursor-pointer text-center group"
          >
            <Headphones className="w-5 h-5 text-[color:var(--moss-50)] mb-1 group-hover:scale-110 transition-transform" />
            <span className="text-[length:var(--text-control)] font-bold text-[color:var(--ink-24)]">{t('academy.practiceShadowingBtn')}</span>
            <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">{t('academy.practiceShadowingSub')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
