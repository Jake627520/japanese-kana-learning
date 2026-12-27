import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Award,
  Loader2,
} from 'lucide-react';
import {
  PRACTICAL_LISTENING_QUESTIONS,
  PracticalListeningItem,
  resolveListeningCapabilityLabel,
} from '@practical-assessment-data';
import { deterministicShuffle } from '../../utils/shuffle';
import { PracticalAssessmentSectionResult } from '../../types/assessment';
import { useI18n, localize } from '../../i18n';
import { resolveOptionText } from '../../data/curriculum/types';

interface PracticalListeningAssessmentProps {
  onComplete?: (result: PracticalAssessmentSectionResult) => void;
  onRestart?: () => void;
  className?: string;
  optionShuffleSeed?: string;
  initialIndex?: number;
}

type AudioState = 'IDLE' | 'LOADING' | 'PLAYING' | 'PLAYED' | 'ERROR';

export const PracticalListeningAssessment: React.FC<PracticalListeningAssessmentProps> = ({
  onComplete,
  onRestart,
  className = '',
  optionShuffleSeed,
  initialIndex = 0,
}) => {
  const { language, t } = useI18n();

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [attemptSeed, setAttemptSeed] = useState<string>(
    () => optionShuffleSeed ?? `listening-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
  );
  const [audioState, setAudioState] = useState<AudioState>('IDLE');
  const [hasListened, setHasListened] = useState(false);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [warnMustListen, setWarnMustListen] = useState(false);

  // 答題歷程紀錄
  const [answers, setAnswers] = useState<
    { questionId: string; selectedId: string; isCorrect: boolean; wasAssessed: boolean }[]
  >([]);
  const [completed, setCompleted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const questions = PRACTICAL_LISTENING_QUESTIONS;
  const currentItem: PracticalListeningItem | undefined = questions[currentIndex];
  const displayOptions = useMemo(
    () => (currentItem ? deterministicShuffle(currentItem.options, `${attemptSeed}:${currentItem.id}`) : []),
    [attemptSeed, currentItem]
  );

  // 音訊清理與載入生命週期管理
  useEffect(() => {
    if (!currentItem) return;
    // 重設每題狀態
    setAudioState('IDLE');
    setHasListened(false);
    setSelectedOptionId(null);
    setSubmitted(false);
    setWarnMustListen(false);

    if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
      const audio = new Audio();
      audioRef.current = audio;

      // 避免快取問題，並綁定事件
      audio.src = currentItem.audioSrc;
      audio.preload = 'auto';

      audio.onwaiting = () => setAudioState('LOADING');
      audio.onplaying = () => {
        setAudioState('PLAYING');
        setHasListened(true);
        setWarnMustListen(false);
      };
      audio.onended = () => setAudioState('PLAYED');
      audio.onerror = () => {
        console.error(`Failed to load audio: ${currentItem.audioSrc}`);
        setAudioState('ERROR');
      };

      return () => {
        audio.pause();
        audio.src = '';
        audio.onwaiting = null;
        audio.onplaying = null;
        audio.onended = null;
        audio.onerror = null;
        audioRef.current = null;
      };
    }
  }, [currentIndex, currentItem?.audioSrc]);

  const handlePlayAudio = () => {
    if (!audioRef.current) return;

    const wasError = audioState === 'ERROR';
    setAudioState('LOADING');
    if (wasError) {
      audioRef.current.load();
    } else {
      audioRef.current.currentTime = 0;
    }
    audioRef.current
      .play()
      .then(() => {
        setAudioState('PLAYING');
        setHasListened(true);
        setWarnMustListen(false);
      })
      .catch((err) => {
        console.warn('Playback blocked or failed:', err);
        setAudioState('ERROR');
      });
  };

  const handleSelectOption = (optId: string) => {
    if (!currentItem || submitted) return;

    if (!hasListened) {
      setWarnMustListen(true);
      return;
    }

    setSelectedOptionId(optId);
  };

  const handleSubmitAnswer = () => {
    if (!currentItem || !selectedOptionId || submitted) return;

    const selectedOpt = currentItem.options.find((o) => o.id === selectedOptionId);
    const isCorrect = selectedOpt ? selectedOpt.isCorrect : false;

    setAnswers((prev) => [
      ...prev,
      {
        questionId: currentItem.id,
        selectedId: selectedOptionId,
        isCorrect,
        wasAssessed: true,
      },
    ]);
    setSubmitted(true);
  };

  const handleSkipQuestion = () => {
    if (!currentItem) return;
    // 當音訊加載失敗時允許跳過，記錄為未評量
    const updatedAnswers = [
      ...answers,
      {
        questionId: currentItem.id,
        selectedId: '',
        isCorrect: false,
        wasAssessed: false,
      },
    ];
    setAnswers(updatedAnswers);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishAssessment(updatedAnswers);
    }
  };

  const advanceNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishAssessment(answers);
    }
  };

  const handleNext = () => {
    advanceNext();
  };

  const finishAssessment = (
    finalAnswers: { questionId: string; selectedId: string; isCorrect: boolean; wasAssessed: boolean }[]
  ) => {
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
    if (!optionShuffleSeed) {
      setAttemptSeed(`listening-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
    }
    onRestart?.();
  };

  if (completed) {
    const assessedCount = answers.filter((a) => a.wasAssessed).length;
    const correctCount = answers.filter((a) => a.wasAssessed && a.isCorrect).length;
    const notAssessedCount = questions.length - assessedCount;
    const percentage = assessedCount > 0 ? Math.round((correctCount / assessedCount) * 100) : 0;

    return (
      <div
        className={`p-6 bg-[color:var(--paper-94)] border border-[color:var(--paper-85)] rounded-2xl shadow-sm text-center ${className}`}
        data-testid="practical-listening-results"
      >
        <div className="w-12 h-12 bg-[color:var(--moss-93)] text-[color:var(--moss-50)] rounded-full flex items-center justify-center mx-auto mb-3">
          <Award className="w-6 h-6" />
        </div>
        <h3 className="text-[length:var(--text-h2)] font-bold text-[color:var(--ink-24)] mb-1">
          {t('assessment.listeningCompletedTitle')}
        </h3>
        <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] mb-6">
          {t('assessment.listeningCompletedSummary', { assessed: assessedCount, correct: correctCount, pct: percentage })}
          {notAssessedCount > 0 && t('assessment.listeningSkippedSummaryNote', { count: notAssessedCount })}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto mb-6 text-left">
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statTotalQuestions')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)]">{t('assessment.questionCountUnit', { count: questions.length })}</div>
          </div>
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statAssessed')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-[color:var(--moss-50)]" data-testid="listening-stat-assessed">{t('assessment.questionCountUnit', { count: assessedCount })}</div>
          </div>
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statCorrect')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-emerald-600 dark:text-emerald-400" data-testid="listening-stat-correct">{t('assessment.questionCountUnit', { count: correctCount })}</div>
          </div>
          <div className="p-3 bg-[color:var(--paper-bg)] rounded-xl border border-[color:var(--paper-85)]">
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('assessment.statNotAssessed')}</div>
            <div className="text-[length:var(--text-card-title)] font-bold text-amber-600 dark:text-amber-400" data-testid="listening-stat-not-assessed">{t('assessment.questionCountUnit', { count: notAssessedCount })}</div>
          </div>
        </div>

        <button
          onClick={handleRestartSession}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] rounded-xl text-[length:var(--text-control)] font-semibold transition-colors cursor-pointer"
          data-testid="listening-restart-btn"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{t('assessment.listeningRestartBtn')}</span>
        </button>
      </div>
    );
  }

  if (!currentItem) {
    return null;
  }

  return (
    <div
      className={`p-6 bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-2xl shadow-sm ${className}`}
      data-testid="practical-listening-assessment"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between pb-4 border-b border-[color:var(--paper-88)] mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[length:var(--text-meta)] font-bold uppercase tracking-wider text-[color:var(--moss-50)]">
              {t('assessment.listeningHeaderTag')}
            </span>
            <span className="text-[length:var(--text-meta)] font-semibold px-2 py-0.5 rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
              {localize(resolveListeningCapabilityLabel(currentItem.measuredCapability), language)}
            </span>
          </div>
          <h3 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)]">
            {t('assessment.listeningQuestionProgress', { current: currentIndex + 1, total: questions.length })}
          </h3>
        </div>
        <div className="text-[length:var(--text-meta)] font-mono px-2.5 py-1 rounded-full bg-[color:var(--paper-92)] text-[color:var(--ink-50)]">
          {t('assessment.listeningProgressChip', { current: currentIndex + 1, total: questions.length })}
        </div>
      </div>

      {/* Audio Playback Box */}
      <div
        className="p-5 bg-[color:var(--paper-94)] rounded-2xl border border-[color:var(--paper-85)] mb-6 text-center"
        data-testid="listening-audio-box"
      >
        <p className="text-[length:var(--text-curriculum-body)] font-medium text-[color:var(--ink-33)] mb-4">
          {localize(currentItem.prompt, language)}
        </p>

        <div className="flex flex-col items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePlayAudio}
            disabled={audioState === 'LOADING' || audioState === 'PLAYING'}
            aria-label={audioState === 'PLAYING' ? t('assessment.listeningPlayAriaPlaying') : hasListened ? t('assessment.listeningPlayAriaReplay') : t('assessment.listeningPlayAriaIdle')}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-md focus:outline-none focus:ring-4 focus:ring-[color:var(--moss-50)]/30 ${
              audioState === 'PLAYING'
                ? 'bg-amber-500 text-white animate-pulse'
                : audioState === 'LOADING'
                ? 'bg-[color:var(--paper-90)] text-[color:var(--ink-50)] cursor-wait'
                : 'bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] hover:scale-105'
            }`}
            data-testid="listening-play-audio-btn"
          >
            {audioState === 'LOADING' ? (
              <Loader2 className="w-7 h-7 animate-spin" />
            ) : audioState === 'PLAYING' ? (
              <Volume2 className="w-7 h-7" />
            ) : hasListened ? (
              <RotateCcw className="w-6 h-6" />
            ) : (
              <Play className="w-7 h-7 translate-x-0.5" />
            )}
          </button>

          <div className="text-[length:var(--text-meta)] font-medium text-[color:var(--ink-50)]" aria-live="polite">
            {audioState === 'PLAYING' && t('assessment.listeningPlaying')}
            {audioState === 'LOADING' && t('assessment.listeningLoading')}
            {audioState === 'PLAYED' && t('assessment.listeningPlayed')}
            {audioState === 'IDLE' && t('assessment.listeningIdle')}
            {audioState === 'ERROR' && (
              <span className="text-rose-600 dark:text-rose-400 font-semibold inline-flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                {t('assessment.listeningError')}
              </span>
            )}
          </div>
        </div>

        {/* Audio Failure & Fallback Option */}
        {audioState === 'ERROR' && (
          <div className="mt-4 p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-xl text-left text-[length:var(--text-curriculum-explanation)] text-rose-800 dark:text-rose-300 flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{t('assessment.listeningAudioFailTitle')}</p>
              <p className="text-rose-600 dark:text-rose-400">{t('assessment.listeningAudioFailDesc')}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePlayAudio}
                className="px-2.5 py-1 bg-[color:var(--paper-bg)] border border-rose-300 dark:border-rose-700 rounded font-medium text-[length:var(--text-control)] text-[color:var(--ink-24)] hover:bg-rose-50 dark:hover:bg-rose-950/40"
                data-testid="listening-retry-audio-btn"
              >
                {t('assessment.listeningRetryAudioBtn')}
              </button>
              <button
                type="button"
                onClick={handleSkipQuestion}
                className="px-2.5 py-1 bg-rose-600 text-white rounded font-medium text-[length:var(--text-control)] hover:bg-rose-700"
                data-testid="listening-skip-btn"
              >
                {t('assessment.listeningSkipBtn')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Warning if option chosen before listening */}
      {warnMustListen && !hasListened && (
        <div
          className="mb-4 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-xl text-[length:var(--text-meta)] text-amber-800 dark:text-amber-200 flex items-center gap-2"
          role="alert"
        >
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{t('assessment.listeningWarnMustListen')}</span>
        </div>
      )}

      {/* Kana Options Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6" data-testid="listening-options-grid">
        {displayOptions.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          let btnClass = 'bg-[color:var(--paper-94)] border-[color:var(--paper-85)] text-[color:var(--ink-24)] hover:border-[color:var(--moss-50)]';

          if (submitted) {
            if (opt.isCorrect) {
              btnClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold';
            } else if (isSelected) {
              btnClass = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300 line-through';
            } else {
              btnClass = 'opacity-50 border-[color:var(--paper-85)] text-[color:var(--ink-50)]';
            }
          } else if (isSelected) {
            btnClass = 'bg-[color:var(--moss-93)] border-[color:var(--moss-50)] text-[color:var(--moss-50)] font-bold shadow-sm';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={submitted}
              onClick={() => handleSelectOption(opt.id)}
              className={`p-4 rounded-2xl border-2 text-[length:var(--text-quiz-kana-opt)] font-serif text-center transition-all ${btnClass}`}
              data-testid={`listening-opt-${opt.id}`}
            >
              <span>{resolveOptionText(opt, language)}</span>
            </button>
          );
        })}
      </div>

      {/* Explanations after submission */}
      {submitted && (
        <div className="mb-6 p-4 rounded-xl bg-[color:var(--paper-94)] border border-[color:var(--paper-85)] text-[length:var(--text-curriculum-explanation)] space-y-2">
          {displayOptions.map((opt) => (
            <div
              key={opt.id}
              className={`flex items-start gap-2 ${
                opt.isCorrect
                  ? 'text-emerald-700 dark:text-emerald-300 font-medium'
                  : 'text-[color:var(--ink-50)]'
              }`}
            >
              {opt.isCorrect ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-[color:var(--ink-50)] shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-bold mr-1">【{resolveOptionText(opt, language)}】</span>
                <span>{localize(opt.explanation, language)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

        {/* Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t border-[color:var(--paper-85)]">
        <div className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)]">
          <div>{currentItem.pedagogicalRationale}</div>
          <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] opacity-85 mt-0.5" data-testid="assessment-retention-notice">
            {t('assessment.retentionNotice')}
          </div>
        </div>
        <div>
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmitAnswer}
              disabled={!selectedOptionId}
              className={`px-5 py-2.5 rounded-xl text-[length:var(--text-control)] font-semibold transition-colors ${
                selectedOptionId
                  ? 'bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)]'
                  : 'bg-[color:var(--paper-90)] text-[color:var(--ink-50)] cursor-not-allowed'
              }`}
              data-testid="listening-submit-btn"
            >
              {t('assessment.listeningCheckAnswerBtn')}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] rounded-xl text-[length:var(--text-control)] font-semibold transition-colors"
              data-testid="listening-next-btn"
            >
              <span>{currentIndex + 1 < questions.length ? t('assessment.listeningNextQuestionBtn') : t('assessment.listeningViewResultBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
