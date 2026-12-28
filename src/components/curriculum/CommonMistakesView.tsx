import React from 'react';
import { AlertCircle, XCircle, CheckCircle2, Lightbulb } from 'lucide-react';
import { CommonMistake, resolveCommonMistakeText } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';

interface CommonMistakesViewProps {
  mistakes: CommonMistake[];
}

export const CommonMistakesView: React.FC<CommonMistakesViewProps> = ({ mistakes }) => {
  const { language, t } = useI18n();

  if (mistakes.length === 0) return null;

  return (
    <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden">
      <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-500" />
          <span>{t('academy.mistakesTitle')}</span>
        </h2>
        <span className="text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-50)]">
          {t('academy.mistakesCountLabel', { count: mistakes.length })}
        </span>
      </div>

      <div className="p-6 space-y-4">
        {mistakes.map((m, idx) => {
          const incorrectText = resolveCommonMistakeText(m.incorrect, language);
          const correctText = resolveCommonMistakeText(m.correct, language);
          const expText = localize(m.explanation, language);
          const remedyText = localize(m.remedyTip, language);

          return (
            <div
              key={m.id || idx}
              className="p-5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Incorrect Card */}
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400">
                  <div className="flex items-center gap-1.5 text-[length:var(--text-meta)] font-bold mb-1">
                    <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                    <span>{t('academy.mistakesWrongLabel')}</span>
                  </div>
                  <p className="text-[length:var(--text-curriculum-body)] font-semibold leading-[var(--lh-cjk-body)]">
                    {incorrectText}
                  </p>
                </div>

                {/* Correct Card */}
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
                  <div className="flex items-center gap-1.5 text-[length:var(--text-meta)] font-bold mb-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{t('academy.mistakesCorrectLabel')}</span>
                  </div>
                  <p className="text-[length:var(--text-curriculum-body)] font-semibold leading-[var(--lh-cjk-body)]">
                    {correctText}
                  </p>
                </div>
              </div>

              {/* Explanation */}
              <div className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-33)] leading-[var(--lh-cjk-body)] pl-1">
                <span className="font-bold text-[color:var(--ink-24)]">{t('academy.mistakesCauseLabel')}</span>
                {expText}
              </div>

              {/* Remedy */}
              <div className="flex items-start gap-2 p-3 rounded-xl bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] text-[length:var(--text-curriculum-explanation)] text-[color:var(--kincha-47)]">
                <Lightbulb className="w-4 h-4 shrink-0 text-amber-500 mt-1" />
                <div>
                  <span className="font-extrabold">{t('academy.mistakesRemedyLabel')}</span>
                  <span className="text-[color:var(--ink-33)] ml-1 leading-[var(--lh-cjk-body)]">
                    {remedyText}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
