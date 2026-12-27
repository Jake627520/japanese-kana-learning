import React from 'react';
import { Layers, BookmarkCheck } from 'lucide-react';
import { KNOWLEDGE_POINT_MAP } from '@knowledge-data';
import { useI18n, localize } from '../../i18n';

interface PrerequisiteListProps {
  knowledgePointIds: string[];
}

export const PrerequisiteList: React.FC<PrerequisiteListProps> = ({ knowledgePointIds }) => {
  const { language, t } = useI18n();

  const knowledgePoints = knowledgePointIds
    .map((id) => KNOWLEDGE_POINT_MAP.get(id))
    .filter((kp): kp is NonNullable<typeof kp> => Boolean(kp));

  if (knowledgePoints.length === 0) return null;

  return (
    <div
      className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden"
      data-testid="prerequisite-list"
    >
      <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-2">
        <h2
          data-testid="prerequisite-list-heading"
          className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2 min-w-0"
        >
          <Layers className="w-4 h-4 text-[color:var(--kincha-47)] shrink-0" />
          <span>{t('academy.prereqTitle')}</span>
        </h2>
        <span
          data-testid="prerequisite-list-count"
          className="text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-50)]"
        >
          {t('academy.prereqTagsCount', { count: knowledgePoints.length })}
        </span>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {knowledgePoints.map((kp) => {
            const title = localize(kp.title, language);
            const summary = localize(kp.canonicalFact, language);

            return (
              <div
                key={kp.id}
                className="p-3.5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span className="text-[length:var(--text-meta)] font-extrabold uppercase tracking-wider text-[color:var(--kincha-47)] px-2 py-0.5 rounded bg-[color:var(--kincha-86)]/30 break-words">
                      {kp.category}
                    </span>
                    <span className="text-[length:var(--text-meta)] font-mono text-[color:var(--ink-50)] break-all">
                      {kp.id}
                    </span>
                  </div>
                  <h3
                    data-testid="prerequisite-card-title"
                    className="text-[length:var(--text-curriculum-body)] font-bold text-[color:var(--ink-24)] flex items-start gap-1.5"
                  >
                    <BookmarkCheck className="w-3.5 h-3.5 text-[color:var(--moss-50)] shrink-0 mt-0.5" />
                    <span>{title}</span>
                  </h3>
                  <p
                    data-testid="prerequisite-card-desc"
                    className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] mt-1 line-clamp-2 leading-relaxed"
                  >
                    {summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
