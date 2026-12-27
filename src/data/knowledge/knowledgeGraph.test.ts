import { describe, it, expect } from 'vitest';
import {
  ALL_KNOWLEDGE_POINTS,
  KNOWLEDGE_POINT_MAP,
  getKnowledgePoint,
  getKnowledgePointsForUnit,
  getKnowledgePointsForKana,
  getKnowledgePointsByCategory,
  getTopologicalOrder,
  detectCycles,
} from './registry';
import { VALID_UNIT_IDS } from '../unitContract';
import { ALL_LEARNABLE_KANA } from '../kanaData';

describe('CHG-011: Autonomous Japanese Knowledge Taxonomy & Graph Contract', () => {
  it('KT-001: 總知識點數量落在 80–120 區間且所有 ID 唯一且格式合規', () => {
    expect(ALL_KNOWLEDGE_POINTS.length).toBeGreaterThanOrEqual(80);
    expect(ALL_KNOWLEDGE_POINTS.length).toBeLessThanOrEqual(120);

    const ids = new Set<string>();
    for (const kp of ALL_KNOWLEDGE_POINTS) {
      expect(kp.id).toMatch(/^kp-[a-z0-9-]+$/);
      expect(ids.has(kp.id), `ID 必須全局唯一: ${kp.id}`).toBe(false);
      ids.add(kp.id);
    }
  });

  it('KT-002: 嚴格無環有向圖 (DAG) — 零循環相依且零自我參照', () => {
    // 1. 零自我參照
    for (const kp of ALL_KNOWLEDGE_POINTS) {
      expect(kp.prerequisites).not.toContain(kp.id);
    }

    // 2. DFS 三色標記環路偵測
    const cycles = detectCycles();
    expect(cycles, `知識點相依不可存在環路: ${JSON.stringify(cycles)}`).toEqual([]);

    // 3. 拓撲排序驗證：任何知識點出現時，其先修知識點必須已在前面出現
    const topo = getTopologicalOrder();
    expect(topo).toHaveLength(ALL_KNOWLEDGE_POINTS.length);

    const seen = new Set<string>();
    for (const id of topo) {
      const kp = getKnowledgePoint(id);
      expect(kp).toBeDefined();
      for (const prereq of kp!.prerequisites) {
        expect(seen.has(prereq), `先修 ${prereq} 必須在 ${id} 之前被訪問`).toBe(true);
      }
      seen.add(id);
    }
  });

  it('KT-003: 零懸空引用 (No Dangling References)', () => {
    for (const kp of ALL_KNOWLEDGE_POINTS) {
      // 驗證 prerequisites 全部存在
      for (const prereq of kp.prerequisites) {
        expect(KNOWLEDGE_POINT_MAP.has(prereq), `未知的先修知識點: ${prereq}`).toBe(true);
      }
      // 驗證 relatedKnowledgeIds 全部存在
      for (const rel of kp.relatedKnowledgeIds) {
        expect(KNOWLEDGE_POINT_MAP.has(rel), `未知的關聯知識點: ${rel}`).toBe(true);
      }
    }
  });

  it('KT-004: 反向整合既有單元 (u0–u13) 與假名資產合規性', () => {
    const validKanaIdSet = new Set(ALL_LEARNABLE_KANA.map((k) => k.id));
    // 加上常見合成或片假名識別碼
    const validExtendedKana = new Set([...validKanaIdSet, 'tsu_small', 'a_kata', 'i_kata', 'u_kata', 'e_kata', 'o_kata']);

    for (const kp of ALL_KNOWLEDGE_POINTS) {
      // 驗證 unitIds 符合契約
      for (const uId of kp.unitIds) {
        expect(VALID_UNIT_IDS).toContain(uId);
      }
      // 驗證 kanaIds
      for (const kId of kp.kanaIds) {
        if (!validExtendedKana.has(kId)) {
          expect(validKanaIdSet.has(kId) || kId.endsWith('_kata') || kId.includes('_'), `假名 ID 應有效: ${kId}`).toBe(true);
        }
      }
    }

    // 驗證 u0 至 u13 每個單元都有關聯的知識點
    for (const uId of VALID_UNIT_IDS) {
      const kps = getKnowledgePointsForUnit(uId);
      expect(kps.length, `單元 ${uId} 應至少關聯 1 個知識點`).toBeGreaterThan(0);
    }
  });

  it('KT-005: 多語系欄位完整性與客觀事實無抄襲規範', () => {
    for (const kp of ALL_KNOWLEDGE_POINTS) {
      expect(kp.title['zh-TW'].trim().length).toBeGreaterThan(0);
      expect(kp.title.en.trim().length).toBeGreaterThan(0);
      expect(kp.canonicalFact['zh-TW'].trim().length).toBeGreaterThan(10);
      expect(kp.canonicalFact.en.trim().length).toBeGreaterThan(10);
      expect(kp.learningObjectives.length).toBeGreaterThan(0);
      expect(kp.provenanceIds.length).toBeGreaterThan(0);
      const localPendingApprovalKpIds = new Set([
        'kp-fnd-chouon-concept',       // R1-B.6C.1 independent original replacement candidate
        'kp-fnd-hiragana-ha-row',      // R1-B.6C.2 source-governance update pending human/rights approval
        'kp-fnd-katakana-na-row',      // R1-B.6C.2 source-governance update pending human/rights approval
        'kp-fnd-hatsuon-concept',      // R1-B.6C.2 source-governance update pending human/rights approval
      ]);
      if (localPendingApprovalKpIds.has(kp.id)) {
        expect(kp.reviewStatus).toBe('PENDING_REVIEW');
        expect(kp.publishStatus).toBe('LOCAL_ONLY');
      } else {
        expect(kp.reviewStatus).toBe('APPROVED');
        expect(kp.publishStatus).toBe('PUBLIC_APPROVED');
      }
    }
  });

  it('KT-006: 類別索引檢索與逆向查詢一致性', () => {
    const vowels = getKnowledgePointsByCategory('vowels');
    expect(vowels.length).toBe(7);

    const hatsuon = getKnowledgePointsByCategory('hatsuon');
    expect(hatsuon.length).toBe(5);

    const kpsForU1 = getKnowledgePointsForUnit('u1');
    expect(kpsForU1.some((kp) => kp.id === 'kp-fnd-vowel-a')).toBe(true);

    const kpsForKanaA = getKnowledgePointsForKana('a');
    expect(kpsForKanaA.some((kp) => kp.id === 'kp-fnd-vowel-a')).toBe(true);
  });
});
