/**
 * Curriculum Progress & Assessment Tracking Contract
 *
 * 專門追蹤日語學院原創課程的研讀與評量進度。
 * 遵循 Tests as Data 與向前向下相容性原則，
 * 獨立儲存，絕不破壞既有五十音 SRS 複習隊列（kana_progress_v1）與單元進度（completed_units）。
 */

import { CapstoneDiagnosticResult } from './capstoneDiagnostic';
import type {
  AssessmentRevisionContract,
  PracticalAssessmentSectionResult,
  SectionCompletionStatus,
} from '../types/assessment';

/**
 * 學習者能力狀態多維度表達 (Multi-dimensional Capability States)
 *
 * 區分不同層次的學習成果，避免將單一測驗分數等同於完整語言能力：
 * 1. KNOWLEDGE_RECOGNITION: 知識點與概念理解辨識
 * 2. LISTENING_DISCRIMINATION: 聽辨同化與拍數感知能力
 * 3. WRITING_PRACTICE: 假名筆劃幾何手寫掌握
 * 4. SPEAKING_PRACTICE: 母語者節奏跟讀發音實踐
 * 5. ASSESSMENT_RESULT: 隨堂形成性評量結果 (70% 政策門檻)
 */
export type LearningCapabilityState =
  | 'KNOWLEDGE_RECOGNITION'
  | 'LISTENING_DISCRIMINATION'
  | 'WRITING_PRACTICE'
  | 'SPEAKING_PRACTICE'
  | 'ASSESSMENT_RESULT';

/**
 * 隨堂評量嘗試紀錄
 *
 * 注意：70% 及格為候選課程隨堂評量（Formative Assessment）之檢驗政策，
 * 意在確認學習者已掌握核心概念，不代表正式 JLPT 認證或完整語言熟練度。
 * 遵循 AssessmentRevisionContract，向下相容歷史紀錄。
 */
export interface AssessmentAttempt {
  lessonId: string;
  passed: boolean;
  score: number; // 嚴格百分比 0-100
  totalQuestions: number;
  correctCount: number;
  timestamp: number;
  incorrectKnowledgeIds: string[];
  // Assessment revision contract extensions (backward-compatible)
  assessmentRevision?: string;
  scoringVersion?: string;
  attemptId?: string;
  measuredCapabilities?: string[];
  completedAt?: number;
  listeningResult?: PracticalAssessmentSectionResult;
  inputResult?: PracticalAssessmentSectionResult;
}

export interface CurriculumProgress {
  schemaVersion: '1.0.0';
  visitedLessons: string[];
  completedLessons: string[];
  assessmentAttempts: Record<string, AssessmentAttempt>;
  attemptHistory?: Record<string, AssessmentAttempt[]>;
  capstoneDiagnostic?: CapstoneDiagnosticResult;
  isDraftPreview?: boolean;
}

const STORAGE_KEY = 'curriculum_progress_v1';
const MAX_STORED_LESSONS = 200;

export const CURRENT_SCORING_VERSION = '1.0.0';
export const BASELINE_ASSESSMENT_REVISION = 'rev-m5.5c1';
export const CHG034_ASSESSMENT_REVISION = 'rev-chg034';

/** Lessons whose score-bearing questions / semantics were revised under CHG-034 */
export const REVISED_ASSESSMENT_LESSON_IDS = new Set<string>([
  'lesson-f03-mora-rhythm',
  'lesson-f04-vowels-to-consonants',
  'lesson-f05-hiragana-a-ka-rows',
  'lesson-f06-hiragana-sa-ta-rows',
  'lesson-f08-hiragana-ma-ya-rows',
  'lesson-f10-hiragana-consolidation-mastery',
  'lesson-f11-katakana-a-ka-sa-ta-rows',
  'lesson-f12-katakana-na-ha-ma-rows',
  'lesson-f13-katakana-ya-ra-wa-rows',
  'lesson-f14-katakana-loanwords-extended',
  'lesson-f15-voiced-semivoiced-rendaku',
  'lesson-f17-hatsuon-allophones-environment',
  'lesson-f20-pitch-accent-basics',
  'lesson-f21-japanese-input-skills',
  'lesson-f22-listening-basic-shadowing',
  'lesson-f23-everyday-vocabulary-situations',
  'lesson-f24-foundation-capstone-assessment',
]);

export function getCurrentAssessmentRevision(lessonId: string): string {
  const canonical = canonicalizeLessonId(lessonId);
  return REVISED_ASSESSMENT_LESSON_IDS.has(canonical)
    ? CHG034_ASSESSMENT_REVISION
    : BASELINE_ASSESSMENT_REVISION;
}

export function isLegacyAttemptRevision(
  lessonId: string,
  attempt?: AssessmentAttempt
): boolean {
  if (!attempt) return false;
  const currentRev = getCurrentAssessmentRevision(lessonId);
  if (!REVISED_ASSESSMENT_LESSON_IDS.has(canonicalizeLessonId(lessonId))) {
    return false;
  }
  return attempt.assessmentRevision !== currentRev;
}

/**
 * 歷史模糊短代碼集合 (Ambiguous Legacy Short Codes)
 * 在早期研發階段，'f04' 曾指稱易混假名試點 (現 F19)，而在 Foundation 大綱中 F04 為母音無聲化與子音；
 * 'f09' 曾指稱特殊音試點 (現 F16)，而在 Foundation 大綱中 F09 為ら行・わ行。
 * 依據專案治理要求：短代碼若存在歷史歧義，不得進行無證據的盲目自動遷移，
 * 應保留原始資料並記錄 unresolved alias，避免錯誤合併。
 */
export const AMBIGUOUS_SHORT_CODES = new Set(['f04', 'f09']);

/**
 * 權威課程識別碼別名對照表 (Authoritative Lesson ID Aliases)
 * 確保明確的歷史 ID、過渡 ID 或大寫顯示代碼皆能精確映射至穩定不可變的 Canonical ID，
 * 保證學習者進度在課程排序或代碼微調時絕不遺失。
 */
