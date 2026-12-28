import React, { useState, useEffect, useMemo } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  Lightbulb,
  RotateCcw,
  ArrowRight,
  BookOpen,
  TrendingUp,
  AlertTriangle,
  Headphones,
  Keyboard,
  PenTool,
  Mic,
  Layers,
  ExternalLink,
} from 'lucide-react';
import { AssessmentItem, resolveOptionText } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';
import {
  calculateDomainDiagnostics,
  resolveQuestionDomain,
  CAPSTONE_DOMAINS,
  CapstoneDomainId,
  CapstoneDiagnosticResult,
  DomainDiagnostic,
} from '../../utils/capstoneDiagnostic';
import {
  recordCapstoneDiagnostic,
  recordPracticalSectionAttempt,
  generateUniqueAttemptId,
  getLessonAttempt,
  getCapstoneDiagnostic,
  AssessmentAttempt,
  wasLastCurriculumSaveSuccessful,
  getLastCurriculumPersistenceError,
  getCurrentAssessmentRevision,
  isLegacyAttemptRevision,
  CURRENT_SCORING_VERSION,
} from '../../utils/curriculumProgress';
import { getBlueprintLesson } from '@foundation-blueprint';
import { PracticalListeningAssessment } from './PracticalListeningAssessment';
import { PracticalInputAssessment } from './PracticalInputAssessment';
import { PracticalAssessmentSectionResult } from '../../types/assessment';
import { deterministicShuffle } from '../../utils/shuffle';

export type CapstoneActiveSection =
  | 'part-a'
  | 'part-b'
  | 'part-c'
  | 'part-d-e';

interface CapstoneAssessmentViewProps {
  lessonId: string;
  items: AssessmentItem[];
  onComplete?: (attempt: AssessmentAttempt) => void;
  onSelectLesson?: (lessonId: string) => void;
  onNavigateToPractice?: (mode: 'writing' | 'reading' | 'quiz') => void;
  onNavigate?: (tab: string) => void;
  initialPersistenceError?: string | null;
  optionShuffleSeed?: string;
}

