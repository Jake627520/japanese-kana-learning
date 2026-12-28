import { CurriculumLesson } from '../types';

export const LESSON_F13_KATAKANA_YA_RA_WA_ROWS: CurriculumLesson = {
  id: 'lesson-f13-katakana-ya-ra-wa-rows',
  displayCode: 'F13',
  curriculumOrder: 13,
  legacyIds: ['f13-katakana-ya-ra-wa-rows', 'f13'],
  courseId: 'course-academy-foundations',
  slug: 'katakana-ya-ra-wa-rows',
  title: {
    'zh-TW': '第 13 課：片假名 ヤ行至ワ行：外來語常用假名與全域骨架',
    'zh-CN': '第 13 课：片假名 ヤ行至ワ行：外来语常用假名与全域骨架',
    en: 'Lesson 13: Katakana Ya to Wa Rows: Core Loanword Glyphs & Full Chart',
    ja: '第13課：片仮名ヤ行〜ワ行：外来語頻出文字と全域骨格',
  },
  subtitle: {
    'zh-TW': '完成片假名全部 46 字清音庫存、掌握「ソ」vs「ン」幾何辨識與獨立一拍撥音',
    'zh-CN': '完成片假名全部 46 字清音库存、掌握「ソ」vs「ン」几何辨识与独立一拍拨音',
    en: 'Complete the 46-grapheme Katakana inventory, master So vs N geometry, and understand moraic N',
    ja: '片仮名46字の完結：「ソ・ン」幾何学的弁別と自立1拍撥音の修得',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫片假名 ヤ行、ラ行、ワ行及撥音「ン」共 11 個假名，達成 46 個基本片假名 100% 完整覆蓋。',
      'zh-CN': '能正确认读与书写片假名 ヤ行、ラ行、ワ行及拨音「ン」共 11 个假名，达成 46 个基本片假名 100% 完整覆盖。',
      en: 'Accurately read and write all 11 Katakana in Ya, Ra, Wa rows and N, achieving 100% basic Katakana inventory completion.',
    },
    {
      'zh-TW': '能以筆勢起筆點與收筆方向，精準區分易混淆假名「ソ（so）」與「ン（n）」。',
      'zh-CN': '能以笔势起笔点与收笔方向，精准区分易混淆假名「ソ（so）」与「ン（n）」。',
      en: 'Reliably distinguish between "So" (ソ) and "N" (ン) using stroke origins and directional momentum.',
    },
    {
      'zh-TW': '能理解片假名撥音「ン」同樣佔據獨立 1 拍時長，並明白「ヲ」在現代日語中僅保留為助詞之特殊歷史定位。',
      'zh-CN': '能理解片假名拨音「ン」同样占据独立 1 拍时长，并明白「ヲ」在现代日语中仅保留为助词之特殊历史定位。',
      en: 'Understand that Katakana N occupies a full autonomous mora, and recognize Wo as an archaic/grammatical marker.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-katakana-ya-row',
    'kp-fnd-katakana-ra-row',
    'kp-fnd-katakana-wa-row',
  ],
  kanaIds: [
    'k_ya', 'k_yu', 'k_yo',
    'k_ra', 'k_ri', 'k_ru', 'k_re', 'k_ro',
    'k_wa', 'k_wo', 'k_n',
  ],
  teachingSections: [
    {
      id: 'sec-f13-ya-ra-wa-rows',
      title: {
        'zh-TW': '1. ヤ行、ラ行、ワ行與片假名全域 46 音達成',
        'zh-CN': '1. ヤ行、ラ行、ワ行与片假名全域 46 音达成',
        en: '1. Ya, Ra, Wa Rows and Full 46-Katakana Inventory Completion',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
      content: {
        'zh-TW': '本課我們將學完最後三行假名，集齊日語 46 個基本片假名。\n\n【ヤ行三字 (ya, yu, yo)】\n• ヤ (ya)：源自「也」，平片極為相似，片假名線條更筆直方折。\n• ユ (yu)：源自「由」，一折劃與一長橫，呈方正開口盒狀。\n• ヨ (yo)：源自「與」之右側，三橫一豎向左開口。\n\n【ラ行五字 (ra, ri, ru, re, ro)】\n• ラ (ra)：源自「良」，頂部一短橫，下方一折撇。\n• リ (ri)：源自「利」之右側立刀旁「刂」，平片幾乎同形。\n• ル (ru)：源自「流」之右下部，兩劃向下分立，右劃帶微鈎。\n• レ (re)：源自「礼」右側近似形，一筆完成：先由上往下寫近直豎線，至下方轉折後向右上方提收。\n• ロ (ro)：源自「呂」之頂部方塊，標準方形三筆畫。\n\n【ワ行與ン (wa, wo, n)】\n• ワ (wa)：源自「和」，類似寶蓋頭但無左點，僅左豎與右折。\n• ヲ (wo)：源自「乎」，上橫、中橫與向左弧折。現代日語極罕見，主要作為助詞。\n• ン (n)：源自「尓」之草體，單一短點加由左下向右上挑出的一筆。',
        'zh-CN': '本课我们将学完最后三行假名，集齐日语 46 个基本片假名。\n\n【ヤ行三字 (ya, yu, yo)】\n• ヤ (ya)：源自「也」，平片极为相似，片假名线条更笔直方折。\n• ユ (yu)：源自「由」，一折划与一长横，呈方正开口盒状。\n• ヨ (yo)：源自「與」之右侧，三横一竖向左开口。\n\n【ラ行五字 (ra, ri, ru, re, ro)】\n• ラ (ra)：源自「良」，顶部一短横，下方一折撇。\n• リ (ri)：源自「利」之右侧立刀旁「刂」，平片几乎同形。\n• ル (ru)：源自「流」之右下部，两划向下分立，右划带微钩。\n• レ (re)：源自「礼」右侧近似形，一笔完成：先由上往下写近直竖线，至下方转折后向右上方提收。\n• ロ (ro)：源自「呂」之顶部方块，标准方形三笔画。\n\n【ワ行与ン (wa, wo, n)】\n• ワ (wa)：源自「和」，类似宝盖头但无左点，仅左竖与右折。\n• ヲ (wo)：源自「乎」，上横、中横与向左弧折。现代日语极罕见，主要作为助词。\n• ン (n)：源自「尓」之草体，单一短点加由左下向右上挑出的一笔。',
        en: 'This section completes all 46 basic Katakana glyphs across the Ya, Ra, and Wa rows:\n[Ya-Row (ya, yu, yo)]\n• ヤ (ya, from 也): angular two-stroke shape similar to や.\n• ユ (yu, from 由): folded stroke + long base horizontal forming a right-open box.\n• ヨ (yo, from 與): three horizontals and one vertical, open to the left.\n[Ra-Row (ra, ri, ru, re, ro)]\n• ラ (ra, from 良): short top horizontal over a folded sweep.\n• リ (ri, from 利): two vertical-sweep strokes nearly identical to り.\n• ル (ru, from 流): two downward-splayed strokes, the right one curving upward.\n• レ (re, from 礼): one continuous stroke—move down vertically, turn at the bottom, and sweep upward to the right.\n• ロ (ro, from 呂): three-stroke square.\n[Wa-Row & N (wa, wo, n)]\n• ワ (wa, from 和): left vertical + right angled sweep.\n• ヲ (wo, from 乎): two horizontals + curved sweep (rare in modern Japanese, mainly particle).\n• ン (n, from 尓): short side dot + upward-right flick.',
      },
    },
    {
      id: 'sec-f13-so-vs-n-geometry',
      title: {
        'zh-TW': '2. 核心幾何辨析：「ソ（so）」vs「ン（n）」筆勢解密',
        'zh-CN': '2. 核心几何辨析：「ソ（so）」vs「ン（n）」笔势解密',
        en: '2. Core Geometry: Decoupling "So" (ソ) vs "N" (ン)',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': '「ソ」與「ン」是初學者公認的兩大「天敵」之一（另一組為シ與ツ）。掌握筆順起筆方向即可終生不再混淆：\n\n【ソ（so）——由上往下】\n• 第一筆：左上方短斜點（接近垂直角度）。\n• 第二筆：自右上方高處起筆，由上往下順勢向左下撇出。\n• 記憶技巧：與「ツ」同屬「自上而下」派系。\n\n【ン（n）——由下往上】\n• 第一筆：左側短點（接近水平角度）。\n• 第二筆：自左下方低處起筆，由下往上快速向右上方挑出。\n• 記憶技巧：與「シ」同屬「由下而上」挑出派系。\n\n【終極對照心法】\n• 挑上去的是「シ」與「ン」（結尾往右上方飄）。\n• 順刮下來的是「ツ」與「ソ」（結尾往左下方沉）。',
        'zh-CN': '「ソ」与「ン」是初学者公认的两大「天敌」之一（另一组为シ与ツ）。掌握笔顺起笔方向即可终生不再混淆：\n\n【ソ（so）——由上往下】\n• 第一笔：左上方短斜点（接近垂直角度）。\n• 第二笔：自右上方高处起笔，由上往下顺势向左下撇出。\n• 记忆技巧：与「ツ」同属「自上而下」派系。\n\n【ン（n）——由下往上】\n• 第一笔：左侧短点（接近水平角度）。\n• 第二笔：自左下方低处起笔，由下往上快速向右上方挑出。\n• 记忆技巧：与「シ」同属「由下而上」挑出派系。\n\n【终极对照心法】\n• 挑上去的是「シ」与「ン」（结尾往右上方飘）。\n• 顺刮下来的是「ツ」与「ソ」（结尾往左下方沉）。',
        en: 'ソ (so) and ン (n) are among the most confusable Katakana pairs (alongside シ and ツ). Stroke direction separates them cleanly:\n[ソ (so) — Top-to-Bottom]\n• Stroke 1: steeper short upper-left dot.\n• Stroke 2: starts high on the top-right and sweeps downward to the bottom-left (same downward family as ツ).\n[ン (n) — Bottom-to-Top]\n• Stroke 1: flatter short left dot.\n• Stroke 2: starts low on the bottom-left and flicks upward to the top-right (same upward family as シ).\n[Summary Rule] シ and ン flick upward-right; ツ and ソ sweep downward-left.',
      },
    },
    {
      id: 'sec-f13-moraic-nasal-and-wo-status',
      title: {
        'zh-TW': '3. 撥音「ン」的一拍律動與「ヲ」的歷史定位（選讀進階）',
        'zh-CN': '3. 拨音「ン」的一拍律动与「ヲ」的历史定位（选读进阶）',
        en: '3. Moraic Timing of "N" and Historical Status of "Wo" (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '片假名「ン」與平假名「ん」在音韻學上完全等價，均為獨立的「拍（Mora）」：\n\n【等時律動】\n在「パン（麵包）」中，「パ」占 1 拍，「ン」占 1 拍，全詞為整齊的 2 拍長度，絕不可發成英語末尾鼻音般弱化附屬。\n\n【「ヲ」的現代命運】\n在 1946 年戰後現代假名遣改革後，助詞「を」統一以平假名表記。片假名「ヲ」在現代出版物中基本絕跡，僅偶然出現在強調特定古樸語感的廣告招牌或戰前古典文獻中。初學者只需具備認讀能力，日常書寫外來語時絕不需要使用「ヲ」。',
        'zh-CN': '片假名「ン」与平假名「ん」在音韵学上完全等价，均为独立的「拍（Mora）」：\n\n【等时律动】\n在「パン（面包）」中，「パ」占 1 拍，「ン」占 1 拍，全词为整齐的 2 拍长度，绝不可发成英语末尾鼻音般弱化附属。\n\n【「ヲ」的现代命运】\n在 1946 年战后现代假名遣改革后，助词「を」统一以平假名表记。片假名「ヲ」在现代出版物中基本绝迹，仅偶然出现在强调特定古朴语感的广告招牌或战前古典文献中。初学者只需具备认读能力，日常书写外来语时绝不需要使用「ヲ」。',
        en: 'Moraic phonology: Katakana N is an autonomous timekeeper occupying a full beat. Katakana Wo is functionally archaic in modern publishing.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f13-01',
      japanese: 'ラーメン',
      reading: 'ラーメン',
      romaji: 'raamen',
      meaning: {
        'zh-TW': '拉麵',
        'zh-CN': '拉面',
        en: 'ramen',
      },
      usageNote: {
        'zh-TW': '包含ラ行「ラ」、長音符「ー」、マ行「メ」與撥音「ン」，為 4 拍名詞。',
        'zh-CN': '包含ラ行「ラ」、长音符「ー」、マ行「メ」与拨音「ン」，为 4 拍名词。',
        en: 'Iconic 4-mora Japanese culinary term.',
      },
      sentence: 'おいしいラーメンをたべます。',
      sentenceReading: 'おいしいラーメンをたべます。',
      sentenceRomaji: 'Oishii raamen o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃美味的拉麵。',
        'zh-CN': '吃美味的拉面。',
        en: 'Eating delicious ramen.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f13-02',
      japanese: 'ワイン',
      reading: 'ワイン',
      romaji: 'wain',
      meaning: {
        'zh-TW': '葡萄酒 / 紅酒',
        'zh-CN': '葡萄酒 / 红酒',
        en: 'wine',
      },
      usageNote: {
        'zh-TW': 'ワ (wa) + イ (i) + ン (n)，全詞 3 拍，源自英語 wine。',
        'zh-CN': 'ワ (wa) + イ (i) + ン (n)，全词 3 拍，源自英语 wine。',
        en: 'Common beverage loanword from English "wine".',
      },
      sentence: 'あかいワインをのみます。',
      sentenceReading: 'あかいワインをのみます。',
      sentenceRomaji: 'Akai wain o nomimasu.',
      sentenceMeaning: {
        'zh-TW': '喝紅葡萄酒。',
        'zh-CN': '喝红葡萄酒。',
        en: 'Drinking red wine.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f13-03',
      japanese: 'ライオン',
      reading: 'ライオン',
      romaji: 'raion',
      meaning: {
        'zh-TW': '獅子',
        'zh-CN': '狮子',
        en: 'lion',
      },
      usageNote: {
        'zh-TW': 'ラ (ra) + イ (i) + オ (o) + ン (n)，末字為本課重點撥音「ン」。',
        'zh-CN': 'ラ (ra) + イ (i) + オ (o) + ン (n)，末字为本课重点拨音「ン」。',
        en: 'Animal loanword for lion.',
      },
      sentence: 'どうぶつえんにライオンがいます。',
      sentenceReading: 'どうぶつえんにライオンがいます。',
      sentenceRomaji: 'Doubutsuen ni raion ga imasu.',
      sentenceMeaning: {
        'zh-TW': '動物園裡有獅子。',
        'zh-CN': '动物园里有狮子。',
        en: 'There are lions in the zoo.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f13-04',
      japanese: 'ヨガ',
      reading: 'ヨガ',
      romaji: 'yoga',
      meaning: {
        'zh-TW': '瑜伽',
        'zh-CN': '瑜伽',
        en: 'yoga',
      },
      usageNote: {
        'zh-TW': '首字為ヤ行「ヨ」，次字為濁音「ガ」（濁音下課即將深度開展）。',
        'zh-CN': '首字为ヤ行「ヨ」，次字为浊音「ガ」（浊音下课即将深度开展）。',
        en: 'Loanword for yoga starting with Katakana Yo.',
      },
      sentence: 'あさヨガをします。',
      sentenceReading: 'あさヨガをします。',
      sentenceRomaji: 'Asa yoga o shimasu.',
      sentenceMeaning: {
        'zh-TW': '早上做瑜伽。',
        'zh-CN': '早上做瑜伽。',
        en: 'Doing yoga in the morning.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f13-05',
      japanese: 'ワンワン',
      reading: 'ワンワン',
      romaji: 'wanwan',
      meaning: {
        'zh-TW': '汪汪（小狗叫聲擬聲詞）',
        'zh-CN': '汪汪（小狗叫声拟声词）',
        en: 'woof woof (dog barking onomatopoeia)',
      },
      usageNote: {
        'zh-TW': '日語擬聲擬態詞極常用片假名表記，此詞由「ワ＋ン」重複組成。',
        'zh-CN': '日语拟声拟态词极常用片假名表记，此词由「ワ＋ン」重复组成。',
        en: 'Onomatopoeic expression commonly written in Katakana.',
      },
      sentence: 'いぬがワンワンとなきます。',
      sentenceReading: 'いぬがワンワンとなきます。',
      sentenceRomaji: 'Inu ga wanwan to nakimasu.',
      sentenceMeaning: {
        'zh-TW': '小狗汪汪地叫。',
        'zh-CN': '小狗汪汪地叫。',
        en: 'The dog barks woof-woof.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f13-01',
      incorrect: {
        'zh-TW': '分不清「ソ（so）」與「ン（n）」的起筆方向，隨意憑感覺畫',
        'zh-CN': '分不清「ソ（so）」与「ン（n）」的起笔方向，随意凭感觉画',
        en: 'Drawing "ソ (so)" and "ン (n)" by guesswork without checking stroke direction.',
      },
      correct: {
        'zh-TW': '牢記「ソ」由上往左下順刮，「ン」由左下往右上挑出',
        'zh-CN': '牢记「ソ」由上往左下顺刮，「ン」由左下往右上挑出',
        en: 'Remember: "ソ" sweeps downward from top-right; "ン" flicks upward from bottom-left.',
      },
      explanation: {
        'zh-TW': '印刷字體中兩者極其相近，唯有透過書寫手勢記憶（ソ向下沉、ン向上挑）才能徹底免疫混淆。',
        'zh-CN': '印刷字体中两者极其相近，唯有通过书写手势记忆（ソ向下沉、ン向上挑）才能彻底免疫混淆。',
        en: 'So sweeps downward to the lower left, while N flicks upward to the upper right.',
      },
      remedyTip: {
        'zh-TW': '對照記憶：ツ與ソ是一起「向下」的好兄弟；シ與ン是一起「向上」的搭檔。',
        'zh-CN': '对照记忆：ツ与ソ是一起「向下」的好兄弟；シ与ン是一起「向上」的搭档。',
        en: 'Pairing rule: Tsu & So stroke downward; Shi & N stroke upward.',
      },
    },
    {
      id: 'err-f13-02',
      incorrect: {
        'zh-TW': '把撥音「ン」當作附屬輔音輕輕帶過，壓縮拍數',
        'zh-CN': '把拨音「ン」当作附属辅音轻轻带过，压缩拍数',
        en: 'Rushing moraic nasal "ン" as an attached coda consonant and compressing the beat count.',
      },
      correct: {
        'zh-TW': '「ン」是獨立的 1 拍（Mora），發音時時長必須等同於一般假名',
        'zh-CN': '「ン」是独立的 1 拍（Mora），发音时时长必须等同于一般假名',
        en: '"ン" is an autonomous 1-mora unit whose duration must equal a regular kana.',
      },
      explanation: {
        'zh-TW': '如「ラーメン」全詞共 4 拍（ra - a - me - n），若把末尾「ン」省略或半拍帶過，會破壞日語等時節奏。',
        'zh-CN': '如「ラーメン」全词共 4 拍（ra - a - me - n），若把末尾「ン」省略或半拍带过，会破坏日语等时节奏。',
        en: 'N constitutes a full autonomous beat and must never be clipped or treated as an English coda consonant.',
      },
      remedyTip: {
        'zh-TW': '配合均勻拍手數拍：拉(1)・長(2)・麵(3)・嗯(4)，感受等時律動。',
        'zh-CN': '配合均匀拍手数拍：拉(1)・长(2)・面(3)・嗯(4)，感受等时律动。',
        en: 'Tap a steady beat: Ra(1)-a(2)-me(3)-n(4).',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'confusable', 'review'],
  assessmentItems: [
    {
      id: 'q-f13-01',
      question: {
        'zh-TW': '關於片假名「ソ（so）」的正確手寫運筆方向，下列敘述何者正確？',
        'zh-CN': '关于片假名「ソ（so）」的正确手写运笔方向，下列叙述何者正确？',
        en: 'Which statement correctly describes the stroke direction of Katakana "ソ" (so)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-sa-row',
      options: [
        {
          id: 'opt-q-f13-01-a',
          text: '自右上方起筆，由上往下順勢向左下方撇出',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名「ソ」第二筆從右上方起筆向左下方下刮，與「ツ」同屬向下順勢筆勢。',
            'zh-CN': '正确。片假名「ソ」第二笔从右上方起笔向左下方下刮，与「ツ」同属向下顺势笔势。',
            en: 'Correct. The main stroke of ソ starts at the top-right and sweeps down toward the bottom-left.',
          },
        },
        {
          id: 'opt-q-f13-01-b',
          text: '自左下方起筆，由下往上快速向右上方挑出',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。由左下方往右上方挑出的是撥音「ン（n）」，不可與「ソ」混淆。',
            'zh-CN': '混淆错误。由左下方往右上方挑出的是拨音「ン（n）」，不可与「ソ」混淆。',
            en: 'Incorrect confusion. Flicking upward from bottom-left belongs to N (ン).',
          },
        },
        {
          id: 'opt-q-f13-01-c',
          text: '兩筆皆寫成平行長豎線，如同片假名「リ（ri）」的並列直線',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形結構混淆錯誤。兩條垂直平行線接近片假名「リ」，「ソ」則為左上短點配合由右上方往左下方斜撇的筆劃。',
            'zh-CN': '字形结构混淆错误。两条垂直平行线接近片假名「リ」，「ソ」则为左上短点配合由右上方往左下方斜撇的笔画。',
            en: 'Glyph structure confusion. Vertical parallels form リ (ri), whereas ソ combines a short point with a downward-left diagonal sweep.',
          },
        },
        {
          id: 'opt-q-f13-01-d',
          text: '兩筆均為水平橫線，與片假名「ニ」完全相同',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形混淆錯誤。水平雙橫是「ニ」，片假名「ソ」為短撇配合長斜撇，不可混為一談。',
            'zh-CN': '字形混淆错误。水平双横是「ニ」，片假名「ソ」为短撇配合长斜撇，不可混为一谈。',
            en: 'Glyph confusion. Parallel horizontals form ニ, not ソ.',
          },
        },
      ],
    },
    {
      id: 'q-f13-02',
      question: {
        'zh-TW': '常用外來語單詞「ワイン（葡萄酒）」的總拍數（Mora）是多少拍？',
        'zh-CN': '常用外来语单词「ワイン（葡萄酒）」的总拍数（Mora）是多少拍？',
        en: 'How many morae (beats) does the loanword "ワイン" (wine) consist of?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-wa-row',
      options: [
        {
          id: 'opt-q-f13-02-a',
          text: '3 拍（ワ、イ、ン 各占 1 拍）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。ワ (1拍) + イ (1拍) + ン (1拍)，撥音「ン」獨立占據 1 拍，全詞為 3 拍。',
            'zh-CN': '正确。ワ (1拍) + イ (1拍) + ン (1拍)，拨音「ン」独立占据 1 拍，全词为 3 拍。',
            en: 'Correct. Wa (1) + I (1) + N (1) = exactly 3 morae.',
          },
        },
        {
          id: 'opt-q-f13-02-b',
          text: '1 拍（因為英語 wine 只有一個音節）',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念混淆錯誤。日語韻律單位是「拍（Mora）」而非英語音節，不可將英語單音節套用至日語。',
            'zh-CN': '概念混淆错误。日语韵律单位是「拍（Mora）」而非英语音节，不可将英语单音节套用至日语。',
            en: 'Incorrect concept confusion. Japanese counts morae, not English syllables.',
          },
        },
        {
          id: 'opt-q-f13-02-c',
          text: '2 拍（因為末尾撥音「ン」不占拍數）',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻學盲點錯誤。撥音「ン」是具備完整時長的獨立特殊拍，絕非不占拍數的附屬尾音。',
            'zh-CN': '音韵学盲点错误。拨音「ン」是具备完整时长的独立特殊拍，绝非不占拍数的附属尾音。',
            en: 'Incorrect phonological error. N is a full mora and definitely counts.',
          },
        },
        {
          id: 'opt-q-f13-02-d',
          text: '4 拍（誤將長音與撥音各重複加倍計算）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數計算錯誤。「ワイン」中ワ(1)、イ(1)、ン(1)共 3 拍，並無長音符，不可虛增為 4 拍。',
            'zh-CN': '拍数计算错误。「ワイン」中ワ(1)、イ(1)、ン(1)共 3 拍，并无长音符，不可虚增为 4 拍。',
            en: 'Mora counting error. ワイン consists of exactly 3 beats (wa-i-n).',
          },
        },
      ],
    },
    {
      id: 'q-f13-03',
      question: {
        'zh-TW': '平假名「ら、り、る、れ、ろ」對應的片假名表記順序為下列何者？',
        'zh-CN': '平假名「ら、り、る、れ、ろ」对应的片假名表记顺序为下列何者？',
        en: 'Which sequence correctly represents the Katakana for "ra, ri, ru, re, ro"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-ra-row',
      options: [
        {
          id: 'opt-q-f13-03-a',
          text: 'ラ、リ、ル、レ、ロ',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。此為標準片假名ラ行五字表記：ラ (ra)、リ (ri)、ル (ru)、レ (re)、ロ (ro)。',
            'zh-CN': '正确。此为标准片假名ラ行五字表记：ラ (ra)、リ (ri)、ル (ru)、レ (re)、ロ (ro)。',
            en: 'Correct. This is the authentic Katakana Ra-row sequence.',
          },
        },
        {
          id: 'opt-q-f13-03-b',
          text: 'ワ、リ、ル、レ、ヲ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。首字「ワ」與末字「ヲ」屬於ワ行假名，不可與ラ行混淆。',
            'zh-CN': '混淆错误。首字「ワ」与末字「ヲ」属于ワ行假名，不可与ラ行混淆。',
            en: 'Incorrect confusion. Wa and Wo belong to the Wa-row, not Ra-row.',
          },
        },
        {
          id: 'opt-q-f13-03-c',
          text: 'マ、ミ、ム、メ、モ',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別錯誤。此序列為マ行五字假名，非ラ行。',
            'zh-CN': '行别错误。此序列为マ行五字假名，非ラ行。',
            en: 'Incorrect row error. This sequence represents the Ma-row.',
          },
        },
        {
          id: 'opt-q-f13-03-d',
          text: 'ヤ、リ、ユ、レ、ヨ',
          isCorrect: false,
          explanation: {
            'zh-TW': '雜揉錯誤。將ヤ行三字與ラ行兩字雜揉拼湊，嚴重違背五十音圖次序。',
            'zh-CN': '杂揉错误。将ヤ行三字与ラ行两字杂揉拼凑，严重违背五十音图次序。',
            en: 'Incorrect mixed error. Conflates Ya-row with Ra-row.',
          },
        },
      ],
    },
    {
      id: 'q-f13-04',
      question: {
        'zh-TW': '在現代標準日語中，關於片假名「ヲ（wo）」的實際使用狀況，下列敘述何者最客觀？',
        'zh-CN': '在现代标准日语中，关于片假名「ヲ（wo）」的实际使用状况，下列叙述何者最客观？',
        en: 'Which description best reflects the authentic contemporary usage of Katakana "ヲ" (wo)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-wa-row',
      options: [
        {
          id: 'opt-q-f13-04-a',
          text: '現代助詞「を」統一使用平假名表記，片假名「ヲ」日常極少使用，僅在特定古典引用或招牌設計中偶見',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。現代假名遣規範助詞以平假名為主，外來語中無 wo 發音需求，片假名「ヲ」在日常現代書寫中極其罕見。',
            'zh-CN': '正确。现代假名遣规范助词以平假名为主，外来语中无 wo 发音需求，片假名「ヲ」在日常现代书写中极其罕见。',
            en: 'Correct. Modern particles are written in Hiragana, making Katakana Wo extremely rare in everyday writing.',
          },
        },
        {
          id: 'opt-q-f13-04-b',
          text: '現代所有外來語單字中，只要有字母 O 都必須強制寫成「ヲ」',
          isCorrect: false,
          explanation: {
            'zh-TW': '嚴重誤導錯誤。外來語字母 O 統一使用「オ（o）」標記，絕不使用「ヲ」。',
            'zh-CN': '严重误导错误。外来语字母 O 统一使用「オ（o）」标记，绝不使用「ヲ」。',
            en: 'Incorrect misconception. English O is transcribed as オ, never ヲ.',
          },
        },
        {
          id: 'opt-q-f13-04-c',
          text: '「ヲ」的發音與「オ」完全不同，必須用力咬下唇發成英語 [v]',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音荒謬錯誤。日語無咬唇 [v] 音，現代「ヲ」讀音與「オ」同為母音 [o]。',
            'zh-CN': '发音荒谬错误。日语无咬唇 [v] 音，现代「ヲ」读音与「オ」同为元音 [o]。',
            en: 'Incorrect phonetic falsehood. Japanese has no labiodental [v] sound here.',
          },
        },
        {
          id: 'opt-q-f13-04-d',
          text: '因為太罕見，所以已被日本政府從法律上正式永久廢除並禁止書寫',
          isCorrect: false,
          explanation: {
            'zh-TW': '法律杜撰錯誤。假名表依然保留「ヲ」，並無任何法律禁令禁止使用。',
            'zh-CN': '法律杜撰错误。假名表依然保留「ヲ」，并无任何法律禁令禁止使用。',
            en: 'Incorrect legal fiction. Wo is still part of the orthographic inventory.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-katakana-ya-wa-001'],
};