export const LESSON_ID_ALIASES: Record<string, string> = {
  // F01: 文字系統
  'f01-writing-systems-origins': 'lesson-f01-writing-systems',
  'f01': 'lesson-f01-writing-systems',
  'F01': 'lesson-f01-writing-systems',
  'lesson-f01-writing-systems-origins': 'lesson-f01-writing-systems',

  // F02: 五基本母音 (Pilot A)
  'f02-vowels-five-sounds': 'lesson-pilot-vowels',
  'f02': 'lesson-pilot-vowels',
  'F02': 'lesson-pilot-vowels',
  'lesson-f02-vowels-five-sounds': 'lesson-pilot-vowels',
  'lesson-f02-japanese-vowels': 'lesson-pilot-vowels',

  // F03: 拍數律動
  'f03-phonology-mora-isochrony': 'lesson-f03-mora-rhythm',
  'f03': 'lesson-f03-mora-rhythm',
  'F03': 'lesson-f03-mora-rhythm',
  'lesson-f03-phonology-mora-isochrony': 'lesson-f03-mora-rhythm',

  // F04: 從母音到子音 (明確 slug 映射)
  'f04-vowel-devoicing-consonants': 'lesson-f04-vowels-to-consonants',
  'F04': 'lesson-f04-vowels-to-consonants',
  'lesson-f04-vowel-devoicing-consonants': 'lesson-f04-vowels-to-consonants',

  // F05: あ行與か行
  'f05-hiragana-a-ka-rows': 'lesson-f05-hiragana-a-ka-rows',
  'f05': 'lesson-f05-hiragana-a-ka-rows',
  'F05': 'lesson-f05-hiragana-a-ka-rows',
  'lesson-f05-hiragana-a-ka-rows': 'lesson-f05-hiragana-a-ka-rows',

  // F06: さ行與た行
  'f06-hiragana-sa-ta-rows': 'lesson-f06-hiragana-sa-ta-rows',
  'f06': 'lesson-f06-hiragana-sa-ta-rows',
  'F06': 'lesson-f06-hiragana-sa-ta-rows',
  'lesson-f06-hiragana-sa-ta-rows': 'lesson-f06-hiragana-sa-ta-rows',

  // F07: な行與は行
  'f07-hiragana-na-ha-rows': 'lesson-f07-hiragana-na-ha-rows',
  'f07': 'lesson-f07-hiragana-na-ha-rows',
  'F07': 'lesson-f07-hiragana-na-ha-rows',
  'lesson-f07-hiragana-na-ha-rows': 'lesson-f07-hiragana-na-ha-rows',

  // F08: ま行與や行
  'f08-hiragana-ma-ya-rows': 'lesson-f08-hiragana-ma-ya-rows',
  'f08': 'lesson-f08-hiragana-ma-ya-rows',
  'F08': 'lesson-f08-hiragana-ma-ya-rows',
  'lesson-f08-hiragana-ma-ya-rows': 'lesson-f08-hiragana-ma-ya-rows',

  // F09: ら行、わ行與ん
  'f09-hiragana-ra-wa-rows': 'lesson-f09-hiragana-ra-wa-rows',
  'F09': 'lesson-f09-hiragana-ra-wa-rows',
  'lesson-f09-hiragana-ra-wa-rows': 'lesson-f09-hiragana-ra-wa-rows',

  // F10: 46 假名綜合驗收
  'f10-hiragana-consolidation-mastery': 'lesson-f10-hiragana-consolidation-mastery',
  'f10': 'lesson-f10-hiragana-consolidation-mastery',
  'F10': 'lesson-f10-hiragana-consolidation-mastery',
  'lesson-f10-hiragana-consolidation-mastery': 'lesson-f10-hiragana-consolidation-mastery',

  // F11: 片假名 ア行至タ行
  'f11-katakana-a-ka-sa-ta-rows': 'lesson-f11-katakana-a-ka-sa-ta-rows',
  'f11': 'lesson-f11-katakana-a-ka-sa-ta-rows',
  'F11': 'lesson-f11-katakana-a-ka-sa-ta-rows',
  'lesson-f11-katakana-a-ka-sa-ta-rows': 'lesson-f11-katakana-a-ka-sa-ta-rows',

  // F12: 片假名 ナ行至マ行
  'f12-katakana-na-ha-ma-rows': 'lesson-f12-katakana-na-ha-ma-rows',
  'f12': 'lesson-f12-katakana-na-ha-ma-rows',
  'F12': 'lesson-f12-katakana-na-ha-ma-rows',
  'lesson-f12-katakana-na-ha-ma-rows': 'lesson-f12-katakana-na-ha-ma-rows',

  // F13: 片假名 ヤ行至ワ行與ン
  'f13-katakana-ya-ra-wa-rows': 'lesson-f13-katakana-ya-ra-wa-rows',
  'f13': 'lesson-f13-katakana-ya-ra-wa-rows',
  'F13': 'lesson-f13-katakana-ya-ra-wa-rows',
  'lesson-f13-katakana-ya-ra-wa-rows': 'lesson-f13-katakana-ya-ra-wa-rows',

  // F14: 片假名外來語音譯規則
  'f14-katakana-loanwords-extended': 'lesson-f14-katakana-loanwords-extended',
  'f14': 'lesson-f14-katakana-loanwords-extended',
  'F14': 'lesson-f14-katakana-loanwords-extended',
  'lesson-f14-katakana-loanwords-extended': 'lesson-f14-katakana-loanwords-extended',

  // F15: 濁音與半濁音
  'f15-voiced-semivoiced-rendaku': 'lesson-f15-voiced-semivoiced-rendaku',
  'f15': 'lesson-f15-voiced-semivoiced-rendaku',
  'F15': 'lesson-f15-voiced-semivoiced-rendaku',
  'lesson-f15-voiced-semivoiced-rendaku': 'lesson-f15-voiced-semivoiced-rendaku',

  // F16: 特殊音與拍數 (Pilot B，明確歷史 slug 映射)
  'f16-special-sounds-mora': 'lesson-pilot-special-sounds',
  'f09-special-sounds-mora': 'lesson-pilot-special-sounds',
  'f16': 'lesson-pilot-special-sounds',
  'F16': 'lesson-pilot-special-sounds',
  'lesson-f16-special-sounds-mora': 'lesson-pilot-special-sounds',

  // F17: 撥音環境同化
  'f17-hatsuon-allophones-environment': 'lesson-f17-hatsuon-allophones-environment',
  'f17': 'lesson-f17-hatsuon-allophones-environment',
  'F17': 'lesson-f17-hatsuon-allophones-environment',
  'lesson-f17-hatsuon-allophones-environment': 'lesson-f17-hatsuon-allophones-environment',

  // F18: 拗音體系
  'f18-youon-contracted-sounds': 'lesson-f18-youon-contracted-sounds',
  'f18': 'lesson-f18-youon-contracted-sounds',
  'F18': 'lesson-f18-youon-contracted-sounds',
  'lesson-f18-youon-contracted-sounds': 'lesson-f18-youon-contracted-sounds',

  // F19: 易混假名 (Pilot C，明確歷史 slug 映射)
  'f19-confusable-kana-geometry': 'lesson-pilot-confusable',
  'f04-confusable-kana-geometry': 'lesson-pilot-confusable',
  'f19': 'lesson-pilot-confusable',
  'F19': 'lesson-pilot-confusable',
  'lesson-f19-confusable-kana-geometry': 'lesson-pilot-confusable',

  // F20: 高低重音入門
  'f20-pitch-accent-four-types': 'lesson-f20-pitch-accent-basics',
  'f20': 'lesson-f20-pitch-accent-basics',
  'F20': 'lesson-f20-pitch-accent-basics',
  'lesson-f20-pitch-accent-four-types': 'lesson-f20-pitch-accent-basics',
  'lesson-f20-pitch-accent-basics': 'lesson-f20-pitch-accent-basics',

  // F21: 日語輸入法實戰
  'f21-ime-keyboard-input-rules': 'lesson-f21-japanese-input-skills',
  'f21': 'lesson-f21-japanese-input-skills',
  'F21': 'lesson-f21-japanese-input-skills',
  'lesson-f21-ime-keyboard-input-rules': 'lesson-f21-japanese-input-skills',
  'lesson-f21-japanese-input-skills': 'lesson-f21-japanese-input-skills',

  // F22: 基礎聽力與跟讀
  'f22-perception-shadowing-workshop': 'lesson-f22-listening-basic-shadowing',
  'f22': 'lesson-f22-listening-basic-shadowing',
  'F22': 'lesson-f22-listening-basic-shadowing',
  'lesson-f22-perception-shadowing-workshop': 'lesson-f22-listening-basic-shadowing',
  'lesson-f22-listening-basic-shadowing': 'lesson-f22-listening-basic-shadowing',

  // F23: 生活詞彙與情境
  'f23-practical-vocabulary-life-application': 'lesson-f23-everyday-vocabulary-situations',
  'f23': 'lesson-f23-everyday-vocabulary-situations',
  'F23': 'lesson-f23-everyday-vocabulary-situations',
  'lesson-f23-practical-vocabulary-life-application': 'lesson-f23-everyday-vocabulary-situations',
  'lesson-f23-everyday-vocabulary-situations': 'lesson-f23-everyday-vocabulary-situations',

  // F24: 結業綜合評量
  'f24-foundation-capstone-assessment': 'lesson-f24-foundation-capstone-assessment',
  'f24': 'lesson-f24-foundation-capstone-assessment',
  'F24': 'lesson-f24-foundation-capstone-assessment',
  'lesson-f24-foundation-capstone-assessment': 'lesson-f24-foundation-capstone-assessment',
};

