import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';
import { LocalizedString } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';

interface CanDoObjectivesProps {
  objectives: LocalizedString[];
}

export const CanDoObjectives: React.FC<CanDoObjectivesProps> = ({ objectives }) => {
  const { language, t } = useI18n();

  return (
    <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden">
      <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
          <Target className="w-4 h-4 text-[color:var(--moss-50)]" />
          <span>{t('academy.canDoTitle')}</span>
        </h2>
        <span className="text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-50)]">
          {t('academy.canDoCount', { count: objectives.length })}
        </span>
      </div>

      <div className="p-6">
        <ul className="space-y-3">
          {objectives.map((obj, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 p-3 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)]"
            >
              <CheckCircle2 className="w-4 h-4 text-[color:var(--moss-50)] shrink-0 mt-0.5" />
              <span className="text-[length:var(--text-curriculum-body)] font-medium text-[color:var(--ink-24)] leading-[var(--lh-cjk-body)]">
                {localize(obj, language)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
