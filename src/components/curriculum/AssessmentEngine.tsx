import React, { useMemo, useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Lightbulb, RotateCcw, Award, ArrowRight, AlertTriangle } from 'lucide-react';
import { AssessmentItem, resolveOptionText } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';
import { KNOWLEDGE_POINT_MAP } from '@knowledge-data';
import {
  recordAssessmentAttempt,
  generateUniqueAttemptId,
  AssessmentAttempt,
  wasLastCurriculumSaveSuccessful,
  getLastCurriculumPersistenceError,
  getCurrentAssessmentRevision,
  CURRENT_SCORING_VERSION,
} from '../../utils/curriculumProgress';
import { deterministicShuffle } from '../../utils/shuffle';

interface AssessmentEngineProps {
  lessonId: string;
  items: AssessmentItem[];
  onAssessmentComplete?: (attempt: AssessmentAttempt) => void;
  initialPersistenceError?: string | null;
  optionShuffleSeed?: string;
}

export function evaluateFormativeAssessmentAttempt(
  lessonId: string,
  items: AssessmentItem[],
  selectedOptions: Record<string, string>,
): AssessmentAttempt {
  let correctCount = 0;
  const incorrectKnowledgeIds: string[] = [];

  items.forEach((item) => {
    const selectedId = selectedOptions[item.id];
    const selectedOption = item.options.find((opt) => opt.id === selectedId);
    if (selectedOption?.isCorrect) {
      correctCount++;
    } else if (item.assessmentConstructKind !== 'INTEGRATIVE_CONTEXTUAL' && item.relatedKnowledgePointId) {
      incorrectKnowledgeIds.push(item.relatedKnowledgePointId);
    }
  });

  const score = Math.round((correctCount / items.length) * 100);
  const passed = score >= 70;

  return {
    lessonId,
    passed,
    score,
    totalQuestions: items.length,
    correctCount,
    timestamp: Date.now(),
    incorrectKnowledgeIds,
    assessmentRevision: getCurrentAssessmentRevision(lessonId),
    scoringVersion: CURRENT_SCORING_VERSION,
    attemptId: generateUniqueAttemptId('formative'),
  };
}