export function canonicalizeLessonId(id: string): string {
  if (!id) return id;
  // 若為歷史模糊短碼，不作無證據的盲目自動轉譯
  if (AMBIGUOUS_SHORT_CODES.has(id)) {
    return id;
  }
  return LESSON_ID_ALIASES[id] || id;
}

export interface MigrationResult {
  progress: CurriculumProgress;
  unresolvedAliases: string[];
  hasChanges: boolean;
}

/**
 * 課程進度歷史記錄安全遷移函式
 * 1. 遷移明確無歧義之歷史 slug (如 f09-special-sounds-mora -> lesson-pilot-special-sounds, f04-confusable-kana-geometry -> lesson-pilot-confusable)
 * 2. 遇模糊短碼 ('f04', 'f09') 時，檢查評量關聯知識點證據；若無證據則保留原始資料並記錄 unresolvedAliases
 * 3. 確保陣列去重、冪等性，不重複累加且評量歷史不遺失
 */
export function migrateCurriculumProgress(progress: CurriculumProgress): MigrationResult {
  let hasChanges = false;
  const unresolvedAliases: string[] = [];

  const resolveIdWithContext = (id: string, attempt?: AssessmentAttempt): string => {
    // 1. 若已經是權威 ID 則直接返回
    if (id.startsWith('lesson-') && !LESSON_ID_ALIASES[id]) {
      return id;
    }

    // 2. 檢驗歷史模糊短代碼
    if (AMBIGUOUS_SHORT_CODES.has(id)) {
      if (attempt && Array.isArray(attempt.incorrectKnowledgeIds) && attempt.incorrectKnowledgeIds.length > 0) {
        if (id === 'f04') {
          const isConfusable = attempt.incorrectKnowledgeIds.some((kp) => kp.includes('confusable'));
          const isVowelDevoicing = attempt.incorrectKnowledgeIds.some((kp) => kp.includes('devoicing') || kp.includes('consonant'));
          if (isConfusable) {
            hasChanges = true;
            return 'lesson-pilot-confusable';
          }
          if (isVowelDevoicing) {
            hasChanges = true;
            return 'lesson-f04-vowels-to-consonants';
          }
        }
        if (id === 'f09') {
          const isSpecialSounds = attempt.incorrectKnowledgeIds.some((kp) =>
            kp.includes('sokuon') || kp.includes('chouon') || kp.includes('hatsuon') || kp.includes('mora')
          );
          if (isSpecialSounds) {
            hasChanges = true;
            return 'lesson-pilot-special-sounds';
          }
          const isRaWa = attempt.incorrectKnowledgeIds.some((kp) =>
            kp.includes('ra-row') || kp.includes('wa-row')
          );
          if (isRaWa) {
            hasChanges = true;
            return 'lesson-f09-hiragana-ra-wa-rows';
          }
        }
      }

      // 無法以客觀證據推斷：保留原始資料，不作危險合併
      if (!unresolvedAliases.includes(id)) {
        unresolvedAliases.push(id);
      }
      return id;
    }

    // 3. 明確別名映射
    const canonical = LESSON_ID_ALIASES[id];
    if (canonical) {
      if (canonical !== id) {
        hasChanges = true;
      }
      return canonical;
    }

    return id;
  };

  // 遷移 visitedLessons (保持順序與去重)
  const visitedSet = new Set<string>();
  const migratedVisited: string[] = [];
  for (const id of progress.visitedLessons) {
    const resolved = resolveIdWithContext(id, progress.assessmentAttempts[id]);
    if (!visitedSet.has(resolved)) {
      visitedSet.add(resolved);
      migratedVisited.push(resolved);
    }
    if (resolved !== id) hasChanges = true;
  }

  // 遷移 completedLessons (保持順序與去重)
  const completedSet = new Set<string>();
  const migratedCompleted: string[] = [];
  for (const id of progress.completedLessons) {
    const resolved = resolveIdWithContext(id, progress.assessmentAttempts[id]);
    if (!completedSet.has(resolved)) {
      completedSet.add(resolved);
      migratedCompleted.push(resolved);
    }
    if (resolved !== id) hasChanges = true;
  }

  // 遷移 assessmentAttempts
  const migratedAttempts: Record<string, AssessmentAttempt> = {};
  for (const [id, attempt] of Object.entries(progress.assessmentAttempts)) {
    const resolved = resolveIdWithContext(id, attempt);
    if (resolved !== id) hasChanges = true;
    migratedAttempts[resolved] = {
      ...attempt,
      lessonId: resolved,
    };
  }

  return {
    progress: {
      schemaVersion: '1.0.0',
      visitedLessons: migratedVisited,
      completedLessons: migratedCompleted,
      assessmentAttempts: migratedAttempts,
      attemptHistory: progress.attemptHistory || {},
      capstoneDiagnostic: progress.capstoneDiagnostic,
      isDraftPreview: progress.isDraftPreview,
    },
    unresolvedAliases,
    hasChanges,
  };
}

