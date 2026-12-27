/**
 * Foundation Curriculum 24-Lesson Authoritative Blueprint
 *
 * 單一真實資料來源 (Single Source of Truth)：
 * 同時供驗證腳本 (scripts/validate-curriculum-blueprint.mjs) 與前台課程目錄 (Catalog UI) 引用。
 * 包含 6 大教學模組、24 個微型單元與 81 個自主語言學知識點映射。
 *
 * 狀態規則：
 * - 6 門實際已編撰課程 (F01, F02, F03, F04, F16, F19)：reviewStatus 為 'PENDING_REVIEW'
 * - 其餘 18 門大綱規劃課程：reviewStatus 為 'PLANNED'
 */

export interface LocalizedString {
  'zh-TW': string;
  'zh-CN'?: string;
  en: string;
  ja?: string;
}

export interface BlueprintLesson {
  code: string; // 'F01' ~ 'F24'
  id: string; // 歷史或基準 ID
  canonicalLessonId?: string; // 權威不可變識別碼 (若已編撰)
  legacyIds?: string[];
  module: number; // 1 ~ 6
  title: LocalizedString;
  durationMinutes: number;
  canDo: string;
  knowledgePointIds: string[];
  legacyUnitIds: string[];
  practiceLinks: string[];
  reviewStatus: 'PENDING_REVIEW' | 'PLANNED' | 'DRAFT';
  isPilot?: boolean;
}

export interface BlueprintModule {
  id: number;
  code: string;
  title: LocalizedString;
  description: LocalizedString;
  lessonCodes: string[];
}

export const FOUNDATION_MODULES: BlueprintModule[] = [
  {
    id: 1,
    code: 'MOD-01',
    title: {
      'zh-TW': '模組一：日語文字體系與語音律動基礎',
      'zh-CN': '模块一：日语文字体系与语音律动基础',
      en: 'Module 1: Japanese Writing Systems & Phonological Timing',
      ja: 'モジュール1：文字体系と音声リズムの基礎',
    },
    description: {
      'zh-TW': '解構漢字、假名與羅馬字三位一體分工，掌握五大純母音口型與拍等時性節奏基準。',
      'zh-CN': '解构汉字、假名与罗马字三位一体分工，掌握五大纯元音口型与拍等时性节奏基准。',
      en: 'Master tripartite orthography, the five pure vowel postures, and moraic isochronous rhythm.',
    },
    lessonCodes: ['F01', 'F02', 'F03', 'F04'],
  },
  {
    id: 2,
    code: 'MOD-02',
    title: {
      'zh-TW': '模組二：平假名音韻與手寫筆勢體系',
      'zh-CN': '模块二：平假名音韵与手写笔势体系',
      en: 'Module 2: Hiragana Phonology & Calligraphic Stroke Dynamics',
      ja: 'モジュール2：平仮名の音韻と筆勢構造体系',
    },
    description: {
      'zh-TW': '精通 46 個平假名之草書源流、重心平衡、不送氣清音與閃音調音技巧。',
      'zh-CN': '精通 46 个平假名之草书源流、重心平衡、不送气清音与闪音调音技巧。',
      en: 'Master all 46 Hiragana cursive origins, center-of-gravity balance, and voiceless/tap articulation.',
    },
    lessonCodes: ['F05', 'F06', 'F07', 'F08', 'F09', 'F10'],
  },
  {
    id: 3,
    code: 'MOD-03',
    title: {
      'zh-TW': '模組三：片假名幾何骨架與外來語表記',
      'zh-CN': '模块三：片假名几何骨架与外来语表记',
      en: 'Module 3: Katakana Geometry & Loanword Orthography',
      ja: 'モジュール3：片仮名の幾何学的骨格と外来語表記',
    },
    description: {
      'zh-TW': '掌握楷書部首演變之剛硬直線幾何，熟悉外來語音譯規則與現代特殊擴展音。',
      'zh-CN': '掌握楷书部首演变之刚硬直线几何，熟悉外来语音译规则与现代特殊扩展音。',
      en: 'Acquire regular-script radical angular geometry and modern loanword extended syllables.',
    },
    lessonCodes: ['F11', 'F12', 'F13', 'F14'],
  },
  {
    id: 4,
    code: 'MOD-04',
    title: {
      'zh-TW': '模組四：濁音、特殊音與拍節長短閉鎖律動',
      'zh-CN': '模块四：浊音、特殊音与拍节长短闭锁律动',
      en: 'Module 4: Voicing, Special Sounds & Moraic Duration Dynamics',
      ja: 'モジュール4：濁音・特殊音と拍の長短閉鎖リズム',
    },
    description: {
      'zh-TW': '精通聲帶振動對立、長音雙拍、促音閉鎖/摩擦延長與撥音同位異音。',
      'zh-CN': '精通声带振动对立、长音双拍、促音闭锁/摩擦延长与拨音同位异音。',
      en: 'Master vocal fold vibration, 2-mora long vowels, sokuon held occlusion/friction, and hatsuon allophones.',
    },
    lessonCodes: ['F15', 'F16', 'F17', 'F18'],
  },
  {
    id: 5,
    code: 'MOD-05',
    title: {
      'zh-TW': '模組五：易混假名字形辨析與高低重音基礎',
      'zh-CN': '模块五：易混假名字形辨析与高低重音基础',
      en: 'Module 5: Confusable Kana Geometry & Pitch Accent Fundamentals',
      ja: 'モジュール5：紛らわしい字形の幾何学的弁別と高低アクセント',
    },
    description: {
      'zh-TW': '徹底根治シ/ツ、ソ/ン等字形混淆，掌握東京式四大音高重音調型與鍵盤輸入規則。',
      'zh-CN': '彻底根治シ/ツ、ソ/ン等字形混淆，掌握东京式四大音高重音调型与键盘输入规则。',
      en: 'Eliminate confusable kana errors, understand Tokyo pitch accent patterns, and master IME input.',
    },
    lessonCodes: ['F19', 'F20', 'F21'],
  },
  {
    id: 6,
    code: 'MOD-06',
    title: {
      'zh-TW': '模組六：綜合應用、影子跟讀與學階結業驗收',
      'zh-CN': '模块六：综合应用、影子跟读与学阶结业验收',
      en: 'Module 6: Integrated Application, Shadowing & Capstone Assessment',
      ja: 'モジュール6：総合応用・シャドーイング演習と修了アセスメント',
    },
    description: {
      'zh-TW': '透過影子跟讀、生活實戰招牌詞彙與跨單元綜合評量，奠定扎實的 N5 先修基石。',
      'zh-CN': '通过影子跟读、生活实战招牌词汇与跨单元综合测评，奠定扎实的 N5 先修基石。',
      en: 'Consolidate 81 knowledge points through interactive shadowing, authentic signage, and capstone exam.',
    },
    lessonCodes: ['F22', 'F23', 'F24'],
  },
];

