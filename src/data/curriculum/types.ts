import { KNOWLEDGE_POINT_MAP } from '@knowledge-data';
import { ALL_LEARNABLE_KANA } from '../kanaData';
import { PracticeContext } from '../../types';

export type ContentOrigin = 'ORIGINAL' | 'REFERENCE_BASED' | 'THIRD_PARTY' | 'UNKNOWN';
export type LicenseStatus = 'VERIFIED' | 'RESTRICTED' | 'UNKNOWN' | 'PENDING_REVIEW';
export type ReviewStatus = 'DRAFT' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';
export type PublishStatus = 'LOCAL_ONLY' | 'PENDING_REVIEW' | 'PUBLIC_APPROVED';

export interface LocalizedString {
  'zh-TW': string;
  'zh-CN'?: string;
  en: string;
  ja?: string;
}

export interface LessonTeachingSection {
  id: string;
  title: LocalizedString;
  content: LocalizedString;
  diagramConcept?: string;
  pedagogicalRole: 'CONCEPT' | 'ARTICULATION' | 'ORTHOGRAPHY' | 'MNEMONIC';
  tier?: 'CORE' | 'EXTENDED'; // 三層次教學模型：CORE 為初學者核心必修，EXTENDED 為選讀進階補充
}

export interface LessonExample {
  id: string;
  japanese: string;
  reading: string;
  romaji: string;
  meaning: LocalizedString;
  usageNote?: LocalizedString;
  sentence?: string;
  sentenceReading?: string;
  sentenceRomaji?: string;
  sentenceMeaning?: LocalizedString;
  exampleType?: 'VOCABULARY' | 'SENTENCE' | 'DIALOGUE';
  isOriginal: boolean;
}

export type CommonMistakeText = string | LocalizedString;

export interface CommonMistake {
  id: string;
  incorrect: CommonMistakeText;
  correct: CommonMistakeText;
  explanation: LocalizedString;
  remedyTip: LocalizedString;
}

export function resolveCommonMistakeText(
  value: CommonMistakeText | undefined,
  language: string
): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (language === 'zh-TW') return value['zh-TW'] || value.en || '';
  if (language === 'zh-CN') return value['zh-CN'] || value['zh-TW'] || value.en || '';
  if (language === 'ja') return value.ja || value.en || value['zh-TW'] || '';
  return value.en || value['zh-TW'] || '';
}

export interface AssessmentOption {
  id: string;
  text: string;
  localizedText?: LocalizedString;
  isCorrect: boolean;
  explanation: LocalizedString;
}

export function resolveOptionText(
  option: { text: string; localizedText?: LocalizedString },
  language: string
): string {
  const lt = option.localizedText;
  if (!lt) return option.text;
  if (language === 'zh-TW') return lt['zh-TW'] || option.text;
  if (language === 'zh-CN') return lt['zh-CN'] || lt['zh-TW'] || option.text;
  if (language === 'ja') return lt.ja || lt.en || option.text;
  return lt.en || lt['zh-TW'] || option.text;
}

export interface AssessmentItem {
  id: string;
  question: LocalizedString;
  type: 'SINGLE_CHOICE' | 'AUDIO_DISCRIMINATION' | 'PAIR_MATCHING';
  options: AssessmentOption[];
  relatedKnowledgePointId?: string;
  assessmentConstructKind?: 'KP_BOUND' | 'INTEGRATIVE_CONTEXTUAL';
}

export function validateAssessmentConstruct(
  item: AssessmentItem,
  validKnowledgePointIds: Set<string> = new Set(KNOWLEDGE_POINT_MAP.keys()),
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  const kind = item.assessmentConstructKind;
  const kpId = item.relatedKnowledgePointId;

  if (kind !== undefined && kind !== 'KP_BOUND' && kind !== 'INTEGRATIVE_CONTEXTUAL') {
    errors.push(`評量題目 ${item.id} 包含未知的構念類型 (assessmentConstructKind): ${String(kind)}`);
    return { valid: false, errors };
  }

  if (kind === 'INTEGRATIVE_CONTEXTUAL') {
    if (kpId !== undefined) {
      errors.push(`整合情境題 ${item.id} (INTEGRATIVE_CONTEXTUAL) 不得同時指定 relatedKnowledgePointId (${kpId})`);
    }
    return { valid: errors.length === 0, errors };
  }

  // kind === 'KP_BOUND' 或省略 (向下相容舊版 KP_BOUND)
  if (!kpId || kpId.trim().length === 0) {
    errors.push(`知識點綁定題目 ${item.id} (${kind ?? 'legacy KP_BOUND'}) 缺少 relatedKnowledgePointId`);
  } else if (!validKnowledgePointIds.has(kpId)) {
    errors.push(`評量題目 ${item.id} 引用了不存在的知識點: ${kpId}`);
  }

  return { valid: errors.length === 0, errors };
}