export const CapstoneAssessmentView: React.FC<CapstoneAssessmentViewProps> = ({
  lessonId,
  items,
  onComplete,
  onSelectLesson,
  onNavigateToPractice,
  onNavigate,
  initialPersistenceError = null,
  optionShuffleSeed,
}) => {
  const { language, t } = useI18n();

  const [activeSection, setActiveSection] = useState<CapstoneActiveSection>('part-a');
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | CapstoneDomainId>('all');
  const [diagnostic, setDiagnostic] = useState<CapstoneDiagnosticResult | null>(null);
  const [persistenceError, setPersistenceError] = useState<string | null>(initialPersistenceError);
  const [pendingRetrySave, setPendingRetrySave] = useState<(() => void) | null>(null);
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

  const currentRevision = getCurrentAssessmentRevision(lessonId);
  const [historicalAttempt, setHistoricalAttempt] = useState<AssessmentAttempt | undefined>(() =>
    getLessonAttempt(lessonId)
  );
  const [listeningResult, setListeningResult] = useState<PracticalAssessmentSectionResult | undefined>(
    () => historicalAttempt?.listeningResult
  );
  const [inputResult, setInputResult] = useState<PracticalAssessmentSectionResult | undefined>(
    () => historicalAttempt?.inputResult
  );

  // 初始化載入歷史作答狀態
  useEffect(() => {
    const historical = getLessonAttempt(lessonId);
    setHistoricalAttempt(historical);
    if (historical) {
      if (historical.listeningResult) {
        setListeningResult(historical.listeningResult);
      }
      if (historical.inputResult) {
        setInputResult(historical.inputResult);
      }
    }
    const storedDiag = getCapstoneDiagnostic();
    if (storedDiag) {
      setDiagnostic(storedDiag);
    }
  }, [lessonId]);

  if (items.length === 0) return null;

  const handleSelectOption = (questionId: string, optionId: string) => {
    if (submitted) return;
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const answeredCount = Object.keys(selectedOptions).length;
  const allAnswered = items.every((item) => selectedOptions[item.id] !== undefined);

  const handleSubmit = () => {
    if (!allAnswered || submitted) return;

    const diagResult = calculateDomainDiagnostics(items, selectedOptions, language as any);
    setDiagnostic(diagResult);

    const attemptId = generateUniqueAttemptId('capstone');
    const runSave = () => {
      recordCapstoneDiagnostic(diagResult, {
        assessmentRevision: currentRevision,
        scoringVersion: CURRENT_SCORING_VERSION,
        attemptId,
        listeningResult,
        inputResult,
      });
      if (!wasLastCurriculumSaveSuccessful()) {
        setPersistenceError(getLastCurriculumPersistenceError() || t('assessment.saveErrorFallback'));
        setPendingRetrySave(() => runSave);
      } else {
        setPersistenceError(null);
        setPendingRetrySave(null);
        setHistoricalAttempt(getLessonAttempt(lessonId));
      }
    };
    runSave();
    setSubmitted(true);

    const attempt: AssessmentAttempt = {
      lessonId,
      passed: diagResult.passed,
      score: diagResult.overallScore,
      totalQuestions: diagResult.totalQuestions,
      correctCount: diagResult.correctCount,
      timestamp: diagResult.timestamp,
      incorrectKnowledgeIds: diagResult.weakestDomains,
      assessmentRevision: currentRevision,
      scoringVersion: CURRENT_SCORING_VERSION,
      attemptId,
      measuredCapabilities: [
        'KNOWLEDGE_RECOGNITION',
        ...(listeningResult ? ['PRACTICAL_LISTENING'] : []),
        ...(inputResult ? ['PRACTICAL_INPUT'] : []),
      ],
      completedAt: diagResult.timestamp,
      ...(listeningResult ? { listeningResult } : {}),
      ...(inputResult ? { inputResult } : {}),
    };
    onComplete?.(attempt);

    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setSelectedOptions({});
    setSubmitted(false);
    setDiagnostic(null);
    setActiveFilter('all');
    if (!optionShuffleSeed) {
      setAttemptSeed(`${lessonId}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`);
    }
  };

  const handleListeningComplete = (res: PracticalAssessmentSectionResult) => {
    setListeningResult(res);
    const attemptId = generateUniqueAttemptId('listening');
    const runSave = () => {
      recordPracticalSectionAttempt('listening', res, { attemptId });
      if (!wasLastCurriculumSaveSuccessful()) {
        setPersistenceError(getLastCurriculumPersistenceError() || t('assessment.saveErrorFallback'));
        setPendingRetrySave(() => runSave);
      } else {
        setPersistenceError(null);
        setPendingRetrySave(null);
      }
    };
    runSave();
  };

  const handleInputComplete = (res: PracticalAssessmentSectionResult) => {
    setInputResult(res);
    const attemptId = generateUniqueAttemptId('input');
    const runSave = () => {
      recordPracticalSectionAttempt('input', res, { attemptId });
      if (!wasLastCurriculumSaveSuccessful()) {
        setPersistenceError(getLastCurriculumPersistenceError() || t('assessment.saveErrorFallback'));
        setPendingRetrySave(() => runSave);
      } else {
        setPersistenceError(null);
        setPendingRetrySave(null);
      }
    };
    runSave();
  };

  const handleRetrySave = () => {
    if (pendingRetrySave) {
      pendingRetrySave();
    } else {
      setPersistenceError(null);
    }
  };

  const filteredItems = items.filter((item) => {
    if (activeFilter === 'all') return true;
    return resolveQuestionDomain(item.id) === activeFilter;
  });

  return (
    <div
      className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-sm overflow-hidden"
      data-testid="capstone-assessment-view"
    >
      {/* Header */}
      <div className="bg-[linear-gradient(150deg,var(--ai-39)_0%,var(--ai-36)_55%,var(--ai-32)_100%)] text-[color:var(--paper-95)] px-6 py-6 border-b border-[color:var(--paper-85)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[color:var(--paper-bg)]/20 text-[color:var(--paper-95)] text-[length:var(--text-meta)] font-semibold mb-2">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('assessment.capstoneBadge')}</span>
            </div>
            <h2 className="text-[length:var(--text-h2)] font-bold tracking-tight">
              {t('assessment.capstoneTitle')}
            </h2>
            <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--paper-95)]/80 mt-1">
              {t('assessment.capstoneSubtitle')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[length:var(--text-meta)] text-[color:var(--paper-95)]/80">{t('assessment.knowledgeProgressLabel')}</div>
              <div className="text-[length:var(--text-card-title)] font-bold font-mono">
                {answeredCount} / {items.length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-Construct Decoupled Capability Dashboard */}
      <div
        className="p-4 sm:p-5 bg-[color:var(--paper-94)] border-b border-[color:var(--paper-85)]"
        data-testid="capstone-multi-capability-dashboard"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-[length:var(--text-meta)] font-bold text-[color:var(--ink-33)]">
            <Layers className="w-4 h-4 text-[color:var(--moss-50)]" />
            <span>{t('assessment.multiCapabilityTitle')}</span>
          </div>
          <span className="text-[length:var(--text-meta)] font-mono text-[color:var(--ink-50)]">
            Revision: {currentRevision}
          </span>
        </div>

        {isLegacyAttemptRevision(lessonId, historicalAttempt) && (
          <div
            data-testid="legacy-revision-notice"
            role="note"
            className="mb-3 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[length:var(--text-curriculum-explanation)] text-amber-800 dark:text-amber-300 font-medium"
          >
            {t('progressView.legacyRevisionNotice', {
              prevRev: historicalAttempt?.assessmentRevision ?? t('progressView.legacyRevisionUnknown'),
              currentRev: currentRevision,
            })}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {/* Part A: 知識診斷 */}
          <button
            onClick={() => setActiveSection('part-a')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeSection === 'part-a'
                ? 'border-[color:var(--moss-50)] bg-[color:var(--paper-bg)] ring-2 ring-[color:var(--moss-50)]/20 shadow-xs'
                : 'border-[color:var(--paper-85)] bg-[color:var(--paper-bg)]/80 hover:border-[color:var(--moss-50)]/50'
            }`}
          >
            <div className="flex items-center justify-between text-[length:var(--text-meta)] text-[color:var(--ink-50)] mb-1">
              <span className="font-semibold">{t('assessment.partATitle')}</span>
              <BookOpen className="w-3.5 h-3.5 text-[color:var(--moss-50)]" />
            </div>
            <div className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] font-mono">
              {diagnostic ? `${diagnostic.overallScore}%` : `${answeredCount}/${items.length}`}
            </div>
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">
              {diagnostic ? (diagnostic.passed ? `✅ ${t('assessment.partAPassed')}` : `⚠️ ${t('assessment.partANeedsReview')}`) : t('assessment.partAQuestionsSub')}
            </div>
          </button>

          {/* Part B: 聲學聽辨 */}
          <button
            onClick={() => setActiveSection('part-b')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeSection === 'part-b'
                ? 'border-[color:var(--moss-50)] bg-[color:var(--paper-bg)] ring-2 ring-[color:var(--moss-50)]/20 shadow-xs'
                : 'border-[color:var(--paper-85)] bg-[color:var(--paper-bg)]/80 hover:border-[color:var(--moss-50)]/50'
            }`}
          >
            <div className="flex items-center justify-between text-[length:var(--text-meta)] text-[color:var(--ink-50)] mb-1">
              <span className="font-semibold">{t('assessment.partBTitle')}</span>
              <Headphones className="w-3.5 h-3.5 text-sky-500" />
            </div>
            <div className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] font-mono">
              {listeningResult
                ? `${listeningResult.correctCount}/${listeningResult.totalQuestions}`
                : t('assessment.notAssessedShort')}
            </div>
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">
              {listeningResult ? `✅ ${t('assessment.partBSub')}` : t('assessment.partBSub')}
            </div>
          </button>

          {/* Part C: 文字輸入 */}
          <button
            onClick={() => setActiveSection('part-c')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeSection === 'part-c'
                ? 'border-[color:var(--moss-50)] bg-[color:var(--paper-bg)] ring-2 ring-[color:var(--moss-50)]/20 shadow-xs'
                : 'border-[color:var(--paper-85)] bg-[color:var(--paper-bg)]/80 hover:border-[color:var(--moss-50)]/50'
            }`}
          >
            <div className="flex items-center justify-between text-[length:var(--text-meta)] text-[color:var(--ink-50)] mb-1">
              <span className="font-semibold">{t('assessment.partCTitle')}</span>
              <Keyboard className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] font-mono">
              {inputResult
                ? `${inputResult.correctCount}/${inputResult.totalQuestions}`
                : t('assessment.notAssessedShort')}
            </div>
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">
              {inputResult ? `✅ ${t('assessment.partCSub')}` : t('assessment.partCSub')}
            </div>
          </button>

          {/* Part D: 書寫練習 */}
          <button
            onClick={() => setActiveSection('part-d-e')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeSection === 'part-d-e'
                ? 'border-[color:var(--moss-50)] bg-[color:var(--paper-bg)] ring-2 ring-[color:var(--moss-50)]/20 shadow-xs'
                : 'border-[color:var(--paper-85)] bg-[color:var(--paper-bg)]/80 hover:border-[color:var(--moss-50)]/50'
            }`}
          >
            <div className="flex items-center justify-between text-[length:var(--text-meta)] text-[color:var(--ink-50)] mb-1">
              <span className="font-semibold">{t('assessment.partDTitle')}</span>
              <PenTool className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <div className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] font-mono">
              {t('assessment.partDCanvasLabel')}
            </div>
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">
              {t('assessment.partDSub')}
            </div>
          </button>

          {/* Part E: 跟讀跟說 */}
          <button
            onClick={() => setActiveSection('part-d-e')}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeSection === 'part-d-e'
                ? 'border-[color:var(--moss-50)] bg-[color:var(--paper-bg)] ring-2 ring-[color:var(--moss-50)]/20 shadow-xs'
                : 'border-[color:var(--paper-85)] bg-[color:var(--paper-bg)]/80 hover:border-[color:var(--moss-50)]/50'
            }`}
          >
            <div className="flex items-center justify-between text-[length:var(--text-meta)] text-[color:var(--ink-50)] mb-1">
              <span className="font-semibold">{t('assessment.partETitle')}</span>
              <Mic className="w-3.5 h-3.5 text-rose-500" />
            </div>
            <div className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] font-mono">
              {t('assessment.partEShadowingLabel')}
            </div>
            <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] mt-0.5">
              {t('assessment.partESub')}
            </div>
          </button>
        </div>
      </div>

      {/* Persistence Error Banner */}
      {persistenceError && (
        <div
          role="alert"
          data-testid="persistence-error-banner"
          className="mx-6 mt-4 p-3 rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 dark:border-rose-800 text-rose-800 dark:text-rose-200 text-[length:var(--text-meta)] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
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
            data-testid="retry-save-capstone-btn"
            className="shrink-0 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[length:var(--text-control)] cursor-pointer"
          >
            {t('assessment.retrySaveBtn')}
          </button>
        </div>
      )}

      {/* Section Switcher Tabs */}
      <div className="px-6 pt-3 pb-0 bg-[color:var(--paper-92a)] border-b border-[color:var(--paper-85)] flex gap-2 overflow-x-auto text-[length:var(--text-control)]">
        <button
          onClick={() => setActiveSection('part-a')}
          className={`pb-3 px-3 font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
            activeSection === 'part-a'
              ? 'border-[color:var(--moss-50)] text-[color:var(--moss-50)]'
              : 'border-transparent text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)]'
          }`}
          data-testid="tab-capstone-part-a"
        >
          {t('assessment.tabPartA')}
        </button>
        <button
          onClick={() => setActiveSection('part-b')}
          className={`pb-3 px-3 font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
            activeSection === 'part-b'
              ? 'border-[color:var(--moss-50)] text-[color:var(--moss-50)]'
              : 'border-transparent text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)]'
          }`}
          data-testid="tab-capstone-part-b"
        >
          {t('assessment.tabPartB')}
        </button>
        <button
          onClick={() => setActiveSection('part-c')}
          className={`pb-3 px-3 font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
            activeSection === 'part-c'
              ? 'border-[color:var(--moss-50)] text-[color:var(--moss-50)]'
              : 'border-transparent text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)]'
          }`}
          data-testid="tab-capstone-part-c"
        >
          {t('assessment.tabPartC')}
        </button>
        <button
          onClick={() => setActiveSection('part-d-e')}
          className={`pb-3 px-3 font-semibold border-b-2 transition-colors cursor-pointer shrink-0 ${
            activeSection === 'part-d-e'
              ? 'border-[color:var(--moss-50)] text-[color:var(--moss-50)]'
              : 'border-transparent text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)]'
          }`}
          data-testid="tab-capstone-part-d-e"
        >
          {t('assessment.tabPartDE')}
        </button>
      </div>

      {/* Part B: Practical Listening */}
      {activeSection === 'part-b' && (
        <div className="p-6">
          <PracticalListeningAssessment
            onComplete={handleListeningComplete}
            onRestart={() => setListeningResult(undefined)}
          />
        </div>
      )}

      {/* Part C: Practical Input */}
      {activeSection === 'part-c' && (
        <div className="p-6">
          <PracticalInputAssessment
            onComplete={handleInputComplete}
            onRestart={() => setInputResult(undefined)}
          />
        </div>
      )}

      {/* Part D & E: Writing & Shadowing Navigation */}
      {activeSection === 'part-d-e' && (
        <div className="p-6 space-y-6" data-testid="part-d-e-container">
          <div className="p-6 rounded-2xl bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center shrink-0">
                <PenTool className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-[length:var(--text-meta)] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">
                  {t('assessment.partDTag')}
                </div>
                <h3 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] mb-1">
                  {t('assessment.partDBoxTitle')}
                </h3>
                <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] leading-relaxed mb-4">
                  {t('assessment.partDBtnDesc')}
                </p>
                <button
                  onClick={() => {
                    if (onNavigateToPractice) {
                      onNavigateToPractice('writing');
                    } else if (onNavigate) {
                      onNavigate('practice');
                    } else {
                      window.location.hash = '#practice';
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[length:var(--text-control)] font-semibold transition-colors"
                  data-testid="go-to-writing-practice-btn"
                >
                  <PenTool className="w-4 h-4" />
                  <span>{t('assessment.partDBtnTitle')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] shadow-xs">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 rounded-2xl flex items-center justify-center shrink-0">
                <Mic className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="text-[length:var(--text-meta)] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider mb-1">
                  {t('assessment.partETag')}
                </div>
                <h3 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] mb-1">
                  {t('assessment.partEBoxTitle')}
                </h3>
                <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] leading-relaxed mb-4">
                  {t('assessment.partEBtnDesc')}
                </p>
                <button
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate('shadowing');
                    } else {
                      window.location.hash = '#shadowing';
                    }
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-[length:var(--text-control)] font-semibold transition-colors"
                  data-testid="go-to-shadowing-btn"
                >
                  <Mic className="w-4 h-4" />
                  <span>{t('assessment.partEBtnTitle')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Part A: 30-item Knowledge Assessment */}
      {activeSection === 'part-a' && (
        <div>
          {/* Post-submission Diagnostic Report */}
          {submitted && diagnostic && (
            <div
              className="p-6 bg-[color:var(--paper-94)] border-b border-[color:var(--paper-85)] space-y-6"
              data-testid="diagnostic-report-card"
            >
              {/* Overall Hero */}
              <div
                className={`p-6 rounded-2xl border text-center ${
                  diagnostic.passed
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-950 dark:text-emerald-100'
                    : 'bg-amber-500/10 border-amber-500/30 text-amber-950 dark:text-amber-100'
                }`}
              >
                <div className="text-4xl mb-2">{diagnostic.passed ? '🎓' : '📚'}</div>
                <h3 className="text-[length:var(--text-h2)] font-black mb-1">
                  {diagnostic.passed ? t('assessment.diagnosticPassedBadge') : t('assessment.diagnosticNeedsReviewBadge')}
                </h3>
                <p className="text-[length:var(--text-curriculum-explanation)] opacity-90 mb-4">
                  {t('assessment.diagnosticOverallLabel', { score: diagnostic.overallScore, correct: diagnostic.correctCount, total: diagnostic.totalQuestions })}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 dark:bg-black/40 text-[length:var(--text-meta)] font-bold shadow-xs">
                  {diagnostic.passed ? t('assessment.partAPassed') : t('assessment.partANeedsReview')}
                </div>
              </div>

              {/* 7-Domain Breakdown */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[color:var(--moss-50)]" />
                    <span>{t('assessment.diagnosticHeaderTitle')}</span>
                  </h4>
                  <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">
                    {t('assessment.diagnosticThresholds')}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(Object.values(diagnostic.domainDiagnostics) as DomainDiagnostic[]).map((domain) => {
                    let badgeStyle = 'bg-[color:var(--paper-90)] text-[color:var(--ink-33)]';
                    let badgeText = t('assessment.domainMasteryNotAssessedBadge');

                    if (domain.masteryLevel === 'MASTERY') {
                      badgeStyle = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 font-bold';
                      badgeText = t('assessment.domainMasteryStrong');
                    } else if (domain.masteryLevel === 'PROFICIENT') {
                      badgeStyle = 'bg-[color:var(--moss-93)] text-[color:var(--moss-50)] font-bold';
                      badgeText = t('assessment.domainMasteryProficient');
                    } else if (domain.masteryLevel === 'NEEDS_REVIEW') {
                      badgeStyle = 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300 font-bold';
                      badgeText = t('assessment.domainMasteryWeak');
                    }

                    return (
                      <div
                        key={domain.domainId}
                        className="p-4 rounded-xl border border-[color:var(--paper-85)] bg-[color:var(--paper-bg)] space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[length:var(--text-curriculum-body)] font-bold text-[color:var(--ink-24)]">
                            {domain.domainName}
                          </span>
                          <span className={`text-[length:var(--text-meta)] px-2 py-0.5 rounded-full ${badgeStyle}`}>
                            {badgeText}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-[color:var(--paper-90)] h-2 rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all duration-500 ${
                                domain.percentage >= 85
                                  ? 'bg-emerald-500'
                                  : domain.percentage >= 70
                                  ? 'bg-[color:var(--moss-50)]'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${domain.percentage}%` }}
                            />
                          </div>
                          <span className="text-[length:var(--text-meta)] font-mono font-bold text-[color:var(--ink-33)] shrink-0">
                            {domain.correctAnswers}/{domain.totalQuestions} ({domain.percentage}%)
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Deterministic Remediation Recommendations */}
              {(() => {
                const availableRecommendedLessonIds = diagnostic.recommendedLessonIds.filter((lId) =>
                  Boolean(getBlueprintLesson(lId))
                );
                if (availableRecommendedLessonIds.length === 0) return null;
                return (
                <div
                  className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-300 dark:border-amber-800/60 space-y-3"
                  data-testid="remediation-recommendations-panel"
                >
                  <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-bold text-[length:var(--text-card-title)]">
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>{t('assessment.remediationTitle')}</span>
                  </div>
                  <p className="text-[length:var(--text-curriculum-explanation)] text-amber-800 dark:text-amber-300">
                    {t('assessment.remediationDesc')}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {availableRecommendedLessonIds.map((lId) => {
                      const blueprint = getBlueprintLesson(lId);
                      const displayTitle = blueprint ? localize(blueprint.title, language) : lId;
                      const code = blueprint?.code || t('assessment.remediationCourseFallback');

                      return (
                        <button
                          key={lId}
                          onClick={() => {
                            if (onSelectLesson) {
                              onSelectLesson(lId);
                            } else {
                              window.location.hash = `#curriculum/${lId}`;
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[color:var(--paper-bg)] border border-amber-300 dark:border-amber-700 text-[length:var(--text-control)] font-medium text-[color:var(--ink-24)] hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors flex items-center gap-1.5 shadow-2xs"
                        >
                          <BookOpen className="w-3 h-3 text-amber-500" />
                          <span className="font-bold text-amber-600 dark:text-amber-400">[{code}]</span>
                          <span>{displayTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                );
              })()}
            </div>
          )}

          {/* Domain Navigation Filter Pills */}
          <div className="p-4 bg-[color:var(--paper-94)] border-b border-[color:var(--paper-85)] flex flex-wrap gap-1.5 text-[length:var(--text-control)]">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] font-bold'
                  : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-33)] border border-[color:var(--paper-85)] hover:border-[color:var(--moss-50)]'
              }`}
            >
              {items.length === 30 ? t('assessment.filterAll30') : `${t('common.all')} (${items.length})`}
            </button>
            {Object.values(CAPSTONE_DOMAINS).map((dom) => (
              <button
                key={dom.id}
                onClick={() => setActiveFilter(dom.id)}
                className={`px-3 py-1 rounded-full font-medium transition-colors cursor-pointer ${
                  activeFilter === dom.id
                    ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] font-bold'
                    : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-33)] border border-[color:var(--paper-85)] hover:border-[color:var(--moss-50)]'
                }`}
              >
                {localize(dom.name, language)}
              </button>
            ))}
          </div>

          {/* Questions List */}
          <div className="p-6 space-y-6">
            {filteredItems.map((item) => {
              const globalIdx = items.findIndex((i) => i.id === item.id);
              const domainId = resolveQuestionDomain(item.id);
              const domainMeta = CAPSTONE_DOMAINS[domainId];
              const qText = localize(item.question, language);
              const selectedOptId = selectedOptions[item.id];
              const displayOptions = shuffledOptionsMap.get(item.id) ?? item.options;

              return (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-85)] space-y-3 shadow-2xs"
                  data-testid={`capstone-question-${globalIdx}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-start gap-2">
                      <span className="px-2 py-0.5 rounded bg-[color:var(--moss-93)] text-[color:var(--moss-50)] text-[length:var(--text-meta)] font-mono font-bold shrink-0">
                        Q{globalIdx + 1}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[color:var(--paper-92)] text-[color:var(--ink-50)] text-[length:var(--text-meta)] font-semibold shrink-0">
                        {localize(domainMeta.name, language)}
                      </span>
                      <h3 className="text-[length:var(--text-assessment-q)] font-bold text-[color:var(--ink-24)] leading-relaxed">
                        {qText}
                      </h3>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {displayOptions.map((opt, optIdx) => {
                      const visualLabel = String.fromCharCode(65 + optIdx);
                      const isSelected = selectedOptId === opt.id;
                      let optStyle =
                        'bg-[color:var(--paper-bg)] border-[color:var(--paper-85)] text-[color:var(--ink-33)] hover:border-[color:var(--moss-50)]';

                      if (submitted) {
                        if (opt.isCorrect) {
                          optStyle = 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold';
                        } else if (isSelected && !opt.isCorrect) {
                          optStyle = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300 font-bold';
                        } else {
                          optStyle = 'opacity-50 bg-[color:var(--paper-bg)] border-[color:var(--paper-88)] text-[color:var(--ink-50)]';
                        }
                      } else if (isSelected) {
                        optStyle = 'bg-[color:var(--moss-95)] border-[color:var(--moss-50)] text-[color:var(--moss-50)] font-bold ring-1 ring-[color:var(--moss-50)]';
                      }

                      return (
                        <button
                          key={opt.id}
                          disabled={submitted}
                          onClick={() => handleSelectOption(item.id, opt.id)}
                          data-testid={`option-${item.id}-${opt.id}`}
                          className={`p-3 rounded-xl border text-left text-[length:var(--text-assessment-opt)] transition-all flex items-center justify-between gap-2.5 cursor-pointer disabled:cursor-default ${optStyle}`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="min-w-[1.35em] min-h-[1.35em] w-[1.35em] h-[1.35em] rounded-full border border-current flex items-center justify-center text-[length:var(--text-meta)] font-bold shrink-0">
                              {visualLabel}
                            </span>
                            <span className="leading-snug">{resolveOptionText(opt, language)}</span>
                          </div>
                          {submitted && (
                            <div>
                              {opt.isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                              {isSelected && !opt.isCorrect && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanations */}
                  {submitted && (
                    <div className="mt-3 pt-3 border-t border-[color:var(--paper-85)] space-y-1.5">
                      {displayOptions.map((opt, optIdx) => {
                        if (!opt.isCorrect && selectedOptId !== opt.id) return null;
                        const visualLabel = String.fromCharCode(65 + optIdx);
                        const exp = localize(opt.explanation, language);
                        return (
                          <div
                            key={opt.id}
                            className={`text-[length:var(--text-curriculum-explanation)] p-2.5 rounded-lg leading-relaxed flex items-start gap-2 ${
                              opt.isCorrect
                                ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                                : 'bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                            }`}
                          >
                            <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold">
                                {t('assessment.explanationLabel', { label: visualLabel })}
                              </span>{' '}
                              {exp}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Footer Actions */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[color:var(--paper-85)]">
              {!submitted ? (
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]" data-testid="assessment-retention-notice">
                    {t('assessment.retentionNotice')}
                  </span>
                  <button
                    onClick={handleSubmit}
                    disabled={!allAnswered}
                    data-testid="submit-capstone-btn"
                    className={`w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-[length:var(--text-control)] transition-all flex items-center justify-center gap-2 shadow-sm ${
                      allAnswered
                        ? 'bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] text-[color:var(--paper-95)] cursor-pointer'
                        : 'bg-[color:var(--paper-90)] text-[color:var(--ink-50)] cursor-not-allowed opacity-60'
                    }`}
                  >
                    <span>{t('assessment.submitCapstoneBtn', { answered: answeredCount, total: items.length })}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2">
                  <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]" data-testid="assessment-retention-notice">
                    {t('assessment.capstoneSubmittedNotice')}
                  </span>
                  <button
                    onClick={handleRetry}
                    data-testid="retry-capstone-btn"
                    className="px-4 py-2 rounded-xl text-[length:var(--text-control)] font-bold bg-[color:var(--paper-90)] hover:bg-[color:var(--paper-85)] text-[color:var(--ink-24)] transition-colors flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{t('assessment.retryBtn')}</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
