/**
 * practicalAssessmentData.ts
 *
 * Authoritative data fixtures and normalization rules for:
 * 1. Practical Listening Assessment (12 candidate auditory discrimination items)
 * 2. Japanese IME Text Input Assessment (8 candidate typing items)
 *
 * Reuses existing canonical audio in public/audio/kana/ without synthetic generation.
 */

import { LocalizedString } from '../types';
import { PracticalAssessmentSectionResult, SectionCompletionStatus } from '../../../types/assessment';

export interface PracticalListeningOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: LocalizedString;
}

export interface PracticalListeningItem {
  id: string;
  audioSrc: string;
  targetKana: string;
  targetReading: string;
  prompt: LocalizedString;
  options: PracticalListeningOption[];
  measuredCapability:
    | 'VOT_DISCRIMINATION'
    | 'PALATALIZATION'
    | 'FRICATIVE_AFFRICATE'
    | 'NASAL_DISCRIMINATION'
    | 'KANA_ACOUSTIC_IDENTIFICATION';
  pedagogicalRationale: string;
}

export interface PracticalInputItem {
  id: string;
  promptTarget: LocalizedString;
  targetKana: string;
  acceptedRomaji: string[];
  /** Non-scoring conversion hints for KANA_TEXT_ENTRY prompts (separate from score-bearing kana) */
  hintRomaji?: string[];
  rejectedRomajiWithReason?: { input: string; reason: LocalizedString }[];
  meaning: LocalizedString;
  hint: LocalizedString;
  measuredRule: string;
  mode: 'ROMAJI_ENTRY' | 'KANA_TEXT_ENTRY';
}

/**
 * 學生可見的友善聽辨構念標籤對照表
 * （誠實反映單一假名音訊辨識之實際測驗內容，不誇大為聲學物理儀器分析或全域聽力精通）
 */
export const LISTENING_CAPABILITY_DISPLAY_LABELS: Record<string, LocalizedString> = {
  VOT_DISCRIMINATION: {
    'zh-TW': '清濁音辨識',
    'zh-CN': '清浊音辨识',
    en: 'Isolated Kana Voicing Recognition',
  },
  PALATALIZATION: {
    'zh-TW': '拗音辨識',
    'zh-CN': '拗音辨识',
    en: 'Isolated Youon Kana Recognition',
  },
  FRICATIVE_AFFRICATE: {
    'zh-TW': '近音假名辨識',
    'zh-CN': '近音假名辨识',
    en: 'Isolated Similar-Consonant Kana Recognition',
  },
  NASAL_DISCRIMINATION: {
    'zh-TW': '撥音辨識',
    'zh-CN': '拨音辨识',
    en: 'Isolated Moraic Nasal (ん) Recognition',
  },
  KANA_ACOUSTIC_IDENTIFICATION: {
    'zh-TW': '假名聽辨',
    'zh-CN': '假名听辨',
    en: 'Isolated Kana Listening Recognition',
  },
};

export const SAFE_LISTENING_CAPABILITY_FALLBACK: LocalizedString = {
  'zh-TW': '孤立假名聽辨',
  'zh-CN': '孤立假名听辨',
  en: 'Isolated Kana Listening Recognition',
};

/**
 * Safely resolve a persisted listening capability enum key to a qualified learner-facing label.
 * Never exposes raw internal enum identifiers (e.g. VOT_DISCRIMINATION, NASAL_DISCRIMINATION).
 */
export function resolveListeningCapabilityLabel(
  capability: string | null | undefined,
  labelTable: Record<string, LocalizedString> = LISTENING_CAPABILITY_DISPLAY_LABELS
): LocalizedString {
  if (!capability || typeof capability !== 'string') {
    return SAFE_LISTENING_CAPABILITY_FALLBACK;
  }
  const entry = labelTable[capability];
  if (!entry || !entry['zh-TW']?.trim() || !entry.en?.trim()) {
    return SAFE_LISTENING_CAPABILITY_FALLBACK;
  }
  return entry;
}

/**
 * 12 道聽辨實戰題目清冊
 * 全數嚴格對齊既有本機合法音訊檔案，不誇大聲學對立
 */
