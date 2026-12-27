import { describe, it, expect, beforeEach, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  PRACTICAL_LISTENING_QUESTIONS,
  PRACTICAL_INPUT_QUESTIONS,
  LISTENING_CAPABILITY_DISPLAY_LABELS,
  normalizeJapaneseInput,
  validateJapaneseInput,
} from '../../data/curriculum/foundation/practicalAssessmentData';
import {
  loadCurriculumProgress,
  recordCapstoneDiagnostic,
  recordPracticalSectionAttempt,
  getLessonAttempt,
  getLessonAttemptHistory,
  getPracticalSectionAttemptHistory,
  sanitizeAssessmentAttempt,
  exportCurriculumProgress,
} from '../../utils/curriculumProgress';
import { CapstoneDiagnosticResult } from '../../utils/capstoneDiagnostic';
import { PracticalListeningAssessment } from './PracticalListeningAssessment';
import { PracticalInputAssessment } from './PracticalInputAssessment';
import { CapstoneAssessmentView } from './CapstoneAssessmentView';
import { LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT } from '../../data/curriculum/foundation/lessonF24FoundationCapstoneAssessment';
import { I18nContext, translate, translateAroundCount } from '../../i18n';
import { messages } from '../../test/dictionaries';

const noop = () => {};

const createI18nValue = (lang: 'zh-TW' | 'en' = 'zh-TW') => {
  const dict = messages(lang);
  return {
    language: lang,
    setLanguage: noop,
    pendingLanguage: null,
    failedLanguage: null,
    dismissLanguageError: noop,
    t: (path: string, params?: Record<string, string | number>) => translate(dict, path, params),
    tAroundCount: (path: string, count: number) => translateAroundCount(dict, path, count),
  };
};