export const FOUNDATION_BLUEPRINT: BlueprintLesson[] = [
  {
    code: 'F01',
    id: 'f01-writing-systems-origins',
    canonicalLessonId: 'lesson-f01-writing-systems',
    legacyIds: ['f01-writing-systems-origins', 'f01'],
    module: 1,
    title: {
      'zh-TW': '第 1 課：日語文字系統：漢字、平假名與片假名的分工',
      'zh-CN': '第 1 课：日语文字系统：汉字、平假名与片假名的分工',
      en: 'Lesson 1: Japanese Writing Systems: Roles of Kanji, Hiragana & Katakana',
      ja: '第1課：日本語の文字体系：漢字・平仮名・片仮名の役割分担',
    },
    durationMinutes: 15,
    canDo: '能理解漢字、平假名、片假名之歷史源流與現代文章中各自的分工功能。',
    knowledgePointIds: [
      'kp-fnd-kanji-concept',
      'kp-fnd-hiragana-origin',
      'kp-fnd-katakana-origin',
      'kp-fnd-romaji-script',
      'kp-fnd-script-mixing',
    ],
    legacyUnitIds: ['u0'],
    practiceLinks: ['grid'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F02',
    id: 'f02-vowels-five-sounds',
    canonicalLessonId: 'lesson-pilot-vowels',
    legacyIds: ['f02-vowels-five-sounds', 'f02', 'lesson-f02-vowels-five-sounds', 'lesson-f02-japanese-vowels'],
    module: 1,
    title: {
      'zh-TW': '第 2 課：五大基礎母音：あ、い、う、え、お 發音入門',
      'zh-CN': '第 2 课：五大基础元音：あ、い、う、え、お 发音入门',
      en: 'Lesson 2: Five Core Vowels: Pronunciation Basics (a, i, u, e, o)',
      ja: '第2課：5つの基本母音：発音入門（あ・い・う・え・お）',
    },
    durationMinutes: 20,
    canDo: '能正確發出日語五母音，掌握 /u/ [ɯᵝ] 之扁唇外壓生理口型，保持口型穩定不滑音。',
    knowledgePointIds: [
      'kp-fnd-vowels-system',
      'kp-fnd-vowel-a',
      'kp-fnd-vowel-i',
      'kp-fnd-vowel-u',
      'kp-fnd-vowel-e',
      'kp-fnd-vowel-o',
    ],
    legacyUnitIds: ['u0'],
    practiceLinks: ['grid', 'writing', 'shadowing'],
    reviewStatus: 'PENDING_REVIEW',
    isPilot: true,
  },
  {
    code: 'F03',
    id: 'f03-phonology-mora-isochrony',
    canonicalLessonId: 'lesson-f03-mora-rhythm',
    legacyIds: ['f03-phonology-mora-isochrony', 'f03'],
    module: 1,
    title: {
      'zh-TW': '第 3 課：日語拍數節奏：Mora 拍節與等時性律動',
      'zh-CN': '第 3 课：日语拍数节奏：Mora 拍节与等时性律动',
      en: 'Lesson 3: Japanese Mora Timing & Isochronous Cadence',
      ja: '第3課：日本語のモーラ拍と等時性リズムの基礎',
    },
    durationMinutes: 15,
    canDo: '能理解拍節作為音韻計量單位的本質，在節奏訓練中維持穩定等時拍感。',
    knowledgePointIds: ['kp-fnd-mora-concept', 'kp-fnd-mora-timing'],
    legacyUnitIds: ['u0'],
    practiceLinks: ['shadowing'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F04',
    id: 'f04-vowel-devoicing-consonants',
    canonicalLessonId: 'lesson-f04-vowels-to-consonants',
    legacyIds: ['f04-vowel-devoicing-consonants', 'f04'],
    module: 1,
    title: {
      'zh-TW': '第 4 課：五十音乘法架構：母音與子音的拼讀規律',
      'zh-CN': '第 4 课：五十音乘法架构：元音与辅音的拼读规律',
      en: 'Lesson 4: The Gojuon Multiplicative Matrix: Consonant & Vowel Synthesis',
      ja: '第4課：五十音乗算構造：母音と子音の音節構成原理',
    },
    durationMinutes: 20,
    canDo: '能理解五十音圖由「子音行＋母音段」相乘之拼合原理，掌握基本音行發音特徵與無聲化自然氣流。',
    knowledgePointIds: [
      'kp-fnd-vowel-devoicing',
      'kp-fnd-consonant-places',
      'kp-fnd-consonant-manners',
      'kp-fnd-consonant-voicing',
    ],
    legacyUnitIds: ['u0'],
    practiceLinks: ['shadowing'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F05',
    id: 'f05-hiragana-a-ka-rows',
    canonicalLessonId: 'lesson-f05-hiragana-a-ka-rows',
    legacyIds: ['f05-hiragana-a-ka-rows', 'f05'],
    module: 2,
    title: {
      'zh-TW': '第 5 課：平假名 あ行與か行：基礎清音與手寫重心',
      'zh-CN': '第 5 课：平假名 あ行与か行：基础清音与手写重心',
      en: 'Lesson 5: Hiragana A & Ka Rows: Core Voiceless Consonants & Stroke Balance',
      ja: '第5課：平仮名あ行とか行：基本清音と筆順重心',
    },
    durationMinutes: 20,
    canDo: '能正確書寫並認讀 あ行 與 か行 平假名，掌握 /k/ 不送氣清音特徵。',
    knowledgePointIds: [
      'kp-fnd-hiragana-a-row',
      'kp-fnd-hiragana-ka-row',
      'kp-fnd-stroke-order-principles',
    ],
    legacyUnitIds: ['u1'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F06',
    id: 'f06-hiragana-sa-ta-rows',
    canonicalLessonId: 'lesson-f06-hiragana-sa-ta-rows',
    legacyIds: ['f06-hiragana-sa-ta-rows', 'f06'],
    module: 2,
    title: {
      'zh-TW': '第 6 課：平假名 さ行與た行：常用子音與易混字形辨析',
      'zh-CN': '第 6 课：平假名 さ行与た行：常用辅音与易混字形辨析',
      en: 'Lesson 6: Hiragana Sa & Ta Rows: Core Consonants & Confusable Geometry',
      ja: '第6課：平仮名さ行とた行：常用子音と字形識別',
    },
    durationMinutes: 20,
    canDo: '掌握「し」[ɕi] 與「ち」[tɕi] 之舌面調音，以及「つ」[tsɯᵝ] 之口型。',
    knowledgePointIds: ['kp-fnd-hiragana-sa-row', 'kp-fnd-hiragana-ta-row'],
    legacyUnitIds: ['u2'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F07',
    id: 'f07-hiragana-na-ha-rows',
    canonicalLessonId: 'lesson-f07-hiragana-na-ha-rows',
    legacyIds: ['f07-hiragana-na-ha-rows', 'f07'],
    module: 2,
    title: {
      'zh-TW': '第 7 課：平假名 な行與は行：鼻音、自然吹氣與主題助詞',
      'zh-CN': '第 7 课：平假名 な行与は行：鼻音、自然吹气与主题助词',
      en: 'Lesson 7: Hiragana Na & Ha Rows: Nasal Sounds, Natural Friction & Topic Particles',
      ja: '第7課：平仮名な行とは行：鼻音・両唇摩擦音と主題助詞',
    },
    durationMinutes: 20,
    canDo: '掌握「ふ」[ɸɯᵝ] 之雙唇擦音特徵，避免咬下唇發成英語 [f]。',
    knowledgePointIds: ['kp-fnd-hiragana-na-row', 'kp-fnd-hiragana-ha-row'],
    legacyUnitIds: ['u3'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F08',
    id: 'f08-hiragana-ma-ya-rows',
    canonicalLessonId: 'lesson-f08-hiragana-ma-ya-rows',
    legacyIds: ['f08-hiragana-ma-ya-rows', 'f08'],
    module: 2,
    title: {
      'zh-TW': '第 8 課：平假名 ま行與や行：閉唇鼻音與半母音滑音',
      'zh-CN': '第 8 课：平假名 ま行与や行：闭唇鼻音与半元音滑音',
      en: 'Lesson 8: Hiragana Ma & Ya Rows: Bilabial Nasal & Palatal Glides',
      ja: '第8課：平仮名ま行とや行：両唇鼻音と硬口蓋半母音',
    },
    durationMinutes: 15,
    canDo: '掌握半母音「や、ゆ、よ」與母音連綴之口型流暢滑動。',
    knowledgePointIds: ['kp-fnd-hiragana-ma-row', 'kp-fnd-hiragana-ya-row'],
    legacyUnitIds: ['u4'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F09',
    id: 'f09-hiragana-ra-wa-rows',
    canonicalLessonId: 'lesson-f09-hiragana-ra-wa-rows',
    legacyIds: ['f09-hiragana-ra-wa-rows', 'f09'],
    module: 2,
    title: {
      'zh-TW': '第 9 課：平假名 ら行與わ行：彈舌音、撥音與助詞「を」',
      'zh-CN': '第 9 课：平假名 ら行与わ行：弹舌音、拨音与助词「を」',
      en: 'Lesson 9: Hiragana Ra & Wa Rows: Alveolar Tap, Syllabic Nasal & Particle "wo"',
      ja: '第9課：平仮名ら行・わ行：弾き音・撥音と助詞「を」',
    },
    durationMinutes: 20,
    canDo: '掌握齒齦閃音 [ɾ] 之輕觸動作，理解助詞「を」與「お」之同音事實。',
    knowledgePointIds: ['kp-fnd-hiragana-ra-row', 'kp-fnd-hiragana-wa-row'],
    legacyUnitIds: ['u5'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F10',
    id: 'f10-hiragana-consolidation-mastery',
    canonicalLessonId: 'lesson-f10-hiragana-consolidation-mastery',
    legacyIds: ['f10-hiragana-consolidation-mastery', 'f10'],
    module: 2,
    title: {
      'zh-TW': '第 10 課：平假名 46 音總複習：全域字形手寫與認讀驗收',
      'zh-CN': '第 10 课：平假名 46 音总复习：全域字形手写与认读验收',
      en: 'Lesson 10: Hiragana 46 Glyphs Review: Full Inventory & Stroke Mastery',
      ja: '第10課：平仮名46字総復習：全域筆順と読解マスター検定',
    },
    durationMinutes: 25,
    canDo: '能自主默寫 46 平假名並流暢認讀入門生活單詞，筆畫重心穩固。',
    knowledgePointIds: [],
    legacyUnitIds: ['u1', 'u2', 'u3', 'u4', 'u5'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F11',
    id: 'f11-katakana-a-ka-sa-ta-rows',
    canonicalLessonId: 'lesson-f11-katakana-a-ka-sa-ta-rows',
    legacyIds: ['f11-katakana-a-ka-sa-ta-rows', 'f11'],
    module: 3,
    title: {
      'zh-TW': '第 11 課：片假名 ア行至タ行：俐落直線折角與部首演化',
      'zh-CN': '第 11 课：片假名 ア行至タ行：俐落直线折角与部首演化',
      en: 'Lesson 11: Katakana A to Ta Rows: Crisp Angles & Radical Derivations',
      ja: '第11課：片仮名ア行〜タ行：直線的筆勢と部首由来',
    },
    durationMinutes: 20,
    canDo: '掌握折筆處的鋒芒與直線劃出之動態感，區分部首源流。',
    knowledgePointIds: [
      'kp-fnd-katakana-a-row',
      'kp-fnd-katakana-ka-row',
      'kp-fnd-katakana-sa-row',
      'kp-fnd-katakana-ta-row',
    ],
    legacyUnitIds: ['u6'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F12',
    id: 'f12-katakana-na-ha-ma-rows',
    canonicalLessonId: 'lesson-f12-katakana-na-ha-ma-rows',
    legacyIds: ['f12-katakana-na-ha-ma-rows', 'f12'],
    module: 3,
    title: {
      'zh-TW': '第 12 課：片假名 ナ行至マ行：筆順交叉與字形防呆',
      'zh-CN': '第 12 课：片假名 ナ行至マ行：笔顺交叉与字形防呆',
      en: 'Lesson 12: Katakana Na to Ma Rows: Stroke Intersections & Geometry Diagnostics',
      ja: '第12課：片仮名ナ行〜マ行：筆順交差と字形弁別',
    },
    durationMinutes: 20,
    canDo: '精準區分十字交叉與斜向結構，掌握片假名硬朗直線美感。',
    knowledgePointIds: [
      'kp-fnd-katakana-na-row',
      'kp-fnd-katakana-ha-row',
      'kp-fnd-katakana-ma-row',
    ],
    legacyUnitIds: ['u7'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F13',
    id: 'f13-katakana-ya-ra-wa-rows',
    canonicalLessonId: 'lesson-f13-katakana-ya-ra-wa-rows',
    legacyIds: ['f13-katakana-ya-ra-wa-rows', 'f13'],
    module: 3,
    title: {
      'zh-TW': '第 13 課：片假名 ヤ行至ワ行：外來語常用假名與全域骨架',
      'zh-CN': '第 13 课：片假名 ヤ行至ワ行：外来语常用假名与全域骨架',
      en: 'Lesson 13: Katakana Ya to Wa Rows: Core Loanword Glyphs & Full Chart',
      ja: '第13課：片仮名ヤ行〜ワ行：外来語頻出文字と全域骨格',
    },
    durationMinutes: 20,
    canDo: '能辨識並書寫末尾音行片假名，完成片假名 46 音基礎庫存。',
    knowledgePointIds: [
      'kp-fnd-katakana-ya-row',
      'kp-fnd-katakana-ra-row',
      'kp-fnd-katakana-wa-row',
    ],
    legacyUnitIds: ['u8'],
    practiceLinks: ['grid', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F14',
    id: 'f14-katakana-loanwords-extended',
    canonicalLessonId: 'lesson-f14-katakana-loanwords-extended',
    legacyIds: ['f14-katakana-loanwords-extended', 'f14'],
    module: 3,
    title: {
      'zh-TW': '第 14 課：片假名外來語：長音符號與現代特殊發音',
      'zh-CN': '第 14 课：片假名外来语：长音符号与现代特殊发音',
      en: 'Lesson 14: Katakana Loanwords: Long Vowels & Modern Extended Syllables',
      ja: '第14課：外来語表記：長音記号と現代特殊音・拡張モーラ',
    },
    durationMinutes: 20,
    canDo: '能正確拼讀與理解ティ、ファ、ウェ等現代外來語特有拡張音。',
    knowledgePointIds: ['kp-fnd-katakana-loanwords'],
    legacyUnitIds: ['u8'],
    practiceLinks: ['grid', 'review', 'jlpt'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F15',
    id: 'f15-voiced-semivoiced-rendaku',
    canonicalLessonId: 'lesson-f15-voiced-semivoiced-rendaku',
    legacyIds: ['f15-voiced-semivoiced-rendaku', 'f15'],
    module: 4,
    title: {
      'zh-TW': '第 15 課：濁音與半濁音：清濁對立、聲音震動與連濁變化',
      'zh-CN': '第 15 课：浊音与半浊音：清浊对立、声音震动与连浊变化',
      en: 'Lesson 15: Voiced & Semi-Voiced Sounds: Voicing Contrast & Rendaku',
      ja: '第15課：濁音・半濁音：清濁対立・声帯振動と連濁変化',
    },
    durationMinutes: 25,
    canDo: '掌握清濁對立感知，能區分「ぢ・づ」四つ仮名同音事實與連濁條件。',
    knowledgePointIds: [
      'kp-fnd-dakuon-concept',
      'kp-fnd-dakuon-ga',
      'kp-fnd-dakuon-za',
      'kp-fnd-dakuon-da',
      'kp-fnd-dakuon-ba',
      'kp-fnd-handakuon-concept',
      'kp-fnd-handakuon-pa',
      'kp-fnd-rendaku-rule',
    ],
    legacyUnitIds: ['u9'],
    practiceLinks: ['grid', 'review', 'shadowing'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F16',
    id: 'f16-special-sounds-mora',
    canonicalLessonId: 'lesson-pilot-special-sounds',
    legacyIds: ['f16-special-sounds-mora', 'f09-special-sounds-mora', 'f16', 'lesson-f16-special-sounds-mora'],
    module: 4,
    title: {
      'zh-TW': '第 16 課：特殊音入門：長音、促音與撥音的拍數感',
      'zh-CN': '第 16 课：特殊音入门：长音、促音与拨音的拍数感',
      en: 'Lesson 16: Special Sounds Basics: Long Vowels, Choked Sounds & Syllabic Nasal',
      ja: '第16課：特殊音入門：長音・促音・撥音のモーラ感覚',
    },
    durationMinutes: 30,
    canDo: '精確掌握促音閉鎖與擦音摩擦延長機制，維持長音 2 拍等時長，避免拍數壓縮。',
    knowledgePointIds: [
      'kp-fnd-chouon-concept',
      'kp-fnd-chouon-hiragana-rules',
      'kp-fnd-chouon-katakana-rules',
      'kp-fnd-sokuon-concept',
      'kp-fnd-sokuon-environment',
      'kp-fnd-hatsuon-concept',
    ],
    legacyUnitIds: ['u11', 'u12'],
    practiceLinks: ['grid', 'shadowing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
    isPilot: true,
  },
  {
    code: 'F17',
    id: 'f17-hatsuon-allophones-environment',
    canonicalLessonId: 'lesson-f17-hatsuon-allophones-environment',
    legacyIds: ['f17-hatsuon-allophones-environment', 'f17'],
    module: 4,
    title: {
      'zh-TW': '第 17 課：撥音「ん」：鼻音環境同化與自然聽感',
      'zh-CN': '第 17 课：拨音「ん」：鼻音环境同化与自然听感',
      en: 'Lesson 17: Syllabic Nasal "n": Environmental Assimilation & Natural Perception',
      ja: '第17課：撥音「ん」：環境同化と自然な聴感',
    },
    durationMinutes: 20,
    canDo: '能根據後續子音部位自然同化發出正確的撥音口型，保持獨立 1 拍時長。',
    knowledgePointIds: [
      'kp-fnd-hatsuon-allophone-m',
      'kp-fnd-hatsuon-allophone-n',
      'kp-fnd-hatsuon-allophone-ng',
      'kp-fnd-hatsuon-allophone-uvular',
    ],
    legacyUnitIds: ['u12'],
    practiceLinks: ['shadowing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F18',
    id: 'f18-youon-contracted-sounds',
    canonicalLessonId: 'lesson-f18-youon-contracted-sounds',
    legacyIds: ['f18-youon-contracted-sounds', 'f18'],
    module: 4,
    title: {
      'zh-TW': '第 18 課：拗音體系：小寫假名組合與 1 拍律動',
      'zh-CN': '第 18 课：拗音体系：小写假名组合与 1 拍律动',
      en: 'Lesson 18: Youon (Contracted Sounds): Small Kana Digraphs & 1-Mora Cadence',
      ja: '第18課：拗音体系：小書き仮名表記と1モーラ律動',
    },
    durationMinutes: 25,
    canDo: '掌握 36 組拗音之 1 拍時長，避免拆成兩個獨立拍節，精確區分小假名。',
    knowledgePointIds: [
      'kp-fnd-youon-concept',
      'kp-fnd-youon-kya-gya',
      'kp-fnd-youon-sha-ja',
      'kp-fnd-youon-cha-ja2',
      'kp-fnd-youon-nya-hya-bya-pya',
      'kp-fnd-youon-mya-rya',
    ],
    legacyUnitIds: ['u10'],
    practiceLinks: ['grid', 'shadowing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F19',
    id: 'f19-confusable-kana-geometry',
    canonicalLessonId: 'lesson-pilot-confusable',
    legacyIds: ['f19-confusable-kana-geometry', 'f04-confusable-kana-geometry', 'f19', 'lesson-f19-confusable-kana-geometry'],
    module: 5,
    title: {
      'zh-TW': '第 19 課：易混假名辨析：さ/ち、シ/ツ、ソ/ン 筆勢防呆',
      'zh-CN': '第 19 课：易混假名辨析：さ/ち、シ/ツ、ソ/ン 笔势防呆',
      en: 'Lesson 19: Confusable Kana Contrast (sa/chi, shi/tsu, so/n)',
      ja: '第19課：紛らわしい仮名の徹底識別（さ/ち・シ/ツ・ソ/ン）',
    },
    durationMinutes: 25,
    canDo: '從幾何角度、筆畫方向性與出鋒點徹底杜絕字形混淆，達到 100% 辨識率。',
    knowledgePointIds: [
      'kp-fnd-confusable-sa-chi',
      'kp-fnd-confusable-shi-tsu',
      'kp-fnd-confusable-so-n',
    ],
    legacyUnitIds: ['u0'],
    practiceLinks: ['confusable', 'writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
    isPilot: true,
  },
  {
    code: 'F20',
    id: 'f20-pitch-accent-four-types',
    canonicalLessonId: 'lesson-f20-pitch-accent-basics',
    legacyIds: ['f20-pitch-accent-four-types', 'f20', 'lesson-f20-pitch-accent-four-types'],
    module: 5,
    title: {
      'zh-TW': '第 20 課：日語音高重音：四大調型與同音異義詞辨析',
      'zh-CN': '第 20 课：日语音高重音：四大调型与同音异义词辨析',
      en: 'Lesson 20: Japanese Pitch Accent: Four Core Patterns & Homophone Contrasts',
      ja: '第20課：日本語アクセント概論：4大パターンと同音異義語弁別',
    },
    durationMinutes: 20,
    canDo: '理解高低拍與重音核概念，區分「橋」「箸」「端」等高頻同音詞。',
    knowledgePointIds: [
      'kp-fnd-pitch-accent-concept',
      'kp-fnd-accent-heiban',
      'kp-fnd-accent-atamadaka',
      'kp-fnd-accent-nakadaka',
      'kp-fnd-accent-odaka',
      'kp-fnd-homophone-distinction',
    ],
    legacyUnitIds: ['u0'],
    practiceLinks: ['shadowing', 'jlpt'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F21',
    id: 'f21-ime-keyboard-input-rules',
    canonicalLessonId: 'lesson-f21-japanese-input-skills',
    legacyIds: ['f21-ime-keyboard-input-rules', 'f21', 'lesson-f21-ime-keyboard-input-rules'],
    module: 5,
    title: {
      'zh-TW': '第 21 課：日語鍵盤輸入法：打字通則、促音撥音與小假名',
      'zh-CN': '第 21 课：日语键盘输入法：打字通则、促音拨音与小假名',
      en: 'Lesson 21: Japanese Keyboard Input: Typing Rules, Sokuon, Hatsuon & Small Kana',
      ja: '第21課：日本語キーボード入力：ローマ字通則・促音撥音と小書き仮名',
    },
    durationMinutes: 15,
    canDo: '熟練掌握電腦與手機 QWERTY 羅馬字輸入日語假名、促音、撥音與小寫假名。',
    knowledgePointIds: [
      'kp-fnd-ime-principles',
      'kp-fnd-ime-small-kana',
      'kp-fnd-ime-hatsuon-typing',
      'kp-fnd-ime-special-diphthong',
    ],
    legacyUnitIds: ['u0'],
    practiceLinks: ['writing', 'review'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F22',
    id: 'f22-perception-shadowing-workshop',
    canonicalLessonId: 'lesson-f22-listening-basic-shadowing',
    legacyIds: ['f22-perception-shadowing-workshop', 'f22', 'lesson-f22-perception-shadowing-workshop'],
    module: 6,
    title: {
      'zh-TW': '第 22 課：影子跟讀工作坊：即時聽覺反饋與日常寒暄語感',
      'zh-CN': '第 22 课：影子跟读工作坊：即时听觉反馈与日常寒暄语感',
      en: 'Lesson 22: Shadowing Workshop: Real-Time Auditory Feedback & Daily Greeting Fluency',
      ja: '第22課：シャドーイング演習：即時聴覚フィードバックと挨拶語感',
    },
    durationMinutes: 25,
    canDo: '能掌握影子跟讀核心方法（聆聽、理解、模仿、跟讀、自我比較），自然跟隨母語者節奏掌握日常招呼寒暄。',
    knowledgePointIds: ['kp-fnd-perception-shadowing'],
    legacyUnitIds: ['u13'],
    practiceLinks: ['shadowing', 'jlpt'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F23',
    id: 'f23-practical-vocabulary-life-application',
    canonicalLessonId: 'lesson-f23-everyday-vocabulary-situations',
    legacyIds: ['f23-practical-vocabulary-life-application', 'f23', 'lesson-f23-practical-vocabulary-life-application'],
    module: 6,
    title: {
      'zh-TW': '第 23 課：生活實用詞彙：街頭招牌、交通搭乘與點餐實戰',
      'zh-CN': '第 23 课：生活实用词汇：街头招牌、交通搭乘与点餐实战',
      en: 'Lesson 23: Everyday Practical Vocabulary: Street Signs, Transit & Dining',
      ja: '第23課：生活実用語彙：街頭サイン・交通利用と注文実践',
    },
    durationMinutes: 25,
    canDo: '能辨識日本街頭常見招牌、菜單與日常生活 50 組高頻語彙。',
    knowledgePointIds: [],
    legacyUnitIds: ['u13'],
    practiceLinks: ['jlpt', 'review', 'shadowing'],
    reviewStatus: 'PENDING_REVIEW',
  },
  {
    code: 'F24',
    id: 'f24-foundation-capstone-assessment',
    canonicalLessonId: 'lesson-f24-foundation-capstone-assessment',
    legacyIds: ['f24-foundation-capstone-assessment', 'f24'],
    module: 6,
    title: {
      'zh-TW': '第 24 課：Foundation 基礎學階結業綜合診斷評量',
      'zh-CN': '第 24 课：Foundation 基础学阶结业综合诊断测评',
      en: 'Lesson 24: Foundation Stage Capstone: Comprehensive Diagnostic Assessment',
      ja: '第24課：Foundation基礎ステージ修了総合診断アセスメント',
    },
    durationMinutes: 35,
    canDo: '通過 30 題跨單元綜合評量，確認 81 個自主知識點已全數掌握並達到結業門檻。',
    knowledgePointIds: [],
    legacyUnitIds: ['u0', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9', 'u10', 'u11', 'u12', 'u13'],
    practiceLinks: ['review', 'jlpt'],
    reviewStatus: 'PENDING_REVIEW',
  },
];

const BLUEPRINT_MAP = new Map<string, BlueprintLesson>();
for (const b of FOUNDATION_BLUEPRINT) {
  BLUEPRINT_MAP.set(b.code, b);
  BLUEPRINT_MAP.set(b.code.toLowerCase(), b);
  BLUEPRINT_MAP.set(b.id, b);
  if (b.canonicalLessonId) {
    BLUEPRINT_MAP.set(b.canonicalLessonId, b);
  }
  if (b.legacyIds) {
    for (const legacy of b.legacyIds) {
      BLUEPRINT_MAP.set(legacy, b);
    }
  }
}

/**
 * 查詢特定編號或識別碼之 Blueprint 單元
 */
export function getBlueprintLesson(codeOrId: string): BlueprintLesson | undefined {
  if (!codeOrId) return undefined;
  return BLUEPRINT_MAP.get(codeOrId);
}

/**
 * 24門原創課程集合（F01–F24 完整覆蓋）
 */
export const AUTHORED_LESSON_CODES = new Set([
  'F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07', 'F08', 'F09', 'F10',
  'F11', 'F12', 'F13', 'F14', 'F15', 'F16', 'F17', 'F18', 'F19', 'F20',
  'F21', 'F22', 'F23', 'F24',
]);

export function isLessonAuthored(codeOrId: string): boolean {
  const blueprint = getBlueprintLesson(codeOrId);
  if (!blueprint) return false;
  return AUTHORED_LESSON_CODES.has(blueprint.code);
}