export const PRACTICAL_LISTENING_QUESTIONS: PracticalListeningItem[] = [
  {
    id: 'q-pra-lis-01',
    audioSrc: '/audio/kana/k_ki.mp3',
    targetKana: 'き',
    targetReading: 'ki',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-01-a',
        text: 'き',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。此為無聲不送氣清塞音 [kʲi]「き」。',
          'zh-CN': '正确。此为清音不送气清塞音 [kʲi]「き」。',
          en: 'Correct. Unvoiced unaspirated stop [kʲi] "ki".',
        },
      },
      {
        id: 'opt-lis-01-b',
        text: 'ぎ',
        isCorrect: false,
        explanation: {
          'zh-TW': '錯誤。「き」為清塞音，而「ぎ」為濁塞音；本題應為清音「き」（註：單題僅測驗聽音分辨假名，不宣稱於瀏覽器端進行聲學起振時間儀器量測）。',
          'zh-CN': '错误。「き」为清塞音，而「ぎ」为浊塞音；本题应为清音「き」（注：单题仅测验听音分辨假名，不宣称于浏览器端进行声学起振时间仪器量测）。',
          en: 'Incorrect. "Gi" is the voiced counterpart of voiceless "ki"; listen for the voicing contrast in the clip.',
        },
      },
      {
        id: 'opt-lis-01-c',
        text: 'け',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音辨析錯誤。母音為 /i/ 而非 /e/。',
          'zh-CN': '元音辨析错误。元音为 /i/ 而非 /e/。',
          en: 'Incorrect vowel. The vowel is /i/, not /e/.',
        },
      },
      {
        id: 'opt-lis-01-d',
        text: 'げ',
        isCorrect: false,
        explanation: {
          'zh-TW': '雙重混淆錯誤。既非濁音亦非 /e/ 段。',
          'zh-CN': '双重混淆错误。既非浊音亦非 /e/ 段。',
          en: 'Double confusion: neither voiced nor /e/ row.',
        },
      },
    ],
    measuredCapability: 'VOT_DISCRIMINATION',
    pedagogicalRationale: '單一孤立假名聽辨：區分「き」與清濁／母音干擾項（不代表聲學 VOT 儀器量測）',
  },
  {
    id: 'q-pra-lis-02',
    audioSrc: '/audio/kana/k_chi.mp3',
    targetKana: 'ち',
    targetReading: 'chi',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-02-a',
        text: 'ち',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。此為舌尖硬顎破擦音 [t͡ɕi]「ち」。',
          'zh-CN': '正确。此为舌尖硬腭破擦音 [t͡ɕi]「ち」。',
          en: 'Correct. Alveolo-palatal affricate [t͡ɕi] "chi".',
        },
      },
      {
        id: 'opt-lis-02-b',
        text: 'じ',
        isCorrect: false,
        explanation: {
          'zh-TW': '濁音混淆。「じ」為濁破擦/擦音 [d͡ʑi]，本音檔為無聲清音。',
          'zh-CN': '浊音混淆。「じ」为浊破擦/擦音 [d͡ʑi]，本音频文件为无声清音。',
          en: 'Voicing error. "Ji" is voiced [d͡ʑi].',
        },
      },
      {
        id: 'opt-lis-02-c',
        text: 'ぢ',
        isCorrect: false,
        explanation: {
          'zh-TW': '四つ仮名混淆。「ぢ」在現代語中發音同濁音「じ」，非清音。',
          'zh-CN': '四つ仮名混淆。「ぢ」在现代语中发音同浊音「じ」，非清音。',
          en: 'Yotsugana confusion. "Di/ji" is voiced in modern Tokyo Japanese.',
        },
      },
      {
        id: 'opt-lis-02-d',
        text: 'し',
        isCorrect: false,
        explanation: {
          'zh-TW': '塞擦音 vs 擦音混淆。「し」為純擦音 [ɕi]，缺乏起音的完全閉塞。',
          'zh-CN': '塞擦音 vs 擦音混淆。「し」为纯擦音 [ɕi]，缺乏起音的完全闭塞。',
          en: 'Affricate vs fricative confusion. "Shi" lacks the initial closure.',
        },
      },
    ],
    measuredCapability: 'FRICATIVE_AFFRICATE',
    pedagogicalRationale: '單一孤立假名聽辨：辨識「ち」並區分濁音／近音干擾項（非全域破擦音聲學精通量測）',
  },
  {
    id: 'q-pra-lis-03',
    audioSrc: '/audio/kana/k_sa.mp3',
    targetKana: 'さ',
    targetReading: 'sa',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-03-a',
        text: 'さ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。齒齦清摩擦音 [sa]「さ」。',
          'zh-CN': '正确。齿龈清摩擦音 [sa]「さ」。',
          en: 'Correct. Alveolar voiceless fricative [sa] "sa".',
        },
      },
      {
        id: 'opt-lis-03-b',
        text: 'た',
        isCorrect: false,
        explanation: {
          'zh-TW': '調音方式混淆。「た」為閉塞爆破音 [ta]，非持續摩擦音。',
          'zh-CN': '调音方式混淆。「た」为闭塞爆破音 [ta]，非持续摩擦音。',
          en: 'Manner of articulation error. "Ta" is a stop [ta].',
        },
      },
      {
        id: 'opt-lis-03-c',
        text: 'ち',
        isCorrect: false,
        explanation: {
          'zh-TW': '音節混淆。「ち」為破擦音 [tɕi]，母音為 /i/。',
          'zh-CN': '音节混淆。「ち」为破擦音 [tɕi]，元音为 /i/。',
          en: 'Syllable confusion. "Chi" is an affricate with vowel /i/.',
        },
      },
      {
        id: 'opt-lis-03-d',
        text: 'は',
        isCorrect: false,
        explanation: {
          'zh-TW': '調音部位混淆。「は」為喉壁擦音 [ha]，齒齦摩擦能量明顯不同。',
          'zh-CN': '调音部位混淆。「は」为喉壁擦音 [ha]，齿龈摩擦能量明显不同。',
          en: 'Place error. "Ha" is a glottal fricative [ha].',
        },
      },
    ],
    measuredCapability: 'FRICATIVE_AFFRICATE',
    pedagogicalRationale: '單一孤立假名聽辨：辨識「さ」並區分近音干擾項（非廣域聲學對比量測）',
  },
  {
    id: 'q-pra-lis-04',
    audioSrc: '/audio/kana/kp_pa.mp3',
    targetKana: 'ぱ',
    targetReading: 'pa',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-04-a',
        text: 'ぱ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。雙唇無聲破裂音（半濁音）[pa]「ぱ」。',
          'zh-CN': '正确。双唇无声破裂音（半浊音）[pa]「ぱ」。',
          en: 'Correct. Voiceless bilabial stop [pa] "pa".',
        },
      },
      {
        id: 'opt-lis-04-b',
        text: 'ば',
        isCorrect: false,
        explanation: {
          'zh-TW': '清濁音混淆。「ば」為對應的濁塞音 [ba]，本音檔為清音（半濁音）「ぱ」。',
          'zh-CN': '清浊音混淆。「ば」为对应的浊塞音 [ba]，本音频为清音（半浊音）「ぱ」。',
          en: 'Voicing error. "Ba" is a voiced stop [ba], whereas this clip is voiceless [pa].',
        },
      },
      {
        id: 'opt-lis-04-c',
        text: 'ま',
        isCorrect: false,
        explanation: {
          'zh-TW': '鼻音混淆。「ま」為雙唇鼻音 [ma]，氣流由鼻腔流出。',
          'zh-CN': '鼻音混淆。「ま」为双唇鼻音 [ma]，气流由鼻腔流出。',
          en: 'Nasal confusion. "Ma" is a bilabial nasal [ma].',
        },
      },
      {
        id: 'opt-lis-04-d',
        text: 'は',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音行混淆。「は」為喉音 [ha]，無雙唇閉塞過程。',
          'zh-CN': '元音行混淆。「は」为喉音 [ha]，无双唇闭塞过程。',
          en: 'Consonant row confusion. "Ha" has no bilabial closure.',
        },
      },
    ],
    measuredCapability: 'VOT_DISCRIMINATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識半濁音「ぱ」並區分「ば／ま／は」（不代表聲學 VOT 儀器量測）',
  },
  {
    id: 'q-pra-lis-05',
    audioSrc: '/audio/kana/k_tsu.mp3',
    targetKana: 'ツ',
    targetReading: 'tsu',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-05-a',
        text: 'ツ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。齒齦破擦音 [tsɯᵝ]「ツ」。',
          'zh-CN': '正确。齿龈破擦音 [tsɯᵝ]「ツ」。',
          en: 'Correct. Alveolar affricate [tsɯᵝ] "tsu".',
        },
      },
      {
        id: 'opt-lis-05-b',
        text: 'シ',
        isCorrect: false,
        explanation: {
          'zh-TW': '易混片假名聽辨錯誤。「シ」為顎化擦音 [ɕi]，與「ツ」在發音及筆劃上皆為對比組。',
          'zh-CN': '易混片假名听辨错误。「シ」为颚化擦音 [ɕi]，与「ツ」在发音及笔画上皆为对比组。',
          en: 'Confusion with "shi" [ɕi].',
        },
      },
      {
        id: 'opt-lis-05-c',
        text: 'ス',
        isCorrect: false,
        explanation: {
          'zh-TW': '破擦音 vs 擦音混淆。「ス」為純齒齦擦音 [sɯᵝ]，無前置閉塞。',
          'zh-CN': '破擦音 vs 擦音混淆。「ス」为纯齿龈擦音 [sɯᵝ]，无前置闭塞。',
          en: 'Affricate vs fricative confusion. "Su" is [sɯᵝ].',
        },
      },
      {
        id: 'opt-lis-05-d',
        text: 'チ',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音混淆。「チ」母音為 /i/，音節為 [tɕi]。',
          'zh-CN': '元音混淆。「チ」元音为 /i/，音节为 [tɕi]。',
          en: 'Vowel error. "Chi" has vowel /i/.',
        },
      },
    ],
    measuredCapability: 'KANA_ACOUSTIC_IDENTIFICATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識易混淆片假名「ツ」與干擾項「シ／ス／チ」',
  },
  {
    id: 'q-pra-lis-06',
    audioSrc: '/audio/kana/k_n.mp3',
    targetKana: 'ン',
    targetReading: 'n',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-06-a',
        text: 'ン',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。獨立一拍撥音「ン」（此處為單獨發音之小舌鼻音 [ɴ]）。',
          'zh-CN': '正确。独立一拍拨音「ン」（此处为单独发音之小舌鼻音 [ɴ]）。',
          en: 'Correct. Moraic nasal "n" [ɴ].',
        },
      },
      {
        id: 'opt-lis-06-b',
        text: 'ソ',
        isCorrect: false,
        explanation: {
          'zh-TW': '字形易混假名混淆。「ソ」帶有母音 [so]，非純鼻音。',
          'zh-CN': '字形易混假名混淆。「ソ」带有元音 [so]，非纯鼻音。',
          en: 'Confused with "so", which contains a vowel.',
        },
      },
      {
        id: 'opt-lis-06-c',
        text: 'リ',
        isCorrect: false,
        explanation: {
          'zh-TW': '彈舌音混淆。「リ」為齒齦閃音加母音 [ɾi]。',
          'zh-CN': '弹舌音混淆。「リ」为齿龈闪音加元音 [ɾi]。',
          en: 'Flap confusion. "Ri" is [ɾi].',
        },
      },
      {
        id: 'opt-lis-06-d',
        text: 'ノ',
        isCorrect: false,
        explanation: {
          'zh-TW': '鼻音直音混淆。「ノ」為帶有母音 /o/ 的直行假名 [no]。',
          'zh-CN': '鼻音直音混淆。「ノ」为带有元音 /o/ 的直行假名 [no]。',
          en: 'Syllable confusion. "No" includes vowel /o/.',
        },
      },
    ],
    measuredCapability: 'NASAL_DISCRIMINATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立撥音「ン」（僅測驗孤立假名辨識，非環境同化）',
  },
  {
    id: 'q-pra-lis-07',
    audioSrc: '/audio/kana/hy_kya.mp3',
    targetKana: 'きゃ',
    targetReading: 'kya',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-07-a',
        text: 'きゃ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。顎化開拗音 1 Mora [kʲa]「きゃ」。',
          'zh-CN': '正确。颚化开拗音 1 Mora [kʲa]「きゃ」。',
          en: 'Correct. Palatalized contracted sound [kʲa] "kya".',
        },
      },
      {
        id: 'opt-lis-07-b',
        text: 'か',
        isCorrect: false,
        explanation: {
          'zh-TW': '拗音直音化錯誤。直音「か」[ka] 缺少中間的硬顎化介音。',
          'zh-CN': '拗音直音化错误。直音「か」[ka] 缺少中间的硬腭化介音。',
          en: 'Missing palatalization. "Ka" is an unpalatalized direct sound.',
        },
      },
      {
        id: 'opt-lis-07-c',
        text: 'き',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音錯誤。「き」母音為 /i/，音節為 [kʲi]。',
          'zh-CN': '元音错误。「き」元音为 /i/，音节为 [kʲi]。',
          en: 'Vowel error. "Ki" has vowel /i/.',
        },
      },
      {
        id: 'opt-lis-07-d',
        text: 'きゃあ',
        isCorrect: false,
        explanation: {
          'zh-TW': '拍數切分錯誤。本題為單拍 1 Mora 拗音，非雙拍長音「きゃあ」。',
          'zh-CN': '拍数切分错误。本题为单拍 1 Mora 拗音，非双拍长音「きゃあ」。',
          en: 'Mora count error. This is a single 1-mora syllable, not prolonged.',
        },
      },
    ],
    measuredCapability: 'PALATALIZATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立拗音「きゃ」並區分直音與長音干擾項',
  },
  {
    id: 'q-pra-lis-08',
    audioSrc: '/audio/kana/hy_gyo.mp3',
    targetKana: 'ぎょ',
    targetReading: 'gyo',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-08-a',
        text: 'ぎょ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。濁音顎化開拗音 1 Mora [ɡʲo]「ぎょ」。',
          'zh-CN': '正确。浊音颚化开拗音 1 Mora [ɡʲo]「ぎょ」。',
          en: 'Correct. Voiced palatalized sound [ɡʲo] "gyo".',
        },
      },
      {
        id: 'opt-lis-08-b',
        text: 'ご',
        isCorrect: false,
        explanation: {
          'zh-TW': '拗音直音化錯誤。「ご」為純軟顎濁塞音 [ɡo]，無顎化。',
          'zh-CN': '拗音直音化错误。「ご」为纯软腭浊塞音 [ɡo]，无颚化。',
          en: 'Missing palatalization. "Go" is [ɡo].',
        },
      },
      {
        id: 'opt-lis-08-c',
        text: 'ぎ',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音錯誤。「ぎ」母音為 /i/。',
          'zh-CN': '元音错误。「ぎ」元音为 /i/。',
          en: 'Vowel error. "Gi" ends in /i/.',
        },
      },
      {
        id: 'opt-lis-08-d',
        text: 'じょ',
        isCorrect: false,
        explanation: {
          'zh-TW': '子音行混淆。「じょ」為舌面破擦音 [d͡ʑo]，非軟顎音。',
          'zh-CN': '辅音行混淆。「じょ」为舌面破擦音 [d͡ʑo]，非软腭音。',
          en: 'Consonant row confusion. "Jo" is affricate [d͡ʑo].',
        },
      },
    ],
    measuredCapability: 'PALATALIZATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立濁拗音「ぎょ」並區分直音干擾項',
  },
  {
    id: 'q-pra-lis-09',
    audioSrc: '/audio/kana/hy_ju.mp3',
    targetKana: 'じゅ',
    targetReading: 'ju',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-09-a',
        text: 'じゅ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。濁音齒齦硬顎塞擦拗音 1 Mora [d͡ʑɯᵝ]「じゅ」。',
          'zh-CN': '正确。浊音齿龈硬腭塞擦拗音 1 Mora [d͡ʑɯᵝ]「じゅ」。',
          en: 'Correct. Voiced affricate contracted sound [d͡ʑɯᵝ] "ju".',
        },
      },
      {
        id: 'opt-lis-09-b',
        text: 'ず',
        isCorrect: false,
        explanation: {
          'zh-TW': '直音擦音混淆。「ず」為齒齦濁摩擦音 [zɯᵝ]，非顎化塞擦音。',
          'zh-CN': '直音擦音混淆。「ず」为齿龈浊摩擦音 [zɯᵝ]，非颚化塞擦音。',
          en: 'Fricative error. "Zu" is [zɯᵝ].',
        },
      },
      {
        id: 'opt-lis-09-c',
        text: 'じ',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音混淆。「じ」母音為 /i/。',
          'zh-CN': '元音混淆。「じ」元音为 /i/。',
          en: 'Vowel error. "Ji" has vowel /i/.',
        },
      },
      {
        id: 'opt-lis-09-d',
        text: 'づ',
        isCorrect: false,
        explanation: {
          'zh-TW': '四つ仮名混淆。「づ」現代發音同「ず」[zɯᵝ]，非拗音。',
          'zh-CN': '四つ仮名混淆。「づ」现代发音同「ず」[zɯᵝ]，非拗音。',
          en: 'Yotsugana confusion. "Zu/du" is non-contracted.',
        },
      },
    ],
    measuredCapability: 'PALATALIZATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立濁拗音「じゅ」並區分「ず／じ／づ」',
  },
  {
    id: 'q-pra-lis-10',
    audioSrc: '/audio/kana/hy_pyo.mp3',
    targetKana: 'ぴょ',
    targetReading: 'pyo',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-10-a',
        text: 'ぴょ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。半濁音顎化開拗音 1 Mora [pʲo]「ぴょ」。',
          'zh-CN': '正确。半浊音颚化开拗音 1 Mora [pʲo]「ぴょ」。',
          en: 'Correct. Semi-voiced palatalized sound [pʲo] "pyo".',
        },
      },
      {
        id: 'opt-lis-10-b',
        text: 'びょ',
        isCorrect: false,
        explanation: {
          'zh-TW': '濁音混淆。「びょ」為帶聲濁拗音 [bʲo]，本音檔為無聲半濁音。',
          'zh-CN': '浊音混淆。「びょ」为带声浊拗音 [bʲo]，本音频文件为无声半浊音。',
          en: 'Voicing error. "Byo" is voiced [bʲo].',
        },
      },
      {
        id: 'opt-lis-10-c',
        text: 'ぽ',
        isCorrect: false,
        explanation: {
          'zh-TW': '直音混淆。「ぽ」為直音 [po]，無中間顎化。',
          'zh-CN': '直音混淆。「ぽ」为直音 [po]，无中间颚化。',
          en: 'Direct sound error. "Po" lacks palatalization.',
        },
      },
      {
        id: 'opt-lis-10-d',
        text: 'ぼ',
        isCorrect: false,
        explanation: {
          'zh-TW': '濁直音混淆。「ぼ」為濁直音 [bo]。',
          'zh-CN': '浊直音混淆。「ぼ」为浊直音 [bo]。',
          en: 'Voiced direct sound error. "Bo" is [bo].',
        },
      },
    ],
    measuredCapability: 'PALATALIZATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立半濁拗音「ぴょ」並區分「びょ／ぽ／ぼ」',
  },
  {
    id: 'q-pra-lis-11',
    audioSrc: '/audio/kana/k_ra.mp3',
    targetKana: 'ら',
    targetReading: 'ra',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-11-a',
        text: 'ら',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。齒齦閃音/彈舌音 [ɾa]「ら」。',
          'zh-CN': '正确。齿龈闪音/弹舌音 [ɾa]「ら」。',
          en: 'Correct. Alveolar flap [ɾa] "ra".',
        },
      },
      {
        id: 'opt-lis-11-b',
        text: 'だ',
        isCorrect: false,
        explanation: {
          'zh-TW': '塞音混淆。「だ」為完全閉塞之濁塞音 [da]，非舌尖輕彈。',
          'zh-CN': '塞音混淆。「だ」为完全闭塞之浊塞音 [da]，非舌尖轻弹。',
          en: 'Stop confusion. "Da" is a full stop [da].',
        },
      },
      {
        id: 'opt-lis-11-c',
        text: 'な',
        isCorrect: false,
        explanation: {
          'zh-TW': '鼻音混淆。「な」為鼻音 [na]。',
          'zh-CN': '鼻音混淆。「な」为鼻音 [na]。',
          en: 'Nasal confusion. "Na" is [na].',
        },
      },
      {
        id: 'opt-lis-11-d',
        text: 'わ',
        isCorrect: false,
        explanation: {
          'zh-TW': '半母音混淆。「わ」為雙唇軟顎半母音 [ɰa]。',
          'zh-CN': '半元音混淆。「わ」为双唇软腭半元音 [ɰa]。',
          en: 'Approximant confusion. "Wa" is [ɰa].',
        },
      },
    ],
    measuredCapability: 'KANA_ACOUSTIC_IDENTIFICATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立假名「ら」並區分「だ／な／わ」',
  },
  {
    id: 'q-pra-lis-12',
    audioSrc: '/audio/kana/k_fu.mp3',
    targetKana: 'ふ',
    targetReading: 'fu',
    prompt: {
      'zh-TW': '請點擊播放音訊，聽辨並選出所發出的正確假名：',
      'zh-CN': '请点击播放音讯，听辨并选出所发出的正确假名：',
      en: 'Listen to the audio clip and select the correct kana heard:',
    },
    options: [
      {
        id: 'opt-lis-12-a',
        text: 'ふ',
        isCorrect: true,
        explanation: {
          'zh-TW': '正確。雙唇清擦音 [ɸɯᵝ]「ふ」。',
          'zh-CN': '正确。双唇清擦音 [ɸɯᵝ]「ふ」。',
          en: 'Correct. Bilabial fricative [ɸɯᵝ] "fu".',
        },
      },
      {
        id: 'opt-lis-12-b',
        text: 'う',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音直音混淆。「う」為純扁唇母音 [ɯᵝ]，前方無雙唇微隙摩擦氣流。',
          'zh-CN': '元音直音混淆。「う」为纯扁唇元音 [ɯᵝ]，前方无双唇微隙摩擦气流。',
          en: 'Pure vowel confusion. "U" lacks the bilabial fricative onset.',
        },
      },
      {
        id: 'opt-lis-12-c',
        text: 'ほ',
        isCorrect: false,
        explanation: {
          'zh-TW': '母音混淆。「ほ」母音為 /o/。',
          'zh-CN': '元音混淆。「ほ」元音为 /o/。',
          en: 'Vowel error. "Ho" has vowel /o/.',
        },
      },
      {
        id: 'opt-lis-12-d',
        text: 'む',
        isCorrect: false,
        explanation: {
          'zh-TW': '鼻音混淆。「む」為雙唇鼻音 [mɯᵝ]。',
          'zh-CN': '鼻音混淆。「む」为双唇鼻音 [mɯᵝ]。',
          en: 'Nasal confusion. "Mu" is [mɯᵝ].',
        },
      },
    ],
    measuredCapability: 'KANA_ACOUSTIC_IDENTIFICATION',
    pedagogicalRationale: '單一孤立假名聽辨：辨識孤立假名「ふ」並區分「う／ほ／む」',
  },
];

