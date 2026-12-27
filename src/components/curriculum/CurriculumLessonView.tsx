import React, { useEffect, useState } from 'react';
import { CurriculumLesson } from '../../data/curriculum/types';
import { NavigationTab, PracticeContext } from '../../types';
import { LessonHeader } from './LessonHeader';
import { CanDoObjectives } from './CanDoObjectives';
import { PrerequisiteList } from './PrerequisiteList';
import { TeachingSectionView } from './TeachingSectionView';
import { OriginalExamplesView } from './OriginalExamplesView';
import { CommonMistakesView } from './CommonMistakesView';
import { PracticeLinksView } from './PracticeLinksView';
import { AssessmentEngine } from './AssessmentEngine';
import { CapstoneAssessmentView } from './CapstoneAssessmentView';
import { JapaneseInputPractice } from './JapaneseInputPractice';
import { LessonSummaryView } from './LessonSummaryView';
import { CurriculumFallbackBanner } from './CurriculumFallbackBanner';
import { useI18n, localize } from '../../i18n';
import {
  markLessonVisited,
  markLessonCompleted,
  isLessonCompleted,
  getLessonAttempt,
} from '../../utils/curriculumProgress';
import { ALL_CURRICULUM_LESSONS } from '../../data/curriculum/registry';

interface CurriculumLessonViewProps {
  lesson: CurriculumLesson;
  onBack: () => void;
  onNavigate: (tab: NavigationTab) => void;
  onSelectLesson?: (lesson: CurriculumLesson) => void;
  onNavigateToPractice?: (context: PracticeContext) => void;
}

export const CurriculumLessonView: React.FC<CurriculumLessonViewProps> = ({
  lesson,
  onBack,
  onNavigate,
  onSelectLesson,
  onNavigateToPractice,
}) => {
  const { language, t } = useI18n();
  const [completed, setCompleted] = useState(() => isLessonCompleted(lesson.id));
  const [lastScore, setLastScore] = useState<number | undefined>(() => getLessonAttempt(lesson.id)?.score);

  useEffect(() => {
    markLessonVisited(lesson.id);
    setCompleted(isLessonCompleted(lesson.id));
    setLastScore(getLessonAttempt(lesson.id)?.score);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lesson.id]);

  const handleAssessmentComplete = (attempt: { score: number; passed: boolean }) => {
    setLastScore(attempt.score);
    if (attempt.passed) {
      setCompleted(true);
    }
  };

  const handleManualComplete = () => {
    markLessonCompleted(lesson.id);
    setCompleted(true);
  };

  const currentIndex = ALL_CURRICULUM_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? ALL_CURRICULUM_LESSONS[currentIndex - 1] : undefined;
  const nextLesson =
    currentIndex >= 0 && currentIndex < ALL_CURRICULUM_LESSONS.length - 1
      ? ALL_CURRICULUM_LESSONS[currentIndex + 1]
      : undefined;

  const jumpTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12" data-testid="curriculum-lesson-view">
      {/* 0. Fallback Disclosure for non-primary curriculum locales */}
      <CurriculumFallbackBanner />

      {/* 1. Lesson Header */}
      <LessonHeader lesson={lesson} onBack={onBack} />

      <nav
        aria-label={t('academy.sectionJumpLabel')}
        className="flex flex-wrap gap-2"
        data-testid="lesson-section-jumps"
      >
        {(
          [
            ['lesson-cando', 'academy.jumpCanDo'],
            ['lesson-teaching', 'academy.jumpTeaching'],
            ['lesson-examples', 'academy.jumpExamples'],
            ['lesson-mistakes', 'academy.jumpMistakes'],
            ['lesson-practice', 'academy.jumpPractice'],
            ['lesson-assessment', 'academy.jumpAssessment'],
          ] as const
        ).map(([sectionId, labelKey]) => (
          <button
            key={sectionId}
            type="button"
            onClick={() => jumpTo(sectionId)}
            className="px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] hover:border-[color:var(--moss-50)] cursor-pointer"
          >
            {t(labelKey)}
          </button>
        ))}
      </nav>

      {/* 2. Can-Do Objectives */}
      <div id="lesson-cando">
        <CanDoObjectives objectives={lesson.canDoObjectives} />
      </div>

      {/* 3. Prerequisites & Knowledge Points */}
      <PrerequisiteList knowledgePointIds={lesson.knowledgePointIds} />

      {/* 4. Core Teaching Sections */}
      <div id="lesson-teaching">
        <TeachingSectionView sections={lesson.teachingSections} />
      </div>

      {/* 5. Original Contextual Examples */}
      <div id="lesson-examples">
        <OriginalExamplesView examples={lesson.originalExamples} />
      </div>

      {/* 6. Common Mistakes & Contrast */}
      <div id="lesson-mistakes">
        <CommonMistakesView mistakes={lesson.commonMistakes} />
      </div>

      {/* 6.1 Interactive IME Input Practice (for F21) */}
      {lesson.id === 'lesson-f21-japanese-input-skills' && (
        <div className="my-6" data-testid="japanese-input-practice-section">
          <JapaneseInputPractice />
        </div>
      )}

      {/* 7. Practice Toolkit Links */}
      <div id="lesson-practice">
        <PracticeLinksView
          practiceActivities={lesson.practiceActivities}
          onNavigate={onNavigate}
          lesson={lesson}
          onNavigateToPractice={onNavigateToPractice}
        />
      </div>

      {/* 8. Formative Assessment & Lesson Summary */}
      <div id="lesson-assessment">
      {lesson.id === 'lesson-f24-foundation-capstone-assessment' ? (
        <CapstoneAssessmentView
          lessonId={lesson.id}
          items={lesson.assessmentItems}
          onComplete={handleAssessmentComplete}
          onSelectLesson={onSelectLesson ? (lId) => {
            const targetLesson = ALL_CURRICULUM_LESSONS.find((l) => l.id === lId);
            if (targetLesson) onSelectLesson(targetLesson);
          } : undefined}
          onNavigateToPractice={onNavigateToPractice}
          onNavigate={onNavigate}
        />
      ) : (
        <AssessmentEngine
          lessonId={lesson.id}
          items={lesson.assessmentItems}
          onAssessmentComplete={handleAssessmentComplete}
        />
      )}
      </div>

      <LessonSummaryView
        isCompleted={completed}
        score={lastScore}
        onCompleteLesson={handleManualComplete}
        onBackToCatalog={onBack}
        prevLessonTitle={prevLesson ? localize(prevLesson.title, language) : undefined}
        onGoToPrevLesson={prevLesson && onSelectLesson ? () => onSelectLesson(prevLesson) : undefined}
        nextLessonTitle={nextLesson ? localize(nextLesson.title, language) : undefined}
        onGoToNextLesson={nextLesson && onSelectLesson ? () => onSelectLesson(nextLesson) : undefined}
      />
    </div>
  );
};
