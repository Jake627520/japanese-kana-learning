import { CurriculumLesson } from '../types';

export const LESSON_F11_KATAKANA_A_KA_SA_TA_ROWS: CurriculumLesson = {
  id: 'lesson-f11-katakana-a-ka-sa-ta-rows',
  displayCode: 'F11',
  curriculumOrder: 11,
  legacyIds: ['f11-katakana-a-ka-sa-ta-rows', 'f11'],
  courseId: 'course-academy-foundations',
  slug: 'katakana-a-ka-sa-ta-rows',
  title: {
    'zh-TW': '第 11 課：片假名 ア行至タ行：俐落直線折角與部首演化',
    'zh-CN': '第 11 课：片假名 ア行至タ行：俐落直线折角与部首演化',
    en: 'Lesson 11: Katakana A to Ta Rows: Crisp Angles & Radical Derivations',
    ja: '第11課：片仮名ア行〜タ行：直線的筆勢と部首由来',
  },
  subtitle: {
    'zh-TW': '掌握片假名前 20 字之楷書偏旁源流、平片假名對照、剛勁折角與「シ」vs「ツ」筆勢入門',
    'zh-CN': '掌握片假名前 20 字之楷书偏旁源流、平片假名对照、刚劲折角与「シ」vs「ツ」笔势入门',
    en: 'Master the first 20 Katakana glyphs: Regular script origins, Hiragana-Katakana correspondence, and intro to Shi vs Tsu',
    ja: '片仮名前半20文字のマスター：楷書偏旁の起源・平片対照と「シ・ツ」筆勢入門',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確辨識並書寫片假名 ア行至タ行 共 20 個基礎假名，建立平假名與片假名的雙向對映聯想。',
      'zh-CN': '能正确辨识并书写片假名 ア行至タ行 共 20 个基础假名，建立平假名与片假名的双向对映联想。',
      en: 'Recognize and write all 20 Katakana in A, Ka, Sa, and Ta rows, establishing bidirectional associations with Hiragana.',
    },
    {
      'zh-TW': '能體會片假名源於漢字楷書部首之幾何特徵，落筆果斷具備稜角，區分平假名圓潤草書風格。',
      'zh-CN': '能体会片假名源于汉字楷书部首之几何特征，落笔果断具备棱角，区分平假名圆润草书风格。',
      en: 'Appreciate the angular geometric nature of Katakana derived from Kanji radicals, using crisp and decisive strokes.',
    },
    {
      'zh-TW': '能初步區分「シ（shi）」與「ツ（tsu）」之起筆方向與筆勢特徵，奠定無障礙認讀基礎。',
      'zh-CN': '能初步区分「シ（shi）」与「ツ（tsu）」之起笔方向与笔势特征，奠定无障碍认读基础。',
      en: 'Differentiate between "Shi" (シ) and "Tsu" (ツ) by observing initial dot alignment and terminal stroke direction.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-katakana-a-row',
    'kp-fnd-katakana-ka-row',
    'kp-fnd-katakana-sa-row',
    'kp-fnd-katakana-ta-row',
  ],
  kanaIds: [
    'k_a', 'k_i', 'k_u', 'k_e', 'k_o',
    'k_ka', 'k_ki', 'k_ku', 'k_ke', 'k_ko',
    'k_sa', 'k_shi', 'k_su', 'k_se', 'k_so',
    'k_ta', 'k_chi', 'k_tsu', 'k_te', 'k_to',
  ],
  teachingSections: [
    {
      id: 'sec-f11-a-ka-rows-and-origins',
      title: {
        'zh-TW': '1. ア行與カ行：楷書部首省劃與平片雙軌對照',
        'zh-CN': '1. ア行与カ行：楷书部首省划与平片双轨对照',
        en: '1. A-Row & Ka-Row: Radical Origins & Hiragana-Katakana Mapping',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
      content: {
        'zh-TW': '與平假名源自「草書全字」不同，片假名（カタカナ，片＝局部、不完全）主要源於平安時代僧侶研讀佛經時，直接截取漢字楷書的「偏旁部首」作為註音標記。\n\n【ア行五字（a, i, u, e, o）】\n• ア (a)：源於「阿」之左偏旁「阝」的省劃。\n• イ (i)：源於「伊」之單人旁「亻」。\n• ウ (u)：源於「宇」之寶蓋頭「宀」。\n• エ (e)：源於「江」之右半部「工」。\n• オ (o)：源於「於」之左半部「方」。\n\n【カ行五字 (ka, ki, ku, ke, ko)】\n• カ (ka)：源自「加」之左側「力」，字形硬朗。\n• キ (ki)：源自「幾」之頂部草書簡化，兩橫一斜劃。\n• ク (ku)：源自「久」之上半部折劃。\n• ケ (ke)：依傳統字源解說源自「介」之一撇一橫折（與草化自「計」的平假名「け」不同字源，外型亦更簡潔）。\n• コ (ko)：源自「己」之頂部方折。\n\n【核心心法】\n片假名與平假名讀音完全相同，只是「換了一套硬派字型」。初學時切勿孤立死記，應與已熟練的平假名成對對照記憶！',
        'zh-CN': '与平假名源自「草书全字」不同，片假名（カタカナ，片＝局部、不完全）主要源于平安时代僧侣研读佛经时，直接截取汉字楷书的「偏旁部首」作为注音标记。\n\n【ア行五字（a, i, u, e, o）】\n• ア (a)：源于「阿」之左偏旁「阝」的省划。\n• イ (i)：源于「伊」之单人旁「亻」。\n• ウ (u)：源于「宇」之宝盖头「宀」。\n• エ (e)：源于「江」之右半部「工」。\n• オ (o)：源于「於」之左半部「方」。\n\n【カ行五字 (ka, ki, ku, ke, ko)】\n• カ (ka)：源自「加」之左侧「力」，字形硬朗。\n• キ (ki)：源自「幾」之顶部草书简化，两横一斜划。\n• ク (ku)：源自「久」之上半部折划。\n• ケ (ke)：依传统字源解说源自「介」之一撇一横折（与草化自「计」的平假名「け」不同字源，外型亦更简洁）。\n• コ (ko)：源自「己」之顶部方折。\n\n【核心心法】\n片假名与平假名读音完全相同，只是「换了一套硬派字型」。初学时切勿孤立死记，应与已熟练的平假名成对对照记忆！',
        en: 'Unlike Hiragana (derived from whole cursive characters), Katakana (カタカナ, "partial kana") originated from fragments and radicals of regular-script kanji used by Heian-era monks as reading annotations.\n[A-Row (a, i, u, e, o)]\n• ア (a): simplified left radical 阝 of 阿.\n• イ (i): left radical 亻 of 伊.\n• ウ (u): top roof radical 宀 of 宇.\n• エ (e): right component 工 of 江.\n• オ (o): left component 方 of 於.\n[Ka-Row (ka, ki, ku, ke, ko)]\n• カ (ka): left component 力 of 加.\n• キ (ki): simplified upper cursive strokes of 幾.\n• ク (ku): upper angled strokes of 久.\n• ケ (ke): traditionally traced to 介 (distinct from cursive 計 -> け).\n• コ (ko): upper square corner of 己.\nKatakana shares identical pronunciations with Hiragana; always learn them in pairs rather than in isolation, and watch angular distinctions such as シ/ツ and ソ/ン.',
      },
    },
    {
      id: 'sec-f11-sa-ta-rows-and-shi-tsu',
      title: {
        'zh-TW': '2. サ行與タ行：折角鋒芒與「シ」vs「ツ」筆勢初探',
        'zh-CN': '2. サ行与タ行：折角锋芒与「シ」vs「ツ」笔势初探',
        en: '2. Sa-Row & Ta-Row: Angular Strokes & Initial Shi vs Tsu Differentiation',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': 'サ行與タ行假名直線多、折角分明，展現片假名特有的幾何美感：\n\n【サ行五字 (sa, shi, su, se, so)】\n• サ (sa)、ス (su)、セ (se)、ソ (so)。\n• 重點假名「シ」：源自「之」的草書，由左下兩點與由下往上挑起的長筆畫構成。兩點呈現縱向排列微偏水平，第三筆由下往右上迅速挑出。\n\n【タ行五字 (ta, chi, tsu, te, to)】\n• タ (ta)、チ (chi)、テ (te)、ト (to)。\n• 重點假名「ツ」：源自「川」，前兩點呈現橫向排列微偏垂直，第三筆由右上向左下順勢下刮。\n\n【「シ」vs「ツ」口訣入門】\n• 「シ」抬頭看天空（由下往上挑，像向上看）。\n• 「ツ」低頭看地面（由上往下順刮，像向下流）。',
        'zh-CN': 'サ行与タ行假名直线多、折角分明，展现片假名特有的几何美感：\n\n【サ行五字 (sa, shi, su, se, so)】\n• サ (sa)、ス (su)、セ (se)、ソ (so)。\n• 重点假名「シ」：源自「之」的草书，由左下两点与由下往上挑起的长笔画构成。两点呈现纵向排列微偏水平，第三笔由下往右上迅速挑出。\n\n【タ行五字 (ta, chi, tsu, te, to)】\n• タ (ta)、チ (chi)、テ (te)、ト (to)。\n• 重点假名「ツ」：源自「川」，前两点呈现横向排列微偏垂直，第三笔由右上向左下顺势下刮。\n\n【「シ」vs「ツ」口诀入门】\n• 「シ」抬头看天空（由下往上挑，像向上看）。\n• 「ツ」低头看地面（由上往下顺刮，像向下流）。',
        en: 'Sa and Ta rows showcase crisp angles. A major milestone is distinguishing Shi (シ) and Tsu (ツ): Shi strokes upward from bottom-left, whereas Tsu sweeps downward from top-right.',
      },
    },
    {
      id: 'sec-f11-historical-radical-evolution',
      title: {
        'zh-TW': '3. 片假名之佛經訓點源流與幾何筆勢學（選讀進階）',
        'zh-CN': '3. 片假名之佛经训点源流与几何笔势学（选读进阶）',
        en: '3. Buddhist Kunten Glosses & Geometric Brushwork (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '片假名的「片（かた）」在古日語中代表「片面、局部」。在 9 世紀平安時代初期，學者與僧侶在研讀漢文典籍與佛經時，字裡行間空白狹窄，無法書寫結構繁複的草書平假名，因此創制了只取漢字局部的筆記符號。\n\n【筆勢美學差異】\n• 平假名（女手）：取意於行雲流水的連續草書，講究圓弧、氣韻貫通與收筆連帶。\n• 片假名（男手／僧侶記號）：取意於楷書折角，講究刀削般的直線斷開、明確頓筆與銳利轉折。因此書寫片假名時，應刻意收斂連筆牽絲，每一筆劃俐落結尾。',
        'zh-CN': '片假名的「片（かた）」在古日语中代表「片面、局部」。在 9 世纪平安时代初期，学者与僧侣在研读汉文典籍与佛经时，字里行间空白狭窄，无法书写结构繁复的草书平假名，因此创制了只取汉字局部的笔记符号。\n\n【笔势美学差异】\n• 平假名（女手）：取意于行云流水的连续草书，讲究圆弧、气韵贯通与收笔连带。\n• 片假名（男手／僧侣记号）：取意于楷书折角，讲究刀削般的直线断开、明确顿笔与锐利转折。因此书写片假名时，应刻意收敛连笔牵丝，每一笔画俐落结尾。',
        en: 'Historical linguistics: Katakana originated in the early 9th century as shorthand glosses between cramped lines of Buddhist texts. While Hiragana values flowing curves, Katakana emphasizes sharp straight lines.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f11-01',
      japanese: 'アイス',
      reading: 'アイス',
      romaji: 'aisu',
      meaning: {
        'zh-TW': '冰淇淋 / 冰',
        'zh-CN': '冰淇淋 / 冰',
        en: 'ice cream / ice',
      },
      usageNote: {
        'zh-TW': '源自英語 ice (cream)，日常生活極常見的外來語。',
        'zh-CN': '源自英语 ice (cream)，日常生活极常见的外来语。',
        en: 'Common loanword from English "ice cream".',
      },
      sentence: 'あついひにアイスをたべます。',
      sentenceReading: 'あついひにアイスをたべます。',
      sentenceRomaji: 'Atsui hi ni aisu o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '在炎熱的日子吃冰淇淋。',
        'zh-CN': '在炎热的日子吃冰淇淋。',
        en: 'Eating ice cream on a hot day.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f11-02',
      japanese: 'テスト',
      reading: 'テスト',
      romaji: 'tesuto',
      meaning: {
        'zh-TW': '測驗 / 考試',
        'zh-CN': '测验 / 考试',
        en: 'test / exam',
      },
      usageNote: {
        'zh-TW': '源自英語 test，全由本課タ行與サ行假名組成。',
        'zh-CN': '源自英语 test，全由本课タ行与サ行假名组成。',
        en: 'Loanword from English "test", composed purely of Ta and Sa row glyphs.',
      },
      sentence: 'あしたテストがあります。',
      sentenceReading: 'あしたテストがあります。',
      sentenceRomaji: 'Ashita tesuto ga arimasu.',
      sentenceMeaning: {
        'zh-TW': '明天有測驗。',
        'zh-CN': '明天有测验。',
        en: 'There is a test tomorrow.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f11-03',
      japanese: 'タクシー',
      reading: 'タクシー',
      romaji: 'takushii',
      meaning: {
        'zh-TW': '計程車',
        'zh-CN': '出租车',
        en: 'taxi',
      },
      usageNote: {
        'zh-TW': '結合タ行「タ」、カ行「ク」與サ行「シ」，末尾「ー」為長音符號。',
        'zh-CN': '结合タ行「タ」、カ行「ク」与サ行「シ」，末尾「ー」为长音符号。',
        en: 'Combines Ta, Ku, and Shi, with final long vowel mark.',
      },
      sentence: 'タクシーにのります。',
      sentenceReading: 'タクシーにのります。',
      sentenceRomaji: 'Takushii ni norimasu.',
      sentenceMeaning: {
        'zh-TW': '搭乘計程車。',
        'zh-CN': '搭乘出租车。',
        en: 'Take a taxi.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f11-04',
      japanese: 'カサ',
      reading: 'カサ',
      romaji: 'kasa',
      meaning: {
        'zh-TW': '傘（強調或招牌常用片假名標註）',
        'zh-CN': '伞（强调或招牌常用片假名标注）',
        en: 'umbrella (often styled in Katakana)',
      },
      usageNote: {
        'zh-TW': '雖然傘有對應漢字與平假名「かさ」，但在現代設計中常以片假名「カサ」呈現。',
        'zh-CN': '虽然伞有对应汉字与平假名「かさ」，但在现代设计中常以片假名「カサ」呈现。',
        en: 'Although a native word, it is frequently written in Katakana for visual styling.',
      },
      sentence: 'カサをわすれました。',
      sentenceReading: 'カサをわすれました。',
      sentenceRomaji: 'Kasa o wasuremashita.',
      sentenceMeaning: {
        'zh-TW': '忘記帶傘了。',
        'zh-CN': '忘记带伞了。',
        en: 'I forgot my umbrella.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f11-05',
      japanese: 'ケーキ',
      reading: 'ケーキ',
      romaji: 'keeki',
      meaning: {
        'zh-TW': '蛋糕',
        'zh-CN': '蛋糕',
        en: 'cake',
      },
      usageNote: {
        'zh-TW': '源自英語 cake，由カ行「ケ」與「キ」夾長音符組成。',
        'zh-CN': '源自英语 cake，由カ行「ケ」与「キ」夹长音符组成。',
        en: 'Loanword from English "cake" with internal long vowel.',
      },
      sentence: 'おいしいケーキをかいました。',
      sentenceReading: 'おいしいケーキをかいました。',
      sentenceRomaji: 'Oishii keeki o kaimashita.',
      sentenceMeaning: {
        'zh-TW': '買了美味的蛋糕。',
        'zh-CN': '买了美味的蛋糕。',
        en: 'Bought a delicious cake.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f11-01',
      incorrect: {
        'zh-TW': '把片假名寫得如平假名般圓弧流暢，如把「ク」寫成圓弧「く」',
        'zh-CN': '把片假名写得如平假名般圆弧流畅，如把「ク」写成圆弧「く」',
        en: 'Writing Katakana with Hiragana-like curves, such as rounding "ク" into "く".',
      },
      correct: {
        'zh-TW': '片假名線條應保持筆直硬朗，折角處具備銳利刀削感',
        'zh-CN': '片假名线条应保持笔直硬朗，折角处具备锐利刀削感',
        en: 'Keep Katakana strokes crisp and straight with sharp, clean angles.',
      },
      explanation: {
        'zh-TW': '初學者受平假名肌肉記憶影響，容易不自覺將片假名折角圓滑化，破壞片假名的幾何剛健特徵。',
        'zh-CN': '初学者受平假名肌肉记忆影响，容易不自觉将片假名折角圆滑化，破坏片假名的几何刚健特征。',
        en: 'Beginners tend to round off corners due to Hiragana muscle memory, losing the distinct angular look.',
      },
      remedyTip: {
        'zh-TW': '運筆時想像用尺劃線，折筆處果斷停頓轉向，保持直線與銳角。',
        'zh-CN': '运笔时想像用尺划线，折笔处果断停顿转向，保持直线与锐角。',
        en: 'Envision straight geometric cuts with deliberate brief pauses at sharp corners.',
      },
    },
    {
      id: 'err-f11-02',
      incorrect: {
        'zh-TW': '分不清「シ」與「ツ」的筆畫走向，任意亂點',
        'zh-CN': '分不清「シ」与「ツ」的笔画走向，任意乱点',
        en: 'Guessing the stroke direction of "シ" and "ツ" inconsistently.',
      },
      correct: {
        'zh-TW': '牢記「シ」由下往上挑出，「ツ」由上往下順刮下筆',
        'zh-CN': '牢记「シ」由下往上挑出，「ツ」由上往下顺刮下笔',
        en: 'Remember: "シ" flicks upward from bottom-left; "ツ" sweeps downward from top-right.',
      },
      explanation: {
        'zh-TW': '兩者皆由兩點與一長劃構成，但「シ」兩點偏縱向且第三筆向上挑，「ツ」兩點偏橫向且第三筆向下順劃。',
        'zh-CN': '两者皆由两点与一长划构成，但「シ」两点偏纵向且第三笔向上挑，「ツ」两点偏横向且第三笔向下顺划。',
        en: 'Shi starts with nearly vertical dots and strokes upward; Tsu starts with horizontal dots and strokes downward.',
      },
      remedyTip: {
        'zh-TW': '在手寫畫布練習時，觀察箭頭指示與起筆位置：シ從左下起筆向上，ツ從右上起筆向下。',
        'zh-CN': '在手写画布练习时，观察箭头指示与起笔位置：シ从左下起笔向上，ツ从右上起笔向下。',
        en: 'Trace the stroke direction indicators carefully in the writing practice tool.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'confusable', 'review'],
  assessmentItems: [
    {
      id: 'q-f11-01',
      question: {
        'zh-TW': '平假名「あ」對應的標準片假名表記是下列哪一個？',
        'zh-CN': '平假名「あ」对应的标准片假名表记是下列哪一个？',
        en: 'Which Katakana character corresponds to the Hiragana "あ"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-a-row',
      options: [
        {
          id: 'opt-q-f11-01-a',
          text: 'ア',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名「ア」源自漢字「阿」的左側偏旁，對應平假名「あ」，讀音為 [a]。',
            'zh-CN': '正确。片假名「ア」源自汉字「阿」的左侧偏旁，对应平假名「あ」，读音为 [a]。',
            en: 'Correct. Katakana ア corresponds to Hiragana あ, both pronounced [a].',
          },
        },
        {
          id: 'opt-q-f11-01-b',
          text: 'イ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。片假名「イ」源自「伊」的單人旁，對應平假名「い」而非「あ」。',
            'zh-CN': '混淆错误。片假名「イ」源自「伊」的单人旁，对应平假名「い」而非「あ」。',
            en: 'Incorrect confusion. イ corresponds to い [i], not あ.',
          },
        },
        {
          id: 'opt-q-f11-01-c',
          text: 'ウ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。片假名「ウ」源自「宇」的寶蓋頭，對應平假名「う」而非「あ」。',
            'zh-CN': '混淆错误。片假名「ウ」源自「宇」的宝盖头，对应平假名「う」而非「あ」。',
            en: 'Incorrect confusion. ウ corresponds to う [u], not あ.',
          },
        },
        {
          id: 'opt-q-f11-01-d',
          text: 'オ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。片假名「オ」源自「於」的左側，對應平假名「お」而非「あ」。',
            'zh-CN': '混淆错误。片假名「オ」源自「於」的左侧，对应平假名「お」而非「あ」。',
            en: 'Incorrect confusion. オ corresponds to お [o], not あ.',
          },
        },
      ],
    },
    {
      id: 'q-f11-02',
      question: {
        'zh-TW': '關於片假名「シ（shi）」的正確手寫筆勢，下列敘述何者正確？',
        'zh-CN': '关于片假名「シ（shi）」的正确手写笔势，下列叙述何者正确？',
        en: 'Which description correctly identifies the stroke direction of Katakana "シ" (shi)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-sa-row',
      options: [
        {
          id: 'opt-q-f11-02-a',
          text: '前兩點縱向偏立，第三筆由左下方往右上方挑起',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「シ」源於「之」之草寫，第三筆由左下向右上方提筆挑出，如同平假名「し」之仰視形態。',
            'zh-CN': '正确。「シ」源于「之」之草写，第三笔由左下向右上方提笔挑出，如同平假名「し」之仰视形态。',
            en: 'Correct. The final stroke of シ flicks upward from bottom-left to top-right.',
          },
        },
        {
          id: 'opt-q-f11-02-b',
          text: '前兩點水平橫排，第三筆由右上方往左下方順勢刮下',
          isCorrect: false,
          explanation: {
            'zh-TW': '顛倒錯誤。由右上方往左下方下刮是片假名「ツ（tsu）」的筆勢，不可與「シ」混淆。',
            'zh-CN': '颠倒错误。由右上方往左下方下刮是片假名「ツ（tsu）」的笔势，不可与「シ」混淆。',
            en: 'Incorrect reversed confusion. Sweeping downward from top-right belongs to ツ (tsu).',
          },
        },
        {
          id: 'opt-q-f11-02-c',
          text: '前兩點呈現垂直豎線排列，第三筆寫成閉合小圓環',
          isCorrect: false,
          explanation: {
            'zh-TW': '結構混淆錯誤。片假名「シ」的末筆為單向右上挑出的開放筆劃，不形成封閉圓環。',
            'zh-CN': '结构混淆错误。片假名「シ」的末笔为单向右上挑出的开放笔画，不形成封闭圆环。',
            en: 'Structural confusion. The third stroke of シ flicks upward openly rather than looping closed.',
          },
        },
        {
          id: 'opt-q-f11-02-d',
          text: '由一橫一豎垂直十字交叉構成',
          isCorrect: false,
          explanation: {
            'zh-TW': '結構混淆錯誤。垂直十字交叉是「十」或片假名「ナ」的結構，與「シ」完全無關。',
            'zh-CN': '结构混淆错误。垂直十字交叉是「十」或片假名「ナ」的结构，与「シ」完全无关。',
            en: 'Incorrect structure error. A perpendicular cross is the shape of ナ, not シ.',
          },
        },
      ],
    },
    {
      id: 'q-f11-03',
      question: {
        'zh-TW': '常見外來語單詞「テスト（測驗）」由下列哪三個假名拼合而成？',
        'zh-CN': '常见外来语单词「テスト（測驗）」由下列哪三个假名拼合而成？',
        en: 'The common loanword "テスト" (test) is composed of which sequence of kana?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-ta-row',
      options: [
        {
          id: 'opt-q-f11-03-a',
          text: 'テ (te) + ス (su) + ト (to)',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。テ (タ行 e 段) + ス (サ行 u 段) + ト (タ行 o 段) 構成外來語「テスト（test）」。',
            'zh-CN': '正确。テ (タ行 e 段) + ス (サ行 u 段) + ト (タ行 o 段) 构成外来语「テスト（test）」。',
            en: 'Correct. Te + Su + To correctly spells "tesuto" (test).',
          },
        },
        {
          id: 'opt-q-f11-03-b',
          text: 'タ (ta) + シ (shi) + ト (to)',
          isCorrect: false,
          explanation: {
            'zh-TW': '認讀錯誤。首字為「テ」而非「タ」，中字為「ス」而非「シ」，拼讀不應混淆。',
            'zh-CN': '认读错误。首字为「テ」而非「タ」，中字为「ス」而非「シ」，拼读不应混淆。',
            en: 'Incorrect reading error. The word starts with Te and uses Su in the middle.',
          },
        },
        {
          id: 'opt-q-f11-03-c',
          text: 'ト (to) + ス (su) + テ (te)',
          isCorrect: false,
          explanation: {
            'zh-TW': '順序顛倒錯誤。將字首「テ」與字尾「ト」顛倒，嚴重違背單字原本順序。',
            'zh-CN': '顺序颠倒错误。将字首「テ」与字尾「ト」颠倒，严重违背单字原本顺序。',
            en: 'Incorrect order error. The initial and final kana are reversed.',
          },
        },
        {
          id: 'opt-q-f11-03-d',
          text: 'チ (chi) + セ (se) + タ (ta)',
          isCorrect: false,
          explanation: {
            'zh-TW': '全面誤讀。此選項所有假名均與「テスト」不同，不可盲目選擇。',
            'zh-CN': '全面误读。此选项所有假名均与「テスト」不同，不可盲目选择。',
            en: 'Incorrect total misreading. None of these kana match the word.',
          },
        },
      ],
    },
    {
      id: 'q-f11-04',
      question: {
        'zh-TW': '片假名在歷史源流上主要是由何種方式演變形成的？',
        'zh-CN': '片假名在历史源流上主要是由何种方式演变形成的？',
        en: 'Historically, how were Katakana characters primarily derived?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-a-row',
      options: [
        {
          id: 'opt-q-f11-04-a',
          text: '僧侶與學者在研讀漢籍時截取漢字楷書的部首偏旁省劃',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名源於截取楷書漢字的局部（如部首、偏旁），字形因此呈現剛勁的直線與折角。',
            'zh-CN': '正确。片假名源于截取楷书汉字的局部（如部首、偏旁），字形因此呈现刚劲的直线与折角。',
            en: 'Correct. Katakana originated from extracted components and radicals of Chinese regular script characters.',
          },
        },
        {
          id: 'opt-q-f11-04-b',
          text: '宮廷女性將整顆漢字進行高度藝術化連綿草書簡化',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念顛倒錯誤。宮廷女性將整顆漢字進行草書演變的是「平假名（女手）」，不可混淆。',
            'zh-CN': '概念颠倒错误。宫廷女性将整颗汉字进行草书演变的是「平假名（女手）」，不可混淆。',
            en: 'Incorrect concept confusion. Whole cursive characters evolved into Hiragana, not Katakana.',
          },
        },
        {
          id: 'opt-q-f11-04-c',
          text: '近代明治維新時直接模仿西方拉丁字母重新發明',
          isCorrect: false,
          explanation: {
            'zh-TW': '歷史史實錯誤。片假名早於 9 世紀平安時代即已成熟，絕非明治時代才發明。',
            'zh-CN': '历史史实错误。片假名早于 9 世纪平安时代即已成熟，绝非明治时代才发明。',
            en: 'Incorrect historical error. Katakana dates back to the 9th century.',
          },
        },
        {
          id: 'opt-q-f11-04-d',
          text: '由中國唐朝皇帝特賜給遣唐使的專用印章篆體',
          isCorrect: false,
          explanation: {
            'zh-TW': '歷史起源杜撰錯誤。片假名是日本學僧在研讀佛經漢籍時自主發展的訓點標記文字，非唐朝特賜印章。',
            'zh-CN': '历史起源杜撰错误。片假名是日本学僧在研读佛经汉籍时自主发展的训点标记文字，非唐朝特赐印章。',
            en: 'Historical error. Katakana was developed organically by Japanese scholars to annotate Buddhist texts.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-katakana-a-ta-001'],
};
