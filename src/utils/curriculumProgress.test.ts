import { describe, it, expect, beforeEach } from 'vitest';
import {
  getInitialCurriculumProgress,
  loadCurriculumProgress,
  saveCurriculumProgress,
  markLessonVisited,
  markLessonCompleted,
  recordAssessmentAttempt,
  isLessonCompleted,
  getLessonAttempt,
  exportCurriculumProgress,
  importCurriculumProgress,
  isValidLessonId,
  sanitizeAssessmentAttempt,
  recordCapstoneDiagnostic,
  getCapstoneDiagnostic,
  CurriculumProgress,
} from './curriculumProgress';
import { CapstoneDiagnosticResult } from './capstoneDiagnostic';

describe('curriculumProgress 模組強化測試', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('初始狀態為空且 schemaVersion 為 1.0.0', () => {
    const progress = loadCurriculumProgress();
    expect(progress.schemaVersion).toBe('1.0.0');
    expect(progress.visitedLessons).toEqual([]);
    expect(progress.completedLessons).toEqual([]);
    expect(progress.assessmentAttempts).toEqual({});
    expect(progress.isDraftPreview).toBe(false);
  });

  it('ID 格式驗證：只接受非空合規識別碼', () => {
    expect(isValidLessonId('lesson-pilot-vowels')).toBe(true);
    expect(isValidLessonId('f01-writing-systems')).toBe(true);
    expect(isValidLessonId('')).toBe(false);
    expect(isValidLessonId('lesson/<script>')).toBe(false);
    expect(isValidLessonId(null)).toBe(false);
    expect(isValidLessonId(undefined)).toBe(false);
    expect(isValidLessonId('a'.repeat(65))).toBe(false);
  });

  it('嘗試資料清洗與數值範圍限制 (Clamping)', () => {
    const sanitizedOver = sanitizeAssessmentAttempt({
      lessonId: 'lesson-01',
      score: 150, // 超出 100
      totalQuestions: 5,
      correctCount: 9, // 超出總題數
      passed: true,
      timestamp: -100,
    });
    expect(sanitizedOver?.score).toBe(100);
    expect(sanitizedOver?.correctCount).toBe(5);
    expect(sanitizedOver?.timestamp).toBeGreaterThan(0);

    const sanitizedUnder = sanitizeAssessmentAttempt({
      lessonId: 'lesson-02',
      score: -20,
      totalQuestions: -5,
      correctCount: -2,
    });
    expect(sanitizedUnder?.score).toBe(0);
    expect(sanitizedUnder?.totalQuestions).toBe(0);
    expect(sanitizedUnder?.correctCount).toBe(0);

    expect(sanitizeAssessmentAttempt({ lessonId: 'invalid/id' })).toBeNull();
  });

  it('標記課程訪問與完成', () => {
    expect(isLessonCompleted('lesson-pilot-vowels')).toBe(false);

    markLessonVisited('lesson-pilot-vowels');
    expect(loadCurriculumProgress().visitedLessons).toContain('lesson-pilot-vowels');
    expect(isLessonCompleted('lesson-pilot-vowels')).toBe(false);

    markLessonCompleted('lesson-pilot-vowels');
    expect(isLessonCompleted('lesson-pilot-vowels')).toBe(true);
    expect(loadCurriculumProgress().completedLessons).toContain('lesson-pilot-vowels');
  });

  it('記錄評量嘗試並在通過時自動標記完成', () => {
    recordAssessmentAttempt({
      lessonId: 'lesson-pilot-special-sounds',
      passed: true,
      score: 100,
      totalQuestions: 2,
      correctCount: 2,
      timestamp: 1700000000000,
      incorrectKnowledgeIds: [],
    });

    expect(isLessonCompleted('lesson-pilot-special-sounds')).toBe(true);
    const attempt = getLessonAttempt('lesson-pilot-special-sounds');
    expect(attempt).toBeDefined();
    expect(attempt?.score).toBe(100);
    expect(attempt?.passed).toBe(true);
  });

  it('AssessmentRevisionContract 與歷史成績向下相容性檢驗', () => {
    // 1. 歷史舊版本記錄（無 assessmentRevision / scoringVersion）依然完全相容且分數不可變
    const legacyAttempt = sanitizeAssessmentAttempt({
      lessonId: 'lesson-f01-writing-systems',
      passed: true,
      score: 80,
      totalQuestions: 5,
      correctCount: 4,
      timestamp: 1690000000000,
      incorrectKnowledgeIds: ['kp-fnd-kanji'],
    });
    expect(legacyAttempt).toBeDefined();
    expect(legacyAttempt?.score).toBe(80);
    expect(legacyAttempt?.assessmentRevision).toBeUndefined();

    // 2. 新版本合約嘗試紀錄完整保留元資料
    const modernAttempt = sanitizeAssessmentAttempt({
      lessonId: 'lesson-f06-hiragana-sa-ta-rows',
      passed: true,
      score: 100,
      totalQuestions: 4,
      correctCount: 4,
      timestamp: 1710000000000,
      incorrectKnowledgeIds: [],
      assessmentRevision: 'rev-m5.5b',
      scoringVersion: '1.0.0',
      attemptId: 'att-20261125-f06-001',
      measuredCapabilities: ['KNOWLEDGE_RECOGNITION', 'STROKE_GEOMETRY'],
      completedAt: 1710000000000,
    });
    expect(modernAttempt?.assessmentRevision).toBe('rev-m5.5b');
    expect(modernAttempt?.scoringVersion).toBe('1.0.0');
    expect(modernAttempt?.attemptId).toBe('att-20261125-f06-001');
    expect(modernAttempt?.measuredCapabilities).toEqual(['KNOWLEDGE_RECOGNITION', 'STROKE_GEOMETRY']);
    expect(modernAttempt?.completedAt).toBe(1710000000000);

    // 3. 儲存至進度後讀取，歷史分數維持完全不可變（零追溯改分）
    recordAssessmentAttempt(modernAttempt!);
    const loaded = getLessonAttempt('lesson-f06-hiragana-sa-ta-rows');
    expect(loaded?.score).toBe(100);
    expect(loaded?.assessmentRevision).toBe('rev-m5.5b');
  });

  it('未通過評量時記錄嘗試但不自動標記完成', () => {
    recordAssessmentAttempt({
      lessonId: 'lesson-pilot-confusable',
      passed: false,
      score: 50,
      totalQuestions: 2,
      correctCount: 1,
      timestamp: 1700000000000,
      incorrectKnowledgeIds: ['kp-conf-shi-tsu'],
    });

    expect(isLessonCompleted('lesson-pilot-confusable')).toBe(false);
    const attempt = getLessonAttempt('lesson-pilot-confusable');
    expect(attempt?.incorrectKnowledgeIds).toContain('kp-conf-shi-tsu');
  });

  it('支援公開備份安全過濾（不外洩草稿試點課程紀錄）', () => {
    markLessonCompleted('lesson-pilot-vowels');
    markLessonCompleted('f01-writing-systems');

    const fullJson = exportCurriculumProgress(true);
    expect(fullJson).toContain('lesson-pilot-vowels');
    expect(fullJson).toContain('f01-writing-systems');

    const publicJson = exportCurriculumProgress(false);
    expect(publicJson).not.toContain('lesson-pilot-vowels');
    expect(publicJson).toContain('f01-writing-systems');
  });

  it('支援 JSON 匯出與驗證匯入 round-trip', () => {
    markLessonCompleted('f01-writing-systems');
    const json = exportCurriculumProgress();

    localStorage.clear();
    expect(isLessonCompleted('f01-writing-systems')).toBe(false);

    const imported = importCurriculumProgress(json);
    expect(imported).toBe(true);
    expect(isLessonCompleted('f01-writing-systems')).toBe(true);
  });

  it('拒絕無效格式或版本不符之匯入', () => {
    expect(importCurriculumProgress('invalid json')).toBe(false);
    expect(importCurriculumProgress(JSON.stringify({ schemaVersion: '2.0.0' }))).toBe(false);
    expect(importCurriculumProgress(JSON.stringify({ schemaVersion: '1.0.0' }))).toBe(false);
  });

  describe('Section 4.1 課程識別碼遷移與模糊短代碼安全隔離測試', () => {
    it('明確歷史 slug 能夠無縫映射至權威 Canonical ID', () => {
      // f09-special-sounds-mora -> lesson-pilot-special-sounds
      markLessonVisited('f09-special-sounds-mora');
      markLessonCompleted('f09-special-sounds-mora');
      expect(isLessonCompleted('lesson-pilot-special-sounds')).toBe(true);
      expect(isLessonCompleted('f16-special-sounds-mora')).toBe(true);
      expect(isLessonCompleted('F16')).toBe(true);

      // f04-confusable-kana-geometry -> lesson-pilot-confusable
      markLessonVisited('f04-confusable-kana-geometry');
      markLessonCompleted('f04-confusable-kana-geometry');
      expect(isLessonCompleted('lesson-pilot-confusable')).toBe(true);
      expect(isLessonCompleted('F19')).toBe(true);

      // f04-vowel-devoicing-consonants -> lesson-f04-vowels-to-consonants (保持獨立課程)
      markLessonVisited('f04-vowel-devoicing-consonants');
      markLessonCompleted('f04-vowel-devoicing-consonants');
      expect(isLessonCompleted('lesson-f04-vowels-to-consonants')).toBe(true);
      expect(isLessonCompleted('F04')).toBe(true);

      // 驗證 F04 與 F19 互不碰撞且彼此獨立
      const stored = loadCurriculumProgress();
      expect(stored.completedLessons).toContain('lesson-pilot-special-sounds');
      expect(stored.completedLessons).toContain('lesson-pilot-confusable');
      expect(stored.completedLessons).toContain('lesson-f04-vowels-to-consonants');
      expect(stored.completedLessons.length).toBe(3); // 去重且乾淨
    });

    it('模糊短代碼 f04 / f09 無證據時保留原始資料並記錄 unresolvedAliases', () => {
      // 模擬匯入無任何評量知識點線索的純代碼進度
      const ambiguousProgress: CurriculumProgress = {
        schemaVersion: '1.0.0',
        visitedLessons: ['f04', 'f09', 'f01-writing-systems-origins'],
        completedLessons: ['f04'],
        assessmentAttempts: {
          f04: {
            lessonId: 'f04',
            passed: true,
            score: 100,
            totalQuestions: 2,
            correctCount: 2,
            timestamp: 1700000000000,
            incorrectKnowledgeIds: [], // 無知識點線索
          },
        },
      };

      const imported = importCurriculumProgress(JSON.stringify(ambiguousProgress));
      expect(imported).toBe(true);

      const loaded = loadCurriculumProgress();
      // f01 應明確映射
      expect(loaded.visitedLessons).toContain('lesson-f01-writing-systems');
      // 模糊短代碼 f04, f09 保留原始資料，不作危險猜測式自動合併
      expect(loaded.visitedLessons).toContain('f04');
      expect(loaded.visitedLessons).toContain('f09');
      expect(loaded.completedLessons).toContain('f04');
      expect(loaded.assessmentAttempts['f04']).toBeDefined();
    });

    it('模糊短代碼具備評量知識點證據時能夠精確推斷遷移', () => {
      // 具有 confusable 知識點線索的 f04 應推斷為 Pilot C (lesson-pilot-confusable)
      const evidencedConfusable: CurriculumProgress = {
        schemaVersion: '1.0.0',
        visitedLessons: ['f04'],
        completedLessons: ['f04'],
        assessmentAttempts: {
          f04: {
            lessonId: 'f04',
            passed: true,
            score: 80,
            totalQuestions: 5,
            correctCount: 4,
            timestamp: 1700000000000,
            incorrectKnowledgeIds: ['kp-fnd-confusable-sa-chi'],
          },
        },
      };

      importCurriculumProgress(JSON.stringify(evidencedConfusable));
      const loadedConfusable = loadCurriculumProgress();
      expect(loadedConfusable.completedLessons).toContain('lesson-pilot-confusable');
      expect(loadedConfusable.assessmentAttempts['lesson-pilot-confusable']?.score).toBe(80);

      // 具有 devoicing 知識點線索的 f04 應推斷為 F04 (lesson-f04-vowels-to-consonants)
      const evidencedDevoicing: CurriculumProgress = {
        schemaVersion: '1.0.0',
        visitedLessons: ['f04'],
        completedLessons: ['f04'],
        assessmentAttempts: {
          f04: {
            lessonId: 'f04',
            passed: true,
            score: 90,
            totalQuestions: 4,
            correctCount: 3,
            timestamp: 1700000000000,
            incorrectKnowledgeIds: ['kp-fnd-vowel-devoicing'],
          },
        },
      };

      importCurriculumProgress(JSON.stringify(evidencedDevoicing));
      const loadedDevoicing = loadCurriculumProgress();
      expect(loadedDevoicing.completedLessons).toContain('lesson-f04-vowels-to-consonants');
    });

    it('遷移操作具備冪等性 (Idempotent) 與資料完整性 (Zero Data Loss)', () => {
      markLessonVisited('f09-special-sounds-mora');
      markLessonVisited('lesson-pilot-special-sounds'); // 重複存入
      markLessonCompleted('f09-special-sounds-mora');

      const firstPass = loadCurriculumProgress();
      const secondPass = loadCurriculumProgress();
      expect(firstPass).toEqual(secondPass);
      expect(firstPass.visitedLessons.filter((id) => id === 'lesson-pilot-special-sounds').length).toBe(1);
    });

    it('Capstone 結業診斷紀錄備份、還原與持久化完整性', () => {
      const mockDiagnostic: CapstoneDiagnosticResult = {
        lessonId: 'lesson-f24-foundation-capstone-assessment',
        totalQuestions: 30,
        correctCount: 24,
        overallScore: 80,
        passed: true,
        timestamp: 1700000000000,
        domainDiagnostics: {} as any,
        weakestDomains: ['listening-pitch'],
        recommendedLessonIds: ['lesson-f20-pitch-accent-basics'],
      };

      recordCapstoneDiagnostic(mockDiagnostic);
      const retrieved = getCapstoneDiagnostic();
      expect(retrieved).toBeDefined();
      expect(retrieved?.overallScore).toBe(80);
      expect(retrieved?.passed).toBe(true);
      expect(retrieved?.recommendedLessonIds).toContain('lesson-f20-pitch-accent-basics');

      // 匯出與匯入測試
      const exported = exportCurriculumProgress();
      localStorage.clear();
      expect(getCapstoneDiagnostic()).toBeUndefined();

      const importResult = importCurriculumProgress(exported);
      expect(importResult).toBe(true);
      const restored = getCapstoneDiagnostic();
      expect(restored).toBeDefined();
      expect(restored?.overallScore).toBe(80);
      expect(restored?.passed).toBe(true);
    });
  });
});
