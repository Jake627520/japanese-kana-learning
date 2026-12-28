import { CurriculumLesson } from '../types';

export const LESSON_F04_VOWELS_TO_CONSONANTS: CurriculumLesson = {
  id: 'lesson-f04-vowels-to-consonants',
  displayCode: 'F04',
  curriculumOrder: 4,
  legacyIds: ['f04-vowel-devoicing-consonants', 'f04'],
  courseId: 'course-academy-foundations',
  slug: 'vowels-to-consonants',
  title: {
    'zh-TW': '第 4 課：五十音乘法架構：母音與子音的拼讀規律',
    'zh-CN': '第 4 课：五十音乘法架构：元音与辅音的拼读规律',
    en: 'Lesson 4: The Gojuon Multiplicative Matrix: Consonant & Vowel Synthesis',
    ja: '第4課：五十音乗算構造：母音と子音の音節構成原理',
  },
  subtitle: {
    'zh-TW': '五十音矩陣乘法原理、各行發音初識與初學者發音要領',
    'zh-CN': '五十音矩阵乘法原理、各行发音初识与初学者发音要领',
    en: 'The Gojuon Matrix Principle, Row Articulations, and Beginner Phonetic Essentials',
    ja: '五十音マトリクス原理・各行発音の基礎と初心者向けポイント',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能理解日語五十音矩陣由「子音＋母音」相乘交織的生成邏輯，並掌握あ行至わ行的基礎行別發音要領與初學假名認讀。',
      'zh-CN': '能理解日语五十音矩阵由「辅音＋元音」相乘交织的生成逻辑，并掌握あ行至わ行的基础行别发音要领与初学假名认读。',
      en: 'Understand the Gojuon matrix as consonant-vowel synthesis, master row articulation basics from A to Wa rows, and recognize introductory kana.',
    },
    {
      'zh-TW': '能建立清音發音概念，並在進階選讀中理解母音無聲化現象與發音器官調音部位。',
      'zh-CN': '能建立清音发音概念，并在进阶选读中理解元音清化现象与发音器官调音部位。',
      en: 'Establish core voiceless articulation concepts, while exploring vowel devoicing and articulatory phonetics in extended sections.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-vowel-devoicing',
    'kp-fnd-consonant-places',
    'kp-fnd-consonant-manners',
    'kp-fnd-consonant-voicing',
  ],
  kanaIds: [
    'h_a', 'h_i', 'h_u', 'h_e', 'h_o',
    'h_ka', 'h_ki', 'h_ku', 'h_ke', 'h_ko',
    'h_sa', 'h_su',
  ],
  teachingSections: [
    {
      id: 'sec-f04-consonant-vowel-matrix',
      title: {
        'zh-TW': '1. 五十音圖的乘法架構：段（Dan）與行（Gyou）的交會',
        'zh-CN': '1. 五十音图的乘法架构：段（Dan）与行（Gyou）的交会',
        en: '1. The Gojuon Multiplicative Matrix: Dan and Gyou Synthesis',
      },
      content: {
        'zh-TW': '學完五大基礎母音（a, i, u, e, o）之後，日語五十音圖的龐大體系其實就是一場直觀且對稱的「乘法遊戲」：\n\n• 行（Gyou，子音系列）：代表不同的子音開頭（あ行代表零子音母音，以及清音子音行：か行 k、さ行 s、た行 t、な行 n、は行 h、ま行 m、や行 y、ら行 r、わ行 w）。在傳統日本縱書（縦書き）五十音圖中為自右至左排列的直行。\n• 段（Dan，母音系列）：代表 5 個母音口型（あ段 a、い段 i、う段 u、え段 e、お段 o），決定了每個假名的結尾口型與共鳴。在傳統日本縱書五十音圖中為自上而下排列的橫段。\n\n【軸向與本質解耦】\n在現代橫書表格中，行與段的排列軸向可能互換（如橫排為行、直排為段）；但核心本質永遠不變：\n• 「行」決定子音（Consonant）變化。\n• 「段」決定母音（Vowel）口型。\n\n當子音 /k/ 遇上 5 個母音，就誕生了 か行（か ka, き ki, く ku, け ke, こ ko）；當子音 /s/ 遇上母音，就誕生了 さ行（さ sa, し shi, す su, せ se, そ so）。只要掌握了「段×行」的乘法規律，五十音就不再需要死記硬背，而是一張整齊有序的語音地圖！',
        'zh-CN': '学完五大基础元音（a, i, u, e, o）之后，日语五十音图的庞大体系其实就是一场直观且对称的「乘法游戏」：\n\n• 行（Gyou，辅音系列）：代表不同的辅音开头（あ行代表零辅音元音，以及清音辅音行：か行 k、さ行 s、た行 t、な行 n、は行 h、ま行 m、や行 y、ら行 r、わ行 w）。在传统日本纵书（縦书き）五十音图中为自右至左排列的直行。\n• 段（Dan，元音系列）：代表 5 个元音口型（あ段 a、い段 i、う段 u、え段 e、お段 o），决定了每个假名的结尾口型与共鸣。在传统日本纵书五十音图中为自上而下排列的横段。\n\n【轴向与本质解耦】\n在现代横书表格中，行与段的排列轴向可能互换（如横排为行、直排为段）；但核心本质永远不变：\n• 「行」决定辅音（Consonant）变化。\n• 「段」决定元音（Vowel）口型。\n\n当辅音 /k/ 遇上 5 个元音，就诞生了 か行（か ka, き ki, く ku, け ke, こ ko）；当辅音 /s/ 遇上元音，就诞生了 さ行（さ sa, し shi, す su, せ se, そ so）。只要掌握了「段×行」的乘法规律，五十音就不再需要死记硬背，而是一张整齐有序的语音地图！',
        en: 'The Gojuon chart is structured as an elegant 5x10 matrix: Dan (vowel series) multiplied by Gyou (consonant series). In traditional vertical writing, Gyou are vertical columns and Dan are horizontal rows; their essential definitions are consonant and vowel series regardless of layout orientation.',
      },
      diagramConcept: 'A 5x10 matrix diagram showing Consonants on Y-axis multiplied by Vowels on X-axis, illustrating how syllables are generated.',
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
    },
    {
      id: 'sec-f04-kana-rows-and-hints',
      title: {
        'zh-TW': '2. 各行發音初識與初學者發音要領',
        'zh-CN': '2. 各行发音初识与初学者发音要领',
        en: '2. Row Articulation Overview & Beginner Phonetic Essentials',
      },
      content: {
        'zh-TW': '初學日語各行子音時，掌握以下關鍵發音要領能讓你一開始就建立地道聽感：\n\n• か行（k）：日語清音 /k/ 氣流較為柔和（不送氣或微送氣），不像中文「ㄎ」那樣強烈噴氣，聽感接近注音「ㄍ」與「ㄎ」之間。\n• さ行（s）：齒齦摩擦音，發音時舌尖接近上齒齦吹氣。特別注意「し」在語音學上產生顎化，發音為 [ɕi]（接近英文 she 但嘴角更放鬆平展）。\n• た行（t）：注意「ち（chi）」與「つ（tsu）」發生破擦化，分別念為 [tɕi] 與 [tsɯᵝ]，口型保持日語扁唇特徵。\n• な行（n）與 は行（h）：な行是自然的鼻音；は行中「ふ（fu）」是雙唇微張輕吹氣的 [ɸɯᵝ]，絕不可咬下唇發成英語 [f]！\n\n初學假名認讀提示：\n先熟悉基礎假名字形：か (ka)、き (ki)、く (ku)、け (ke)、こ (ko) 與 さ (sa)、す (su)。注意筆畫重心的平衡，從發音到字形建立直覺連結！',
        'zh-CN': '初学日语各行辅音时，掌握以下关键发音要领能让你一开始就建立地道听感：\n\n• か行（k）：日语清音 /k/ 气流较为柔和（不送气或微送气），不像中文「ㄎ」那样强烈喷气，听感接近注音「ㄍ」与「ㄎ」之间。\n• さ行（s）：齿龈摩擦音，发音时舌尖接近上齿龈吹气。特别注意「し」在语音学上产生颚化，发音为 [ɕi]（接近英文 she 但嘴角更放松平展）。\n• た行（t）：注意「ち（chi）」与「つ（tsu）」发生破擦化，分别念为 [tɕi] 与 [tsɯᵝ]，口型保持日语扁唇特征。\n• な行（n）与 は行（h）：な行是自然的鼻音；は行中「ふ（fu）」是双唇微张轻吹气的 [ɸɯᵝ]，绝不可咬下唇发成英语 [f]！\n\n初学假名认读提示：\n先熟悉基础假名字形：か (ka)、き (ki)、く (ku)、け (ke)、こ (ko) 与 さ (sa)、す (su)。注意笔画重心的平衡，从发音到字形建立直觉链接！',
        en: 'Essential tips for beginner rows: Ka row is softly unvoiced without heavy aspiration; Shi [ɕi] and Tsu [tsɯᵝ] exhibit natural palatalization and affrication; Fu [ɸɯᵝ] is bilabial, never labiodental like English [f].',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f04-vowel-devoicing-and-voicing-depth',
      title: {
        'zh-TW': '3. 母音無聲化規律與發音器官調音生理（選讀進階）',
        'zh-CN': '3. 元音清化规律与发音器官调音生理（选读进阶）',
        en: '3. Vowel Devoicing (Museika) & Articulatory Phonetics (Extended)',
      },
      content: {
        'zh-TW': '本單元提供深入日語語音學的進階知識，適合想探究母語者發音生理機制的學習者選讀：\n\n• 母音無聲化（母音の無声化，Museika）：\n當狹窄高母音 /i/ 或 /u/ 夾在「無聲子音（k, s, t, h, p）」之間，或者處於句尾時，聲帶會自然停止振動，只讓氣流從口腔摩擦滑出。\n  - 句尾無聲化：です（des[u]）、〜ます（mas[u]）。\n  - 夾心無聲化：すき（s[u]ki）、した（sh[i]ta）。\n  - 律動核心：無聲化不是吞音或減拍！它仍然佔據完整的 1 拍（Mora）氣流時長。\n\n• 聲帶振動與子音清濁對立（Vocal Fold Vibration）：\n清濁對立的核心在於「子音階段」聲帶是否振動（後接的母音 /a/ 等本身仍為帶聲母音）。以可延續的擦音 [s] 與 [z] 對照並輕觸喉部，能輕鬆體會清音 [s] 階段聲帶靜止、濁音 [z] 階段聲帶持續振動的差別，無須在短促音上強迫用力。\n\n• 發音部位與調音方式（IPA）：\n雙唇音 [p, b, m, ɸ]、齒齦音 [t, d, s, z, n]、硬顎音 [ɕ, tɕ, j]、軟顎音 [k, g, ŋ] 以及齒齦閃音 [ɾ]（日語ら行是舌尖輕彈齒齦，絕非英語捲舌 R 或中文 L）。',
        'zh-CN': '本单元提供深入日语语音学的进阶知识，适合想探究母语者发音生理机制的学习者选读：\n\n• 元音清化（日语：母音の無声化，Museika）：\n当狭窄高元音 /i/ 或 /u/ 夹在「无声辅音（k, s, t, h, p）」之间，或者处于句尾时，声带会自然停止振动，只让气流从口腔摩擦滑出。\n  - 句尾清化：です（des[u]）、〜ます（mas[u]）。\n  - 夹心清化：すき（s[u]ki）、した（sh[i]ta）。\n  - 律动核心：清化不是吞音或减拍！它仍然占据完整的 1 拍（Mora）气流时长。\n\n• 声带振动与辅音清浊对立（Vocal Fold Vibration）：\n清浊对立的核心在于「辅音阶段」声带是否振动（后接的元音 /a/ 等本身仍为带声元音）。以可延续的擦音 [s] 与 [z] 对照并轻触喉部，能轻松体会清音 [s] 阶段声带静止、浊音 [z] 阶段声带持续振动的差别，无须在短促音上强迫用力。\n\n• 发音部位与调音方式（IPA）：\n双唇音 [p, b, m, ɸ]、齿龈音 [t, d, s, z, n]、硬腭音 [ɕ, tɕ, j]、软腭音 [k, g, ŋ] 以及齿龈闪音 [ɾ]（日语ら行是舌尖轻弹齿龈，绝非英语卷舌 R 或中文 L）。',
        en: 'Advanced phonetics: high vowels /i/ and /u/ undergo devoicing (Museika) in voiceless environments while maintaining full 1-mora duration. Voicing contrast depends on vocal fold vibration during the consonant segment itself (easily felt across sustained [s] vs [z]), rather than forcing strain onto the following vowel.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f04-01',
      japanese: 'かさ',
      reading: 'kasa',
      romaji: 'kasa',
      meaning: {
        'zh-TW': '傘（か行子音 /k/ 與 さ行子音 /s/ 拼合範例）',
        'zh-CN': '伞（か行辅音 /k/ 与 さ行辅音 /s/ 拼合示例）',
        en: 'umbrella (example combining Ka-row /k/ and Sa-row /s/)',
      },
      sentence: 'あかい かさ です。',
      sentenceReading: 'あかい かさ です。',
      sentenceRomaji: 'akai kasa desu.',
      sentenceMeaning: {
        'zh-TW': '是紅色的傘。',
        'zh-CN': '是红色的伞。',
        en: 'It is a red umbrella.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '「か」發音柔和不猛烈噴氣，「さ」由齒齦摩擦自然過渡到母音 a。',
        'zh-CN': '「か」发音柔和不猛烈喷气，「さ」由齿龈摩擦自然过渡到元音 a。',
        en: '"ka" is gently unvoiced without heavy burst, and "sa" glides from alveolar friction to vowel a.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f04-02',
      japanese: 'きく',
      reading: 'kiku',
      romaji: 'kiku',
      meaning: {
        'zh-TW': '聽 / 菊花（か行子音 /k/ 與 い段、う段拼合範例）',
        'zh-CN': '听 / 菊花（か行辅音 /k/ 与 い段、う段拼合示例）',
        en: 'to hear / chrysanthemum (example of Ka-row /k/ with i and u vowels)',
      },
      sentence: 'おんがく を きく。',
      sentenceReading: 'おんがく を きく。',
      sentenceRomaji: 'ongaku o kiku.',
      sentenceMeaning: {
        'zh-TW': '聽音樂。',
        'zh-CN': '听音乐。',
        en: 'Listen to music.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '「き」與「く」皆屬か行，口型由扁平的 /i/ 切換為微扁唇的 /u/。',
        'zh-CN': '「き」与「く」皆属か行，口型由扁平的 /i/ 切换为微扁唇的 /u/。',
        en: 'Both syllables belong to Ka-row, transitioning from front /i/ to compressed /u/.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f04-03',
      japanese: 'あさ',
      reading: 'asa',
      romaji: 'asa',
      meaning: {
        'zh-TW': '早晨（母音 /a/ 與さ行清音 /s/ 拼合範例）',
        'zh-CN': '早晨（元音 /a/ 与さ行清音 /s/ 拼合示例）',
        en: 'morning (example combining vowel /a/ and Sa-row voiceless /s/)',
      },
      sentence: 'あさ の かぜ が すずしい。',
      sentenceReading: 'あさ の かぜ が すずしい。',
      sentenceRomaji: 'asa no kaze ga suzushii.',
      sentenceMeaning: {
        'zh-TW': '早晨的風很涼爽。',
        'zh-CN': '早晨的风很凉爽。',
        en: 'The morning breeze is cool.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '母音 a 接續さ行清子音 /s/，喉頭聲帶平穩過渡。',
        'zh-CN': '元音 a 接续さ行清辅音 /s/，喉头声带平稳过渡。',
        en: 'Vowel a transitions into voiceless alveolar fricative /s/ smoothly.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f04-04',
      japanese: 'です',
      reading: 'desu',
      romaji: 'desu',
      meaning: {
        'zh-TW': '是（句尾肯定助動詞，進階母音無聲化代表例）',
        'zh-CN': '是（句尾肯定助动词，进阶元音清化代表例）',
        en: 'is, to be (polite copula, classic phrase-final devoicing)',
      },
      sentence: 'がくせい です。',
      sentenceReading: 'がくせい です。',
      sentenceRomaji: 'gakusei desu.',
      sentenceMeaning: {
        'zh-TW': '是學生。',
        'zh-CN': '是学生。',
        en: 'I am a student.',
      },
      exampleType: 'SENTENCE',
      usageNote: {
        'zh-TW': '末尾「す」的母音 /u/ 聲帶停止振動，以純淨氣流吐出一整拍時長。',
        'zh-CN': '末尾「す」的元音 /u/ 声带停止振动，以纯净气流吐出一整拍时长。',
        en: 'Vocal folds cease vibrating on terminal "su", sustaining 1-mora unvoiced breath.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f04-05',
      japanese: 'すき',
      reading: 'suki',
      romaji: 'suki',
      meaning: {
        'zh-TW': '喜歡（さ行 /s/ 與 か行 /k/ 拼合及無聲化代表例）',
        'zh-CN': '喜欢（さ行 /s/ 与 か行 /k/ 拼合及清化代表例）',
        en: 'like, fond of (example combining Sa-row /s/ and Ka-row /k/)',
      },
      sentence: 'おちゃ が すき です。',
      sentenceReading: 'おちゃ が すき です。',
      sentenceRomaji: 'ocha ga suki desu.',
      sentenceMeaning: {
        'zh-TW': '喜歡綠茶。',
        'zh-CN': '喜欢绿茶。',
        en: 'I like green tea.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '「す」由さ行子音 /s/ 與母音 /u/ 拼合，在無聲子音夾擊下自然無聲化。',
        'zh-CN': '「す」由さ行辅音 /s/ 与元音 /u/ 拼合，在无声辅音夹击下自然清化。',
        en: '"su" combines /s/ with /u/, undergoing natural devoicing between voiceless consonants.',
      },
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f04-01',
      incorrect: {
        'zh-TW': '以為日語清音（如 か行 k）發音跟中文注音「ㄎ」一樣要用力猛烈噴氣。',
        'zh-CN': '以为日语清音（如 か行 k）发音跟中文注音「ㄎ」一样要用力猛烈喷气。',
        en: 'Pronouncing Japanese voiceless stops (e.g., か-row k) with heavy aspiration like Mandarin "k" (ㄎ).',
      },
      correct: {
        'zh-TW': '日語清音送氣極微弱，氣流柔和，聽感介於中文不送氣「ㄍ」與送氣「ㄎ」之間。',
        'zh-CN': '日语清音送气极微弱，气流柔和，听感介于中文不送气「ㄍ」与送气「ㄎ」之间。',
        en: 'Japanese voiceless stops have light aspiration, sounding softer and between unaspirated "g" (ㄍ) and strongly aspirated "k" (ㄎ).',
      },
      explanation: {
        'zh-TW': '中文母語者容易把日語清音念成強送氣爆破音，聽起來生硬且突兀，破壞了日語平緩柔和的語音美感。',
        'zh-CN': '中文母语者容易把日语清音念成强送气爆破音，听起来生硬且突兀，破坏了日语平缓柔和的语音美感。',
        en: 'Mandarin speakers often heavily aspirate Japanese voiceless plosives, creating jarring acoustic friction.',
      },
      remedyTip: {
        'zh-TW': '在嘴前放一張面紙念「か」，面紙應只微微顫動甚至不被吹起，掌握微弱送氣感覺。',
        'zh-CN': '在嘴前放一张面纸念「か」，面纸应只微微颤动甚至不被吹起，掌握微弱送气感觉。',
        en: 'Hold a tissue in front of mouth; pronouncing "ka" should barely move the tissue.',
      },
    },
    {
      id: 'mis-f04-02',
      incorrect: {
        'zh-TW': '看到五十音圖以為必須隨機死記 50 個毫無關聯的獨立字形符號。',
        'zh-CN': '看到五十音图以为必须随机死记 50 个毫无关联的独立字形符号。',
        en: 'Treating the Gojuuon chart as 50 unrelated symbols to memorize by brute force.',
      },
      correct: {
        'zh-TW': '五十音圖是「段（母音）× 行（子音）」的嚴整矩陣，掌握乘法結合即可系統記憶。',
        'zh-CN': '五十音图是「段（元音）× 行（辅音）」的严整矩阵，掌握乘法结合即可系统记忆。',
        en: 'The Gojuuon chart is a systematic Vowel (column) × Consonant (row) matrix that can be learned combinatorially.',
      },
      explanation: {
        'zh-TW': '死記硬背容易將同行的假名混淆，若理解「子音＋母音」乘法對齊規律，能大幅降低記憶負擔並建立音律感。',
        'zh-CN': '死记硬背容易将同行的假名混淆，若理解「辅音＋元音」乘法对齐规律，能大幅降低记忆负担并建立音律感。',
        en: 'Rote memorization causes cross-row confusion; matrix-based synthesis creates logical mnemonic structures.',
      },
      remedyTip: {
        'zh-TW': '每次練習一行時，大聲念出「子音＋あ、い、う、え、お」，感受口型在同一個子音下的規律變換。',
        'zh-CN': '每次练习一行时，大声念出「辅音＋あ、い、う、え、お」，感受口型在同一个辅音下的规律变换。',
        en: 'Chant row by row pairing consonant with five vowels to feel systematic articulatory transitions.',
      },
    },
  ],
  practiceActivities: ['grid', 'shadowing'],
  assessmentItems: [
    {
      id: 'q-f04-01',
      question: {
        'zh-TW': '在五十音圖的語音矩陣定義中，「行（Gyou）」與「段（Dan）」分別代表什麼語音要素的相乘結合？（註：傳統縱書為直行＝行、橫列＝段，現代橫書版面可互換軸向）',
        'zh-CN': '在五十音图的语音矩阵定义中，「行（Gyou）」与「段（Dan）」分别代表什么语音要素的相乘结合？（注：传统纵书为直行＝行、横列＝段，现代横书版面可互换轴向）',
        en: 'In the Gojuon phonological matrix, what core phonetic elements do Gyou and Dan represent (regardless of horizontal or vertical chart orientation)?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-f04-01-a',
          text: '「行（Gyou）」代表共通的子音系列（如か行 k），「段（Dan）」代表共通的 5 大母音口型（如あ段 a）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。無論表格採縱書（直行＝行、橫列＝段）或橫書（橫排＝行、直排＝段），本質皆為「子音系列（行）× 母音系列（段）」的乘法矩陣，例如 k 遇 a, i, u, e, o 形成 か、き、く、け、こ。',
            'zh-CN': '正确。无论表格采纵书（直行＝行、横列＝段）或横书（横排＝行、直排＝段），本质皆为「辅音系列（行）× 元音系列（段）」的乘法矩阵，例如 k 遇 a, i, u, e, o 形成 か、き、く、け、こ。',
            en: 'Correct. Regardless of layout orientation, Gyou always defines the shared consonant series and Dan the shared vowel column.',
          },
        },
        {
          id: 'opt-f04-01-b',
          text: '「行」代表音調高低變化，「段」代表送氣強弱調節',
          isCorrect: false,
          explanation: {
            'zh-TW': '維度混淆錯誤。五十音圖矩陣分類的是音素結構（子音與母音），音調高低與送氣調節並非行列坐標的構成規則。',
            'zh-CN': '维度混淆错误。五十音图矩阵分类的是音素结构（辅音与元音），音调高低与送气调节并非行列坐标的构成规则。',
            en: 'Dimensional confusion. The matrix coordinates consonants and vowels, not pitch accent or aspiration amplitude.',
          },
        },
        {
          id: 'opt-f04-01-c',
          text: '行代表母音變化，段代表子音變化（行與段的語音定義顛倒）',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念顛倒混淆。在五十音圖中，「行」代表共通的子音類別（如か行代表子音 k），「段」才代表共通的母音口型（如あ段代表母音 a）。',
            'zh-CN': '概念颠倒混淆。在五十音图中，「行」代表共通的辅音类别（如か行代表辅音 k），「段」才代表共通的元音口型（如あ段代表元音 a）。',
            en: 'Inverted definitions. Gyou designates shared consonant rows while Dan designates vowel columns.',
          },
        },
        {
          id: 'opt-f04-01-d',
          text: '五十音純粹按照漢字筆劃多寡排序，彼此無語音學關聯',
          isCorrect: false,
          explanation: {
            'zh-TW': '歷史認知錯誤。五十音圖是平安時代學者依悉曇梵文語音體系整理出的科學矩陣，並非依漢字筆劃排序。',
            'zh-CN': '历史认知错误。五十音图是平安时代学者依悉昙梵文语音体系整理出的科学矩阵，并非依汉字笔画排序。',
            en: 'Historical error. The matrix was modeled systematically after Siddham Sanskrit phonology, not Chinese stroke counts.',
          },
        },
      ],
    },
    {
      id: 'q-f04-02',
      question: {
        'zh-TW': '初學者在練習日語「か行（ka, ki, ku, ke, ko）」的清音子音 /k/ 發音時，應注意哪項重要要領？',
        'zh-CN': '初学者在练习日语「か行（ka, ki, ku, ke, ko）」的清音辅音 /k/ 发音时，应注意哪项重要要领？',
        en: 'When beginners practice Ka-row voiceless consonant /k/, which articulatory guideline is essential?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-consonant-voicing',
      options: [
        {
          id: 'opt-f04-02-a',
          text: '氣流較為柔和（不送氣或微送氣），不像中文注音「ㄎ」那樣強烈噴氣',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語清音 /k/ 送氣量極弱，初學者避免像中文「ㄎ」那樣大力噴氣，發音更為地道自然。',
            'zh-CN': '正确。日语清音 /k/ 送气量极弱，初学者避免像中文「ㄎ」那样大力喷气，发音更为地道自然。',
            en: 'Correct. Japanese voiceless plosive /k/ has weak aspiration, unlike heavily aspirated Mandarin /k/.',
          },
        },
        {
          id: 'opt-f04-02-b',
          text: '必須像英語 /k/ 一樣始終伴隨強烈送氣爆破音 [kʰ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤母語遷移。英語清塞音在詞首通常伴隨強送氣 [kʰ]，日語清音 /k/ 送氣量極弱，若過度送氣會聽起來不自然。',
            'zh-CN': '错误母语迁移。英语清塞音在词首通常伴随强送气 [kʰ]，日语清音 /k/ 送气量极弱，若过度送气会听起来不自然。',
            en: 'L1 transfer error. Japanese voiceless plosives feature minimal aspiration, unlike heavily aspirated English [kʰ].',
          },
        },
        {
          id: 'opt-f04-02-c',
          text: '必須將舌根完全放鬆不接觸，發成純喉頭擦音 [h]',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音部位錯誤。/k/ 是舌根軟顎塞音，必須形成短暫閉塞爆破，若舌根不接觸直接漏氣會變成擦音 /h/。',
            'zh-CN': '调音部位错误。/k/ 是舌根软腭塞音，必须形成短暂闭塞爆破，若舌根不接触直接漏气会变成擦音 /h/。',
            en: 'Articulatory place error. /k/ is a velar stop; relaxing closure completely produces glottal fricative /h/.',
          },
        },
        {
          id: 'opt-f04-02-d',
          text: 'か行假名在任何位置都必須強烈震動聲帶發成濁音 [ɡ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '清濁本質混淆。か行是清塞音，聲帶不振動；若強烈震動聲帶則會轉變成濁音が行（ga, gi, gu, ge, go）。',
            'zh-CN': '清浊本质混淆。か行是清塞音，声带不振动；若强烈震动声带则会转变成浊音が行（ga, gi, gu, ge, go）。',
            en: 'Voicing confusion. Ka-row represents voiceless stops; active voicing turns them into Ga-row [g].',
          },
        },
      ],
    },
    {
      id: 'q-f04-03',
      question: {
        'zh-TW': '關於「さ行」中的假名「し（shi）」與「は行」中的假名「ふ（fu）」，下列發音要領何者正確？',
        'zh-CN': '关于「さ行」中的假名「し（shi）」与「は行」中的假名「ふ（fu）」，下列发音要领何者正确？',
        en: 'Regarding "shi" in Sa row and "fu" in Ha row, which articulatory description is correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-consonant-places',
      options: [
        {
          id: 'opt-f04-03-a',
          text: '「ふ」是雙唇微張輕輕吹氣（雙唇擦音），絕不可像英語 f 那樣咬下唇發音',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語「ふ」為雙唇擦音 [ɸɯᵝ]，雙唇接近吹氣，絕不可用上牙咬下唇發成英語的 labiodental [f]。',
            'zh-CN': '正确。日语「ふ」为双唇擦音 [ɸɯᵝ]，双唇接近吹气，绝不可用上牙咬下唇发成英语的 labiodental [f]。',
            en: 'Correct. Japanese "fu" is a bilabial fricative [ɸɯᵝ] without teeth-to-lip contact, unlike English [f].',
          },
        },
        {
          id: 'opt-f04-03-b',
          text: '發「ふ」時必須用上排牙齒緊緊咬住下嘴唇用力摩擦噴氣',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤發音習慣。咬下唇是英語 [f] 的典型特徵，日語「ふ」是純粹的雙唇微張吹氣，嚴禁咬唇。',
            'zh-CN': '错误发音习惯。咬下唇是英语 [f] 的典型特征，日语「ふ」是纯粹的双唇微张吹气，严禁咬唇。',
            en: 'Incorrect habit. Biting lip produces English [f]; Japanese "fu" is strictly bilabial without biting.',
          },
        },
        {
          id: 'opt-f04-03-c',
          text: '「し」必須把舌頭用力向後捲起發出中文注音「ㄕ」的強烈捲舌音',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤母語遷移。日語「し」是舌面貼近硬顎的舌面音 [ɕi]，嘴角放鬆平展，絕非中文捲舌音。',
            'zh-CN': '错误母语迁移。日语「し」是舌面贴近硬腭的舌面音 [ɕi]，嘴角放松平展，绝非中文卷舌音。',
            en: 'Incorrect L1 transfer. Japanese "shi" is an alveolo-palatal fricative [ɕi], not a retroflex sound.',
          },
        },
        {
          id: 'opt-f04-03-d',
          text: '發「ふ」時舌尖必須頂住上齒齦，發成英語 [θ] 的咬舌音',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音機制錯誤。日語「ふ」是雙唇擦音 [ɸɯᵝ]，完全不需要咬舌尖或接觸齒齦。',
            'zh-CN': '调音机制错误。日语「ふ」是双唇擦音 [ɸɯᵝ]，完全不需要咬舌尖或接触齿龈。',
            en: 'Incorrect articulation. "Fu" is bilabial [ɸɯᵝ] without dental contact, unlike dental [θ].',
          },
        },
      ],
    },
    {
      id: 'q-f04-04',
      question: {
        'zh-TW': '在五十音矩陣乘法中，若子音為 /s/，與「う段（母音 u）」相交相乘時，所對應的假名與發音為何？',
        'zh-CN': '在五十音矩阵乘法中，若辅音为 /s/，与「う段（元音 u）」相交相乘时，所对应的假名与发音为何？',
        en: 'In the Gojuon matrix synthesis, when consonant /s/ combines with U-Dan (vowel u), what kana and sound are produced?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-f04-04-a',
          text: '對應假名為「す」，念作「su」',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。さ行子音 /s/ 與 う段母音 /u/ 相乘結合，誕生假名「す (su)」，符合五十音矩陣乘法原理。',
            'zh-CN': '正确。さ行辅音 /s/ 与 う段元音 /u/ 相乘结合，诞生假名「す (su)」，符合五十音矩阵乘法原理。',
            en: 'Correct. Consonant /s/ synthesized with U-Dan vowel /u/ produces the mora kana "su".',
          },
        },
        {
          id: 'opt-f04-04-b',
          text: '對應假名為「せ」，念作「se」',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤段位對應。「せ」是さ行「え段」（子音 /s/ + 母音 /e/），並非う段。',
            'zh-CN': '错误段位对应。「せ」是さ行「え段」（辅音 /s/ + 元音 /e/），并非う段。',
            en: 'Incorrect column. "se" is in E-Dan (/s/ + /e/), not U-Dan.',
          },
        },
        {
          id: 'opt-f04-04-c',
          text: '對應假名為「し」，念作「shi」',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤段位對應。「し」是さ行「い段」（子音 /s/ + 母音 /i/），並非う段。',
            'zh-CN': '错误段位对应。「し」是さ行「い段」（辅音 /s/ + 元音 /i/），并非う段。',
            en: 'Incorrect column. "shi" is in I-Dan (/s/ + /i/), not U-Dan.',
          },
        },
        {
          id: 'opt-f04-04-d',
          text: '對應假名為「そ」，念作「so」',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤段位對應。「そ」是さ行「お段」（子音 /s/ + 母音 /o/），並非う段。',
            'zh-CN': '错误段位对应。「そ」是さ行「お段」（辅音 /s/ + 元音 /o/），并非う段。',
            en: 'Incorrect column. "so" is in O-Dan (/s/ + /o/), not U-Dan.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-vowel-devoicing-001', 'ext-fnd-consonant-001'],
};
