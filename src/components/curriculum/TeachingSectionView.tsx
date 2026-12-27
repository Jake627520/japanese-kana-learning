import React from 'react';
import { BookOpen, Mic, PenTool, Lightbulb, Compass } from 'lucide-react';
import { LessonTeachingSection } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';

interface TeachingSectionViewProps {
  sections: LessonTeachingSection[];
}

const ROLE_CONFIG: Record<
  LessonTeachingSection['pedagogicalRole'],
  { labelKey: string; icon: React.ElementType; colorClass: string }
> = {
  CONCEPT: {
    labelKey: 'academy.roleConcept',
    icon: Compass,
    colorClass: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
  },
  ARTICULATION: {
    labelKey: 'academy.teachingTitle',
    icon: Mic,
    colorClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
  },
  ORTHOGRAPHY: {
    labelKey: 'academy.roleOrthography',
    icon: PenTool,
    colorClass: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
  },
  MNEMONIC: {
    labelKey: 'academy.roleMnemonic',
    icon: Lightbulb,
    colorClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
  },
};

export const TeachingSectionView: React.FC<TeachingSectionViewProps> = ({ sections }) => {
  const { language, t } = useI18n();

  return (
    <div className="space-y-4">
      {sections.map((section, idx) => {
        const roleInfo = ROLE_CONFIG[section.pedagogicalRole] || ROLE_CONFIG.CONCEPT;
        const IconComponent = roleInfo.icon;
        const titleText = localize(section.title, language);
        const contentText = localize(section.content, language);

        return (
          <div
            key={section.id || idx}
            className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden"
          >
            <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[color:var(--moss-50)]" />
                <span>
                  {idx + 1}. {titleText}
                </span>
              </h2>

              <div className="flex items-center gap-2">
                {section.tier === 'EXTENDED' ? (
                  <span
                    data-testid="tier-badge-extended"
                    className="inline-flex items-center px-2 py-0.5 text-[length:var(--text-meta)] font-bold rounded-full bg-stone-500/10 text-stone-600 dark:text-stone-400 border border-stone-500/20"
                  >
                    {t('academy.tierExtended')}
                  </span>
                ) : (
                  <span
                    data-testid="tier-badge-core"
                    className="inline-flex items-center px-2 py-0.5 text-[length:var(--text-meta)] font-bold rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
                  >
                    {t('academy.tierCore')}
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[length:var(--text-meta)] font-bold rounded-full border ${roleInfo.colorClass}`}
                >
                  <IconComponent className="w-3 h-3" />
                  <span>{t(roleInfo.labelKey)}</span>
                </span>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="max-w-none text-[color:var(--ink-33)] leading-[var(--lh-cjk-body)] space-y-3">
                {contentText.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx} data-testid="teaching-section-paragraph" className="text-[length:var(--text-curriculum-body)] leading-[var(--lh-cjk-body)] whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.diagramConcept && (
                <div className="p-4 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-[color:var(--moss-93)] text-[color:var(--moss-50)] shrink-0">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-[length:var(--text-meta)] font-extrabold text-[color:var(--moss-50)] uppercase tracking-wider mb-1">
                      {t('academy.diagramConceptLabel')}
                    </h3>
                    <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] leading-relaxed font-mono">
                      {section.diagramConcept}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