export const AssessmentEngine: React.FC<AssessmentEngineProps> = ({
  lessonId,
  items,
  onAssessmentComplete,
  initialPersistenceError = null,
  optionShuffleSeed,
}) => {
  const { language, t } = useI18n();

  // State
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [persistenceError, setPersistenceError] = useState<string | null>(initialPersistenceError);
  const [pendingAttempt, setPendingAttempt] = useState<AssessmentAttempt | null>(null);
  const [attemptSeed, setAttemptSeed] = useState<string>(
    () => optionShuffleSeed ?? `${lessonId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  );

  const shuffledOptionsMap = useMemo(() => {
    const map = new Map<string, AssessmentItem['options']>();
    for (const item of items) {
      map.set(item.id, deterministicShuffle(item.options, `${attemptSeed}:${item.id}`));
    }
    return map;
  }, [items, attemptSeed]);

  if (items.length === 0) return null;

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (submitted) return; // locked after submission
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const allAnswered = items.every((item) => selectedOptions[item.id] !== undefined);

  const handleSubmit = () => {
    if (!allAnswered || submitted) return;

    const attempt = evaluateFormativeAssessmentAttempt(lessonId, items, selectedOptions);

    recordAssessmentAttempt(attempt);
    if (!wasLastCurriculumSaveSuccessful()) {
      setPersistenceError(getLastCurriculumPersistenceError() || t('assessment.saveErrorFallback'));
      setPendingAttempt(attempt);
    } else {
      setPersistenceError(null);
      setPendingAttempt(null);
    }
    setSubmitted(true);
    onAssessmentComplete?.(attempt);
  };

  const handleRetrySave = () => {
    if (!pendingAttempt) {
      setPersistenceError(null);
      return;
    }
    recordAssessmentAttempt(pendingAttempt);
    if (wasLastCurriculumSaveSuccessful()) {
      setPersistenceError(null);
      setPendingAttempt(null);
    } else {
      setPersistenceError(getLastCurriculumPersistenceError() || t('assessment.saveErrorFallback'));
    }
  };

  const handleRetry = () => {
    setSelectedOptions({});
    setSubmitted(false);
    setPersistenceError(null);
    setPendingAttempt(null);
    if (!optionShuffleSeed) {
      setAttemptSeed(`${lessonId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
    }
  };

  const correctCount = items.filter((item) => {
    const selectedId = selectedOptions[item.id];
    return item.options.find((opt) => opt.id === selectedId)?.isCorrect;
  }).length;
  const score = Math.round((correctCount / items.length) * 100);
  const passed = score >= 70;

  return (
    <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden">
      <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-[color:var(--moss-50)]" />
          <span>{t('assessment.formativeTitle')}</span>
        </h2>
        <span className="text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-50)]">
          {t('assessment.totalQuestionsCount', { count: items.length })}
        </span>
      </div>

      <div className="p-6 space-y-6">
        {(language === 'ko' || language === 'es' || language === 'pt-BR') && (
          <div
            className="px-4 py-2.5 rounded-xl bg-[color:var(--paper-92a)] border border-[color:var(--paper-85)] text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-40)]"
            data-testid="assessment-options-english-fallback-notice"
          >
            {t('assessment.optionsEnglishFallbackNotice')}
          </div>
        )}
        {items.map((item, qIdx) => {
          const qText = localize(item.question, language);
          const selectedOptId = selectedOptions[item.id];
          const displayOptions = shuffledOptionsMap.get(item.id) ?? item.options;
          const relatedKp = item.relatedKnowledgePointId
            ? KNOWLEDGE_POINT_MAP.get(item.relatedKnowledgePointId)
            : undefined;

          return (
            <div
              key={item.id || qIdx}
              className="p-5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] space-y-4"
              data-testid={`assessment-item-${qIdx}`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] leading-[var(--lh-cjk-body)] flex items-start gap-2">
                  <span className="px-2 py-0.5 rounded bg-[color:var(--moss-93)] text-[color:var(--moss-50)] text-[length:var(--text-meta)] font-mono shrink-0">
                    Q{qIdx + 1}
                  </span>
                  <span>{qText}</span>
                </h3>
              </div>

              {/* Options */}
              <div className="space-y-2">
                {displayOptions.map((opt, optIdx) => {
                  const visualLabel = String.fromCharCode(65 + optIdx);
                  const isSelected = selectedOptId === opt.id;
                  let optStyle =
                    'bg-[color:var(--paper-bg)] border-[color:var(--paper-85)] text-[color:var(--ink-33)] hover:border-[color:var(--moss-50)]';

                  if (submitted) {
                    if (opt.isCorrect) {
                      optStyle =
                        'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-bold';
                    } else if (isSelected && !opt.isCorrect) {
                      optStyle =
                        'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-400 font-bold';
                    } else {
                      optStyle = 'opacity-60 bg-[color:var(--paper-bg)] border-[color:var(--paper-90)]';
                    }
                  } else if (isSelected) {
                    optStyle =
                      'bg-[color:var(--moss-95)] border-[color:var(--moss-50)] text-[color:var(--moss-50)] font-bold shadow-xs';
                  }

                  return (
                    <button
                      key={opt.id}
                      disabled={submitted}
                      onClick={() => handleSelectOption(item.id, opt.id)}
                      data-testid={`option-${item.id}-${opt.id}`}
                      className={`w-full p-3.5 rounded-xl border text-left text-[length:var(--text-assessment-opt)] transition-all flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optStyle}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="min-w-[1.35em] min-h-[1.35em] w-[1.35em] h-[1.35em] rounded-full border border-current flex items-center justify-center text-[length:var(--text-meta)] font-bold shrink-0">
                          {visualLabel}
                        </span>
                        <span className="leading-relaxed">{resolveOptionText(opt, language)}</span>
                      </div>

                      {submitted && (
                        <div>
                          {opt.isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {isSelected && !opt.isCorrect && (
                            <XCircle className="w-4 h-4 text-red-500 shrink-0" />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Submitted Explanations */}
              {submitted && (
                <div className="mt-3 pt-3 border-t border-[color:var(--paper-85)] space-y-2">
                  {displayOptions.map((opt, optIdx) => {
                    if (!opt.isCorrect && selectedOptId !== opt.id) return null;
                    const visualLabel = String.fromCharCode(65 + optIdx);
                    const exp = localize(opt.explanation, language);
                    return (
                      <div
                        key={opt.id}
                        className={`text-[length:var(--text-curriculum-explanation)] p-3 rounded-lg leading-[var(--lh-cjk-body)] flex items-start gap-2 ${
                          opt.isCorrect
                            ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                            : 'bg-red-500/10 text-red-800 dark:text-red-300'
                        }`}
                      >
                        <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold">
                            {t('assessment.optionLabelPrefix', { label: visualLabel })}
                          </span>{' '}
                          {exp}
                        </div>
                      </div>
                    );
                  })}

                  {/* Related Knowledge Point if answered incorrectly */}
                  {selectedOptId &&
                    !item.options.find((o) => o.id === selectedOptId)?.isCorrect &&
                    relatedKp && (
                      <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300 text-[length:var(--text-curriculum-explanation)] flex items-center gap-2">
                        <span className="font-bold">{t('assessment.revisitKpLabel')}</span>
                        <span>
                          {localize(relatedKp.title, language)} (
                          {relatedKp.id})
                        </span>
                      </div>
                    )}
                </div>
              )}
            </div>
          );
        })}

        {/* Action Controls */}
        <div className="pt-2 flex flex-col gap-2 border-t border-[color:var(--paper-85)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={!allAnswered}
              data-testid="submit-assessment-btn"
              className={`w-full sm:w-auto px-6 py-2.5 rounded-2xl font-bold text-[length:var(--text-control)] transition-all flex items-center justify-center gap-2 ${
                allAnswered
                  ? 'bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] hover:opacity-95 cursor-pointer shadow-xs'
                  : 'bg-[color:var(--paper-90)] text-[color:var(--ink-50)] cursor-not-allowed opacity-60'
              }`}
            >
              <span>{t('assessment.submitBtn')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 text-[length:var(--text-meta)] font-extrabold rounded-full ${
                    passed
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                      : 'bg-red-500/20 text-red-700 dark:text-red-400'
                  }`}
                >
                  {passed ? t('assessment.passedLabel') : t('assessment.needsReviewLabel')} {t('assessment.scoreParen', { score })}
                </span>
                <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">
                  {t('assessment.correctCountLabel', { correct: correctCount, total: items.length })}
                </span>
              </div>

              <button
                onClick={handleRetry}
                data-testid="retry-assessment-btn"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[length:var(--text-control)] font-bold bg-[color:var(--paper-92)] hover:bg-[color:var(--paper-85)] text-[color:var(--ink-24)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t('assessment.retryBtn')}</span>
              </button>
            </div>
          )}
          </div>
          <p className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]" data-testid="assessment-retention-notice">
            {t('assessment.retentionNotice')}
          </p>
          {persistenceError && (
            <div
              role="alert"
              data-testid="persistence-error-banner"
              className="mt-2 p-3 rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-[length:var(--text-meta)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" />
                <div>
                  <span className="font-bold">{t('assessment.persistenceErrorTitle')}</span>
                  <span>
                    {t('assessment.persistenceErrorDesc', { error: persistenceError })}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRetrySave}
                data-testid="retry-save-assessment-btn"
                className="shrink-0 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[length:var(--text-control)] cursor-pointer"
              >
                {t('assessment.retrySaveBtn')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