/**
 * 8 道日語輸入法實打題目清冊
 * 嚴格以實際日語 IME 轉換規則為準，排除未經相容驗證的誤答序列
 */
export const PRACTICAL_INPUT_QUESTIONS: PracticalInputItem[] = [
  {
    id: 'q-pra-inp-01',
    promptTarget: {
      'zh-TW': '請輸入基礎母音「お」',
      'zh-CN': '请输入基础元音「お」',
      en: 'Type the basic vowel "お"',
    },
    targetKana: 'お',
    acceptedRomaji: ['o', 'お'],
    meaning: { 'zh-TW': '基礎母音',
    'zh-CN': '基础元音', en: 'Basic vowel' },
    hint: { 'zh-TW': '直接鍵入英文字母「o」',
    'zh-CN': '直接键入英文字母「o」', en: 'Type letter "o"' },
    measuredRule: 'SINGLE_VOWEL',
    mode: 'ROMAJI_ENTRY',
  },
  {
    id: 'q-pra-inp-02',
    promptTarget: {
      'zh-TW': '請輸入平假名「し」',
      'zh-CN': '请输入平假名「し」',
      en: 'Type hiragana "し"',
    },
    targetKana: 'し',
    acceptedRomaji: ['shi', 'si', 'し'],
    rejectedRomajiWithReason: [
      {
        input: 'ci',
        reason: {
          'zh-TW': '「ci」並非日語羅馬字常見標準輸入碼（さ行「し」請使用「shi」或「si」）。',
          'zh-CN': '「ci」并非日语罗马字常见标准输入码（さ行「し」请使用「shi」或「si」）。',
          en: '"ci" is not a standard Romaji IME key sequence for し (use "shi" or "si").',
        },
      },
    ],
    meaning: { 'zh-TW': 'さ行假名',
    'zh-CN': 'さ行假名', en: 'Sa-row kana' },
    hint: { 'zh-TW': '黑本式鍵入「shi」，或訓令式鍵入「si」',
    'zh-CN': '黑本式键入「shi」，或训令式键入「si」', en: 'Type "shi" or "si"' },
    measuredRule: 'POLYPHONIC_VARIATION',
    mode: 'ROMAJI_ENTRY',
  },
  {
    id: 'q-pra-inp-03',
    promptTarget: {
      'zh-TW': '請輸入齒齦破擦音「つ」',
      'zh-CN': '请输入齿龈破擦音「つ」',
      en: 'Type hiragana "つ"',
    },
    targetKana: 'つ',
    acceptedRomaji: ['tsu', 'tu', 'つ'],
    meaning: { 'zh-TW': 'た行假名',
    'zh-CN': 'た行假名', en: 'Ta-row kana' },
    hint: { 'zh-TW': '黑本式鍵入「tsu」，或訓令式鍵入「tu」',
    'zh-CN': '黑本式键入「tsu」，或训令式键入「tu」', en: 'Type "tsu" or "tu"' },
    measuredRule: 'POLYPHONIC_VARIATION',
    mode: 'ROMAJI_ENTRY',
  },
  {
    id: 'q-pra-inp-04',
    promptTarget: {
      'zh-TW': '請輸入濁音「だ」',
      'zh-CN': '请输入浊音「だ」',
      en: 'Type voiced kana "だ"',
    },
    targetKana: 'だ',
    acceptedRomaji: ['da', 'だ'],
    meaning: { 'zh-TW': 'だ行濁音',
    'zh-CN': 'だ行浊音', en: 'Da-row voiced kana' },
    hint: { 'zh-TW': '直接鍵入「da」',
    'zh-CN': '直接键入「da」', en: 'Type "da"' },
    measuredRule: 'VOICED_CONSONANT',
    mode: 'ROMAJI_ENTRY',
  },
  {
    id: 'q-pra-inp-05',
    promptTarget: {
      'zh-TW': '請輸入促音詞「きって」（切手/郵票）',
      'zh-CN': '请输入促音词「きって」（切手/邮票）',
      en: 'Type sokuon word "きって" (stamp)',
    },
    targetKana: 'きって',
    acceptedRomaji: ['kitte', 'kixtute', 'kiltute', 'kixtsute', 'きって'],
    rejectedRomajiWithReason: [
      {
        input: 'kit-te',
        reason: {
          'zh-TW': '鍵入減號「-」會產生長音符號「きｔーて」，無法正確產生促音「っ」。',
          'zh-CN': '键入减号「-」会产生长音符号「きｔーて」，无法正确产生促音「っ」。',
          en: 'Using hyphen produces a prolonged vowel mark, not sokuon.',
        },
      },
    ],
    meaning: { 'zh-TW': '郵票',
    'zh-CN': '邮票', en: 'Postal stamp' },
    hint: { 'zh-TW': '促音雙寫下個子音 t：鍵入「kitte」，或以小假名「kixtsute」輸入',
    'zh-CN': '促音双写下个辅音 t：键入「kitte」，或以小假名「kixtsute」输入', en: 'Double consonant "t": "kitte" or small tsu "kixtsute"' },
    measuredRule: 'SOKUON_GEMINATION',
    mode: 'ROMAJI_ENTRY',
  },
  {
    id: 'q-pra-inp-06',
    promptTarget: {
      'zh-TW': '請輸入拗音詞「きょう」（今日/今天）',
      'zh-CN': '请输入拗音词「きょう」（今日/今天）',
      en: 'Type youon word "きょう" (today)',
    },
    targetKana: 'きょう',
    acceptedRomaji: ['kyou', 'kixyou', 'kilyou', 'きょう'],
    meaning: { 'zh-TW': '今天',
    'zh-CN': '今天', en: 'Today' },
    hint: { 'zh-TW': '直接鍵入拗音「kyou」，或小假名「kixyou」',
    'zh-CN': '直接键入拗音「kyou」，或小假名「kixyou」', en: 'Type contracted sound "kyou" or "kixyou"' },
    measuredRule: 'YOUON_CONTRACTION',
    mode: 'ROMAJI_ENTRY',
  },
  {
    id: 'q-pra-inp-07',
    promptTarget: {
      'zh-TW': '請以日語輸入法鍵入外來語長音詞「ケーキ」（蛋糕）',
      'zh-CN': '请以日语输入法键入外来语长音词「ケーキ」（蛋糕）',
      en: 'Type loanword with prolonged sound "ケーキ" (cake)',
    },
    targetKana: 'ケーキ',
    acceptedRomaji: ['ケーキ'],
    hintRomaji: ['ke-ki'],
    rejectedRomajiWithReason: [
      {
        input: 'けーき',
        reason: {
          'zh-TW': '「ケーキ」為外來語片假名，鍵入「ke-ki」後應按空白鍵轉換為片假名「ケーキ」，不可直接送出平假名「けーき」。',
          'zh-CN': '「ケーキ」为外来语片假名，键入「ke-ki」后应按空白键转换为片假名「ケーキ」，不可直接送出平假名「けーき」。',
          en: '"ケーキ" is a katakana loanword. You must convert to katakana "ケーキ", not submit hiragana "けーき".',
        },
      },
      {
        input: 'keki',
        reason: {
          'zh-TW': '長音符遺漏。外來語長音符號需鍵入減號「-」（ke-ki）。',
          'zh-CN': '长音符遗漏。外来语长音符号需键入减号「-」（ke-ki）。',
          en: 'Missing long vowel mark. Loanword prolonged sound requires hyphen "-" (ke-ki).',
        },
      },
    ],
    meaning: { 'zh-TW': '蛋糕',
    'zh-CN': '蛋糕', en: 'Cake' },
    hint: { 'zh-TW': '長音符使用減號「-」：鍵入「ke-ki」後轉換為片假名「ケーキ」',
    'zh-CN': '长音符使用减号「-」：键入「ke-ki」后转换为片假名「ケーキ」', en: 'Use hyphen for prolonged mark: type "ke-ki" and convert to katakana' },
    measuredRule: 'LOANWORD_LONG_VOWEL',
    mode: 'KANA_TEXT_ENTRY',
  },
  {
    id: 'q-pra-inp-08',
    promptTarget: {
      'zh-TW': '請以日語輸入法鍵入外來語特殊小假名詞「パーティー」（派對）',
      'zh-CN': '请以日语输入法键入外来语特殊小假名词「パーティー」（派对）',
      en: 'Type loanword extended word "パーティー" (party)',
    },
    targetKana: 'パーティー',
    acceptedRomaji: ['パーティー'],
    hintRomaji: ['pa-thi-', 'pa-texi-', 'pa-teli-'],
    rejectedRomajiWithReason: [
      {
        input: 'pa-ti-',
        reason: {
          'zh-TW': '在標準日語輸入法中，「ti」轉換為平假名「ち」，輸入「pa-ti-」會產生「パーちー」，無法產生外來語小假名「ティ」。',
          'zh-CN': '在标准日语输入法中，「ti」转换为平假名「ち」，输入「pa-ti-」会产生「パーちー」，无法产生外来语小假名「ティ」。',
          en: 'In standard Japanese IMEs, "ti" yields "ち", so "pa-ti-" yields "パーちー", not "パーティー".',
        },
      },
      {
        input: 'ぱーてぃー',
        reason: {
          'zh-TW': '「パーティー」為外來語片假名，鍵入後應轉換為片假名「パーティー」，而非平假名「ぱーてぃー」。',
          'zh-CN': '「パーティー」为外来语片假名，键入后应转换为片假名「パーティー」，而非平假名「ぱーてぃー」。',
          en: '"パーティー" is a katakana loanword; convert to katakana, not hiragana "ぱーてぃー".',
        },
      },
    ],
    meaning: { 'zh-TW': '派對/宴會',
    'zh-CN': '派对/宴会', en: 'Party' },
    hint: { 'zh-TW': '外來語「ティ」需鍵入「thi」或「texi」：鍵入「pa-thi-」後轉換為片假名',
    'zh-CN': '外来语「ティ」需键入「thi」或「texi」：键入「pa-thi-」后转换为片假名', en: 'Type "thi" for "ティ": "pa-thi-" or "pa-texi-"' },
    measuredRule: 'EXTENDED_SMALL_KANA',
    mode: 'KANA_TEXT_ENTRY',
  },
];