export function getEquivalentLessonIds(id: string): string[] {
  const canonical = canonicalizeLessonId(id);
  const aliases = [canonical];
  if (id !== canonical) {
    aliases.push(id);
  }
  for (const [alias, target] of Object.entries(LESSON_ID_ALIASES)) {
    if (target === canonical && !aliases.includes(alias)) {
      aliases.push(alias);
    }
  }
  return aliases;
}

export function isValidLessonId(id: unknown): id is string {
  return typeof id === 'string' && id.length > 0 && id.length <= 64 && /^[a-zA-Z0-9_-]+$/.test(id);
}

export function sanitizeSectionResult(raw: unknown): PracticalAssessmentSectionResult | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const r = raw as Record<string, unknown>;
  const totalQuestions = Math.max(0, Math.round(Number(r.totalQuestions) || 0));
  const assessedCount = Math.max(0, Math.min(totalQuestions, Math.round(Number(r.assessedCount) || 0)));
  const correctCount = Math.max(0, Math.min(assessedCount, Math.round(Number(r.correctCount) || 0)));
  const notAssessedCount = Math.max(0, totalQuestions - assessedCount);
  const rawStatus = typeof r.status === 'string' ? r.status : '';
  const validStatuses: SectionCompletionStatus[] = [
    'NOT_STARTED',
    'IN_PROGRESS',
    'COMPLETED',
    'PARTIALLY_ASSESSED',
    'NOT_ASSESSED',
    'RETRY_REQUIRED',
  ];
  const status: SectionCompletionStatus = validStatuses.includes(rawStatus as any)
    ? (rawStatus as SectionCompletionStatus)
    : (assessedCount === totalQuestions && totalQuestions > 0 ? 'COMPLETED' : 'PARTIALLY_ASSESSED');

  return {
    totalQuestions,
    assessedCount,
    correctCount,
    notAssessedCount,
    status,
  };
}

export function sanitizeAssessmentAttempt(attempt: unknown): AssessmentAttempt | null {
  if (!attempt || typeof attempt !== 'object') return null;
  const a = attempt as Record<string, unknown>;

  if (!isValidLessonId(a.lessonId)) return null;

  const totalQuestions = Math.max(0, Math.round(Number(a.totalQuestions) || 0));
  const correctCount = Math.max(0, Math.min(totalQuestions, Math.round(Number(a.correctCount) || 0)));
  const score = Math.max(0, Math.min(100, Math.round(Number(a.score) || 0)));
  const timestamp = Number(a.timestamp) > 0 ? Number(a.timestamp) : Date.now();
  const passed = Boolean(a.passed);
  const incorrectKnowledgeIds = Array.isArray(a.incorrectKnowledgeIds)
    ? a.incorrectKnowledgeIds.filter((id): id is string => typeof id === 'string' && id.length <= 64)
    : [];

  const assessmentRevision = typeof a.assessmentRevision === 'string' && a.assessmentRevision.length <= 64
    ? a.assessmentRevision
    : undefined;
  const scoringVersion = typeof a.scoringVersion === 'string' && a.scoringVersion.length <= 32
    ? a.scoringVersion
    : undefined;
  const attemptId = typeof a.attemptId === 'string' && a.attemptId.length <= 64
    ? a.attemptId
    : undefined;
  const measuredCapabilities = Array.isArray(a.measuredCapabilities)
    ? a.measuredCapabilities.filter((c): c is string => typeof c === 'string' && c.length <= 64)
    : undefined;
  const completedAt = Number(a.completedAt) > 0 ? Number(a.completedAt) : undefined;
  const listeningResult = sanitizeSectionResult(a.listeningResult);
  const inputResult = sanitizeSectionResult(a.inputResult);

  return {
    lessonId: a.lessonId,
    passed,
    score,
    totalQuestions,
    correctCount,
    timestamp,
    incorrectKnowledgeIds,
    ...(assessmentRevision ? { assessmentRevision } : {}),
    ...(scoringVersion ? { scoringVersion } : {}),
    ...(attemptId ? { attemptId } : {}),
    ...(measuredCapabilities ? { measuredCapabilities } : {}),
    ...(completedAt ? { completedAt } : {}),
    ...(listeningResult ? { listeningResult } : {}),
    ...(inputResult ? { inputResult } : {}),
  };
}

export function getInitialCurriculumProgress(): CurriculumProgress {
  return {
    schemaVersion: '1.0.0',
    visitedLessons: [],
    completedLessons: [],
    assessmentAttempts: {},
    attemptHistory: {},
    isDraftPreview: false,
  };
}

function sanitizeAttemptHistoryMap(rawHistory: unknown): Record<string, AssessmentAttempt[]> {
  const attemptHistory: Record<string, AssessmentAttempt[]> = {};
  if (!rawHistory || typeof rawHistory !== 'object' || Array.isArray(rawHistory)) {
    return attemptHistory;
  }
  const entries = Object.entries(rawHistory as Record<string, unknown>).slice(0, MAX_STORED_LESSONS);
  for (const [k, v] of entries) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype' || !isValidLessonId(k)) {
      continue;
    }
    if (Array.isArray(v)) {
      const sanitizedList = v
        .map((item) => sanitizeAssessmentAttempt(item))
        .filter((item): item is AssessmentAttempt => Boolean(item));
      if (sanitizedList.length > 0) {
        const [baseId, sectionSuffix] = k.split('__');
        const canonicalBase = canonicalizeLessonId(baseId);
        const destKey = sectionSuffix ? `${canonicalBase}__${sectionSuffix}` : canonicalBase;
        attemptHistory[destKey] = sanitizedList.slice(-20);
      }
    }
  }
  return attemptHistory;
}

export function loadCurriculumProgress(): CurriculumProgress {
  if (typeof window === 'undefined' || !window.localStorage) {
    return getInitialCurriculumProgress();
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialCurriculumProgress();

    const parsed = JSON.parse(raw);
    if (!parsed || parsed.schemaVersion !== '1.0.0') {
      return getInitialCurriculumProgress();
    }

    const visitedLessons = Array.isArray(parsed.visitedLessons)
      ? parsed.visitedLessons.filter(isValidLessonId).slice(0, MAX_STORED_LESSONS)
      : [];
    const completedLessons = Array.isArray(parsed.completedLessons)
      ? parsed.completedLessons.filter(isValidLessonId).slice(0, MAX_STORED_LESSONS)
      : [];

    const assessmentAttempts: Record<string, AssessmentAttempt> = {};
    if (parsed.assessmentAttempts && typeof parsed.assessmentAttempts === 'object') {
      const keys = Object.keys(parsed.assessmentAttempts).slice(0, MAX_STORED_LESSONS);
      for (const k of keys) {
        const sanitized = sanitizeAssessmentAttempt(parsed.assessmentAttempts[k]);
        if (sanitized) {
          assessmentAttempts[sanitized.lessonId] = sanitized;
        }
      }
    }

    const attemptHistory = sanitizeAttemptHistoryMap(parsed.attemptHistory);

    const rawProgress: CurriculumProgress = {
      schemaVersion: '1.0.0',
      visitedLessons,
      completedLessons,
      assessmentAttempts,
      attemptHistory,
      capstoneDiagnostic: parsed.capstoneDiagnostic && typeof parsed.capstoneDiagnostic === 'object' ? parsed.capstoneDiagnostic : undefined,
      isDraftPreview: Boolean(parsed.isDraftPreview),
    };

    const { progress: migrated, hasChanges } = migrateCurriculumProgress(rawProgress);
    if (hasChanges) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      } catch {
        // localStorage write error is non-fatal on read
      }
    }

    return migrated;
  } catch (err) {
    console.warn('[CurriculumProgress] Failed to parse stored progress, returning clean state:', err);
    return getInitialCurriculumProgress();
  }
}

