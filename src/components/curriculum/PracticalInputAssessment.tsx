import React, { useState, useRef, useEffect } from 'react';
import {
  Keyboard,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Award,
  HelpCircle,
  Info,
  CornerDownLeft,
} from 'lucide-react';
import {
  PRACTICAL_INPUT_QUESTIONS,
  PracticalInputItem,
  validateJapaneseInput,
  normalizeJapaneseInput,
} from '@practical-assessment-data';
import { PracticalAssessmentSectionResult } from '../../types/assessment';
import { useI18n, localize } from '../../i18n';

interface PracticalInputAssessmentProps {
  onComplete?: (result: PracticalAssessmentSectionResult) => void;
  onRestart?: () => void;
  className?: string;
}

interface AnswerRecord {
  questionId: string;
  rawInput: string;
  isCorrect: boolean;
  wasAssessed: boolean;
}

export const PracticalInputAssessment: React.FC<PracticalInputAssessmentProps> = ({
  onComplete,
  onRestart,
  className = '',
}) => {
  const { language, t } = useI18n();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    isCorrect: boolean;
    feedbackReason?: { 'zh-TW': string; en: string };
  } | null>(null);
  const [showHint, setShowHint] = useState(
    () => PRACTICAL_INPUT_QUESTIONS[0]?.mode === 'KANA_TEXT_ENTRY'
  );

  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [completed, setCompleted] = useState(false);

  const isComposingRef = useRef(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const questions = PRACTICAL_INPUT_QUESTIONS;
  const currentItem: PracticalInputItem | undefined = questions[currentIndex];

  useEffect(() => {
    // 切換題目時重設狀態並自動聚焦輸入框；日語假名輸入題預設展開提示 (UX-009)
    setInputValue('');
    setSubmitted(false);
    setValidationResult(null);
    setShowHint(questions[currentIndex]?.mode === 'KANA_TEXT_ENTRY');
    isComposingRef.current = false;
    inputRef.current?.focus();
  }, [currentIndex, questions]);

  const handleSubmitAnswer = () => {
    if (!currentItem || submitted) return;

    const result = validateJapaneseInput(inputValue, currentItem);
    setValidationResult(result);
    setSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (!currentItem || !submitted || !validationResult) return;

    const record: AnswerRecord = {
      questionId: currentItem.id,
      rawInput: inputValue,
      isCorrect: validationResult.isCorrect,
      wasAssessed: true,
    };

    const nextAnswers = [...answers, record];
    setAnswers(nextAnswers);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finalizeSection(nextAnswers);
    }
  };

  const finalizeSection = (finalAnswers: AnswerRecord[]) => {
    const totalQuestions = questions.length;
    const assessedCount = finalAnswers.filter((a) => a.wasAssessed).length;
    const correctCount = finalAnswers.filter((a) => a.wasAssessed && a.isCorrect).length;
    const notAssessedCount = totalQuestions - assessedCount;

    const result: PracticalAssessmentSectionResult = {
      totalQuestions,
      assessedCount,
      correctCount,
      notAssessedCount,
      status: notAssessedCount > 0 ? 'PARTIALLY_ASSESSED' : 'COMPLETED',
    };

    setCompleted(true);
    onComplete?.(result);
  };

  const handleRestartSession = () => {
    setCurrentIndex(0);
    setAnswers([]);
    setCompleted(false);
    setInputValue('');
    setSubmitted(false);
    setValidationResult(null);
    onRestart?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 關鍵 IME 守衛：如果正在進行中文/日語輸入法拼寫選字，嚴格攔截 Enter 鍵，不觸發送出答案
    if (isComposingRef.current || (e.nativeEvent as any).isComposing) {
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (!submitted) {
        if (inputValue.trim()) {
          handleSubmitAnswer();
        }
      } else {
        handleNextQuestion();
      }
    }
  };

  if (completed) {
    const assessedCount = answers.filter((a) => a.wasAssessed).length;
    const correctCount = answers.filter((a) => a.wasAssessed && a.isCorrect).length;
    const percentage = assessedCount > 0 ? Math.round((correctCount / assessedCount) * 100) : 0;

    return (
      <div
        className={`p-6 bg-[color:var(--paper-94)] border border-[color:var(--paper-85)] rounded-2xl shadow-sm text-center ${className}`}
        data-testid="practical-input-results"
      >
        <div className="w-12 h-12 bg-[color:var(--moss-93)] text-[color:var(--moss-50)] rounded-full flex items-center justify-center mx-auto mb-3">
          <Award className="w-6 h-6" />
        </div>
        <h3 className="text-[length:var(--text-h2)] font-bold text-[color:var(--ink-24)] mb-1">
          {t('assessment.inputCompletedTitle')}
        </h3>
        <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] mb-6">
          {t('assessment.inputCompletedSummary', { assessed: assessedCount, correct: correctCount, pct: percentage })}
        </p>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-6 text-left">
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statTotalQuestions')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)]">{t('assessment.questionCountUnit', { count: questions.length })}</div>
          </div>
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statAssessed')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-[color:var(--moss-50)]">{t('assessment.questionCountUnit', { count: assessedCount })}</div>
          </div>
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statInputCorrect')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-emerald-600 dark:text-emerald-400">{t('assessment.questionCountUnit', { count: correctCount })}</div>
          </div>
        </div>

        <button
          onClick={handleRestartSession}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] rounded-xl text-[length:var(--text-control)] font-semibold transition-colors cursor-pointer"
          data-testid="input-restart-btn"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t('assessment.inputRestartBtn')}</span>
        </button>
      </div>
    );
  }

  if (!currentItem) {
    return null;
  }

  const promptText = localize(currentItem.promptTarget, language);
  const meaningText = localize(currentItem.meaning, language);
  const hintText = localize(currentItem.hint, language);

  return (
    <div
      className={`p-6 bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-2xl shadow-sm ${className}`}
      data-testid="practical-input-assessment"
      role="region"
      aria-label={t('assessment.inputRegionAria')}
    >
      {/* 頂部進度列 */}
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-[color:var(--paper-88)]">
        <div className="flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[color:var(--moss-50)]" />
          <span className="font-semibold text-[color:var(--ink-24)] text-[length:var(--text-sub)]">
            {t('assessment.inputQuestionProgress', { current: currentIndex + 1, total: questions.length })}
          </span>
          <span className="text-[length:var(--text-meta)] px-2 py-0.5 rounded-full bg-[color:var(--paper-92)] text-[color:var(--ink-50)]">
            {currentItem.measuredRule}
          </span>
        </div>
        <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-medium">
          {t('assessment.inputTargetGoal')}
        </div>
      </div>

      {/* Mode Clarity Banner (UX-009) */}
      <div
        data-testid="input-mode-banner"
        className="mb-4 px-3.5 py-2 rounded-xl bg-[color:var(--paper-94)] border border-[color:var(--paper-88)] text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-33)]"
      >
        {currentItem.mode === 'ROMAJI_ENTRY'
          ? t('assessment.inputModeRomajiBadge')
          : t('assessment.inputModeKanaBadge')}
      </div>

      {/* 題目核心提示 */}
      <div className="mb-6">
        <div className="text-[length:var(--text-curriculum-body)] font-medium text-[color:var(--ink-50)] mb-1">
          {promptText}
        </div>
        <div className="flex items-baseline gap-4 my-3">
          <span
            className="text-[length:var(--text-kana-card-glyph)] font-extrabold text-[color:var(--ink-24)] tracking-wider leading-none"
            data-testid="input-target-kana"
          >
            {currentItem.targetKana}
          </span>
          <span className="text-[length:var(--text-sub)] text-[color:var(--ink-33)] bg-[color:var(--paper-92)] px-2.5 py-1 rounded-md">
            {t('assessment.inputMeaningPrefix')}{meaningText}
          </span>
        </div>
      </div>

      {/* 輸入區塊 */}
      <div className="mb-6">
        <label
          htmlFor="japanese-typing-input"
          className="block text-[length:var(--text-meta)] font-semibold text-[color:var(--ink-33)] mb-2"
        >
          {currentItem.mode === 'ROMAJI_ENTRY'
            ? t('assessment.inputRomajiModeLabel')
            : t('assessment.inputKanaModeLabel')}
        </label>

        <div className="relative">
          <input
            id="japanese-typing-input"
            ref={inputRef}
            type="text"
            value={inputValue}
            disabled={submitted}
            onChange={(e) => setInputValue(e.target.value)}
            onCompositionStart={() => {
              isComposingRef.current = true;
            }}
            onCompositionEnd={() => {
              isComposingRef.current = false;
            }}
            onKeyDown={handleKeyDown}
            placeholder={
              currentItem.mode === 'ROMAJI_ENTRY'
                ? t('assessment.inputRomajiPlaceholder')
                : t('assessment.inputKanaPlaceholder')
            }
            className={`w-full px-4 py-3.5 pr-24 rounded-xl text-[length:var(--text-ja-example)] font-mono border transition-all outline-none ${
              submitted
                ? validationResult?.isCorrect
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                : 'border-[color:var(--paper-81)] bg-[color:var(--paper-94)] text-[color:var(--ink-24)] focus:ring-2 focus:ring-[color:var(--moss-50)] focus:border-transparent'
            }`}
            data-testid="japanese-typing-input"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck="false"
          />

          {!submitted ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={!inputValue.trim()}
              className={`absolute right-2 top-2 bottom-2 px-3.5 rounded-lg text-[length:var(--text-control)] font-semibold flex items-center gap-1.5 transition-colors ${
                inputValue.trim()
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : 'bg-[color:var(--paper-90)] text-[color:var(--ink-50)] cursor-not-allowed'
              }`}
              data-testid="input-submit-btn"
            >
              <span>{t('assessment.inputSubmitBtn')}</span>
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className="absolute right-3 top-3.5">
              {validationResult?.isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-500" />
              )}
            </div>
          )}
        </div>

        {/* 提示切換按鈕 */}
        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="inline-flex items-center gap-1 text-[length:var(--text-control)] text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] transition-colors"
            data-testid="input-hint-toggle"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHint ? t('assessment.inputHideHint') : t('assessment.inputShowHint')}</span>
          </button>
          <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] opacity-85">
            {t('assessment.inputJisSpecNotice')}
          </span>
        </div>

        {showHint && (
          <div
            className="mt-2 p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-xl text-[length:var(--text-curriculum-explanation)] text-blue-800 dark:text-blue-300 flex items-start gap-2"
            data-testid="input-hint-box"
          >
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-blue-600 dark:text-blue-400" />
            <div>
              <span className="font-semibold">{t('assessment.inputTipPrefix')}</span> {hintText}
            </div>
          </div>
        )}
      </div>

      {/* 審核反饋區塊 */}
      {submitted && validationResult && (
        <div
          className={`p-4 rounded-xl mb-6 border animate-fadeIn ${
            validationResult.isCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60'
              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60'
          }`}
          data-testid="input-feedback-panel"
        >
          <div className="flex items-start gap-3">
            {validationResult.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0 mt-0.5" />
            )}
            <div className="text-[length:var(--text-sub)]">
              <div
                className={`font-bold ${
                  validationResult.isCorrect
                    ? 'text-emerald-900 dark:text-emerald-200'
                    : 'text-rose-900 dark:text-rose-200'
                }`}
              >
                {validationResult.isCorrect ? t('assessment.inputCorrectTitle') : t('assessment.inputWrongTitle')}
              </div>
              {validationResult.feedbackReason && (
                <p className="mt-1 text-[color:var(--ink-33)] text-[length:var(--text-curriculum-explanation)] leading-relaxed">
                  {localize(validationResult.feedbackReason, language)}
                </p>
              )}
              <div className="mt-2 text-[length:var(--text-meta)] text-[color:var(--ink-50)]">
                {t('assessment.inputAcceptedListLabel')}
                <span className="font-mono ml-1 font-semibold text-[color:var(--ink-33)]">
                  {currentItem.acceptedRomaji.join(' / ')}
                </span>
                {currentItem.hintRomaji && currentItem.hintRomaji.length > 0 && (
                  <span className="ml-2 text-[color:var(--ink-50)]">
                    ({t('assessment.inputTipPrefix')}
                    <span className="font-mono">{currentItem.hintRomaji.join(' / ')}</span>)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 下一題 / 完成按鈕 */}
      {submitted && (
        <div className="flex justify-end">
          <button
            onClick={handleNextQuestion}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] font-semibold text-[length:var(--text-control)] rounded-xl transition-colors shadow-sm cursor-pointer"
            data-testid="input-next-btn"
          >
            <span>{currentIndex + 1 < questions.length ? t('assessment.inputNextBtn') : t('assessment.inputViewResultBtn')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
