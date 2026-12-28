import { CurriculumLesson } from '../types';

export const LESSON_F07_HIRAGANA_NA_HA_ROWS: CurriculumLesson = {
  id: 'lesson-f07-hiragana-na-ha-rows',
  displayCode: 'F07',
  curriculumOrder: 7,
  legacyIds: ['f07-hiragana-na-ha-rows', 'f07'],
  courseId: 'course-academy-foundations',
  slug: 'hiragana-na-and-ha-rows',
  title: {
    'zh-TW': '第 7 課：平假名 な行與は行：鼻音、自然吹氣與主題助詞',
    'zh-CN': '第 7 课：平假名 な行与は行：鼻音、自然吹气与主题助词',
    en: 'Lesson 7: Hiragana Na & Ha Rows: Nasal Sounds, Natural Friction & Topic Particles',
    ja: '第7課：平仮名な行とは行：鼻音・両唇摩擦音と主題助詞',
  },
  subtitle: {
    'zh-TW': '掌握な行鼻腔共鳴 /n/、は行雙唇擦音「ふ」[ɸɯᵝ]（不咬唇）與助詞讀音轉換規則',
    'zh-CN': '掌握な行鼻腔共鸣 /n/、は行双唇擦音「ふ」[ɸɯᵝ]（不咬唇）与助词读音转换规则',
    en: 'Mastering Na-row nasal resonance /n/, bilabial "fu" [ɸɯᵝ] without lip biting, and particle alternations',
    ja: 'な行の鼻音共鳴・は行の両唇摩擦音「ふ」と助詞発音変化の完全修得',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫な行（な、に、ぬ、ね、の）與は行（は、ひ、ふ、へ、ほ）共 10 個平假名，掌握尾筆迴旋結構。',
      'zh-CN': '能正确认读与书写な行（な、に、ぬ、ね、の）与は行（は、ひ、ふ、へ、ほ）共 10 个平假名，掌握尾笔回旋结构。',
      en: 'Accurately read and write all 10 Hiragana in Na and Ha rows, mastering loop terminal strokes.',
    },
    {
      'zh-TW': '能精準發出日語雙唇摩擦音「ふ」[ɸɯᵝ]，杜絕咬下唇發成英語 [f] 的錯誤，並理解主題助詞「は」讀作 [wa] 的規則。',
      'zh-CN': '能精准发出日语双唇摩擦音「ふ」[ɸɯᵝ]，杜绝咬下唇发成英语 [f] 的错误，并理解主题助词「は」读作 [wa] 的规则。',
      en: 'Articulate bilabial fricative "fu" [ɸɯᵝ] without teeth contact, and apply topic particle "ha" -> [wa] alternation.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hiragana-na-row',
    'kp-fnd-hiragana-ha-row',
  ],
  kanaIds: [
    'h_na', 'h_ni', 'h_nu', 'h_ne', 'h_no',
    'h_ha', 'h_hi', 'h_fu', 'h_he', 'h_ho',
  ],
  teachingSections: [
    {
      id: 'sec-f07-na-row-nasal-resonance',
      title: {
        'zh-TW': '1. な行的齒齦鼻音共鳴與「に」的顎化音 [ɲi]',
        'zh-CN': '1. な行的齿龈鼻音共鸣与「に」的颚化音 [ɲi]',
        en: '1. Na-Row Alveolar Nasals and Palatalization of "Ni" [ɲi]',
      },
      content: {
        'zh-TW': 'な行包含：な (na)、に (ni)、ぬ (nu)、ね (ne)、の (no)。\n\n【發音機理】\n• 子音基礎為齒齦鼻音 /n/：軟顎下垂打開鼻咽通道，舌尖抵住上齒齦閉鎖口腔，氣流由鼻腔飽滿共鳴流出。\n• 「に」的顎化現象：遇到前高母音 /i/ 時，調音部位後移向硬顎形成齒齦硬顎鼻音 [ɲi]，聽感溫潤細膩。\n\n【草書形變與手寫】\n• な 源自「奈」：左側十字撇橫，右側短撇加飽滿向右下方延伸之迴旋圓弧。\n• ぬ 源自「奴」：先寫左側微斜弧筆，右筆由上向下貫穿並在末尾結出一個小圓環。\n• ね 源自「祢」：左豎筆挺立，右筆連綿折筆並在結尾處結出小圓環。\n• の 源自「乃」：一筆順暢畫出如蝸牛殼般的優美橢圓，重心平穩。',
        'zh-CN': 'な行包含：な (na)、に (ni)、ぬ (nu)、ね (ne)、の (no)。\n\n【发音机理】\n• 辅音基础为齿龈鼻音 /n/：软腭下垂打开鼻咽通道，舌尖抵住上齿龈闭锁口腔，气流由鼻腔饱满共鸣流出。\n• 「に」的颚化现象：遇到前高元音 /i/ 时，调音部位后移向硬腭形成齿龈硬腭鼻音 [ɲi]，听感温润细腻。\n\n【草书形变与手写】\n• な 源自「奈」：左侧十字撇横，右侧短撇加饱满向右下方延伸之回旋圆弧。\n• ぬ 源自「奴」：先写左侧微斜弧笔，右笔由上向下贯穿并在末尾结出一个小圆环。\n• ね 源自「祢」：左竖笔挺立，右笔连绵折笔并在结尾处结出小圆环。\n• の 源自「乃」：一笔顺畅画出如蜗牛壳般的优美椭圆，重心平稳。',
        en: 'The Na-row includes な (na), に (ni), ぬ (nu), ね (ne), and の (no).\n[Articulation]\n• Base consonant is the alveolar nasal /n/: the soft palate lowers to open the nasal passage while the tongue tip seals against the upper alveolar ridge.\n• Palatalization of に: before high front /i/, the place of articulation shifts toward the hard palate, producing [ɲi].\n[Cursive Forms & Handwriting]\n• な (from 奈): crossed diagonal/horizontal on the left, short stroke on the right, and a rounded lower-right loop.\n• ぬ (from 奴): slanted left curve first, intersected top-to-bottom by the second stroke ending in a small closed loop.\n• ね (from 祢): upright left vertical, followed by a continuous folded right stroke ending in a small closed loop.\n• の (from 乃): drawn in one smooth, balanced oval sweep.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f07-ha-row-bilabial-fu',
      title: {
        'zh-TW': '2. は行發音要領與雙唇清擦音「ふ」[ɸɯᵝ]：絕不咬牙下唇！',
        'zh-CN': '2. は行发音要领与双唇清擦音「ふ」[ɸɯᵝ]：绝不咬牙下唇！',
        en: '2. Ha-Row Articulation and Bilabial Fricative "Fu" [ɸɯᵝ]: Never Bite Your Lip!',
      },
      content: {
        'zh-TW': 'は行假名包含：は (ha)、ひ (hi)、ふ (fu)、へ (he)、ほ (ho)。\n\n【子音的分化特徵】\n• は、へ、ほ：子音為喉頭聲門擦音 /h/，氣流平靜通過聲帶間隙逸出。\n• ひ：受母音 /i/ 影響顎化為硬顎擦音 [çi]，舌面貼近硬顎擦出氣流。\n• ふ：極具日語特色的「雙唇擦音 [ɸɯᵝ]」。\n\n【初學第一大雷區：絕對不能咬下嘴唇！】\n英語或許多外語的 "f" 是「唇齒音（Labiodental [f]）」，需要用上門牙輕咬下嘴唇。但日語的「ふ」是「雙唇音（Bilabial [ɸ]）」——上下牙齒完全不碰嘴唇！上下唇微張呈扁平隙縫，像吹滅面前小蠟燭一般，由兩唇之間吹出柔和溫潤的氣流。',
        'zh-CN': 'は行假名包含：は (ha)、ひ (hi)、ふ (fu)、へ (he)、ほ (ho)。\n\n【辅音的分化特征】\n• は、へ、ほ：辅音为喉头声门擦音 /h/，气流平静通过声带间隙逸出。\n• ひ：受元音 /i/ 影响颚化为硬腭擦音 [çi]，舌面贴近硬腭擦出气流。\n• ふ：极具日语特色的「双唇擦音 [ɸɯᵝ]」。\n\n【初学第一大雷区：绝对不能咬下嘴唇！】\n英语或许多外语的 "f" 是「唇齿音（Labiodental [f]）」，需要用上门牙轻咬下嘴唇。但日语的「ふ」是「双唇音（Bilabial [ɸ]）」——上下牙齿完全不碰嘴唇！上下唇微张呈扁平隙缝，像吹灭面前小蜡烛一般，由两唇之间吹出柔和温润的气流。',
        en: 'The Ha-row includes は (ha), ひ (hi), ふ (fu), へ (he), and ほ (ho).\n[Consonant Allophony]\n• は, へ, ほ: glottal fricative /h/, with air passing smoothly through the glottis.\n• ひ: before /i/, palatalizes into the palatal fricative [çi] near the hard palate.\n• ふ: the Japanese bilabial fricative [ɸɯᵝ].\n[Critical Beginner Pitfall: Do Not Bite Your Lower Lip]\nEnglish /f/ is labiodental [f] (upper teeth touching lower lip). Japanese ふ is strictly bilabial [ɸ]—teeth never touch the lips! Keep both lips slightly parted in a flat slit and blow a gentle stream of air between them.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f07-particle-sound-shifts-depth',
      title: {
        'zh-TW': '3. 助詞發音變異：主題「は」讀 [wa] 與方向「へ」讀 [e]（選讀進階）',
        'zh-CN': '3. 助词发音变异：主题「は」读 [wa] 与方向「へ」读 [e]（选读进阶）',
        en: '3. Particle Sound Alternations: Topic "Ha" -> [wa] and Direction "He" -> [e] (Extended)',
      },
      content: {
        'zh-TW': '在現代日語正書法（《現代仮名遣い》）中，有兩個假名在單獨認讀或作為單詞本身的一部分，與作為文法助詞時讀音不同：\n\n1. 主題助詞「は」：\n• 單獨認讀假名「は」或作為單詞的一部分時，讀作 ha（如「はな（花）」、「はし（橋）」）。\n• 當「は」作為文法主題標記助詞時（如「わたしは（我是...）」），寫法仍為「は」，但讀作「わ」[wa]。\n\n2. 移動方向助詞「へ」：\n• 單獨認讀假名「へ」或作為單詞的一部分時，讀作 he（如「へや（房間）」）。\n• 當「へ」作為表示移動方向目的地的助詞時（如「えきへ（去車站）」），寫法仍為「へ」，但讀作「え」[e]。\n\n【學習提示】初學階段只需確實區分「孤立假名／詞彙內」與「文法助詞」的現代讀音切換即可。',
        'zh-CN': '在现代日语正书法（《現代仮名遣い》）中，有两个假名在单独认读或作为单词本身的一部分，与作为文法助词时读音不同：\n\n1. 主题助词「は」：\n• 单独认读假名「は」或作为单词的一部分时，读作 ha（如「はな（花）」、「はし（桥）」）。\n• 当「は」作为文法主题标记助词时（如「わたしは（我是...）」），写法仍为「は」，但读作「わ」[wa]。\n\n2. 移动方向助词「へ」：\n• 单独认读假名「へ」或作为单词的一部分时，读作 he（如「へや（房间）」）。\n• 当「へ」作为表示移动方向目的地的助词时（如「えきへ（去车站）」），写法仍为「へ」，但读作「え」[e]。\n\n【学习提示】初学阶段只需确实区分「孤立假名／词汇内」与「文法助词」的现代读音切换即可。',
        en: 'Under Modern Kana Usage (現代仮名遣い), two kana differ in pronunciation depending on grammatical role: in isolated kana reading and inside content words, は is pronounced /ha/ and へ is pronounced /he/; as grammatical particles, topic marker は is written は but pronounced [wa], and directional marker へ is written へ but pronounced [e].',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f07-01',
      japanese: 'はな',
      reading: 'hana',
      romaji: 'hana',
      meaning: {
        'zh-TW': '花 / 鼻子',
        'zh-CN': '花 / 鼻子',
        en: 'flower / nose',
      },
      sentence: 'きれいな はなです。',
      sentenceReading: 'きれいな はなです。',
      sentenceRomaji: 'kireina hana desu.',
      sentenceMeaning: {
        'zh-TW': '是漂亮的花。',
        'zh-CN': '是漂亮的花。',
        en: 'It is a beautiful flower.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f07-02',
      japanese: 'いぬ',
      reading: 'inu',
      romaji: 'inu',
      meaning: {
        'zh-TW': '狗',
        'zh-CN': '狗',
        en: 'dog',
      },
      sentence: 'しろい いぬです。',
      sentenceReading: 'しろい いぬです。',
      sentenceRomaji: 'shiroi inu desu.',
      sentenceMeaning: {
        'zh-TW': '是白色的狗。',
        'zh-CN': '是白色的狗。',
        en: 'It is a white dog.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f07-03',
      japanese: 'ねこ',
      reading: 'neko',
      romaji: 'neko',
      meaning: {
        'zh-TW': '貓',
        'zh-CN': '猫',
        en: 'cat',
      },
      sentence: 'かわいい ねこです。',
      sentenceReading: 'かわいい ねこです。',
      sentenceRomaji: 'kawaii neko desu.',
      sentenceMeaning: {
        'zh-TW': '是可愛的貓。',
        'zh-CN': '是可爱的猫。',
        en: 'It is a cute cat.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f07-04',
      japanese: 'ひと',
      reading: 'hito',
      romaji: 'hito',
      meaning: {
        'zh-TW': '人',
        'zh-CN': '人',
        en: 'person',
      },
      sentence: 'やさしい ひとです。',
      sentenceReading: 'やさしい ひとです。',
      sentenceRomaji: 'yasashii hito desu.',
      sentenceMeaning: {
        'zh-TW': '是溫柔的人。',
        'zh-CN': '是温柔的人。',
        en: 'It is a gentle person.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f07-05',
      japanese: 'ふね',
      reading: 'fune',
      romaji: 'fune',
      meaning: {
        'zh-TW': '船',
        'zh-CN': '船',
        en: 'boat / ship',
      },
      sentence: 'おおきな ふねです。',
      sentenceReading: 'おおきな ふねです。',
      sentenceRomaji: 'ookina fune desu.',
      sentenceMeaning: {
        'zh-TW': '是大艘的船。',
        'zh-CN': '是大艘的船。',
        en: 'It is a large boat.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f07-01',
      incorrect: {
        'zh-TW': '發「ふ」時模仿英語 "food"，用上門牙咬住下嘴唇發出 [fu]',
        'zh-CN': '发「ふ」时模仿英语 "food"，用上门牙咬住下嘴唇发出 [fu]',
        en: 'Biting the lower lip with the upper teeth like English "food" ([fu]) when pronouncing "ふ".',
      },
      correct: {
        'zh-TW': '牙齒與嘴唇完全不接觸，雙唇微張透過扁平縫隙自然吹出 [ɸɯᵝ]',
        'zh-CN': '牙齿与嘴唇完全不接触，双唇微张通过扁平缝隙自然吹出 [ɸɯᵝ]',
        en: 'Keep teeth and lips apart, blowing air gently through a narrow bilabial slit for [ɸɯᵝ].',
      },
      explanation: {
        'zh-TW': '日語「ふ」是雙唇音而非唇齒音，咬嘴唇發音會導致音質生硬，完全脫離日語母語音感。',
        'zh-CN': '日语「ふ」是双唇音而非唇齿音，咬嘴唇发音会导致音质生硬，完全脱离日语母语音感。',
        en: 'Japanese "fu" is strictly bilabial without dental contact; biting the lip produces non-native labiodental [f].',
      },
      remedyTip: {
        'zh-TW': '想像面前有一根微弱的燭火，放鬆雙唇輕輕吹出一口氣，感受上下唇之間的柔和氣流。',
        'zh-CN': '想像面前有一根微弱的烛火，放松双唇轻轻吹出一口气，感受上下唇之间的柔和气流。',
        en: 'Imagine gently blowing on a candle: air flows purely between both lips without touching teeth.',
      },
    },
    {
      id: 'mis-f07-02',
      incorrect: {
        'zh-TW': '在句子「わたしは がくせいです」中把主題助詞「は」唸成 "ha"',
        'zh-CN': '在句子「わたしは がくせいです」中把主题助词「は」念成 "ha"',
        en: 'Reading the topic particle "は" as "ha" in "わたしは がくせいです".',
      },
      correct: {
        'zh-TW': '作為主題文法助詞時，將「は」切換為 [wa] 讀音',
        'zh-CN': '作为主题文法助词时，将「は」切换为 [wa] 读音',
        en: 'Read "は" as [wa] whenever it functions as the grammatical topic particle.',
      },
      explanation: {
        'zh-TW': '雖然書寫仍記為平假名「は」，但文法助詞功能下標準東京讀音一律為 [wa]。',
        'zh-CN': '虽然书写仍记为平假名「は」，但文法助词功能下标准东京读音一律为 [wa]。',
        en: 'While written as "は", as a grammatical topic marker its standard pronunciation is strictly [wa].',
      },
      remedyTip: {
        'zh-TW': '記憶口訣：助詞「は」是戴著「は」帽子的「わ」，看到它是句子主題時直接讀作 wa。',
        'zh-CN': '记忆口诀：助词「は」是戴着「は」帽子的「わ」，看到它是句子主题时直接读作 wa。',
        en: 'Mnemonic: Topic particle "は" wears a "ha" hat but sings "wa" in sentences.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'review'],
  assessmentItems: [
    {
      id: 'q-f07-01',
      question: {
        'zh-TW': '在標準日語中，平假名「ふ」的正確調音器官位置與發音方式為何？',
        'zh-CN': '在标准日语中，平假名「ふ」的正确调音器官位置与发音方式为何？',
        en: 'In standard Japanese, what is the correct articulatory placement and manner for "fu"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ha-row',
      options: [
        {
          id: 'opt-q-f07-01-a',
          text: '雙唇清擦音 [ɸɯᵝ]，上下嘴唇微閉形成扁平狹縫自然吹氣，牙齒完全不接觸下唇',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語「ふ」屬於雙唇擦音 [ɸ]，調音器官為上下雙唇，絕不使用牙齒咬唇。',
            'zh-CN': '正确。日语「ふ」属于双唇擦音 [ɸ]，调音器官为上下双唇，绝不使用牙齿咬唇。',
            en: 'Correct. Japanese "fu" is a voiceless bilabial fricative [ɸ] with no dental involvement.',
          },
        },
        {
          id: 'opt-q-f07-01-b',
          text: '唇齒清擦音 [f]，上門牙必須緊緊咬住下嘴唇內側以加強氣流爆發',
          isCorrect: false,
          explanation: {
            'zh-TW': '口型錯誤。這是英語 [f] 的唇齒調音特徵，若用於日語「ふ」則屬於嚴重發音失真。',
            'zh-CN': '口型错误。这是英语 [f] 的唇齿调音特征，若用于日语「ふ」则属于严重发音失真。',
            en: 'Incorrect posture. This describes English labiodental [f], which sounds harsh and unnatural in Japanese.',
          },
        },
        {
          id: 'opt-q-f07-01-c',
          text: '軟顎濁鼻音 [ŋ]，氣流完全經由鼻子共鳴且聲帶全力震動',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音部位混淆。這是鼻音特徵，「ふ」是無聲帶振動的清擦音，非濁鼻音。',
            'zh-CN': '发音部位混淆。这是鼻音特征，「ふ」是无声带振动的清擦音，非浊鼻音。',
            en: 'Confused manner. "Fu" is a voiceless oral fricative, not a voiced velar nasal.',
          },
        },
        {
          id: 'opt-q-f07-01-d',
          text: '舌尖捲起抵住硬顎，發出類似漢語拼音 "hu" 的深喉塞音',
          isCorrect: false,
          explanation: {
            'zh-TW': '舌位顛倒錯誤。發「ふ」時舌面自然放鬆平臥，不可捲舌亦無深喉塞音。',
            'zh-CN': '舌位颠倒错误。发「ふ」时舌面自然放松平卧，不可卷舌亦无深喉塞音。',
            en: 'Inverted tongue posture. The tongue rests flat; there is no retroflexion or deep stop.',
          },
        },
      ],
    },
    {
      id: 'q-f07-02',
      question: {
        'zh-TW': '在日語句子「わたしは がくせいです（我是學生）」中，畫底線的助詞「は」應該如何發音？',
        'zh-CN': '在日语句子「わたしは がくせいです（我是學生）」中，画底线的助词「は」应该如何发音？',
        en: 'In the sentence "わたしは がくせいです", how should the underlined topic particle "は" be pronounced?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ha-row',
      options: [
        {
          id: 'opt-q-f07-02-a',
          text: '必須讀作 [wa]（wa），因為它承擔句子主題標記的文法助詞職能',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。現代日語文法中，主題助詞「は」固定讀為 [wa]，以維持歷史音變約定。',
            'zh-CN': '正确。现代日语文法中，主题助词「は」固定读为 [wa]，以维持历史音变约定。',
            en: 'Correct. Modern grammar dictates that topic particle "は" is always articulated as [wa].',
          },
        },
        {
          id: 'opt-q-f07-02-b',
          text: '必須讀作 [ha]（ha），嚴格按照五十音圖は行的原始讀音發音',
          isCorrect: false,
          explanation: {
            'zh-TW': '規則理解錯誤。五十音單字中的「は」讀 ha，但在文法助詞功能下一律切換為 [wa]。',
            'zh-CN': '规则理解错误。五十音单字中的「は」读 ha，但在文法助词功能下一律切换为 [wa]。',
            en: 'Rule misunderstanding. Independent words pronounce "は" as ha, but particle "は" shifts to [wa].',
          },
        },
        {
          id: 'opt-q-f07-02-c',
          text: '必須讀作 [pa]（pa），因為受到前一個假名「し」的清音逆行同化',
          isCorrect: false,
          explanation: {
            'zh-TW': '語音規則錯誤。日語助詞「は」固定讀為 [wa]，前接任何假名均不發生轉為半濁音 pa 之同化。',
            'zh-CN': '语音规则错误。日语助词「は」固定读为 [wa]，前接任何假名均不发生转为半浊音 pa 之同化。',
            en: 'Phonetic rule error. Topic particle は is consistently pronounced [wa] without handakuon shift.',
          },
        },
        {
          id: 'opt-q-f07-02-d',
          text: '此處的「は」屬於不發音的默音字母，完全不佔任何拍數',
          isCorrect: false,
          explanation: {
            'zh-TW': '嚴重違背拍數規則。助詞「は」獨立佔據完整的一拍（1 Mora），絕非英語式的弱讀默音。',
            'zh-CN': '严重违背拍数规则。助词「は」独立占据完整的一拍（1 Mora），绝非英语式的弱读默音。',
            en: 'Violates mora principles. Particle "は" occupies a full 1 mora beat and is never silent.',
          },
        },
      ],
    },
    {
      id: 'q-f07-03',
      question: {
        'zh-TW': '書寫平假名「ぬ」與「ね」時，下列哪一項字形特徵是兩者共同具備且容易混淆的關鍵？',
        'zh-CN': '书写平假名「ぬ」与「ね」时，下列哪一项字形特征是两者共同具备且容易混淆的关键？',
        en: 'When writing Hiragana "nu" and "ne", which common stroke feature often causes confusion?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-na-row',
      options: [
        {
          id: 'opt-q-f07-03-a',
          text: '兩者的結尾筆劃均帶有一個向內封閉的精巧小圓環，但左側主體結構一為斜弧一為直挺豎筆',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。ぬ與ね末端均有小圓環，辨析核心在於ぬ左筆圓弧斜下，而ね左筆直立如柱。',
            'zh-CN': '正确。ぬ与ね末端均有小圆环，辨析核心在于ぬ左笔圆弧斜下，而ね左笔直立如柱。',
            en: 'Correct. Both end in a small internal loop; "nu" has a slanted curved stem while "ne" has a straight vertical post.',
          },
        },
        {
          id: 'opt-q-f07-03-b',
          text: '兩者在正書法手寫中均不可帶有任何封閉圓環，圓環是印刷體錯誤',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形特徵顛倒。ぬ與ね在手寫規範中「必須」帶有末筆小圓環，若無圓環會被誤認成め或れ。',
            'zh-CN': '字形特征颠倒。ぬ与ね在手写规范中「必须」带有末笔小圆环，若无圆环会被误认成め或れ。',
            en: 'Inverted fact. The terminal loop is mandatory; omitting it turns "nu" into "me" or "ne" into "re".',
          },
        },
        {
          id: 'opt-q-f07-03-c',
          text: '「ぬ」完全是一筆劃完成，而「ね」則需要分開寫 4 個獨立點筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆劃數計算錯誤。「ぬ」為 2 筆完成，「ね」亦為 2 筆完成，絕非 1 筆或 4 筆。',
            'zh-CN': '笔画数计算错误。「ぬ」为 2 笔完成，「ね」亦为 2 笔完成，绝非 1 笔或 4 笔。',
            en: 'Stroke count error. Both "nu" and "ne" consist of exactly 2 continuous strokes.',
          },
        },
        {
          id: 'opt-q-f07-03-d',
          text: '兩者右側都必須加上像片假名「ト」一樣的方正直角撇折',
          isCorrect: false,
          explanation: {
            'zh-TW': '部首混淆錯誤。這是片假名特徵，平假名線條連綿流暢，絕無硬直直角部首。',
            'zh-CN': '部首混淆错误。这是片假名特征，平假名线条连绵流畅，绝无硬直直角部首。',
            en: 'Radical confusion. This describes Katakana angularity, whereas Hiragana curves organically.',
          },
        },
      ],
    },
    {
      id: 'q-f07-04',
      question: {
        'zh-TW': '關於な行假名「に」在語音學上的特徵，下列哪一項敘述最準確？',
        'zh-CN': '关于な行假名「に」在语音学上的特征，下列哪一项叙述最准确？',
        en: 'Regarding the phonetic features of Hiragana "ni", which statement is most accurate?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-na-row',
      options: [
        {
          id: 'opt-q-f07-04-a',
          text: '受前高母音 /i/ 影響產生顎化，子音由齒齦鼻音後移形成齒齦硬顎鼻音 [ɲi]',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在母音 /i/ 的牽引下，/n/ 舌面貼向硬顎發出柔和的 [ɲi]，為自然顎化現象。',
            'zh-CN': '正确。在元音 /i/ 的牵引下，/n/ 舌面贴向硬腭发出柔和的 [ɲi]，为自然颚化现象。',
            en: 'Correct. Before front vowel /i/, alveolar /n/ palatalizes into the alveolo-palatal nasal [ɲi].',
          },
        },
        {
          id: 'opt-q-f07-04-b',
          text: '子音完全停止鼻腔共鳴，轉變為像「び」一樣的雙唇濁塞音 [bi]',
          isCorrect: false,
          explanation: {
            'zh-TW': '機制顛倒錯誤。「に」依然保持充分鼻腔共鳴，絕對不可閉唇發成濁塞音 bi。',
            'zh-CN': '机制颠倒错误。「に」依然保持充分鼻腔共鸣，绝对不可闭唇发成浊塞音 bi。',
            en: 'Inverted mechanism. "Ni" retains full nasal resonance and never turns into stop [bi].',
          },
        },
        {
          id: 'opt-q-f07-04-c',
          text: '舌尖緊貼硬顎，氣流轉由舌身兩側漏出發出側邊近音 [li]',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音機制錯誤。な行本質為鼻音，氣流自鼻腔導出；若由舌側漏氣則轉變為邊音（如英語 l）。',
            'zh-CN': '调音机制错误。な行本质为鼻音，气流自鼻腔导出；若由舌侧漏气则转变为边音（如英语 l）。',
            en: 'Articulatory manner error. Na-row is strictly nasal; lateral escape produces an [l]-like sound.',
          },
        },
        {
          id: 'opt-q-f07-04-d',
          text: '「に」是現代日語中唯一一個由喉頭深處發出的喉壁清塞音',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音部位嚴重錯誤。日語並無喉壁塞音，「に」是鼻音與母音結合，聲帶全程振動。',
            'zh-CN': '发音部位严重错误。日语并无喉壁塞音，「に」是鼻音与元音结合，声带全程振动。',
            en: 'Gross articulatory error. Japanese has no pharyngeal stop; "ni" is a voiced nasal syllable.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hiragana-na-ha-001'],
};