let lastCurriculumPersistenceError: string | null = null;

export function getLastCurriculumPersistenceError(): string | null {
  return lastCurriculumPersistenceError;
}

export function wasLastCurriculumSaveSuccessful(): boolean {
  return lastCurriculumPersistenceError === null;
}

export function saveCurriculumProgress(progress: CurriculumProgress): boolean {
  lastCurriculumPersistenceError = null;
  if (typeof window === 'undefined' || !window.localStorage) {
    lastCurriculumPersistenceError = 'localStorage is unavailable';
    return false;
  }
  try {
    // 限制最大儲存容量，杜絕 DoS 與儲存溢位
    const sanitized: CurriculumProgress = {
      schemaVersion: '1.0.0',
      visitedLessons: progress.visitedLessons.filter(isValidLessonId).slice(0, MAX_STORED_LESSONS),
      completedLessons: progress.completedLessons.filter(isValidLessonId).slice(0, MAX_STORED_LESSONS),
      assessmentAttempts: progress.assessmentAttempts || {},
      attemptHistory: progress.attemptHistory || {},
      capstoneDiagnostic: progress.capstoneDiagnostic,
      isDraftPreview: true,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
    return true;
  } catch (err) {
    lastCurriculumPersistenceError = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
    console.error('[CurriculumProgress] Failed to save progress:', err);
    return false;
  }
}

export function markLessonVisited(lessonId: string): CurriculumProgress {
  if (!isValidLessonId(lessonId)) return loadCurriculumProgress();
  const canonicalId = canonicalizeLessonId(lessonId);
  const current = loadCurriculumProgress();
  if (!current.visitedLessons.includes(canonicalId)) {
    if (current.visitedLessons.length >= MAX_STORED_LESSONS) {
      current.visitedLessons.shift();
    }
    current.visitedLessons.push(canonicalId);
    saveCurriculumProgress(current);
  }
  return current;
}

export function markLessonCompleted(lessonId: string): CurriculumProgress {
  if (!isValidLessonId(lessonId)) return loadCurriculumProgress();
  const canonicalId = canonicalizeLessonId(lessonId);
  const current = loadCurriculumProgress();
  if (!current.completedLessons.includes(canonicalId)) {
    if (current.completedLessons.length >= MAX_STORED_LESSONS) {
      current.completedLessons.shift();
    }
    current.completedLessons.push(canonicalId);
  }
  if (!current.visitedLessons.includes(canonicalId)) {
    if (current.visitedLessons.length < MAX_STORED_LESSONS) {
      current.visitedLessons.push(canonicalId);
    }
  }
  saveCurriculumProgress(current);
  return current;
}

function areSectionResultsEqual(
  a?: PracticalAssessmentSectionResult,
  b?: PracticalAssessmentSectionResult
): boolean {
  if (!a && !b) return true;
  if (!a || !b) return false;
  return (
    a.totalQuestions === b.totalQuestions &&
    a.assessedCount === b.assessedCount &&
    a.correctCount === b.correctCount &&
    a.notAssessedCount === b.notAssessedCount &&
    a.status === b.status
  );
}

function haveEquivalentAttemptPayload(a: AssessmentAttempt, b: AssessmentAttempt): boolean {
  const aIncorrect = [...a.incorrectKnowledgeIds].sort().join(',');
  const bIncorrect = [...b.incorrectKnowledgeIds].sort().join(',');
  return (
    canonicalizeLessonId(a.lessonId) === canonicalizeLessonId(b.lessonId) &&
    a.passed === b.passed &&
    a.score === b.score &&
    a.totalQuestions === b.totalQuestions &&
    a.correctCount === b.correctCount &&
    aIncorrect === bIncorrect &&
    areSectionResultsEqual(a.listeningResult, b.listeningResult) &&
    areSectionResultsEqual(a.inputResult, b.inputResult)
  );
}

/**
 * Bounded per-key attempt history retention cap (FIFO).
 * NOTE (AUDIT-003): No unbounded attempt registry is kept; once an attemptId is evicted
 * past this 20-entry window (and is no longer current in assessmentAttempts), replaying that
 * evicted attemptId is treated cleanly as a fresh bounded write.
 */
const MAX_ATTEMPT_HISTORY_ENTRIES = 20;

function checkAttemptHistoryConflict(
  historyList: AssessmentAttempt[] | undefined,
  attempt: AssessmentAttempt,
  currentLatest?: AssessmentAttempt
): 'NEW' | 'DUPLICATE' | 'CONFLICT' {
  if (!attempt.attemptId) return 'NEW';
  const existing =
    (Array.isArray(historyList) ? historyList.find((item) => item.attemptId === attempt.attemptId) : undefined) ??
    (currentLatest?.attemptId === attempt.attemptId ? currentLatest : undefined);
  if (!existing) return 'NEW';
  return haveEquivalentAttemptPayload(existing, attempt) ? 'DUPLICATE' : 'CONFLICT';
}

function appendAttemptHistory(current: CurriculumProgress, canonicalId: string, attempt: AssessmentAttempt): void {
  if (!current.attemptHistory) {
    current.attemptHistory = {};
  }
  if (!current.attemptHistory[canonicalId]) {
    current.attemptHistory[canonicalId] = [];
  }
  if (attempt.attemptId && current.attemptHistory[canonicalId].some((item) => item.attemptId === attempt.attemptId)) {
    return;
  }
  current.attemptHistory[canonicalId].push(attempt);
  if (current.attemptHistory[canonicalId].length > MAX_ATTEMPT_HISTORY_ENTRIES) {
    current.attemptHistory[canonicalId].shift();
  }
}

export function recordAssessmentAttempt(attempt: AssessmentAttempt): CurriculumProgress {
  const sanitized = sanitizeAssessmentAttempt(attempt);
  if (!sanitized) return loadCurriculumProgress();

  const canonicalId = canonicalizeLessonId(sanitized.lessonId);
  sanitized.lessonId = canonicalId;
  if (!sanitized.attemptId) {
    sanitized.attemptId = generateUniqueAttemptId('formative');
  }

  const current = loadCurriculumProgress();
  const conflictState = checkAttemptHistoryConflict(
    current.attemptHistory?.[canonicalId],
    sanitized,
    current.assessmentAttempts[canonicalId]
  );
  if (conflictState === 'CONFLICT') {
    lastCurriculumPersistenceError = `OBS-001: attemptId conflict for ${sanitized.attemptId}`;
    console.warn(`[CurriculumProgress] Rejected conflicting attempt write for ${sanitized.attemptId}`);
    return current;
  }
  if (conflictState === 'DUPLICATE') {
    lastCurriculumPersistenceError = null;
    return current;
  }

  current.assessmentAttempts[canonicalId] = sanitized;
  appendAttemptHistory(current, canonicalId, sanitized);

  if (sanitized.passed && !current.completedLessons.includes(canonicalId)) {
    if (current.completedLessons.length >= MAX_STORED_LESSONS) {
      current.completedLessons.shift();
    }
    current.completedLessons.push(canonicalId);
  }
  if (!current.visitedLessons.includes(canonicalId)) {
    if (current.visitedLessons.length < MAX_STORED_LESSONS) {
      current.visitedLessons.push(canonicalId);
    }
  }
  saveCurriculumProgress(current);
  return current;
}

export function isLessonCompleted(lessonId: string): boolean {
  if (!isValidLessonId(lessonId)) return false;
  const current = loadCurriculumProgress();
  const candidateIds = getEquivalentLessonIds(lessonId);
  return candidateIds.some((id) => current.completedLessons.includes(id));
}

export function getLessonAttempt(lessonId: string): AssessmentAttempt | undefined {
  if (!isValidLessonId(lessonId)) return undefined;
  const current = loadCurriculumProgress();
  const candidateIds = getEquivalentLessonIds(lessonId);
  for (const id of candidateIds) {
    if (current.assessmentAttempts[id]) {
      return current.assessmentAttempts[id];
    }
  }
  return undefined;
}

export function getLessonAttemptHistory(
  lessonId: string,
  section?: 'knowledge' | 'listening' | 'input'
): AssessmentAttempt[] {
  if (!isValidLessonId(lessonId)) return [];
  const current = loadCurriculumProgress();
  const canonical = canonicalizeLessonId(lessonId);
  if (section) {
    const sectionKey = `${canonical}__${section}`;
    if (current.attemptHistory && Array.isArray(current.attemptHistory[sectionKey])) {
      return [...current.attemptHistory[sectionKey]];
    }
    return [];
  }
  const candidateIds = getEquivalentLessonIds(lessonId);
  for (const id of candidateIds) {
    if (current.attemptHistory && Array.isArray(current.attemptHistory[id]) && current.attemptHistory[id].length > 0) {
      return [...current.attemptHistory[id]];
    }
  }
  const single = getLessonAttempt(lessonId);
  return single ? [single] : [];
}

export function getPracticalSectionAttemptHistory(
  section: 'knowledge' | 'listening' | 'input'
): AssessmentAttempt[] {
  return getLessonAttemptHistory('lesson-f24-foundation-capstone-assessment', section);
}

export type LessonAssessmentStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'MARKED_COMPLETE_NOT_ASSESSED'
  | 'ASSESSED_PASSED'
  | 'ASSESSED_NOT_PASSED';

export interface LessonStatusSummary {
  status: LessonAssessmentStatus;
  attempt?: AssessmentAttempt;
  hasAssessedAttempt: boolean;
  visited: boolean;
  completed: boolean;
}

export interface CurriculumAnalyticsSummary {
  totalLessons: number;
  completedCount: number;
  completionRate: number;
  assessedCount: number;
  passedAssessedCount: number;
  assessmentPassRate: number | null;
  averageAssessedScore: number | null;
  unassessedCompletedCount: number;
}

function getStoredAttemptFromProgress(
  lessonId: string,
  progress: CurriculumProgress
): AssessmentAttempt | undefined {
  if (!isValidLessonId(lessonId)) return undefined;
  const candidateIds = getEquivalentLessonIds(lessonId);
  for (const id of candidateIds) {
    if (progress.assessmentAttempts[id]) {
      return progress.assessmentAttempts[id];
    }
  }
  return undefined;
}

function hasRealKnowledgeAssessment(
  lessonId: string,
  progress: CurriculumProgress,
  attempt: AssessmentAttempt | undefined
): boolean {
  if (!attempt) return false;
  const canonicalId = canonicalizeLessonId(lessonId);
  if (canonicalId !== 'lesson-f24-foundation-capstone-assessment') {
    return true;
  }
  // If only Part B/C practical sections were recorded via recordPracticalSectionAttempt,
  // Part A diagnostic & __knowledge history will still be absent (score 0, passed false).
  const hasKnowledgeHistory =
    (progress.attemptHistory?.['lesson-f24-foundation-capstone-assessment__knowledge']?.length ?? 0) > 0;
  if (progress.capstoneDiagnostic || hasKnowledgeHistory) {
    return true;
  }
  if ((attempt.listeningResult || attempt.inputResult) && !attempt.passed && attempt.score === 0) {
    return false;
  }
  return true;
}

export function getLessonStatusSummary(
  lessonId: string,
  progress?: CurriculumProgress
): LessonStatusSummary {
  const current = progress ?? loadCurriculumProgress();
  if (!isValidLessonId(lessonId)) {
    return {
      status: 'NOT_STARTED',
      attempt: undefined,
      hasAssessedAttempt: false,
      visited: false,
      completed: false,
    };
  }
  const candidateIds = getEquivalentLessonIds(lessonId);
  const visited = candidateIds.some((id) => current.visitedLessons.includes(id));
  const completed = candidateIds.some((id) => current.completedLessons.includes(id));
  const attempt = getStoredAttemptFromProgress(lessonId, current);
  const hasAssessedAttempt = hasRealKnowledgeAssessment(lessonId, current, attempt);

  let status: LessonAssessmentStatus;
  if (hasAssessedAttempt && attempt) {
    status = attempt.passed ? 'ASSESSED_PASSED' : 'ASSESSED_NOT_PASSED';
  } else if (completed) {
    status = 'MARKED_COMPLETE_NOT_ASSESSED';
  } else if (visited || attempt?.listeningResult || attempt?.inputResult) {
    status = 'IN_PROGRESS';
  } else {
    status = 'NOT_STARTED';
  }

  return {
    status,
    attempt,
    hasAssessedAttempt,
    visited,
    completed,
  };
}

export function computeCurriculumAnalytics(
  lessons: readonly { id: string }[],
  progress?: CurriculumProgress
): CurriculumAnalyticsSummary {
  const current = progress ?? loadCurriculumProgress();
  const totalLessons = lessons.length;
  let completedCount = 0;
  let assessedCount = 0;
  let passedAssessedCount = 0;
  let scoreSum = 0;
  let unassessedCompletedCount = 0;

  for (const lesson of lessons) {
    const summary = getLessonStatusSummary(lesson.id, current);
    if (summary.completed) {
      completedCount++;
      if (!summary.hasAssessedAttempt) {
        unassessedCompletedCount++;
      }
    }
    if (summary.hasAssessedAttempt && summary.attempt) {
      assessedCount++;
      scoreSum += summary.attempt.score;
      if (summary.attempt.passed) {
        passedAssessedCount++;
      }
    }
  }

  return {
    totalLessons,
    completedCount,
    completionRate: totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0,
    assessedCount,
    passedAssessedCount,
    assessmentPassRate: assessedCount > 0 ? Math.round((passedAssessedCount / assessedCount) * 100) : null,
    averageAssessedScore: assessedCount > 0 ? Math.round(scoreSum / assessedCount) : null,
    unassessedCompletedCount,
  };
}

export interface RecordCapstoneOptions {
  assessmentRevision?: string;
  scoringVersion?: string;
  attemptId?: string;
  measuredCapabilities?: string[];
  listeningResult?: PracticalAssessmentSectionResult;
  inputResult?: PracticalAssessmentSectionResult;
}

let attemptCounter = 0;
export function generateUniqueAttemptId(prefix = 'capstone'): string {
  attemptCounter = (attemptCounter + 1) % 100000;
  return `att-${Date.now()}-${attemptCounter}-${prefix}`;
}

function haveEquivalentKnowledgePayload(a: AssessmentAttempt, b: AssessmentAttempt): boolean {
  const aIncorrect = [...a.incorrectKnowledgeIds].sort().join(',');
  const bIncorrect = [...b.incorrectKnowledgeIds].sort().join(',');
  return (
    canonicalizeLessonId(a.lessonId) === canonicalizeLessonId(b.lessonId) &&
    a.passed === b.passed &&
    a.score === b.score &&
    a.totalQuestions === b.totalQuestions &&
    a.correctCount === b.correctCount &&
    aIncorrect === bIncorrect
  );
}

export function recordCapstoneDiagnostic(
  result: CapstoneDiagnosticResult,
  options?: RecordCapstoneOptions
): CurriculumProgress {
  const current = loadCurriculumProgress();
  const canonicalId = 'lesson-f24-foundation-capstone-assessment';
  const existing = current.assessmentAttempts[canonicalId];
  const attemptId = options?.attemptId ?? generateUniqueAttemptId('capstone');

  // Construct section-only payload PRIOR to merging other persisted sections (AUDIT-003)
  const rawKnowledgeAttempt: AssessmentAttempt = {
    lessonId: canonicalId,
    passed: result.passed,
    score: result.overallScore,
    totalQuestions: result.totalQuestions,
    correctCount: result.correctCount,
    timestamp: result.timestamp,
    incorrectKnowledgeIds: result.weakestDomains,
    assessmentRevision: options?.assessmentRevision ?? getCurrentAssessmentRevision(canonicalId),
    scoringVersion: options?.scoringVersion ?? CURRENT_SCORING_VERSION,
    attemptId,
    measuredCapabilities: options?.measuredCapabilities ?? ['KNOWLEDGE_RECOGNITION'],
    completedAt: result.timestamp,
    ...(options?.listeningResult ? { listeningResult: options.listeningResult } : {}),
    ...(options?.inputResult ? { inputResult: options.inputResult } : {}),
  };

  const knowledgeHistory = current.attemptHistory?.[`${canonicalId}__knowledge`];
  const existingKnowledge =
    (Array.isArray(knowledgeHistory) ? knowledgeHistory.find((item) => item.attemptId === attemptId) : undefined) ??
    (existing?.attemptId === attemptId && hasRealKnowledgeAssessment(canonicalId, current, existing) ? existing : undefined);

  if (existingKnowledge) {
    const isEquivalent =
      haveEquivalentKnowledgePayload(existingKnowledge, rawKnowledgeAttempt) &&
      (!options?.listeningResult || areSectionResultsEqual(existingKnowledge.listeningResult, options.listeningResult)) &&
      (!options?.inputResult || areSectionResultsEqual(existingKnowledge.inputResult, options.inputResult));
    if (!isEquivalent) {
      lastCurriculumPersistenceError = `OBS-001: attemptId conflict for ${attemptId}`;
      console.warn(`[CurriculumProgress] Rejected conflicting capstone attempt write for ${attemptId}`);
      return current;
    }
    lastCurriculumPersistenceError = null;
    return current;
  }

  // Also reject accidental attemptId collision with an incompatible entry in summary history
  const summaryCollision = current.attemptHistory?.[canonicalId]?.find((item) => item.attemptId === attemptId);
  if (summaryCollision && !haveEquivalentKnowledgePayload(summaryCollision, rawKnowledgeAttempt)) {
    lastCurriculumPersistenceError = `OBS-001: attemptId conflict for ${attemptId}`;
    console.warn(`[CurriculumProgress] Rejected conflicting capstone attempt write for ${attemptId}`);
    return current;
  }

  // Merge existing practical section summaries only into the combined F24 summary record
  const listeningResult = options?.listeningResult ?? existing?.listeningResult;
  const inputResult = options?.inputResult ?? existing?.inputResult;
  const measuredCaps: string[] = options?.measuredCapabilities ?? [
    'KNOWLEDGE_RECOGNITION',
    ...(listeningResult ? ['PRACTICAL_LISTENING'] : []),
    ...(inputResult ? ['PRACTICAL_INPUT'] : []),
  ];

  const mergedAttempt: AssessmentAttempt = {
    ...rawKnowledgeAttempt,
    measuredCapabilities: measuredCaps,
    ...(listeningResult ? { listeningResult } : {}),
    ...(inputResult ? { inputResult } : {}),
  };

  current.capstoneDiagnostic = result;
  current.assessmentAttempts[canonicalId] = mergedAttempt;
  appendAttemptHistory(current, `${canonicalId}__knowledge`, rawKnowledgeAttempt);
  appendAttemptHistory(current, canonicalId, mergedAttempt);

  if (result.passed && !current.completedLessons.includes(canonicalId)) {
    if (current.completedLessons.length >= MAX_STORED_LESSONS) {
      current.completedLessons.shift();
    }
    current.completedLessons.push(canonicalId);
  }
  if (!current.visitedLessons.includes(canonicalId)) {
    if (current.visitedLessons.length < MAX_STORED_LESSONS) {
      current.visitedLessons.push(canonicalId);
    }
  }

  saveCurriculumProgress(current);
  return current;
}

/**
 * 獨立記錄實作聽辨或輸入法評量成果（支援單元分開作答）
 */
export function recordPracticalSectionAttempt(
  section: 'listening' | 'input',
  result: PracticalAssessmentSectionResult,
  options?: { attemptId?: string }
): CurriculumProgress {
  const current = loadCurriculumProgress();
  const canonicalId = 'lesson-f24-foundation-capstone-assessment';
  const existing = current.assessmentAttempts[canonicalId];
  const attemptId = options?.attemptId ?? generateUniqueAttemptId(section);
  const sectionHistoryKey = `${canonicalId}__${section}`;
  const sectionHistory = current.attemptHistory?.[sectionHistoryKey];

  // Check section-only idempotency / conflict BEFORE merging with other sections (AUDIT-003)
  const existingSectionEntry =
    (Array.isArray(sectionHistory) ? sectionHistory.find((item) => item.attemptId === attemptId) : undefined) ??
    (existing?.attemptId === attemptId
      ? existing
      : undefined);

  if (existingSectionEntry) {
    const prevSectionResult = section === 'listening' ? existingSectionEntry.listeningResult : existingSectionEntry.inputResult;
    if (prevSectionResult) {
      if (!areSectionResultsEqual(prevSectionResult, result)) {
        lastCurriculumPersistenceError = `OBS-001: attemptId conflict for ${attemptId}`;
        console.warn(`[CurriculumProgress] Rejected conflicting section attempt write for ${attemptId}`);
        return current;
      }
      lastCurriculumPersistenceError = null;
      return current;
    }
  }

  const now = Date.now();
  const sectionOnlyEntry: AssessmentAttempt = {
    lessonId: canonicalId,
    passed: existing?.passed ?? false,
    score: existing?.score ?? 0,
    totalQuestions: existing?.totalQuestions ?? 30,
    correctCount: existing?.correctCount ?? 0,
    timestamp: now,
    incorrectKnowledgeIds: existing?.incorrectKnowledgeIds ?? [],
    assessmentRevision: getCurrentAssessmentRevision(canonicalId),
    scoringVersion: CURRENT_SCORING_VERSION,
    attemptId,
    measuredCapabilities: [section === 'listening' ? 'PRACTICAL_LISTENING' : 'PRACTICAL_INPUT'],
    completedAt: now,
    ...(section === 'listening' ? { listeningResult: result } : { inputResult: result }),
  };

  const listeningResult = section === 'listening' ? result : existing?.listeningResult;
  const inputResult = section === 'input' ? result : existing?.inputResult;
  const caps = new Set(existing?.measuredCapabilities ?? ['KNOWLEDGE_RECOGNITION']);
  if (section === 'listening') caps.add('PRACTICAL_LISTENING');
  if (section === 'input') caps.add('PRACTICAL_INPUT');

  const mergedSummaryAttempt: AssessmentAttempt = {
    lessonId: canonicalId,
    passed: existing?.passed ?? false,
    score: existing?.score ?? 0,
    totalQuestions: existing?.totalQuestions ?? 30,
    correctCount: existing?.correctCount ?? 0,
    timestamp: now,
    incorrectKnowledgeIds: existing?.incorrectKnowledgeIds ?? [],
    assessmentRevision:
      existing && hasRealKnowledgeAssessment(canonicalId, current, existing)
        ? existing.assessmentRevision
        : getCurrentAssessmentRevision(canonicalId),
    scoringVersion: existing?.scoringVersion ?? CURRENT_SCORING_VERSION,
    attemptId,
    measuredCapabilities: Array.from(caps),
    completedAt: now,
    ...(listeningResult ? { listeningResult } : {}),
    ...(inputResult ? { inputResult } : {}),
  };

  appendAttemptHistory(current, sectionHistoryKey, sectionOnlyEntry);
  current.assessmentAttempts[canonicalId] = mergedSummaryAttempt;
  appendAttemptHistory(current, canonicalId, mergedSummaryAttempt);

  saveCurriculumProgress(current);
  return current;
}

export function getCapstoneDiagnostic(): CapstoneDiagnosticResult | undefined {
  const current = loadCurriculumProgress();
  return current.capstoneDiagnostic;
}

/**
 * 匯出課程學習進度
 * @param includeDrafts 是否包含本機試點或草稿課程（公開備份時必須設為 false）
 */
export function exportCurriculumProgress(includeDrafts = true): string {
  const current = loadCurriculumProgress();
  if (includeDrafts) {
    return JSON.stringify(current, null, 2);
  }

  // 公開備份安全過濾：剔除包含 pilot 或 draft 之試點紀錄
  const isDraftId = (id: string) => id.includes('pilot') || id.includes('draft');

  const publicProgress: CurriculumProgress = {
    schemaVersion: '1.0.0',
    visitedLessons: current.visitedLessons.filter((id) => !isDraftId(id)),
    completedLessons: current.completedLessons.filter((id) => !isDraftId(id)),
    assessmentAttempts: Object.fromEntries(
      Object.entries(current.assessmentAttempts).filter(([k]) => !isDraftId(k))
    ),
    attemptHistory: Object.fromEntries(
      Object.entries(current.attemptHistory || {}).filter(([k]) => !isDraftId(k))
    ),
    capstoneDiagnostic: current.capstoneDiagnostic,
    isDraftPreview: false,
  };

  return JSON.stringify(publicProgress, null, 2);
}

/**
 * 匯入課程學習進度
 * 嚴格檢驗 schemaVersion、型別邊界與合法字串 ID
 */
export function importCurriculumProgress(json: string): boolean {
  lastCurriculumPersistenceError = null;
  try {
    const parsed = JSON.parse(json);
    if (!parsed || parsed.schemaVersion !== '1.0.0') {
      return false;
    }
    if (!Array.isArray(parsed.visitedLessons) || !Array.isArray(parsed.completedLessons)) {
      return false;
    }

    const visitedLessons = parsed.visitedLessons.filter(isValidLessonId).slice(0, MAX_STORED_LESSONS);
    const completedLessons = parsed.completedLessons.filter(isValidLessonId).slice(0, MAX_STORED_LESSONS);

    const assessmentAttempts: Record<string, AssessmentAttempt> = {};
    if (parsed.assessmentAttempts && typeof parsed.assessmentAttempts === 'object') {
      const keys = Object.keys(parsed.assessmentAttempts).slice(0, MAX_STORED_LESSONS);
      for (const k of keys) {
        const sanitized = sanitizeAssessmentAttempt(parsed.assessmentAttempts[k]);
        if (sanitized) {
          assessmentAttempts[sanitized.lessonId] = sanitized;
        }
      }
    }

    const attemptHistory = sanitizeAttemptHistoryMap(parsed.attemptHistory);

    const { progress: migrated } = migrateCurriculumProgress({
      schemaVersion: '1.0.0',
      visitedLessons,
      completedLessons,
      assessmentAttempts,
      attemptHistory,
      capstoneDiagnostic:
        parsed.capstoneDiagnostic && typeof parsed.capstoneDiagnostic === 'object'
          ? parsed.capstoneDiagnostic
          : undefined,
      isDraftPreview: Boolean(parsed.isDraftPreview),
    });

    return saveCurriculumProgress(migrated);
  } catch {
    return false;
  }
}
