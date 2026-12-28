/**
/**
 * Capstone Diagnostic Engine (Foundation Stage)
 *
 * Implements 7-domain diagnostic assessment calculations,
 * mastery level thresholds, and deterministic lesson remediation mapping.
 */

export type CapstoneDomainId =
  | 'hiragana'
  | 'katakana'
  | 'special-sounds'
  | 'listening-pitch'
  | 'vocabulary'
  | 'input-skills'
  | 'confusable';

export interface DomainMeta {
  id: CapstoneDomainId;
  name: {
    'zh-TW': string;
    'zh-CN': string;
    en: string;
    ja: string;
  };
  questionPrefix: string;
  recommendedLessonIds: string[];
}

export const CAPSTONE_DOMAINS: Record<CapstoneDomainId, DomainMeta> = {
  hiragana: {
    id: 'hiragana',
    name: {
      'zh-TW': '平假名認讀辨析',
      'zh-CN': '平假名认读辨析',
      en: 'Hiragana Recognition',
      ja: '平仮名認識・弁別',
    },
    questionPrefix: 'q-f24-hir',
    recommendedLessonIds: [
      'lesson-f05-hiragana-a-ka-rows',
      'lesson-f06-hiragana-sa-ta-rows',
      'lesson-f07-hiragana-na-ha-rows',
      'lesson-f08-hiragana-ma-ya-rows',
      'lesson-f09-hiragana-ra-wa-rows',
      'lesson-f10-hiragana-consolidation-mastery',
    ],
  },
  katakana: {
    id: 'katakana',
    name: {
      'zh-TW': '片假名認讀辨析',
      'zh-CN': '片假名认读辨析',
      en: 'Katakana Recognition',
      ja: '片仮名認識・弁別',
    },
    questionPrefix: 'q-f24-kat',
    recommendedLessonIds: [
      'lesson-f11-katakana-a-ka-sa-ta-rows',
      'lesson-f12-katakana-na-ha-ma-rows',
      'lesson-f13-katakana-ya-ra-wa-rows',
      'lesson-f14-katakana-loanwords-extended',
    ],
  },
  'special-sounds': {
    id: 'special-sounds',
    name: {
      'zh-TW': '特殊音與拍數感',
      'zh-CN': '特殊音与拍数感',
      en: 'Special Sounds & Mora',
      ja: '特殊音・モーラ感覚',
    },
    questionPrefix: 'q-f24-spe',
    recommendedLessonIds: [
      'lesson-f15-voiced-semivoiced-rendaku',
      'lesson-pilot-special-sounds',
      'lesson-f17-hatsuon-allophones-environment',
      'lesson-f18-youon-contracted-sounds',
    ],
  },
  'listening-pitch': {
    id: 'listening-pitch',
    name: {
      'zh-TW': '重音與聽辨規則知識',
      'zh-CN': '重音与听辨规则知识',
      en: 'Pitch Accent & Auditory Rules (Declarative)',
      ja: 'アクセント・聴取規則（宣言的知識）',
    },
    questionPrefix: 'q-f24-lis',
    recommendedLessonIds: [
      'lesson-pilot-vowels',
      'lesson-f20-pitch-accent-basics',
      'lesson-f22-listening-basic-shadowing',
    ],
  },
  vocabulary: {
    id: 'vocabulary',
    name: {
      'zh-TW': '日常實用詞彙',
      'zh-CN': '日常实用词汇',
      en: 'Everyday Practical Vocabulary',
      ja: '日常実用語彙',
    },
    questionPrefix: 'q-f24-voc',
    recommendedLessonIds: [
      'lesson-f23-everyday-vocabulary-situations',
    ],
  },
  'input-skills': {
    id: 'input-skills',
    name: {
      'zh-TW': '日語輸入法規則知識',
      'zh-CN': '日语输入法规则知识',
      en: 'Japanese IME Rules (Declarative)',
      ja: '日本語入力規則（宣言的知識）',
    },
    questionPrefix: 'q-f24-ime',
    recommendedLessonIds: [
      'lesson-f21-japanese-input-skills',
    ],
  },
  confusable: {
    id: 'confusable',
    name: {
      'zh-TW': '易混淆假名幾何',
      'zh-CN': '易混淆假名几何',
      en: 'Confusable Kana Geometry',
      ja: '紛らわしい仮名の幾何弁別',
    },
    questionPrefix: 'q-f24-cnf',
    recommendedLessonIds: [
      'lesson-pilot-confusable',
    ],
  },
};