describe('CHG-029 / M5.5C.1: Practical Assessment TDD Test Suite', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('Part B: 12 Practical Listening Questions & Acoustic Fidelity', () => {
    it('12 道聽辨題目清單完整性與單一正解性檢驗', () => {
      expect(PRACTICAL_LISTENING_QUESTIONS.length).toBe(12);

      const seenIds = new Set<string>();
      for (const q of PRACTICAL_LISTENING_QUESTIONS) {
        expect(seenIds.has(q.id), `重複的題目 ID: ${q.id}`).toBe(false);
        seenIds.add(q.id);

        expect(q.audioSrc).toMatch(/^\/audio\/kana\/[a-z0-9_]+\.mp3$/);
        expect(q.options.length).toBe(4);

        const correctOpts = q.options.filter((o) => o.isCorrect);
        expect(correctOpts.length, `題目 ${q.id} 正解數量必須為 1`).toBe(1);
        expect(correctOpts[0].text).toBe(q.targetKana);

        // 檢查誘答解析繁中與英文齊全
        for (const opt of q.options) {
          expect(opt.explanation['zh-TW'].trim().length).toBeGreaterThan(0);
          expect(opt.explanation.en.trim().length).toBeGreaterThan(0);
        }
      }
    });

    it('L12 題目嚴格定義為「ふ」與「う」之聽音辨析，非抽象音韻對立', () => {
      const q12 = PRACTICAL_LISTENING_QUESTIONS.find((q) => q.id === 'q-pra-lis-12');
      expect(q12).toBeDefined();
      expect(q12?.targetKana).toBe('ふ');
      expect(q12?.audioSrc).toBe('/audio/kana/k_fu.mp3');

      const optU = q12?.options.find((o) => o.text === 'う');
      expect(optU).toBeDefined();
      expect(optU?.isCorrect).toBe(false);
      expect(optU?.explanation['zh-TW']).toContain('純扁唇母音 [ɯᵝ]');
    });

    it('L06 題目明確定義為獨立撥音聽辨，不誇大為環境同化', () => {
      const q06 = PRACTICAL_LISTENING_QUESTIONS.find((q) => q.id === 'q-pra-lis-06');
      expect(q06).toBeDefined();
      expect(q06?.targetKana).toBe('ン');
      expect(q06?.audioSrc).toBe('/audio/kana/k_n.mp3');
      expect(q06?.pedagogicalRationale).toContain('非環境同化');
    });

    it('PracticalListeningAssessment 靜態渲染檢驗', () => {
      const html = renderToStaticMarkup(
        <I18nContext.Provider value={createI18nValue('zh-TW')}>
          <PracticalListeningAssessment />
        </I18nContext.Provider>
      );

      expect(html).toContain('Part B: 實戰假名聽辨');
      expect(html).toContain('第 1 / 12 題');
      expect(html).toContain('播放音訊');
      expect(html).toContain('點擊圓鈕播放語音');
      expect(html).toContain('每個評量保留最近20次作答紀錄，長期保存可使用備份。');
    });

    it('B4: LISTENING_CAPABILITY_DISPLAY_LABELS 誠實表達測驗能力，不誇大聲學物理測量且保留既有 ID', () => {
      const persistedKeys = Object.keys(LISTENING_CAPABILITY_DISPLAY_LABELS);
      expect(persistedKeys).toEqual([
        'VOT_DISCRIMINATION',
        'PALATALIZATION',
        'FRICATIVE_AFFRICATE',
        'NASAL_DISCRIMINATION',
        'KANA_ACOUSTIC_IDENTIFICATION',
      ]);

      expect(LISTENING_CAPABILITY_DISPLAY_LABELS.VOT_DISCRIMINATION['zh-TW']).toBe('清濁音辨識');
      expect(LISTENING_CAPABILITY_DISPLAY_LABELS.PALATALIZATION['zh-TW']).toBe('拗音辨識');
      expect(LISTENING_CAPABILITY_DISPLAY_LABELS.NASAL_DISCRIMINATION['zh-TW']).toBe('撥音辨識');
      expect(LISTENING_CAPABILITY_DISPLAY_LABELS.KANA_ACOUSTIC_IDENTIFICATION['zh-TW']).toBe('假名聽辨');

      const allDisplayText = JSON.stringify(LISTENING_CAPABILITY_DISPLAY_LABELS);
      expect(allDisplayText).not.toContain('VOT 分析');
      expect(allDisplayText).not.toContain('母音純度');
      expect(allDisplayText).not.toContain('等時性測量');
    });
  });

  describe('Part C: 8 Japanese Input Questions & Normalization Rules', () => {
    it('8 道日語輸入題目清單完整性檢驗', () => {
      expect(PRACTICAL_INPUT_QUESTIONS.length).toBe(8);

      const seenIds = new Set<string>();
      for (const q of PRACTICAL_INPUT_QUESTIONS) {
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);
        expect(q.acceptedRomaji.length).toBeGreaterThan(0);
      }
    });

    it('normalizeJapaneseInput: Unicode NFC 正規化與空白修剪', () => {
      expect(normalizeJapaneseInput('  kitte  ')).toBe('kitte');
      expect(normalizeJapaneseInput('け\u3099')).toBe('げ'); // NFD 濁點結合轉 NFC
      expect(normalizeJapaneseInput('')).toBe('');
      expect(normalizeJapaneseInput(null as any)).toBe('');
    });

    it('T01 ~ T04: 單假名、濁音與黑本/訓令式雙軌驗證', () => {
      const t01 = PRACTICAL_INPUT_QUESTIONS[0]; // お
      expect(validateJapaneseInput('o', t01).isCorrect).toBe(true);
      expect(validateJapaneseInput('O', t01).isCorrect).toBe(true);
      expect(validateJapaneseInput('a', t01).isCorrect).toBe(false);

      const t02 = PRACTICAL_INPUT_QUESTIONS[1]; // し
      expect(validateJapaneseInput('shi', t02).isCorrect).toBe(true);
      expect(validateJapaneseInput('si', t02).isCorrect).toBe(true);
      // ci 應被拒絕並給出具體理由
      const ciResult = validateJapaneseInput('ci', t02);
      expect(ciResult.isCorrect).toBe(false);
      expect(ciResult.feedbackReason?.['zh-TW']).toContain('並非日語羅馬字常見標準輸入碼');

      const t03 = PRACTICAL_INPUT_QUESTIONS[2]; // つ
      expect(validateJapaneseInput('tsu', t03).isCorrect).toBe(true);
      expect(validateJapaneseInput('tu', t03).isCorrect).toBe(true);
      expect(validateJapaneseInput('su', t03).isCorrect).toBe(false);

      const t04 = PRACTICAL_INPUT_QUESTIONS[3]; // だ
      expect(validateJapaneseInput('da', t04).isCorrect).toBe(true);
      expect(validateJapaneseInput('ta', t04).isCorrect).toBe(false);
    });

    it('T05: 促音詞「きって」多重拼寫驗證（含 kixtute/kiltute）與減號錯誤拒絕', () => {
      const t05 = PRACTICAL_INPUT_QUESTIONS[4];
      expect(validateJapaneseInput('kitte', t05).isCorrect).toBe(true);
      expect(validateJapaneseInput('kixtute', t05).isCorrect).toBe(true);
      expect(validateJapaneseInput('kiltute', t05).isCorrect).toBe(true);
      expect(validateJapaneseInput('kixtsute', t05).isCorrect).toBe(true);
      expect(validateJapaneseInput('きって', t05).isCorrect).toBe(true);

      // kit-te 鍵入減號會產生長音符，必須被明確拒絕
      const kitteDash = validateJapaneseInput('kit-te', t05);
      expect(kitteDash.isCorrect).toBe(false);
      expect(kitteDash.feedbackReason?.['zh-TW']).toContain('長音符號');
    });

    it('T06: 拗音詞「きょう」拼寫與小假名替換驗證', () => {
      const t06 = PRACTICAL_INPUT_QUESTIONS[5];
      expect(validateJapaneseInput('kyou', t06).isCorrect).toBe(true);
      expect(validateJapaneseInput('kixyou', t06).isCorrect).toBe(true);
      expect(validateJapaneseInput('kilyou', t06).isCorrect).toBe(true);
      expect(validateJapaneseInput('きょう', t06).isCorrect).toBe(true);
      expect(validateJapaneseInput('kyo', t06).isCorrect).toBe(false);
    });

    it('T07: 外來語長音詞「ケーキ」在 KANA_TEXT_ENTRY 模式下只接受片假名「ケーキ」並拒絕平假名與未轉寫羅馬字', () => {
      const t07 = PRACTICAL_INPUT_QUESTIONS[6];
      expect(t07.mode).toBe('KANA_TEXT_ENTRY');
      expect(validateJapaneseInput('ケーキ', t07).isCorrect).toBe(true);
      expect(validateJapaneseInput('ke-ki', t07).isCorrect).toBe(false);

      const hiraganaAttempt = validateJapaneseInput('けーき', t07);
      expect(hiraganaAttempt.isCorrect).toBe(false);
      expect(hiraganaAttempt.feedbackReason?.['zh-TW']).toContain('片假名');

      const missingHyphen = validateJapaneseInput('keki', t07);
      expect(missingHyphen.isCorrect).toBe(false);
      expect(missingHyphen.feedbackReason?.['zh-TW']).toContain('長音符');
    });

    it('T08: 外來語特殊音「パーティー」在 KANA_TEXT_ENTRY 模式下只接受「パーティー」並拒絕平假名與未轉寫羅馬字', () => {
      const t08 = PRACTICAL_INPUT_QUESTIONS[7];
      expect(t08.mode).toBe('KANA_TEXT_ENTRY');
      expect(validateJapaneseInput('パーティー', t08).isCorrect).toBe(true);
      expect(validateJapaneseInput('pa-thi-', t08).isCorrect).toBe(false);
      expect(validateJapaneseInput('pa-texi-', t08).isCorrect).toBe(false);
      expect(validateJapaneseInput('pa-teli-', t08).isCorrect).toBe(false);

      // pa-ti- 在標準 IME 會變成「パーちー」，必須嚴格拒絕
      const patiResult = validateJapaneseInput('pa-ti-', t08);
      expect(patiResult.isCorrect).toBe(false);
      expect(patiResult.feedbackReason?.['zh-TW']).toContain('パーちー');

      // ぱーてぃー 平假名必須拒絕
      const hiraganaPati = validateJapaneseInput('ぱーてぃー', t08);
      expect(hiraganaPati.isCorrect).toBe(false);
      expect(hiraganaPati.feedbackReason?.['zh-TW']).toContain('片假名');
    });

    it('PracticalInputAssessment 靜態渲染檢驗', () => {
      const html = renderToStaticMarkup(
        <I18nContext.Provider value={createI18nValue('zh-TW')}>
          <PracticalInputAssessment />
        </I18nContext.Provider>
      );

      expect(html).toContain('日語文字輸入實戰評量');
      expect(html).toContain('第 1 / 8 題');
      expect(html).toContain('SINGLE_VOWEL');
      expect(html).toContain('JIS X 4063');
      expect(html).toContain('查看輸入法指引');
    });
  });

  describe('Part D: Decoupled Scoring & Revision Persistence', () => {
    const mockDiagnostic: CapstoneDiagnosticResult = {
      lessonId: 'lesson-f24-foundation-capstone-assessment',
      overallScore: 85,
      passed: true,
      totalQuestions: 30,
      correctCount: 26,
      timestamp: 1710000000000,
      domainDiagnostics: {} as any,
      weakestDomains: [],
      recommendedLessonIds: [],
    };

    it('recordCapstoneDiagnostic: 正確持久化 assessmentRevision 與解耦實作分項', () => {
      recordCapstoneDiagnostic(mockDiagnostic, {
        assessmentRevision: 'rev-m5.5c1',
        scoringVersion: '1.0.0',
        attemptId: 'att-capstone-test-01',
        listeningResult: {
          totalQuestions: 12,
          assessedCount: 12,
          correctCount: 11,
          notAssessedCount: 0,
          status: 'COMPLETED',
        },
        inputResult: {
          totalQuestions: 8,
          assessedCount: 8,
          correctCount: 8,
          notAssessedCount: 0,
          status: 'COMPLETED',
        },
      });

      const attempt = getLessonAttempt('lesson-f24-foundation-capstone-assessment');
      expect(attempt).toBeDefined();
      expect(attempt?.score).toBe(85); // 知識題維持 85%
      expect(attempt?.assessmentRevision).toBe('rev-m5.5c1');
      expect(attempt?.attemptId).toBe('att-capstone-test-01');
      expect(attempt?.measuredCapabilities).toContain('KNOWLEDGE_RECOGNITION');
      expect(attempt?.measuredCapabilities).toContain('PRACTICAL_LISTENING');
      expect(attempt?.measuredCapabilities).toContain('PRACTICAL_INPUT');

      // 解耦分數驗證
      expect(attempt?.listeningResult?.correctCount).toBe(11);
      expect(attempt?.listeningResult?.totalQuestions).toBe(12);
      expect(attempt?.inputResult?.correctCount).toBe(8);
      expect(attempt?.inputResult?.totalQuestions).toBe(8);
    });

    it('recordPracticalSectionAttempt: 支援獨立進行聽辨或打字單元作答', () => {
      // 先只做聽辨評量
      recordPracticalSectionAttempt('listening', {
        totalQuestions: 12,
        assessedCount: 12,
        correctCount: 10,
        notAssessedCount: 0,
        status: 'COMPLETED',
      });

      let attempt = getLessonAttempt('lesson-f24-foundation-capstone-assessment');
      expect(attempt?.listeningResult?.correctCount).toBe(10);
      expect(attempt?.inputResult).toBeUndefined();
      expect(attempt?.measuredCapabilities).toContain('PRACTICAL_LISTENING');

      // 接著單獨做輸入評量，原有聽辨紀錄不被覆蓋
      recordPracticalSectionAttempt('input', {
        totalQuestions: 8,
        assessedCount: 8,
        correctCount: 7,
        notAssessedCount: 0,
        status: 'COMPLETED',
      });

      attempt = getLessonAttempt('lesson-f24-foundation-capstone-assessment');
      expect(attempt?.listeningResult?.correctCount).toBe(10);
      expect(attempt?.inputResult?.correctCount).toBe(7);
      expect(attempt?.measuredCapabilities).toContain('PRACTICAL_INPUT');
    });

    it('歷史嘗試（無 revision）向下相容性與不可變性保證', () => {
      const sanitized = sanitizeAssessmentAttempt({
        lessonId: 'lesson-f24-foundation-capstone-assessment',
        score: 75,
        passed: true,
        totalQuestions: 30,
        correctCount: 22,
        timestamp: 1690000000000,
        incorrectKnowledgeIds: [],
      });

      expect(sanitized).toBeDefined();
      expect(sanitized?.score).toBe(75);
      expect(sanitized?.assessmentRevision).toBeUndefined();
      expect(sanitized?.listeningResult).toBeUndefined();
      expect(sanitized?.inputResult).toBeUndefined();
    });

    it('getLessonAttemptHistory: 歷次作答紀錄保存且 attemptId 唯一，歷史紀錄不可變', () => {
      // 第 1 次作答
      recordPracticalSectionAttempt('listening', {
        totalQuestions: 12,
        assessedCount: 12,
        correctCount: 9,
        notAssessedCount: 0,
        status: 'COMPLETED',
      });

      // 第 2 次作答
      recordPracticalSectionAttempt('listening', {
        totalQuestions: 12,
        assessedCount: 12,
        correctCount: 12,
        notAssessedCount: 0,
        status: 'COMPLETED',
      });

      const history = getLessonAttemptHistory('lesson-f24-foundation-capstone-assessment');
      expect(history.length).toBeGreaterThanOrEqual(2);
      expect(history[0].listeningResult?.correctCount).toBe(9);
      expect(history[1].listeningResult?.correctCount).toBe(12);
      expect(history[0].attemptId).not.toBe(history[1].attemptId);
    });
    it('CapstoneAssessmentView 包含五大分項與多維解耦能力儀表板靜態渲染', () => {
      const html = renderToStaticMarkup(
        <I18nContext.Provider value={createI18nValue('zh-TW')}>
          <CapstoneAssessmentView
            lessonId={LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.id}
            items={LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT.assessmentItems}
          />
        </I18nContext.Provider>
      );

      expect(html).toContain('Foundation 結業形成性評量 (Stage Capstone)');
      expect(html).toContain('Part A 知識診斷');
      expect(html).toContain('Part B 實戰聽辨');
      expect(html).toContain('Part C 文字輸入');
      expect(html).toContain('Part D 筆順書寫');
      expect(html).toContain('Part E 口說跟讀');
      expect(html).toContain('rev-chg034');
      expect(html).toContain('每個評量保留最近20次作答紀錄，長期保存可使用備份。');
    });

    it('B5: 各實作區塊歷史紀錄獨立保留 20 筆 (FIFO)、不互相覆寫，且支援備份與異常輸入攔截', () => {
      // 1. 寫入 25 筆 listening 與 3 筆 input 與 2 筆 knowledge
      for (let i = 1; i <= 25; i++) {
        recordPracticalSectionAttempt('listening', {
          totalQuestions: 12,
          assessedCount: 12,
          correctCount: i % 13,
          notAssessedCount: 0,
          status: 'COMPLETED',
        });
      }
      for (let i = 1; i <= 3; i++) {
        recordPracticalSectionAttempt('input', {
          totalQuestions: 8,
          assessedCount: 8,
          correctCount: i + 4,
          notAssessedCount: 0,
          status: 'COMPLETED',
        });
      }
      recordCapstoneDiagnostic({
        ...mockDiagnostic,
        overallScore: 80,
        passed: true,
        totalQuestions: 30,
        correctCount: 24,
        timestamp: Date.now(),
      });

      // 驗證分項獨立 20 筆上限 (FIFO: listening 最舊的 5 筆被淘汰，保留第 6~25 筆)
      const lisHist = getPracticalSectionAttemptHistory('listening');
      expect(lisHist).toHaveLength(20);
      expect(lisHist[0].listeningResult?.correctCount).toBe(6 % 13);
      expect(lisHist[19].listeningResult?.correctCount).toBe(25 % 13);

      // 驗證 input 與 knowledge 未遭 listening 25 筆洗掉
      const inpHist = getPracticalSectionAttemptHistory('input');
      expect(inpHist).toHaveLength(3);
      expect(inpHist[2].inputResult?.correctCount).toBe(7);

      const knoHist = getPracticalSectionAttemptHistory('knowledge');
      expect(knoHist).toHaveLength(1);
      expect(knoHist[0].score).toBe(80);
      expect(knoHist[0].assessmentRevision).toBe('rev-chg034');

      // 驗證備份 roundtrip 保存完整歷史
      const exported = exportCurriculumProgress(true);
      localStorage.clear();
      localStorage.setItem('curriculum_progress_v1', exported);
      const reloaded = loadCurriculumProgress();
      expect(reloaded.attemptHistory?.['lesson-f24-foundation-capstone-assessment__listening']).toHaveLength(20);
      expect(reloaded.attemptHistory?.['lesson-f24-foundation-capstone-assessment__input']).toHaveLength(3);

      // 驗證無效紀錄處理
      expect(sanitizeAssessmentAttempt(null)).toBeNull();
      expect(sanitizeAssessmentAttempt({ lessonId: '../../etc/passwd', score: 100 })).toBeNull();
    });
  });
});
