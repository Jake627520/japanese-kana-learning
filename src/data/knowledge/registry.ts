/**
 * 知識庫統一註冊表與索引服務 (Unified Knowledge Registry & Reverse Indexes)
 */

import type { KnowledgePoint, KnowledgeCategory } from './types';
import type { UnitId } from '../unitContract';
import { WRITING_SYSTEM_POINTS } from './foundation/writingSystems';
import { VOWEL_POINTS } from './foundation/vowels';
import { CONSONANT_POINTS } from './foundation/consonants';
import { HIRAGANA_POINTS } from './foundation/hiragana';
import { KATAKANA_POINTS } from './foundation/katakana';
import { VOICED_SOUND_POINTS } from './foundation/voicedSounds';
import { SPECIAL_SOUND_POINTS } from './foundation/specialSounds';
import { PHONOLOGY_POINTS } from './foundation/phonology';
import { ORTHOGRAPHY_POINTS } from './foundation/orthography';

export const ALL_KNOWLEDGE_POINTS: KnowledgePoint[] = [
  ...WRITING_SYSTEM_POINTS,
  ...VOWEL_POINTS,
  ...CONSONANT_POINTS,
  ...HIRAGANA_POINTS,
  ...KATAKANA_POINTS,
  ...VOICED_SOUND_POINTS,
  ...SPECIAL_SOUND_POINTS,
  ...PHONOLOGY_POINTS,
  ...ORTHOGRAPHY_POINTS,
];

export const KNOWLEDGE_POINT_MAP = new Map<string, KnowledgePoint>(
  ALL_KNOWLEDGE_POINTS.map((kp) => [kp.id, kp])
);

export function getKnowledgePoint(id: string): KnowledgePoint | undefined {
  return KNOWLEDGE_POINT_MAP.get(id);
}

export function getKnowledgePointsForUnit(unitId: UnitId): KnowledgePoint[] {
  return ALL_KNOWLEDGE_POINTS.filter((kp) => kp.unitIds.includes(unitId));
}

export function getKnowledgePointsForKana(kanaId: string): KnowledgePoint[] {
  return ALL_KNOWLEDGE_POINTS.filter(
    (kp) =>
      kp.kanaIds.includes(kanaId) ||
      kp.kanaIds.includes(`h_${kanaId}`) ||
      kp.kanaIds.includes(`k_${kanaId}`)
  );
}

export function getKnowledgePointsByCategory(category: KnowledgeCategory): KnowledgePoint[] {
  return ALL_KNOWLEDGE_POINTS.filter((kp) => kp.category === category);
}

export interface KnowledgeStats {
  totalCount: number;
  categoryDistribution: Record<string, number>;
  reviewStageDistribution: Record<string, number>;
  sourceEvidenceDistribution: Record<'SOURCE_VERIFIED' | 'SOURCE_CANDIDATE', number>;
  publishStatusDistribution: Record<string, number>;
}

const VERIFIED_PROVENANCE_SET = new Set([
  'ref-mext-kokugo-standard',
  'ref-mext-gendaikanazukai-1986',
  'ref-cabinet-katakana-table-1991',
  'ref-nhk-accent-dictionary',
  'ref-jis-x-4063-keystrokes',
  'ref-iso-3602-transcription',
  'ref-mext-calligraphy-standards',
  'ref-ipa-japanese-vowels',
  'ref-ipa-japanese-consonants',
  'ref-ipa-japanese-phonology',
  'ref-linguistics-rendaku-lyman',
]);

/**
 * 依據來源文獻之具體性與客觀公開標準判定來源審查階段
 * 只有對齊公認政府標準公報或權威詞典專著者可列為 SOURCE_VERIFIED，
 * 概論性或缺乏出版章節頁碼之研究筆記一律降級為 SOURCE_CANDIDATE。
 */
export function getKnowledgeSourceStage(kp: KnowledgePoint): 'SOURCE_VERIFIED' | 'SOURCE_CANDIDATE' {
  if (kp.provenanceIds.some((id) => VERIFIED_PROVENANCE_SET.has(id))) {
    return 'SOURCE_VERIFIED';
  }
  return 'SOURCE_CANDIDATE';
}

/**
 * 程式化取得知識點統計數據
 */
export function getKnowledgeStats(): KnowledgeStats {
  const categoryDistribution: Record<string, number> = {};
  const reviewStageDistribution: Record<string, number> = {};
  const sourceEvidenceDistribution: Record<'SOURCE_VERIFIED' | 'SOURCE_CANDIDATE', number> = {
    SOURCE_VERIFIED: 0,
    SOURCE_CANDIDATE: 0,
  };
  const publishStatusDistribution: Record<string, number> = {};

  for (const kp of ALL_KNOWLEDGE_POINTS) {
    categoryDistribution[kp.category] = (categoryDistribution[kp.category] || 0) + 1;
    const stage = kp.reviewStage || 'LANGUAGE_REVIEW_PENDING';
    reviewStageDistribution[stage] = (reviewStageDistribution[stage] || 0) + 1;
    
    const sourceStage = getKnowledgeSourceStage(kp);
    sourceEvidenceDistribution[sourceStage]++;

    publishStatusDistribution[kp.publishStatus] = (publishStatusDistribution[kp.publishStatus] || 0) + 1;
  }

  return {
    totalCount: ALL_KNOWLEDGE_POINTS.length,
    categoryDistribution,
    reviewStageDistribution,
    sourceEvidenceDistribution,
    publishStatusDistribution,
  };
}

/**
 * 拓撲排序 (Topological Sorting)
 * 回傳滿足所有先修相依關係之線性學習路徑
 */
export function getTopologicalOrder(): string[] {
  const visited = new Set<string>();
  const order: string[] = [];

  function visit(id: string) {
    if (visited.has(id)) return;
    const kp = KNOWLEDGE_POINT_MAP.get(id);
    if (!kp) return;
    for (const prereq of kp.prerequisites) {
      visit(prereq);
    }
    visited.add(id);
    order.push(id);
  }

  for (const kp of ALL_KNOWLEDGE_POINTS) {
    visit(kp.id);
  }

  return order;
}

/**
 * 有向無環圖 (DAG) 環路偵測 (Cycle Detection)
 * 使用三色標記法 (White=0, Gray=1, Black=2)
 * 若存在循環相依，回傳所有閉環路徑
 */
export function detectCycles(): string[][] {
  const state = new Map<string, 0 | 1 | 2>(); // 0: unvisited, 1: visiting, 2: visited
  for (const kp of ALL_KNOWLEDGE_POINTS) {
    state.set(kp.id, 0);
  }

  const cycles: string[][] = [];
  const currentPath: string[] = [];

  function dfs(id: string) {
    state.set(id, 1);
    currentPath.push(id);

    const kp = KNOWLEDGE_POINT_MAP.get(id);
    if (kp) {
      for (const prereq of kp.prerequisites) {
        const prereqState = state.get(prereq);
        if (prereqState === 1) {
          // 發現環路
          const cycleStartIndex = currentPath.indexOf(prereq);
          cycles.push([...currentPath.slice(cycleStartIndex), prereq]);
        } else if (prereqState === 0) {
          dfs(prereq);
        }
      }
    }

    currentPath.pop();
    state.set(id, 2);
  }

  for (const kp of ALL_KNOWLEDGE_POINTS) {
    if (state.get(kp.id) === 0) {
      dfs(kp.id);
    }
  }

  return cycles;
}
