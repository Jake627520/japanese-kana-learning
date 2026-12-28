import { describe, it, expect } from 'vitest';
import {
  validateCurriculumLesson,
  resolveCommonMistakeText,
} from './types';
import {
  ALL_PILOT_LESSONS,
  getLessonById,
  getLessonsByKnowledgePoint,
  getPublishedLessons,
} from './registry';
import { KNOWLEDGE_POINT_MAP } from '../knowledge/registry';
import { ALL_LEARNABLE_KANA } from '../kanaData';

describe('CHG-013: Original Curriculum Authoring & Pilot Lessons Contract', () => {
  const validKanaSet = new Set(ALL_LEARNABLE_KANA.map((k) => k.id));

  it('REQ-CA-001: 8 階段教學架構完整性 (Standard 8-Step Instructional Schema)', () => {
    expect(ALL_PILOT_LESSONS.length).toBe(3);

    for (const lesson of ALL_PILOT_LESSONS) {
      const res = validateCurriculumLesson(lesson);
      expect(res.valid, `單元 ${lesson.id} 結構驗證失敗: ${res.errors.join(', ')}`).toBe(true);

      // 檢查元資料
      expect(lesson.title['zh-TW'].length).toBeGreaterThan(0);
      expect(lesson.title.en.length).toBeGreaterThan(0);
      expect(lesson.subtitle['zh-TW'].length).toBeGreaterThan(0);
      expect(lesson.estimatedMinutes).toBeGreaterThanOrEqual(15);

      // 檢查 Can-Do 行動目標
      expect(lesson.canDoObjectives.length).toBeGreaterThanOrEqual(2);
      for (const cando of lesson.canDoObjectives) {
        expect(cando['zh-TW'].length).toBeGreaterThan(10);
        expect(cando.en.length).toBeGreaterThan(10);
      }

      // 檢查教學段落
      expect(lesson.teachingSections.length).toBeGreaterThanOrEqual(3);
      for (const sec of lesson.teachingSections) {
        expect(sec.title['zh-TW'].length).toBeGreaterThan(0);
        expect(sec.content['zh-TW'].length).toBeGreaterThan(20);
      }

      // 檢查練習活動與易錯分析
      expect(lesson.practiceActivities.length).toBeGreaterThanOrEqual(2);
      expect(lesson.commonMistakes.length).toBeGreaterThanOrEqual(2);
      for (const cm of lesson.commonMistakes) {
        expect(resolveCommonMistakeText(cm.incorrect, 'zh-TW').length).toBeGreaterThan(5);
        expect(resolveCommonMistakeText(cm.correct, 'zh-TW').length).toBeGreaterThan(5);
        expect(cm.explanation['zh-TW'].length).toBeGreaterThan(10);
        expect(cm.remedyTip['zh-TW'].length).toBeGreaterThan(10);
      }
    }
  });

  it('REQ-CA-002: 原創例句與語境標註合規性 (Original Examples & Provenance)', () => {
    for (const lesson of ALL_PILOT_LESSONS) {
      expect(lesson.originalExamples.length).toBeGreaterThanOrEqual(5);

      for (const ex of lesson.originalExamples) {
        expect(ex.isOriginal).toBe(true);
        expect(ex.japanese.length).toBeGreaterThan(0);
        expect(ex.reading.length).toBeGreaterThan(0);
        expect(ex.romaji.length).toBeGreaterThan(0);
        expect(ex.meaning['zh-TW'].length).toBeGreaterThan(0);
        expect(ex.meaning.en.length).toBeGreaterThan(0);
        expect(ex.usageNote).toBeDefined();
        expect(ex.usageNote!['zh-TW'].length).toBeGreaterThan(5);
      }
    }
  });

  it('REQ-CA-003: 評量題目誘答選項詳解完整性 (Assessment Distractor Rationales)', () => {
    for (const lesson of ALL_PILOT_LESSONS) {
      expect(lesson.assessmentItems.length).toBeGreaterThanOrEqual(2);

      for (const quiz of lesson.assessmentItems) {
        expect(quiz.question['zh-TW'].length).toBeGreaterThan(10);
        expect(quiz.options.length).toBe(4);

        const correctOpts = quiz.options.filter((o) => o.isCorrect);
        expect(correctOpts.length).toBe(1);

        const distractorOpts = quiz.options.filter((o) => !o.isCorrect);
        expect(distractorOpts.length).toBe(3);

        // 每一個選項（無論正確或誘答）都必須有詳盡解析
        for (const opt of quiz.options) {
          expect(opt.text.length).toBeGreaterThan(5);
          expect(opt.explanation['zh-TW'].length).toBeGreaterThan(10);
          expect(opt.explanation.en.length).toBeGreaterThan(10);
        }
      }
    }
  });

  it('REQ-CA-004: 知識圖譜 (DAG) 與假名資產引用完整性 (Integrity Checking)', () => {
    for (const lesson of ALL_PILOT_LESSONS) {
      // 驗證所有知識點皆存在於 M4.1 Taxonomy
      for (const kpId of lesson.knowledgePointIds) {
        expect(KNOWLEDGE_POINT_MAP.has(kpId), `單元 ${lesson.id} 參照了未知的知識點: ${kpId}`).toBe(true);
      }

      // 驗證所有假名皆存在於既有假名資產庫
      for (const kanaId of lesson.kanaIds) {
        expect(validKanaSet.has(kanaId), `單元 ${lesson.id} 參照了未知的假名 ID: ${kanaId}`).toBe(true);
      }

      // 驗證溯源識別碼
      expect(lesson.provenanceIds.length).toBeGreaterThan(0);
    }

    // 驗證輔助檢索函式
    const vowelLesson = getLessonById('lesson-pilot-vowels');
    expect(vowelLesson).toBeDefined();
    expect(vowelLesson?.slug).toBe('five-basic-vowels');

    const lessonsWithMora = getLessonsByKnowledgePoint('kp-fnd-mora-concept');
    expect(lessonsWithMora.length).toBe(1);
    expect(lessonsWithMora[0].id).toBe('lesson-pilot-special-sounds');
  });

  it('REQ-CA-005: 內容治理防護鎖 — 未審核課程排除於公開發布版本', () => {
    for (const lesson of ALL_PILOT_LESSONS) {
      // 試點課程預設處於審查中狀態
      expect(lesson.reviewStatus).toBe('PENDING_REVIEW');
      expect(lesson.publishStatus).toBe('PENDING_REVIEW');
    }

    // 公開發布查詢應為空，防止未核准教材流出至公開發布建置
    const publicLessons = getPublishedLessons();
    expect(publicLessons.length).toBe(0);
  });
});
