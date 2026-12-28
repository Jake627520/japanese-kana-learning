/**
 * assessment.ts
 *
 * Core domain contracts for Japanese Learning Academy assessment engine.
 * Formalizes assessment revision tracking, scoring versions, decoupled
 * multi-construct capabilities, and historical attempt backward-compatibility guarantees.
 */

export type AssessmentScoringPolicy = 'FORMATIVE_70_PASS' | 'SUMMATIVE_MASTERY';

export type CapabilityType =
  | 'KNOWLEDGE_RECOGNITION'
  | 'PRACTICAL_LISTENING'
  | 'PRACTICAL_INPUT'
  | 'WRITING_PRACTICE'
  | 'SPEAKING_PRACTICE';

export type SectionCompletionStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'PARTIALLY_ASSESSED'
  | 'NOT_ASSESSED'
  | 'RETRY_REQUIRED';

export interface PracticalAssessmentSectionResult {
  correctCount: number;
  assessedCount: number;
  totalQuestions: number;
  notAssessedCount: number;
  status: SectionCompletionStatus;
}

export interface AssessmentRevisionContract {
  /** 評量對應之唯一課程或單元識別碼 (Canonical Lesson ID) */
  assessmentId: string;
  /** 評量版本標識 (e.g. 'rev-m5.4', 'rev-m5.5c1', 'legacy-m5.4') */
  assessmentRevision: string;
  /** 計分邏輯版本號 (e.g. '1.0.0') */
  scoringVersion: string;
  /** 嘗試唯一識別碼 (UUID or timestamp-prefixed ID) */
  attemptId: string;
  /** 本次評量涵蓋之構念能力 (e.g. ['KNOWLEDGE_RECOGNITION', 'PRACTICAL_LISTENING', 'PRACTICAL_INPUT']) */
  measuredCapabilities: string[];
  /** 知識題得分 (0-100 整數百分比) */
  score: number;
  /** 完成時間戳 (Unix timestamp ms) */
  completedAt: number;
  /** 實作聽辨評量解耦結果 (可選) */
  listeningResult?: PracticalAssessmentSectionResult;
  /** 實作輸入法評量解耦結果 (可選) */
  inputResult?: PracticalAssessmentSectionResult;
}

export interface HistoricalCompatibilityGuarantee {
  /**
   * 歷史成績不可變保證：
   * 任何在修訂版本 (如 2e52ad7 修訂誘答選項或 M5.5C 引入實作評量) 之前產生的歷史學習者嘗試，
   * 其 recorded score、passed 狀態及答題紀錄必須維持完全不可變。
   * 嚴禁依據新題目答案鍵對歷史作答進行追溯性重新評分 (No retroactive re-scoring)。
   */
  readonly immutableHistoricalScores: true;
  /** 預設賦予之歷史版本標記 */
  readonly fallbackLegacyRevision: 'legacy-m5.4';
}