/**
 * 輸入文字清洗與正規化器
 * 1. 執行 Unicode NFC 正規化（保持假名與濁點合成）
 * 2. 去除前後空白
 * 3. 羅馬字統一小寫
 */
export function normalizeJapaneseInput(raw: string): string {
  if (!raw || typeof raw !== 'string') return '';
  return raw.normalize('NFC').trim();
}

/**
 * 驗證輸入內容是否符合目標題目之合規序列
 */
export function validateJapaneseInput(
  rawInput: string,
  item: PracticalInputItem
): { isCorrect: boolean; feedbackReason?: LocalizedString } {
  const normalized = normalizeJapaneseInput(rawInput);
  if (!normalized) {
    return {
      isCorrect: false,
      feedbackReason: {
        'zh-TW': '請輸入答案。',
        'zh-CN': '请输入答案。',
        en: 'Please enter an answer.',
      },
    };
  }

  const lower = normalized.toLowerCase();

  // 1. 檢查是否命中明確拒絕的誤答清單（如 pa-ti-）
  if (item.rejectedRomajiWithReason) {
    const rejectedMatch = item.rejectedRomajiWithReason.find(
      (r) => r.input.toLowerCase() === lower
    );
    if (rejectedMatch) {
      return {
        isCorrect: false,
        feedbackReason: rejectedMatch.reason,
      };
    }
  }

  // 2. 在 KANA_TEXT_ENTRY 模式下，只接受轉換後之目標假名（不可將未轉換的提示羅馬字直接計為通過）
  if (item.mode === 'KANA_TEXT_ENTRY') {
    const isAsciiOnly = /^[\x00-\x7F]+$/.test(normalized);
    if (isAsciiOnly) {
      return {
        isCorrect: false,
        feedbackReason: {
          'zh-TW': `此題為日文假名輸入題，請切換日語輸入法將轉換提示「${(item.hintRomaji ?? [])[0] ?? item.targetKana}」轉換並確認為「${item.targetKana}」後送出，不可直接送出未轉換的羅馬字。`,
          'zh-CN': `此题为日文假名输入题，请切换日语输入法将转换提示「${(item.hintRomaji ?? [])[0] ?? item.targetKana}」转换并确认为「${item.targetKana}」后发送，不可直接发送未转换的罗马字。`,
          en: `This item requires converted Japanese kana (${item.targetKana}). Switch your IME to Japanese and convert rather than submitting raw ASCII Romaji.`,
        },
      };
    }
  }

  // 3. 檢查是否符合認可序列（ROMAJI_ENTRY 可輸入羅馬字或假名；KANA_TEXT_ENTRY 僅包含目標假名）
  const matches = item.acceptedRomaji.some((accepted) => {
    const accNorm = accepted.normalize('NFC').trim();
    return lower === accNorm.toLowerCase() || normalized === accNorm;
  });

  if (matches) {
    return { isCorrect: true };
  }

  return {
    isCorrect: false,
    feedbackReason: {
      'zh-TW': `輸入未匹配。正確輸入參考：${item.acceptedRomaji[0]}`,
      'zh-CN': `输入未匹配。正确输入参考：${item.acceptedRomaji[0]}`,
      en: `Input does not match. Expected: ${item.acceptedRomaji[0]}`,
    },
  };
}