export interface CurriculumLesson {
  id: string; // 權威不可變唯一識別碼 (Stable Immutable ID)
  displayCode: string; // 面向學習者之顯示編號 (Display Code, e.g. 'F01', 'F02')
  curriculumOrder: number; // 課程序列 (1, 2, 3...)
  legacyIds?: string[]; // 向下相容歷史與過渡識別碼
  courseId: string;
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  level: 'N5' | 'FOUNDATION';
  estimatedMinutes: number;
  canDoObjectives: LocalizedString[];
  knowledgePointIds: string[];
  kanaIds: string[];
  teachingSections: LessonTeachingSection[];
  originalExamples: LessonExample[];
  commonMistakes: CommonMistake[];
  practiceActivities: string[];
  assessmentItems: AssessmentItem[];
  origin: ContentOrigin;
  license: LicenseStatus;
  reviewStatus: ReviewStatus;
  publishStatus: PublishStatus;
  provenanceIds: string[];
}

const VALID_KANA_SET = new Set(ALL_LEARNABLE_KANA.map((k) => k.id));

export function validateCurriculumLesson(lesson: CurriculumLesson): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!lesson.id || !lesson.id.startsWith('lesson-')) {
    errors.push(`課程 ID 格式不符 (必須以 lesson- 開頭): ${lesson.id}`);
  }
  if (!lesson.displayCode || !/^F[0-9]{2}$/.test(lesson.displayCode)) {
    errors.push(`課程顯示編號格式不符 (必須為 F01-F99): ${lesson.displayCode}`);
  }
  if (!lesson.curriculumOrder || lesson.curriculumOrder <= 0) {
    errors.push(`課程序列必須為大於 0 的整數: ${lesson.curriculumOrder}`);
  }
  if (!lesson.title['zh-TW'] || !lesson.title.en) {
    errors.push(`課程標題必須提供繁體中文 (zh-TW) 與英文 (en)`);
  }
  if (!lesson.canDoObjectives || lesson.canDoObjectives.length === 0) {
    errors.push(`課程必須至少包含一個行動導向的 Can-Do 目標`);
  }
  if (!lesson.teachingSections || lesson.teachingSections.length < 2) {
    errors.push(`課程必須至少包含 2 個教學段落 (teachingSections)`);
  }

  // 驗證範例原創性
  for (const ex of lesson.originalExamples) {
    if (!ex.isOriginal) {
      errors.push(`範例 ${ex.id} 必須宣告為自主原創例句 (isOriginal: true)`);
    }
    if (!ex.meaning['zh-TW'] || !ex.meaning.en) {
      errors.push(`範例 ${ex.id} 缺少必要的多語系釋義`);
    }
  }

  // 驗證測驗誘答解析與構念契約
  const validKpIds = new Set(KNOWLEDGE_POINT_MAP.keys());
  for (const item of lesson.assessmentItems) {
    const constructCheck = validateAssessmentConstruct(item, validKpIds);
    if (!constructCheck.valid) {
      errors.push(...constructCheck.errors);
    }
    const correctOptions = item.options.filter((o) => o.isCorrect);
    if (correctOptions.length !== 1) {
      errors.push(`評量題目 ${item.id} 必須有且僅有 1 個正確選項，目前有 ${correctOptions.length} 個`);
    }
    // 驗證選項文字唯一性與解析完整度
    const seenTexts = new Set<string>();
    for (const opt of item.options) {
      const optText = opt.text.trim();
      if (seenTexts.has(optText)) {
        errors.push(`評量題目 ${item.id} 存在重複選項文字: "${optText}"`);
      }
      seenTexts.add(optText);

      if (!opt.explanation['zh-TW'] || opt.explanation['zh-TW'].trim().length === 0) {
        errors.push(`評量選項 ${opt.id} 缺少繁體中文錯因或對因解析`);
      }
      if (!opt.explanation.en || opt.explanation.en.trim().length === 0) {
        errors.push(`評量選項 ${opt.id} 缺少英文解析`);
      }
    }
  }

  // 驗證知識點存在性 (DAG Integrity)
  for (const kpId of lesson.knowledgePointIds) {
    if (!KNOWLEDGE_POINT_MAP.has(kpId)) {
      errors.push(`課程引用了未知的知識點識別碼: ${kpId}`);
    }
  }

  // 驗證假名資產存在性
  for (const kanaId of lesson.kanaIds) {
    if (!VALID_KANA_SET.has(kanaId)) {
      errors.push(`課程引用了未知的假名資產識別碼: ${kanaId}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function validatePracticeContext(ctx: PracticeContext): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!ctx.sourceLessonId || !ctx.sourceLessonId.trim()) {
    errors.push('缺少來源課程識別碼 (sourceLessonId)');
  }
  if (!ctx.activityType) {
    errors.push('缺少練習活動類型 (activityType)');
  }
  if (ctx.kanaIds && !Array.isArray(ctx.kanaIds)) {
    errors.push('假名清單必須為陣列');
  }
  return {
    valid: errors.length === 0,
    errors,
  };
}
