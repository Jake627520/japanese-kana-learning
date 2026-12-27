import { CurriculumLesson } from '../types';

export const LESSON_F10_HIRAGANA_CONSOLIDATION_MASTERY: CurriculumLesson = {
  id: 'lesson-f10-hiragana-consolidation-mastery',
  displayCode: 'F10',
  curriculumOrder: 10,
  legacyIds: ['f10-hiragana-consolidation-mastery', 'f10'],
  courseId: 'course-academy-foundations',
  slug: 'hiragana-46-glyphs-mastery',
  title: {
    'zh-TW': '第 10 課：平假名 46 音總複習：全域字形手寫與認讀驗收',
    'zh-CN': '第 10 课：平假名 46 音总复习：全域字形手写与认读验收',
    en: 'Lesson 10: Hiragana 46 Glyphs Review: Full Inventory & Stroke Mastery',
    ja: '第10課：平仮名46字総復習：全域筆順と読解マスター検定',
  },
  subtitle: {
    'zh-TW': '模組二結業總驗收：46 個基礎平假名矩陣默寫、生活實用詞彙認讀與形成性檢定',
    'zh-CN': '模块二结业总验收：46 个基础平假名矩阵默写、生活实用词汇认读与形成性检定',
    en: 'Module 2 Capstone: 46 Hiragana matrix consolidation, vocabulary fluency, and formative evaluation',
    ja: 'モジュール2総括アセスメント：46平仮名マトリクス・語彙読解と総合検定',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 25,
  canDoObjectives: [
    {
      'zh-TW': '能自主流暢認讀、默寫並精確拼讀日語全部 46 個基礎平假名清音，保持字形骨架重心穩固。',
      'zh-CN': '能自主流畅认读、默写并精确拼读日语全部 46 个基础平假名清音，保持字形骨架重心稳固。',
      en: 'Fluently recognize, write, and pronounce all 46 basic Hiragana seion, keeping stable center of gravity.',
    },
    {
      'zh-TW': '能綜合運用行段座標定位、筆順四通則與等時拍規律，流暢閱讀日常入門生活詞彙並通過模組驗收。',
      'zh-CN': '能综合运用行段座标定位、笔顺四通则与等时拍规律，流畅阅读日常入门生活词汇并通过模块验收。',
      en: 'Apply matrix coordinates, 4 stroke principles, and mora timing to read everyday words and pass the evaluation.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hiragana-origin',
    'kp-fnd-stroke-order-principles',
  ],
  kanaIds: [
    'h_a', 'h_i', 'h_u', 'h_e', 'h_o',
    'h_ka', 'h_ki', 'h_ku', 'h_ke', 'h_ko',
    'h_sa', 'h_shi', 'h_su', 'h_se', 'h_so',
    'h_ta', 'h_chi', 'h_tsu', 'h_te', 'h_to',
    'h_na', 'h_ni', 'h_nu', 'h_ne', 'h_no',
    'h_ha', 'h_hi', 'h_fu', 'h_he', 'h_ho',
    'h_ma', 'h_mi', 'h_mu', 'h_me', 'h_mo',
    'h_ya', 'h_yu', 'h_yo',
    'h_ra', 'h_ri', 'h_ru', 'h_re', 'h_ro',
    'h_wa', 'h_wo', 'h_n',
  ],
  teachingSections: [
    {
      id: 'sec-f10-matrix-panoramic-view',
      title: {
        'zh-TW': '1. 46 平假名全景巡禮：十行五段的座標系統與記憶整合',
        'zh-CN': '1. 46 平假名全景巡礼：十行五段的座标系统与记忆整合',
        en: '1. The 46-Hiragana Panoramic Matrix: Row-Column Coordinates and Synthesis',
      },
      content: {
        'zh-TW': '恭喜你來到平假名學習的集大成驗收階段！\n\n日語基礎平假名共有 46 個字（45 個行段交會音＋1 個撥音「ん」）。\n• 十行（橫向子音）：あ (Ø)、か (k)、さ (s)、た (t)、な (n)、は (h)、ま (m)、や (y)、ら (r)、わ (w)。\n• 五段（縱向母音）：あ段 [a]、い段 [i]、う段 [ɯᵝ]、え段 [e]、お段 [o]。\n\n【建立查表本能】\n在日語輸入法（IME）或字典檢索中，「行與段」是如同經緯度般的核心座標系統。例如要輸入「ね」，大腦能立即定位於「な行・え段」。熟記這張全景矩陣，日後進入動詞五段活用時將如魚得水！',
        'zh-CN': '恭喜你来到平假名学习的集大成验收阶段！\n\n日语基础平假名共有 46 个字（45 个行段交会音＋1 个拨音「ん」）。\n• 十行（横向辅音）：あ (Ø)、か (k)、さ (s)、た (t)、な (n)、は (h)、ま (m)、や (y)、ら (r)、わ (w)。\n• 五段（纵向元音）：あ段 [a]、い段 [i]、う段 [ɯᵝ]、え段 [e]、お段 [o]。\n\n【建立查表本能】\n在日语输入法（IME）或字典检索中，「行与段」是如同经纬度般的核心座标系统。例如要输入「ね」，大脑能立即定位于「な行・え段」。熟记这张全景矩阵，日后进入动词五段活用时将如鱼得水！',
        en: 'The 46 basic Hiragana matrix organizes syllables across 10 consonant rows and 5 vowel columns. Mastering this coordinate system enables effortless IME typing and future grammar inflection.',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
    },
    {
      id: 'sec-f10-stroke-velocity-and-balance',
      title: {
        'zh-TW': '2. 平假名手寫四大通則與重心骨架美感',
        'zh-CN': '2. 平假名手写四大通则与重心骨架美感',
        en: '2. Four Principles of Hiragana Penmanship and Center-of-Gravity Dynamics',
      },
      content: {
        'zh-TW': '平假名源自草書，具有獨特的「氣脈連貫（意到筆不到）」之美。在書寫 46 平假名時，請牢記四大通用筆勢通則：\n\n1. 先橫後豎、由上而下：橫畫通常微微向上傾斜 5 至 10 度（如 あ、ま、ほ），帶出視覺躍動感。\n2. 由左至右、左輕右重：左側偏旁或起筆多挺直緊湊，右側筆畫伸展從容（如 け、は、ね）。\n3. 圓弧流暢、拒絕死角：平假名的折角多為柔潤弧度，切忌寫成生硬的 90 度折角方塊。\n4. 內部氣脈呼吸：手寫中分開的筆劃（如 き、さ、り）在提筆時筆勢依然在空中相連，保持視覺張力。',
        'zh-CN': '平假名源自草书，具有独特的「气脉连贯（意到笔不到）」之美。在书写 46 平假名时，请牢记四大通用笔势通则：\n\n1. 先横后竖、由上而下：横画通常微微向上倾斜 5 至 10 度（如 あ、ま、ほ），带出视觉跃动感。\n2. 由左至右、左轻右重：左侧偏旁或起笔多挺直紧凑，右侧笔画伸展从容（如 け、は、ね）。\n3. 圆弧流畅、拒绝死角：平假名的折角多为柔润弧度，切忌写成生硬的 90 度折角方块。\n4. 内部气脉呼吸：手写中分开的笔画（如 き、さ、り）在提笔时笔势依然在空中相连，保持视觉张力。',
        en: 'Four penmanship principles govern Hiragana: top-to-bottom/left-to-right flow, organic curves over sharp angles, and internal stroke velocity connecting separated strokes.',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
    },
    {
      id: 'sec-f10-authentic-signage-and-reading',
      title: {
        'zh-TW': '3. 真實生活招牌、標籤與基礎短句綜合閱讀實戰（選讀進階）',
        'zh-CN': '3. 真实生活招牌、标签与基础短句综合阅读实战（选读进阶）',
        en: '3. Authentic Reading Fluency: Signage, Labels, and Sentences (Extended)',
      },
      content: {
        'zh-TW': '走出教材，真實日本社會中的平假名是無處不在的：\n• 街頭指引：「あさがお（牽牛花圖樣）」、「えき（車站）」、「ひかり（新幹線列車名）」\n• 日常生活物品：「くるま（車子）」、「ほん（書）」、「かさ（雨傘）」、「すし（壽司）」\n• 人際溫暖問候：「ともだち（朋友）」、「ありがとう（謝謝）」\n\n【等時拍實戰自律】\n在閱讀多假名複合單字時，必須隨時啟動「節拍器大腦」——以等速拍手朗讀，每個假名賦予精準等長的一拍。只要節奏均勻、發音器官各就各位，你的日語發音就會散發出母語者般沈穩自然的氣質。',
        'zh-CN': '走出教材，真实日本社会中的平假名是无处不在的：\n• 街头指引：「あさがお（牽牛花圖樣）」、「えき（車站）」、「ひかり（新幹線列車名）」\n• 日常生活物品：「くるま（車子）」、「ほん（書）」、「かさ（雨傘）」、「すし（壽司）」\n• 人际温暖问候：「ともだち（朋友）」、「ありがとう（謝謝）」\n\n【等时拍实战自律】\n在阅读多假名复合单字时，必须随时启动「节拍器大脑」——以等速拍手朗读，每个假名赋予精准等长的一拍。只要节奏均匀、发音器官各就各位，你的日语发音就会散发出母语者般沉稳自然的气质。',
        en: 'Bridge knowledge into real-world fluency: authentic vocabulary reading across street signs, menus, and stationery, reinforcing 1-mora isochronous timing throughout.',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f10-01',
      japanese: 'あさがお',
      reading: 'asagao',
      romaji: 'asagao',
      meaning: {
        'zh-TW': '牽牛花 / 朝顏',
        'zh-CN': '牵牛花 / 朝颜',
        en: 'morning glory',
      },
      sentence: 'あさがおが さきました。',
      sentenceReading: 'あさがおが さきました。',
      sentenceRomaji: 'asagao ga sakimashita.',
      sentenceMeaning: {
        'zh-TW': '牽牛花開了。',
        'zh-CN': '牵牛花开了。',
        en: 'The morning glory has bloomed.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f10-02',
      japanese: 'ひかり',
      reading: 'hikari',
      romaji: 'hikari',
      meaning: {
        'zh-TW': '光芒 / 光線',
        'zh-CN': '光芒 / 光线',
        en: 'light / ray',
      },
      sentence: 'あかるい ひかりです。',
      sentenceReading: 'あかるい ひかりです。',
      sentenceRomaji: 'akarui hikari desu.',
      sentenceMeaning: {
        'zh-TW': '是明亮的光芒。',
        'zh-CN': '是明亮的光芒。',
        en: 'It is a bright light.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f10-03',
      japanese: 'くるま',
      reading: 'kuruma',
      romaji: 'kuruma',
      meaning: {
        'zh-TW': '車輛 / 車子',
        'zh-CN': '车辆 / 车子',
        en: 'car / vehicle',
      },
      sentence: 'あかい くるまです。',
      sentenceReading: 'あかい くるまです。',
      sentenceRomaji: 'akai kuruma desu.',
      sentenceMeaning: {
        'zh-TW': '是紅色的車子。',
        'zh-CN': '是红色的车子。',
        en: 'It is a red car.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f10-04',
      japanese: 'ともだち',
      reading: 'tomodachi',
      romaji: 'tomodachi',
      meaning: {
        'zh-TW': '朋友',
        'zh-CN': '朋友',
        en: 'friend',
      },
      sentence: 'やさしい ともだちです。',
      sentenceReading: 'やさしい ともだちです。',
      sentenceRomaji: 'yasashii tomodachi desu.',
      sentenceMeaning: {
        'zh-TW': '是溫柔的朋友。',
        'zh-CN': '是温柔的朋友。',
        en: 'They are a kind friend.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f10-05',
      japanese: 'ほんや',
      reading: 'hon\'ya',
      romaji: 'hon\'ya',
      meaning: {
        'zh-TW': '書店',
        'zh-CN': '书店',
        en: 'bookstore',
      },
      sentence: 'ちいさな ほんやです。',
      sentenceReading: 'ちいさな ほんやです。',
      sentenceRomaji: 'chiisana hon\'ya desu.',
      sentenceMeaning: {
        'zh-TW': '是一間小書店。',
        'zh-CN': '是一间小书店。',
        en: 'It is a small bookstore.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f10-01',
      incorrect: {
        'zh-TW': '快速書寫平假名時忽視筆畫重心，把圓潤的平假名寫成稜角分明的死板方塊',
        'zh-CN': '快速书写平假名时忽视笔画重心，把圆润的平假名写成棱角分明的死板方块',
        en: 'Neglecting stroke balance when writing fast, turning rounded Hiragana into stiff, angular blocks.',
      },
      correct: {
        'zh-TW': '放鬆手腕運筆，讓筆尖保持如草書行雲流水般的圓弧流暢與自然虛擬連帶',
        'zh-CN': '放松手腕运笔，让笔尖保持如草书行云流水般的圆弧流畅与自然虚拟连带',
        en: 'Relax your wrist to preserve smooth cursive-like curves and natural stroke flow.',
      },
      explanation: {
        'zh-TW': '平假名線條源自草書，若以寫楷書的方式生硬折角，字形會失去古典日語書法韻味。',
        'zh-CN': '平假名线条源自草书，若以写楷书的方式生硬折角，字形会失去古典日语书法韵味。',
        en: 'Hiragana derives from cursive grass script; forcing rigid straight angles violates its organic fluidity.',
      },
      remedyTip: {
        'zh-TW': '多在手寫畫布模組中臨摹動態筆順，體會筆劃由內向外旋轉的呼吸彈性。',
        'zh-CN': '多在手写画布模块中临摹动态笔顺，体会笔画由内向外旋转的呼吸弹性。',
        en: 'Practice on the dynamic canvas to internalize elastic rotational cursive stroke pressure.',
      },
    },
    {
      id: 'mis-f10-02',
      incorrect: {
        'zh-TW': '朗讀 4 拍單字「あさがお」時，習慣性把後半段連音壓縮為英語雙音節',
        'zh-CN': '朗读 4 拍单词「あさがお」时，习惯性把后半段连音压缩为英语双音节',
        en: 'Compressing the 4-mora word "あさがお" into fewer English-like syllables.',
      },
      correct: {
        'zh-TW': '維持穩定的節拍感，讓「あ・さ・が・お」4 個假名各自佔據等長完整的一拍',
        'zh-CN': '维持稳定的节拍感，让「あ・さ・が・お」4 个假名各自占据等长完整的一拍',
        en: 'Maintain a steady beat so each kana in "あ・さ・が・お" receives one full equal mora.',
      },
      explanation: {
        'zh-TW': '日語屬於拍定時語言，每個假名拍數均等；忽快忽慢壓縮音節是華語或英語學習者的典型弱點。',
        'zh-CN': '日语属于拍定时语言，每个假名拍数均等；忽快忽慢压缩音节是华语或英语学习者的典型弱点。',
        en: 'Japanese is mora-timed; compressing 4 morae into 2 syllables breaks cadence and obscures clarity.',
      },
      remedyTip: {
        'zh-TW': '一邊均勻拍手四下，一邊配合拍點發出「あ・さ・が・お」，感受等時性的整齊節奏。',
        'zh-CN': '一边均匀拍手四下，一边配合拍点发出「あ・さ・が・お」，感受等时性的整齐节奏。',
        en: 'Clap hands evenly 4 times while uttering "a-sa-ga-o", matching one mora to each beat.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'review', 'confusable'],
  assessmentItems: [
    {
      id: 'q-f10-01',
      question: {
        'zh-TW': '在平假名 46 音五十音圖中，下列哪一個行列組合在現代日語中僅有 3 個活用的假名？',
        'zh-CN': '在平假名 46 音五十音图中，下列哪一个行列组合在现代日语中仅有 3 个活用的假名？',
        en: 'In the modern 46-Hiragana chart, which row contains only 3 active kana?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ya-row',
      options: [
        {
          id: 'opt-q-f10-01-a',
          text: 'や行（や、ゆ、よ），五十音圖中僅在此行保留 3 個現代常用假名（另兩格為空位）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。現代日語や行僅保留「や、ゆ、よ」3 個常用假名，表格其餘兩格為現代空位而不設獨立假名。',
            'zh-CN': '正确。现代日语や行仅保留「や、ゆ、よ」3 个常用假名，表格其余两格为现代空位而不设独立假名。',
            en: 'Correct. The modern Ya-row has only 3 active syllables (や, ゆ, よ) and two empty matrix cells.',
          },
        },
        {
          id: 'opt-q-f10-01-b',
          text: 'か行（ka、ki、ku、ke、ko），後續兩個假名在現代日語中被廢除',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別錯誤。か行包含完整 5 個假名（か、き、く、け、こ），全部普遍活用。',
            'zh-CN': '行别错误。か行包含完整 5 个假名（か、き、く、け、こ），全部普遍活用。',
            en: 'Row error. The Ka-row contains 5 fully active syllables (ka, ki, ku, ke, ko).',
          },
        },
        {
          id: 'opt-q-f10-01-c',
          text: 'あ行（a、i、u），母音中的 e 與 o 在古代並不存在',
          isCorrect: false,
          explanation: {
            'zh-TW': '歷史事實顛倒。あ行自古即包含完整五大基礎母音（あ、い、う、え、お）。',
            'zh-CN': '历史事实颠倒。あ行自古即包含完整五大基础元音（あ、い、う、え、お）。',
            en: 'Inverted history. The A-row has always contained all 5 pure vowels.',
          },
        },
        {
          id: 'opt-q-f10-01-d',
          text: 'ま行（ma、mi、mu），因為雙唇鼻音無法發出後兩個母音',
          isCorrect: false,
          explanation: {
            'zh-TW': '語音學認知錯誤。ま行具備完整 5 個假名（ま、み、む、め、も），雙唇鼻音可順暢與所有母音拼合。',
            'zh-CN': '语音学认知错误。ま行具备完整 5 个假名（ま、み、む、め、も），双唇鼻音可顺畅与所有元音拼合。',
            en: 'Phonetic misconception. The Ma-row cleanly spans all 5 vowel columns.',
          },
        },
      ],
    },
    {
      id: 'q-f10-02',
      question: {
        'zh-TW': '在書寫 46 平假名時，下列哪一組平假名在標準手寫規範中「末端都必須帶有向內封閉的小圓環」？',
        'zh-CN': '在书写 46 平假名时，下列哪一组平假名在标准手写规范中「末端都必须带有向内封闭的小圆环」？',
        en: 'When writing Hiragana, which pair must end with a small closed loop in standard penmanship?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-stroke-order-principles',
      options: [
        {
          id: 'opt-q-f10-02-a',
          text: '「ぬ」與「ね」，兩者結尾皆帶有封閉小圓環，與「め」和「れ」形成關鍵區隔',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。ぬ與ね末端均帶有封閉小圓圈，若無圓圈則分別會被誤認或混淆為め與れ。',
            'zh-CN': '正确。ぬ与ね末端均带有封闭小圆圈，若无圆圈则分别会被误认或混淆为め与れ。',
            en: 'Correct. Both "nu" and "ne" terminate in loops, distinguishing them from "me" and "re".',
          },
        },
        {
          id: 'opt-q-f10-02-b',
          text: '「あ」與「い」，兩者末筆都必須劃出大圓圈才能收筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形特徵錯誤。「い」是兩道獨立豎弧，末端完全沒有任何圓環。',
            'zh-CN': '字形特征错误。「い」是两道独立竖弧，末端完全没有任何圆环。',
            en: 'Incorrect feature. "i" consists of two vertical curves with no loops whatsoever.',
          },
        },
        {
          id: 'opt-q-f10-02-c',
          text: '「ろ」結尾帶有向內小圓環，而「る」結尾向外自然舒展（特徵顛倒）',
          isCorrect: false,
          explanation: {
            'zh-TW': '核心辨析特徵顛倒。「る」末端有向內小圓環，但「ろ」末端順收絕無圓環。',
            'zh-CN': '核心辨析特征颠倒。「る」末端有向内小圆环，但「ろ」末端顺收绝无圆环。',
            en: 'Inverted distinction. "ru" ends in a loop, while "ro" sweeps cleanly without a loop.',
          },
        },
        {
          id: 'opt-q-f10-02-d',
          text: '「そ」與「て」，兩者皆由兩道完全分開的圓弧組成',
          isCorrect: false,
          explanation: {
            'zh-TW': '結構特徵錯誤。「そ」與「て」皆為一筆連綿完成的假名，並非分開的圓弧。',
            'zh-CN': '结构特征错误。「そ」与「て」皆为一笔连绵完成的假名，并非分开的圆弧。',
            en: 'Structure error. Both "so" and "te" are continuous single-stroke kana, not separated arcs.',
          },
        },
      ],
    },
    {
      id: 'q-f10-03',
      question: {
        'zh-TW': '關於單字「あさがお（牽牛花）」的音韻拍數計算與發音節奏，下列何者正確？',
        'zh-CN': '关于单字「あさがお（牽牛花）」的音韵拍数计算与发音节奏，下列何者正确？',
        en: 'Regarding mora calculation and rhythm for the word "asagao", which is correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-mora-concept',
      options: [
        {
          id: 'opt-q-f10-03-a',
          text: '由「あ・さ・が・お」共 4 個假名組成，在等時律動中整齊佔據 4 拍（4 Moras）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語拍數以假名為基本單位，「あ・さ・が・お」各佔 1 拍，構成節拍均勻的 4 拍單字。',
            'zh-CN': '正确。日语拍数以假名为基本单位，「あ・さ・が・お」各占 1 拍，构成节拍均匀的 4 拍单字。',
            en: 'Correct. Each kana commands 1 beat; "a-sa-ga-o" occupies exactly 4 morae.',
          },
        },
        {
          id: 'opt-q-f10-03-b',
          text: '因為母音連在一起，只能算作 1 個英語式的雙音節單字',
          isCorrect: false,
          explanation: {
            'zh-TW': '計算方式錯誤。日語是拍定時語言，母音不壓縮為英語複合元音，必須各計 1 拍。',
            'zh-CN': '计算方式错误。日语是拍定时语言，元音不压缩为英语复合元音，必须各计 1 拍。',
            en: 'Timing calculation error. Japanese vowels maintain independent moraic beats without diphthong compression.',
          },
        },
        {
          id: 'opt-q-f10-03-c',
          text: '濁音「が」必須拉長為 2 拍，補償聲帶振動時間',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數計算錯誤。濁音假名「が」與清音假名一樣嚴格占據獨立完整的 1 拍，不可因濁音而延長為 2 拍。',
            'zh-CN': '拍数计算错误。浊音假名「が」与清音假名一样严格占据独立完整的 1 拍，不可因浊音而延长为 2 拍。',
            en: 'Timing error. Voiced kana "ga" occupies exactly 1 standard mora beat.',
          },
        },
        {
          id: 'opt-q-f10-03-d',
          text: '因為是 4 拍詞彙，最後一個母音「お」必須與前面合音為雙母音縮減為 3 拍',
          isCorrect: false,
          explanation: {
            'zh-TW': '節奏規則混淆。日語為拍定時語言，相鄰母音各自獨立計拍，「あ・さ・が・お」為嚴格 4 拍，不壓縮為雙元音。',
            'zh-CN': '节奏规则混淆。日语为拍定时语言，相邻元音各自独立计拍，「あ・さ・が・お」为严格 4 拍，不压缩为双元音。',
            en: 'Rhythm confusion. Japanese preserves independent moraic timing across consecutive vowels.',
          },
        },
      ],
    },
    {
      id: 'q-f10-04',
      question: {
        'zh-TW': '下列哪一組平假名全部屬於「舌面朝向硬顎抬起」發出的顎化或破擦音變音節？',
        'zh-CN': '下列哪一组平假名全部属于「舌面朝向硬腭抬起」发出的颚化或破擦音变音节？',
        en: 'Which group of Hiragana all belong to palatalized or affricated sound shifts toward the hard palate?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-consonant-places',
      options: [
        {
          id: 'opt-q-f10-04-a',
          text: '「し」[ɕi]、「ち」[tɕi]、「に」[ɲi] 與「ひ」[çi]',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。這四個假名皆因母音 /i/ 牽引，舌面朝向硬顎產生自然顎化或破擦音變。',
            'zh-CN': '正确。这四个假名皆因元音 /i/ 牵引，舌面朝向硬腭产生自然颚化或破擦音变。',
            en: 'Correct. All four undergo palatalization before /i/, raising the tongue toward the hard palate.',
          },
        },
        {
          id: 'opt-q-f10-04-b',
          text: '「あ」、「か」、「さ」、「た」',
          isCorrect: false,
          explanation: {
            'zh-TW': '音段歸類錯誤。這四個全部屬於あ段母音音節，舌位放低，完全無硬顎顎化。',
            'zh-CN': '音段归类错误。这四个全部属于あ段元音音节，舌位放低，完全无硬腭颚化。',
            en: 'Category error. These are A-row syllables with low tongue posture, showing zero palatalization.',
          },
        },
        {
          id: 'opt-q-f10-04-c',
          text: '「ふ」、「む」、「ゆ」、「る」',
          isCorrect: false,
          explanation: {
            'zh-TW': '音段歸類錯誤。這四個屬於う段母音音節，口型偏向後高扁唇，非硬顎音變。',
            'zh-CN': '音段归类错误。这四个属于う段元音音节，口型偏向后高扁唇，非硬腭音变。',
            en: 'Category error. These are U-row syllables with compressed lips, not palatalized consonants.',
          },
        },
        {
          id: 'opt-q-f10-04-d',
          text: '「お」、「こ」、「そ」、「と」',
          isCorrect: false,
          explanation: {
            'zh-TW': '音段歸類錯誤。這四個屬於お段後母音音節，舌後部微抬，無舌面前部硬顎抬起。',
            'zh-CN': '音段归类错误。这四个属于お段后元音音节，舌后部微抬，无舌面前部硬腭抬起。',
            en: 'Category error. These are O-row back syllables, entirely distinct from palatalization.',
          },
        },
      ],
    },
    {
      id: 'q-f10-05',
      question: {
        'zh-TW': '在常見日語教學筆順模型中，下列哪一項原則適用於多數平假名的運筆動態？',
        'zh-CN': '在常见日语教学笔顺模型中，下列哪一项原则适用于多数平假名的运笔动态？',
        en: 'In common Japanese penmanship teaching models, which heuristic applies to the dynamics of most Hiragana?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-stroke-order-principles',
      options: [
        {
          id: 'opt-q-f10-05-a',
          text: '遵循先橫後豎、由上而下、由左至右，維持圓潤流暢的草書氣脈連貫',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。平假名繼承漢字書法大原則，強調由上至下、由左至右與連綿不斷的內部氣勢。',
            'zh-CN': '正确。平假名继承汉字书法大原则，强调由上至下、由左至右与连绵不断的内部气势。',
            en: 'Correct. Hiragana follows classic calligraphy: top-down, left-to-right, and smooth cursive velocity.',
          },
        },
        {
          id: 'opt-q-f10-05-b',
          text: '一律由右向左、由下而上反向運筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '運筆方向嚴重顛倒。日語手寫通常採從上而下、由左至右等常見教學筆順原則。',
            'zh-CN': '运笔方向严重颠倒。日语手写通常采从上而下、由左至右等常见教学笔顺原则。',
            en: 'Inverted stroke direction. Teaching heuristics generally follow top-to-bottom, left-to-right patterns.',
          },
        },
        {
          id: 'opt-q-f10-05-c',
          text: '所有假名都必須嚴格連筆一筆寫完，不可提筆分開',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆順原則錯誤。除個別單筆假名外，多數假名（如 あ 3筆、か 3筆）在常見教學筆順中會提筆分劃。',
            'zh-CN': '笔顺原则错误。除个别单笔假名外，多数假名（如 あ 3笔、か 3笔）在常见教学笔顺中会提笔分划。',
            en: 'Stroke heuristic error. Most kana require lifting the pen between strokes in standard teaching models.',
          },
        },
        {
          id: 'opt-q-f10-05-d',
          text: '遇到橫豎相交時，一律先寫垂直豎筆，再寫水平橫筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆順通則錯誤。漢字與假名筆順通則通常為「先橫後豎」（如 十、ナ、ま），並非先豎後橫。',
            'zh-CN': '笔顺通则错误。汉字与假名笔顺通则通常为「先横后竖」（如 十、ナ、ま），并非先竖后横。',
            en: 'Stroke rule error. Standard stroke order prescribes horizontal before vertical in intersections.',
          },
        },
      ],
    },
    {
      id: 'q-f10-06',
      question: {
        'zh-TW': '當初學者嘗試在街頭招牌閱讀平假名單字「くるま（車輛）」時，其正確認讀與羅馬字拼寫為何？',
        'zh-CN': '当初学者尝试在街头招牌阅读平假名单字「くるま（車輛）」时，其正确认读与罗马字拼写为何？',
        en: 'When reading the Hiragana word "くるま" (vehicle), what is the correct reading and Romaji transcription?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f10-06-a',
          text: '讀作「ku-ru-ma」，分別由か行・う段、ら行・う段與ま行・あ段組成，共 3 拍',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「く」為 ku、「る」為 ru、「ま」為 ma，結合為經典 3 拍單字「くるま（車子）」。',
            'zh-CN': '正确。「く」为 ku、「る」为 ru、「ま」为 ma，结合为经典 3 拍单字「くるま（車子）」。',
            en: 'Correct. Formed by ku (Ka-row), ru (Ra-row), and ma (Ma-row), comprising 3 morae.',
          },
        },
        {
          id: 'opt-q-f10-06-b',
          text: '讀作「su-shi」，意思為生魚片握壽司',
          isCorrect: false,
          explanation: {
            'zh-TW': '假名認讀完全錯誤。「すし」是壽司，「くるま」是車輛，假名字形無一相符。',
            'zh-CN': '假名认读完全错误。「すし」是寿司，「くるま」是车辆，假名字形无一相符。',
            en: 'Complete reading error. "Sushi" is spelled すし; none of the glyphs match くるま.',
          },
        },
        {
          id: 'opt-q-f10-06-c',
          text: '讀作「ka-sa」，意思為遮雨擋光的傘具',
          isCorrect: false,
          explanation: {
            'zh-TW': '假名認讀混淆。「かさ」是雨傘，「くるま」首字為「く」非「か」，字形音義均不同。',
            'zh-CN': '假名认读混淆。「かさ」是雨伞，「くるま」首字为「く」非「か」，字形音义均不同。',
            en: 'Kana recognition confusion. "Kasa" is umbrella; the initial kana here is "ku", not "ka".',
          },
        },
        {
          id: 'opt-q-f10-06-d',
          text: '讀作「to-ri」，意思為在空中飛翔的鳥類',
          isCorrect: false,
          explanation: {
            'zh-TW': '單字混淆錯誤。「とり」是鳥，「くるま」是車子，假名拼寫完全不同。',
            'zh-CN': '单字混淆错误。「とり」是鸟，「くるま」是车子，假名拼写完全不同。',
            en: 'Word confusion error. "Tori" means bird (とり); the spelling is entirely distinct.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hiragana-capstone-001'],
};