export function validatePracticalListeningItem(item: PracticalListeningItem): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!item.id) errors.push('PracticalListeningItem missing id');
  if (!item.audioSrc || !item.audioSrc.startsWith('/audio/')) errors.push(`${item.id}: invalid audioSrc`);
  if (!item.targetKana || !item.targetReading) errors.push(`${item.id}: missing targetKana or targetReading`);
  if (!item.prompt?.['zh-TW'] || !item.prompt?.en) errors.push(`${item.id}: missing localized prompt`);
  const correctCount = item.options.filter((o) => o.isCorrect).length;
  if (correctCount !== 1) errors.push(`${item.id}: expected 1 correct option, got ${correctCount}`);
  return { valid: errors.length === 0, errors };
}

export function validatePracticalInputItem(item: PracticalInputItem): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!item.id) errors.push('PracticalInputItem missing id');
  if (!item.targetKana) errors.push(`${item.id}: missing targetKana`);
  if (!item.acceptedRomaji || item.acceptedRomaji.length === 0) errors.push(`${item.id}: empty acceptedRomaji`);
  if (item.mode !== 'ROMAJI_ENTRY' && item.mode !== 'KANA_TEXT_ENTRY') errors.push(`${item.id}: invalid mode`);
  if (!item.promptTarget?.['zh-TW'] || !item.promptTarget?.en) errors.push(`${item.id}: missing promptTarget`);
  return { valid: errors.length === 0, errors };
}