export type MasteryLevel = 'MASTERY' | 'PROFICIENT' | 'NEEDS_REVIEW' | 'NOT_ASSESSED';

export interface DomainDiagnostic {
  domainId: CapstoneDomainId;
  domainName: string;
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  masteryLevel: MasteryLevel;
  recommendedLessonIds: string[];
}

export interface CapstoneDiagnosticResult {
  lessonId: string;
  overallScore: number;
  passed: boolean;
  totalQuestions: number;
  correctCount: number;
  timestamp: number;
  domainDiagnostics: Record<CapstoneDomainId, DomainDiagnostic>;
  weakestDomains: CapstoneDomainId[];
  recommendedLessonIds: string[];
}

export function resolveQuestionDomain(questionId: string): CapstoneDomainId {
  for (const domain of Object.values(CAPSTONE_DOMAINS)) {
    if (questionId.startsWith(domain.questionPrefix)) {
      return domain.id;
    }
  }
  return 'hiragana';
}

export function calculateDomainDiagnostics(
  items: Array<{ id: string; options: Array<{ id: string; isCorrect: boolean }> }>,
  selectedOptions: Record<string, string>,
  language: 'zh-TW' | 'en' | 'ja' = 'zh-TW',
): CapstoneDiagnosticResult {
  const domainStats: Record<CapstoneDomainId, { total: number; correct: number }> = {
    hiragana: { total: 0, correct: 0 },
    katakana: { total: 0, correct: 0 },
    'special-sounds': { total: 0, correct: 0 },
    'listening-pitch': { total: 0, correct: 0 },
    vocabulary: { total: 0, correct: 0 },
    'input-skills': { total: 0, correct: 0 },
    confusable: { total: 0, correct: 0 },
  };

  let totalQuestions = 0;
  let correctCount = 0;

  for (const item of items) {
    const domainId = resolveQuestionDomain(item.id);
    domainStats[domainId].total++;
    totalQuestions++;

    const chosenOptId = selectedOptions[item.id];
    if (chosenOptId) {
      const isCorrect = item.options.find((o) => o.id === chosenOptId)?.isCorrect;
      if (isCorrect) {
        domainStats[domainId].correct++;
        correctCount++;
      }
    }
  }

  const domainDiagnostics: Record<CapstoneDomainId, DomainDiagnostic> = {} as any;
  const weakestDomains: CapstoneDomainId[] = [];
  const recommendedLessonIdsSet = new Set<string>();

  for (const [domKey, stats] of Object.entries(domainStats) as Array<[CapstoneDomainId, { total: number; correct: number }]>) {
    const meta = CAPSTONE_DOMAINS[domKey];
    const percentage = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

    let masteryLevel: MasteryLevel = 'NOT_ASSESSED';
    if (stats.total > 0) {
      if (percentage >= 85) {
        masteryLevel = 'MASTERY';
      } else if (percentage >= 70) {
        masteryLevel = 'PROFICIENT';
      } else {
        masteryLevel = 'NEEDS_REVIEW';
        weakestDomains.push(domKey);
        meta.recommendedLessonIds.forEach((id) => recommendedLessonIdsSet.add(id));
      }
    }

    domainDiagnostics[domKey] = {
      domainId: domKey,
      domainName: meta.name[language] || meta.name['zh-TW'],
      totalQuestions: stats.total,
      correctAnswers: stats.correct,
      percentage,
      masteryLevel,
      recommendedLessonIds: meta.recommendedLessonIds,
    };
  }

  const overallScore = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const passed = overallScore >= 70;

  return {
    lessonId: 'lesson-f24-foundation-capstone-assessment',
    overallScore,
    passed,
    totalQuestions,
    correctCount,
    timestamp: Date.now(),
    domainDiagnostics,
    weakestDomains,
    recommendedLessonIds: Array.from(recommendedLessonIdsSet),
  };
}
