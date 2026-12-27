/**
 * 自主日語知識體系類型契約 (Autonomous Japanese Knowledge Taxonomy Types)
 *
 * 遵循 PStack / Tests as Data / Copyright by Design 原則：
 * 建立獨立於任何第三方教材的客觀語言學知識模型。
 */

import type { LocalizedText } from '../../i18n/types';
import type { UnitId } from '../unitContract';

export type KnowledgeCategory =
  | 'writing-system'         // 1. 日語文字系統
  | 'vowels'                 // 2. 五個基本母音
  | 'consonants'             // 3. 子音與發音位置
  | 'hiragana-seion'         // 4. 平假名清音
  | 'katakana-seion'         // 5. 片假名清音
  | 'dakuon'                 // 6. 濁音
  | 'handakuon'              // 7. 半濁音
  | 'youon'                  // 8. 拗音
  | 'chouon'                 // 9. 長音規則
  | 'sokuon'                 // 10. 促音規則
  | 'hatsuon'                // 11. 撥音規則與同位異音
  | 'mora'                   // 12. Mora 拍數
  | 'pitch-accent'           // 13. 高低重音基礎
  | 'confusable-orthography' // 14. 易混假名視覺與書寫辨析
  | 'input-system'           // 15. 羅馬字與日語輸入法
  | 'perception-shadowing';  // 16. 聽辨與影子跟讀

export type KnowledgeLevel = 'FOUNDATION' | 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export type ReviewStatus = 'DRAFT' | 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export type KnowledgeReviewStage =
  | 'STRUCTURE_VALIDATED'
  | 'SOURCE_CANDIDATE'
  | 'SOURCE_VERIFIED'
  | 'LANGUAGE_REVIEW_PENDING'
  | 'HUMAN_APPROVED';

export type PublishStatus = 'PUBLIC_APPROVED' | 'LOCAL_ONLY' | 'PENDING_REVIEW' | 'BLOCKED';

export interface KnowledgeLocalizedText {
  'zh-TW': string;
  en: string;
  'zh-CN'?: string;
  ko?: string;
  es?: string;
  'pt-BR'?: string;
  ja?: string;
}

export interface KnowledgeSourceGovernanceMetadata {
  sourceDisposition: 'SOURCE_VERIFIED' | 'SOURCE_PARTIALLY_VERIFIED' | 'SOURCE_NOT_VERIFIED';
  originalCitationStatus: 'SOURCE_NOT_VERIFIED' | 'SOURCE_VERIFIED';
  alternativeSourceStatus: 'VERIFIED_ALTERNATIVES_PRESENT' | 'PARTIAL_ALTERNATIVES_PRESENT' | 'NONE';
  extractionRecordRef: string;
  historicalExtractionRecertified: false;
  rightsStatus: 'UNAPPROVED';
  humanReviewStatus: 'PENDING_REVIEW';
  publicationEligibility: 'HOLD_PENDING_APPROVAL';
  remainingLimitations: string[];
}

export interface KnowledgePoint {
  /** 穩定唯一識別碼，格式為 kp-[category]-[slug] */
  id: string;
  /** Schema 版本號，例如 1.0.0 */
  schemaVersion: string;
  /** 內容修訂版次識別碼（可選，供替換內容與 UAT 失效追蹤使用） */
  contentRevision?: string;
  /** 多軸來源治理元資料（可選，區分來源查核、歷史引用、版權、人工審查與公開資格） */
  sourceGovernance?: KnowledgeSourceGovernanceMetadata;
  /** 知識類別 */
  category: KnowledgeCategory;
  /** 語言能力分級 */
  level: KnowledgeLevel;
  /** 多語系標題 (最少涵蓋 zh-TW 與 en) */
  title: KnowledgeLocalizedText;
  /** 客觀通用語言學事實描述，嚴禁抄襲第三方私有句式 */
  canonicalFact: KnowledgeLocalizedText;
  /** 先修知識點 ID 清單，必須為嚴格有向無環圖 (DAG) */
  prerequisites: string[];
  /** 關聯知識點 ID 清單（可雙向參照） */
  relatedKnowledgeIds: string[];
  /** 關聯之既有課程單元 ID (u0–u13) */
  unitIds: UnitId[];
  /** 關聯之既有假名 ID */
  kanaIds: string[];
  /** 關聯之客觀驗收題或測驗 ID */
  assessmentIds: string[];
  /** 學習者常見偏誤或誤區解析 */
  commonMisconceptions: KnowledgeLocalizedText[];
  /** 學習成果目標 (Can-do Objectives) */
  learningObjectives: KnowledgeLocalizedText[];
  /** 公開語言學與權威標準來源 (如 JF Standard, 国立国語研究所) */
  provenanceIds: string[];
  /** 內容審查狀態 */
  reviewStatus: ReviewStatus;
  /** 詳細人工教育審查階段 (嚴禁 AI 自我核准為 HUMAN_APPROVED) */
  reviewStage?: KnowledgeReviewStage;
  /** 發布安全狀態 */
  publishStatus: PublishStatus;
}
