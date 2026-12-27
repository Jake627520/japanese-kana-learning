import { CurriculumLesson } from '../types';

export const LESSON_F06_HIRAGANA_SA_TA_ROWS: CurriculumLesson = {
  id: 'lesson-f06-hiragana-sa-ta-rows',
  displayCode: 'F06',
  curriculumOrder: 6,
  legacyIds: ['f06-hiragana-sa-ta-rows', 'f06'],
  courseId: 'course-academy-foundations',
  slug: 'hiragana-sa-and-ta-rows',
  title: {
    'zh-TW': '第 6 課：平假名 さ行與た行：常用子音與易混字形辨析',
    'zh-CN': '第 6 课：平假名 さ行与た行：常用辅音与易混字形辨析',
    en: 'Lesson 6: Hiragana Sa & Ta Rows: Core Consonants & Confusable Geometry',
    ja: '第6課：平仮名さ行とた行：常用子音と字形識別',
  },
  subtitle: {
    'zh-TW': '掌握さ行 /s/ 與た行 /t/、音變顎化「し」[ɕi]、「ち」[tɕi] 與「つ」[tsɯᵝ] 之口型及字形辨別',
    'zh-CN': '掌握さ行 /s/ 与た行 /t/、音变颚化「し」[ɕi]、「ち」[tɕi] 与「つ」[tsɯᵝ] 之口型及字形辨别',
    en: 'Mastering Sa and Ta rows: Palatalized "shi" [ɕi], affricates "chi" [tɕi] & "tsu" [tsɯᵝ], and stroke geometry',
    ja: 'さ行・た行のマスター：「し」「ち」「つ」の口蓋化・破擦音化と字形識別',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫さ行（さ、し、す、せ、そ）與た行（た、ち、つ、て、と）共 10 個平假名，精準區分易混淆字形。',
      'zh-CN': '能正确认读与书写さ行（さ、し、す、せ、そ）与た行（た、ち、つ、て、と）共 10 个平假名，精准区分易混淆字形。',
      en: 'Accurately read and write all 10 Hiragana in Sa and Ta rows, distinguishing confusable stroke contours.',
    },
    {
      'zh-TW': '能掌握「し」[ɕi]、「ち」[tɕi] 與「つ」[tsɯᵝ] 的自然發音口型，徹底摒棄英語化 [si]、[ti]、[tu] 的不正確發音習慣。',
      'zh-CN': '能掌握「し」[ɕi]、「ち」[tɕi] 与「つ」[tsɯᵝ] 的自然发音口型，彻底摒弃英语化 [si]、[ti]、[tu] 的不正确发音习惯。',
      en: 'Produce authentic pronunciations of "shi" [ɕi], "chi" [tɕi], and "tsu" [tsɯᵝ], avoiding English [si], [ti], and [tu].',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hiragana-sa-row',
    'kp-fnd-hiragana-ta-row',
  ],
  kanaIds: [
    'h_sa', 'h_shi', 'h_su', 'h_se', 'h_so',
    'h_ta', 'h_chi', 'h_tsu', 'h_te', 'h_to',
  ],
  teachingSections: [
    {
      id: 'sec-f06-sa-row-and-shi-palatalization',
      title: {
        'zh-TW': '1. さ行的齒齦擦音與「し」的自然顎化 [ɕi]',
        'zh-CN': '1. さ行的齿龈擦音与「し」的自然颚化 [ɕi]',
        en: '1. Sa-Row Alveolar Fricatives and Natural Palatalization of "Shi"',
      },
      content: {
        'zh-TW': 'さ行假名包含：さ (sa)、し (shi)、す (su)、せ (se)、そ (so)。\n\n【發音機理與音變】\n• さ、す、せ、そ：子音為齒齦清擦音 /s/，舌尖靠近上齒齦，氣流由狹縫摩擦而出。\n• 特殊的「し」：當子音 /s/ 遇到前高母音 /i/ 時，日語生理機制會自然產生「顎化（Palatalization）」現象——舌面大面積向硬顎抬起，形成齒齦硬顎擦音 [ɕi]。\n\n【初學避免誤區】\n切勿將「し」發成英語噘嘴捲舌的 "she"（嘴唇不應向前突出），亦切勿發成齒縫尖銳的 "si"。日語的「し」是放鬆雙唇、舌面貼近硬顎流出的溫潤輕柔氣流。',
        'zh-CN': 'さ行假名包含：さ (sa)、し (shi)、す (su)、せ (se)、そ (so)。\n\n【发音机理与音变】\n• さ、す、せ、そ：辅音为齿龈清擦音 /s/，舌尖靠近上齿龈，气流由狭缝摩擦而出。\n• 特殊的「し」：当辅音 /s/ 遇到前高元音 /i/ 时，日语生理机制会自然产生「颚化（Palatalization）」现象——舌面大面积向硬腭抬起，形成齿龈硬腭擦音 [ɕi]。\n\n【初学避免误区】\n切勿将「し」发成英语噘嘴卷舌的 "she"（嘴唇不应向前突出），亦切勿发成齿缝尖锐的 "si"。日语的「し」是放松双唇、舌面贴近硬腭流出的温润轻柔气流。',
        en: 'The Sa-row combines alveolar /s/ with vowels. Before /i/, /s/ naturally palatalizes into the alveolo-palatal fricative [ɕi] without lip rounding.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f06-ta-row-and-affricate-shifts',
      title: {
        'zh-TW': '2. た行中的兩大音變：破擦音「ち」[tɕi] 與「つ」[tsɯᵝ]',
        'zh-CN': '2. た行中的两大音变：破擦音「ち」[tɕi] 与「つ」[tsɯᵝ]',
        en: '2. Ta-Row Shifts: Affricates "Chi" [tɕi] and "Tsu" [tsɯᵝ]',
      },
      content: {
        'zh-TW': 'た行假名並非全部都是單純的 /t/ 塞音：\n• た (ta)、て (te)、と (to)：舌尖緊貼上齒齦閉鎖後彈開，為標準齒齦塞音 [t]。\n• ち (chi)：受到母音 /i/ 影響，塞音演變成齒齦硬顎破擦音 [tɕi]。舌尖頂住硬顎前端閉鎖後微微放開狹縫，發出細膩破擦。\n• つ (tsu)：受到母音 /u/ [ɯᵝ] 影響，演變成齒齦破擦音 [tsɯᵝ]。舌尖在齒齦處閉鎖後迅速透氣，唇形保持日語特有的扁唇平抿口型。\n\n【注意】現代標準日語中沒有「ti」與「tu」這兩個純塞音假名！請務必習慣 [tɕi] 與 [tsɯᵝ] 的自然存在。',
        'zh-CN': 'た行假名并非全部都是单纯的 /t/ 塞音：\n• た (ta)、て (te)、と (to)：舌尖紧贴上齿龈闭锁后弹开，为标准齿龈塞音 [t]。\n• ち (chi)：受到元音 /i/ 影响，塞音演变成齿龈硬腭破擦音 [tɕi]。舌尖顶住硬腭前端闭锁后微微放开狭缝，发出细腻破擦。\n• つ (tsu)：受到元音 /u/ [ɯᵝ] 影响，演变成齿龈破擦音 [tsɯᵝ]。舌尖在齿龈处闭锁后迅速透气，唇形保持日语特有的扁唇平抿口型。\n\n【注意】现代标准日语中没有「ti」与「tu」这两个纯塞音假名！请务必习惯 [tɕi] 与 [tsɯᵝ] 的自然存在。',
        en: 'Not all Ta-row kana are plain /t/ stops:\n• た (ta), て (te), と (to): standard alveolar stops [t], where the tongue tip seals against the upper alveolar ridge and releases.\n• ち (chi): before vowel /i/, palatalizes into the alveolo-palatal affricate [tɕi] (tongue tip/blade seals against the front hard palate and releases through a narrow channel).\n• つ (tsu): before vowel /u/ [ɯᵝ], affricates into [tsɯᵝ] while keeping Japanese compressed, unrounded lips.\n[Note] Modern native-core Japanese kana do not include pure stop "ti" or "tu" (extended loanword digraphs such as ティ/ディ/トゥ are covered separately in F14). Become comfortable with [tɕi] and [tsɯᵝ] as the standard Ta-row sounds.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f06-confusable-geometry-depth',
      title: {
        'zh-TW': '3. 易混假名幾何辨析：さ vs ち 的骨架與筆畫結構（選讀進階）',
        'zh-CN': '3. 易混假名几何辨析：さ vs ち 的骨架与笔画结构（选读进阶）',
        en: '3. Morphological Contrast: Sa vs Chi Structural Geometry (Extended)',
      },
      content: {
        'zh-TW': '平假名「さ」與「ち」在初學時極易因外形相似而產生辨認混淆。本課練習三筆、下弧分離的「さ」，以及兩筆的「ち」，先從示範手寫範字掌握結構差異：\n\n• 平假名「さ」（本課採三筆手寫體）：源自「左」的草書。\n  - 首筆：微微上揚之短橫。\n  - 第二筆：主幹從左上往右下斜穿第一筆，末端略向左上回收。\n  - 第三筆：提筆後另寫下方獨立分離的弧線。\n  - 說明：部分手寫與印刷字形會連起下弧，仍可表示「さ」，辨認字形時不應只憑筆畫數判錯。\n\n• 平假名「ち」（2 筆畫）：源自「知」的草書偏旁。\n  - 首筆：上方一短橫（由左至右）。\n  - 第二筆：由上往下穿過橫畫，向右繞出圓弧大腹（如同數字「5」的下半部），一筆連貫不斷。\n  - 結構特徵：頂部為上方橫畫，第二筆穿橫連貫著「挺向右側的圓弧大肚子」。\n\n【防呆口訣】\n「さ首橫下分弧，ち首橫穿右大肚」——對照本課三筆「さ」與兩筆「ち」範字即可清晰區分。',
        'zh-CN': '平假名「さ」与「ち」在初学时极易因外形相似而产生辨认混淆。本课练习三笔、下弧分离的「さ」，以及两笔的「ち」，先从示范手写范字掌握结构差异：\n\n• 平假名「さ」（本课采三笔手写体）：源自「左」的草书。\n  - 首笔：微微上扬之短横。\n  - 第二笔：主干从左上往右下斜穿第一笔，末端略向左上回收。\n  - 第三笔：提笔后另写下方独立分离的弧线。\n  - 说明：部分手写与印刷字形会连起下弧，仍可表示「さ」，辨认字形时不应只凭笔画数判错。\n\n• 平假名「ち」（2 笔画）：源自「知」的草书偏旁。\n  - 首笔：上方一短横（由左至右）。\n  - 第二笔：由上往下穿过横画，向右绕出圆弧大腹（如同数字「5」的下半部），一笔连贯不断。\n  - 结构特征：顶部为上方横画，第二笔穿横连贯着「挺向右侧的圆弧大肚子」。\n\n【防呆口诀】\n「さ首横下分弧，ち首横穿右大肚」——对照本课三笔「さ」与两笔「ち」范字即可清晰区分。',
        en: 'Geometric contrast for beginners: This lesson practices a three-stroke さ with a separate lower curve. Draw the main part of stroke 2 diagonally from upper-left to lower-right across stroke 1, then return slightly toward upper-left. Lift the pen before the lower curve. Connected handwritten and printed variants can still represent さ; stroke count alone is not a universal correctness test. Contrast with two-stroke ち (cursive 知, top horizontal followed by a crossing stroke curving rightward).',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f06-01',
      japanese: 'すし',
      reading: 'sushi',
      romaji: 'sushi',
      meaning: {
        'zh-TW': '壽司',
        'zh-CN': '寿司',
        en: 'sushi',
      },
      sentence: 'すしを たべます。',
      sentenceReading: 'すしを たべます。',
      sentenceRomaji: 'sushi o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃壽司。',
        'zh-CN': '吃寿司。',
        en: 'I eat sushi.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f06-02',
      japanese: 'たこ',
      reading: 'tako',
      romaji: 'tako',
      meaning: {
        'zh-TW': '章魚 / 風箏',
        'zh-CN': '章鱼 / 风筝',
        en: 'octopus / kite',
      },
      sentence: 'たこが います。',
      sentenceReading: 'たこが います。',
      sentenceRomaji: 'tako ga imasu.',
      sentenceMeaning: {
        'zh-TW': '有章魚。',
        'zh-CN': '有章鱼。',
        en: 'There is an octopus.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f06-03',
      japanese: 'うし',
      reading: 'ushi',
      romaji: 'ushi',
      meaning: {
        'zh-TW': '牛',
        'zh-CN': '牛',
        en: 'cow',
      },
      sentence: 'おおきな うしです。',
      sentenceReading: 'おおきな うしです。',
      sentenceRomaji: 'ookina ushi desu.',
      sentenceMeaning: {
        'zh-TW': '是大隻的牛。',
        'zh-CN': '是大只的牛。',
        en: 'It is a big cow.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f06-04',
      japanese: 'て',
      reading: 'te',
      romaji: 'te',
      meaning: {
        'zh-TW': '手',
        'zh-CN': '手',
        en: 'hand',
      },
      sentence: 'てを あらいます。',
      sentenceReading: 'てを あらいます。',
      sentenceRomaji: 'te o araimasu.',
      sentenceMeaning: {
        'zh-TW': '洗手。',
        'zh-CN': '洗手。',
        en: 'I wash my hands.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f06-05',
      japanese: 'さかな',
      reading: 'sakana',
      romaji: 'sakana',
      meaning: {
        'zh-TW': '魚',
        'zh-CN': '鱼',
        en: 'fish',
      },
      sentence: 'あかい さかなです。',
      sentenceReading: 'あかい さかなです。',
      sentenceRomaji: 'akai sakana desu.',
      sentenceMeaning: {
        'zh-TW': '是紅色的魚。',
        'zh-CN': '是红色的鱼。',
        en: 'It is a red fish.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f06-01',
      incorrect: {
        'zh-TW': '發「し」時將嘴唇強烈噘起向前突出，發成英語捲舌的 [ʃi]（如同 "she"）',
        'zh-CN': '发「し」时将嘴唇强烈噘起向前突出，发成英语卷舌的 [ʃi]（如同 "she"）',
        en: 'Rounding and protruding the lips when saying "し", producing English [ʃi] (as in "she").',
      },
      correct: {
        'zh-TW': '雙唇放鬆維持自然扁平，舌面貼近硬顎發出柔和的 [ɕi]',
        'zh-CN': '双唇放松维持自然扁平，舌面贴近硬腭发出柔和的 [ɕi]',
        en: 'Keep the lips relaxed and flat, raising the tongue blade toward the hard palate for a soft [ɕi].',
      },
      explanation: {
        'zh-TW': '英語的 "sh" 伴隨唇齒外突與捲舌，而日語「し」雙唇自然扁平不噘嘴，過度噘嘴會導致音色沉悶失真。',
        'zh-CN': '英语的 "sh" 伴随唇齿外突与卷舌，而日语「し」双唇自然扁平不噘嘴，过度噘嘴会导致音色沉闷失真。',
        en: 'English /ʃ/ features lip protrusion; Japanese [ɕi] requires neutral relaxed lips with tongue-palate constriction.',
      },
      remedyTip: {
        'zh-TW': '照鏡子發「し」，確保嘴角微向兩側展開、嘴唇完全沒有向前突出成筒狀。',
        'zh-CN': '照镜子发「し」，确保嘴角微向两侧展开、嘴唇完全没有向前突出成筒状。',
        en: 'Look in a mirror when saying "shi"; keep lips relaxed without pushing them forward into a tube.',
      },
    },
    {
      id: 'mis-f06-02',
      incorrect: {
        'zh-TW': '因字形鏡像相似，閱讀時把平假名「さ」誤認作「ち」',
        'zh-CN': '因字形镜像相似，阅读时把平假名「さ」误认作「ち」',
        en: 'Confusing mirror-like Hiragana "さ" and "ち" while reading.',
      },
      correct: {
        'zh-TW': '辨識筆畫數與結構特徵：「さ」為 3 筆且底部為獨立分離弧線；「ち」為 2 筆（首筆為上方橫畫，第二筆穿過橫畫連貫右側圓腹大彎）',
        'zh-CN': '辨识笔画数与结构特征：「さ」为 3 笔且底部为独立分离弧线；「ち」为 2 笔（首笔为上方横画，第二笔穿过横画连贯右侧圆腹大弯）',
        en: 'Distinguish by stroke count and structure: "さ" has 3 strokes with a detached lower arc; "ち" has 2 strokes with a continuous right-facing loop.',
      },
      explanation: {
        'zh-TW': '「さ」為 3 筆，首筆為橫畫，第二筆斜穿，底部為獨立分離的弧線；「ち」為 2 筆，首筆為上方橫畫，第二筆由上往下穿過橫畫向下折出右側大肚子。',
        'zh-CN': '「さ」为 3 笔，首笔为横画，第二笔斜穿，底部为独立分离的弧线；「ち」为 2 笔，首笔为上方横画，第二笔由上往下穿过横画向下折出右侧大肚子。',
        en: 'Learners confuse mirror directions; anchor on stroke count (3 vs 2) and structure (top horizontal & detached arc for sa vs top horizontal with vertical stroke cutting through to rightward belly for chi).',
      },
      remedyTip: {
        'zh-TW': '口訣記憶：さ首筆為橫畫、3筆分離；ち首筆為上方橫畫、2筆穿橫右圓腹。',
        'zh-CN': '口诀记忆：さ首笔为横画、3笔分离；ち首笔为上方横画、2笔穿横右圆腹。',
        en: 'Mnemonic: "sa" has a horizontal stroke and detached arc; "chi" starts with a top horizontal and vertical cutting through to loop rightward.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'review', 'confusable'],
  assessmentItems: [
    {
      id: 'q-f06-01',
      question: {
        'zh-TW': '在日語發音中，平假名「し」的標準國際音標與調音機制為何？',
        'zh-CN': '在日语发音中，平假名「し」的标准国际音标与调音机制为何？',
        en: 'In Japanese phonetics, what is the standard IPA symbol and mechanism for "shi"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-sa-row',
      options: [
        {
          id: 'opt-q-f06-01-a',
          text: '齒齦硬顎清擦音 [ɕi]，雙唇自然放鬆不噘唇，舌面前部朝硬顎抬起形成氣流狹縫',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語「し」屬於齒齦硬顎擦音 [ɕi]，特色為無唇化且舌面與硬顎構成柔和摩擦。',
            'zh-CN': '正确。日语「し」属于齿龈硬腭擦音 [ɕi]，特色为无唇化且舌面与硬腭构成柔和摩擦。',
            en: 'Correct. Japanese "shi" is an alveolo-palatal fricative [ɕi] with unrounded lips.',
          },
        },
        {
          id: 'opt-q-f06-01-b',
          text: '齒音清擦音 [si]，舌尖緊貼上下牙齒縫隙吹出尖銳哨音',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音特徵錯誤。這是英語 "see" 或普通話 "si" 的發音，日語「し」已經產生顎化，非 [si]。',
            'zh-CN': '发音特征错误。这是英语 "see" 或普通话 "si" 的发音，日语「し」已经产生颚化，非 [si]。',
            en: 'Incorrect feature. This describes English [si], whereas Japanese /s/ palatalizes before /i/.',
          },
        },
        {
          id: 'opt-q-f06-01-c',
          text: '後齒齦清擦音 [ʃi]，必須用力捲舌並把雙唇向前突出成喇叭狀',
          isCorrect: false,
          explanation: {
            'zh-TW': '口型嚴重失真。日語發音禁忌噘嘴捲舌，[ʃ] 是英語 "she" 的特徵，不適用於標準日語。',
            'zh-CN': '口型严重失真。日语发音禁忌噘嘴卷舌，[ʃ] 是英语 "she" 的特征，不适用于标准日语。',
            en: 'Distorted posture. Japanese rejects lip protrusion and retroflexion found in English "she".',
          },
        },
        {
          id: 'opt-q-f06-01-d',
          text: '喉頭聲門擦音 [hi]，氣流直接由聲帶間隙逸出而不經口腔摩擦',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆音行。這是「は行」聲門擦音 /h/ 的特徵，而非「さ行」的擦音。',
            'zh-CN': '混淆音行。这是「は行」声门擦音 /h/ 的特征，而非「さ行」的擦音。',
            en: 'Confused consonant row. This describes glottal fricative /h/ (Ha-row), not Sa-row.',
          },
        },
      ],
    },
    {
      id: 'q-f06-02',
      question: {
        'zh-TW': '在た行假名中，為什麼「ち」與「つ」沒有發成 [ti] 與 [tu]？',
        'zh-CN': '在た行假名中，为什么「ち」与「つ」没有发成 [ti] 与 [tu]？',
        en: 'In the Ta-row, why are "chi" and "tsu" articulated as affricates instead of [ti] and [tu]?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ta-row',
      options: [
        {
          id: 'opt-q-f06-02-a',
          text: '歷史語音演化中受母音 /i/ 顎化音變為 [tɕi]，以及受母音 /u/ 影響產生齒齦破擦音化 [tsɯᵝ]',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語音韻史中，齒齦塞音 /t/ 在前高母音前顎化為 [tɕi]，在閉母音前破擦化為 [tsɯᵝ]。',
            'zh-CN': '正确。日语音韵史中，齿龈塞音 /t/ 在前高元音前颚化为 [tɕi]，在闭元音前破擦化为 [tsɯᵝ]。',
            en: 'Correct. Historical affrication shifted /ti/ to [tɕi] and /tu/ to [tsɯᵝ].',
          },
        },
        {
          id: 'opt-q-f06-02-b',
          text: '按照羅馬字拼寫直覺，在現代標準日語中仍須一律讀成單純塞音 [ti] 與 [tu]',
          isCorrect: false,
          explanation: {
            'zh-TW': '羅馬字直覺誤區。訓令式雖常轉寫為 ti / tu，但現代標準日語中「ち」與「つ」的實際音值分別為破擦音 [tɕi] 與 [tsɯᵝ]。',
            'zh-CN': '罗马字直觉误区。训令式虽常转写为 ti / tu，但现代标准日语中「ち」与「つ」的实际音值分别为破擦音 [tɕi] 与 [tsɯᵝ]。',
            en: 'Romaji spelling misconception. Despite Kunrei ti/tu spellings, standard pronunciation uses [tɕi] and [tsɯᵝ].',
          },
        },
        {
          id: 'opt-q-f06-02-c',
          text: '兩者都已失去塞音閉鎖階段，與さ行的「し」「す」完全變成相同擦音',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音方式混淆錯誤。「ち」「つ」保留起始舌面或舌尖短暫閉鎖再摩擦的破擦音特徵，不同於純擦音「し」「す」。',
            'zh-CN': '调音方式混淆错误。「ち」「つ」保留起始舌面或舌尖短暂闭锁再摩擦的破擦音特征，不同于纯擦音「し」「す」。',
            en: 'Manner confusion. Affricates retain an initial oral closure unlike the pure fricatives shi and su.',
          },
        },
        {
          id: 'opt-q-f06-02-d',
          text: '因為受母音 /i/ 與 /u/ 影響而發生濁化，發音時子音必須振動聲帶',
          isCorrect: false,
          explanation: {
            'zh-TW': '清濁概念混淆錯誤。「ち」與「つ」仍屬清音破擦音，與濁音「ぢ」「づ」不同。',
            'zh-CN': '清浊概念混淆错误。「ち」与「つ」仍属清音破擦音，与浊音「ぢ」「づ」不同。',
            en: 'Voicing confusion. Chi and tsu remain voiceless affricates, distinct from voiced counterparts.',
          },
        },
      ],
    },
    {
      id: 'q-f06-03',
      question: {
        'zh-TW': '關於平假名「さ」與「ち」的字形幾何結構與手寫辨析，下列何者敘述正確？',
        'zh-CN': '关于平假名「さ」与「ち」的字形几何结构与手写辨析，下列何者叙述正确？',
        en: 'Regarding the geometric distinction between Hiragana "sa" and "chi", which statement is correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-sa-row',
      options: [
        {
          id: 'opt-q-f06-03-a',
          text: '以本課示範的範字而言：「さ」採 3 筆手寫體（橫、斜穿回鋒、分離下半弧）；「ち」採 2 筆（上方橫、穿橫接右側大圓肚），印刷與連筆變體亦常出現',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。以本課三筆「さ」與兩筆「ち」示範範字對照，最容易掌握底部是否分離與右側圓腹差異；實務上也常見連筆的さ印刷／手寫變體。',
            'zh-CN': '正确。以本课三笔「さ」与两笔「ち」示范范字对照，最容易掌握底部是否分离与右侧圆腹差异；实务上也常见连笔的さ印刷／手写变体。',
            en: 'Correct. In the 3-stroke handwritten さ and 2-stroke ち models shown here, comparing the detached lower arc against the rightward loop cleanly prevents confusion (connected variants of さ also exist).',
          },
        },
        {
          id: 'opt-q-f06-03-b',
          text: '「さ」與「ち」是同一個漢字草化的兩種字體，書寫時兩者完全可以互換流通',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念嚴重錯誤。「さ」源自「左」，「ち」源自「知」，音義完全不同，絕不可互換。',
            'zh-CN': '概念严重错误。「さ」源自「左」，「ち」源自「知」，音义完全不同，绝不可互换。',
            en: 'Severe error. "Sa" (左) and "chi" (知) represent distinct phonemes and are never interchangeable.',
          },
        },
        {
          id: 'opt-q-f06-03-c',
          text: '「さ」的手寫筆劃數為 1 筆，「ち」的筆劃數為 4 筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆劃數計算錯誤。標準手寫中「さ」為 3 筆，「ち」為 2 筆（首筆上方橫畫＋次筆穿橫折大圓弧）。',
            'zh-CN': '笔画数计算错误。标准手写中「さ」为 3 笔，「ち」为 2 笔（首笔上方横画＋次笔穿横折大圆弧）。',
            en: 'Incorrect stroke counts. Standard handwritten "sa" is 3 strokes, and "chi" is 2 strokes.',
          },
        },
        {
          id: 'opt-q-f06-03-d',
          text: '手寫「ち」時，必須在右上角加上一顆像「か」一樣的獨立平衡點筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆畫多造錯誤。「ち」完全沒有右上角點筆，隨意加點會破壞字形正書法規範。',
            'zh-CN': '笔画多造错误。「ち」完全没有右上角点笔，随意加点会破坏字形正书法规范。',
            en: 'Invented stroke error. Hiragana "chi" contains no dots; adding one violates orthography.',
          },
        },
      ],
    },
    {
      id: 'q-f06-04',
      question: {
        'zh-TW': '初學者在練習單字「すし（壽司）」時，關於「す」與「し」的口型轉換，下列哪一項要領最正確？',
        'zh-CN': '初学者在练习单字「すし（壽司）」时，关于「す」与「し」的口型转换，下列哪一项要领最正确？',
        en: 'When practicing "sushi", what is the most accurate tip for transitioning between "su" and "shi"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-sa-row',
      options: [
        {
          id: 'opt-q-f06-04-a',
          text: '由「す」的齒齦擦音與外壓扁唇，流暢滑動至「し」的舌面抬起硬顎擦音，雙唇全程不向前突出',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。兩個假名均保持雙唇放鬆平展，透過舌位由齒齦向硬顎滑動即可自然切換。',
            'zh-CN': '正确。两个假名均保持双唇放松平展，通过舌位由齿龈向硬腭滑动即可自然切换。',
            en: 'Correct. Keep lips relaxed and flat while shifting tongue constriction from alveolar to palatal.',
          },
        },
        {
          id: 'opt-q-f06-04-b',
          text: '「す」的母音必須帶有中文注音「ㄨ」的強烈向前噘嘴口型',
          isCorrect: false,
          explanation: {
            'zh-TW': '口型錯誤。日語「す」的母音 [ɯᵝ] 為閉母音／不圓唇母音，雙唇自然平展微閉，不可像中文「ㄨ」一樣強烈向前噘嘴。',
            'zh-CN': '口型错误。日语「す」的元音 [ɯᵝ] 为闭元音／不圆唇元音，双唇自然平展微闭，不可像中文「ㄨ」一样强烈向前噘嘴。',
            en: 'Incorrect posture. Japanese [ɯᵝ] is compressed and unrounded without lip protrusion.',
          },
        },
        {
          id: 'opt-q-f06-04-c',
          text: '「す」必須發成英語的 "zoo"，聲帶用力振動發出強濁音',
          isCorrect: false,
          explanation: {
            'zh-TW': '清濁顛倒錯誤。「す」的子音 /s/ 為清擦音，子音階段聲帶不應振動成濁音「ず（zu）」（後接母音 /u/ 本身則自然帶聲）。',
            'zh-CN': '清浊颠倒错误。「す」的辅音 /s/ 为清擦音，辅音阶段声带不应振动成浊音「ず（zu）」（后接元音 /u/ 本身则自然带声）。',
            en: 'Voicing error. The consonant /s/ in "su" is voiceless (not voiced [z] as in "zu"), while the following vowel /u/ is naturally voiced.',
          },
        },
        {
          id: 'opt-q-f06-04-d',
          text: '把兩個音節壓縮成 1 個複合音節發音，類似漢語「碎」的讀音',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數破壞錯誤。「すし」是獨立的 2 拍（su-shi），壓縮成單音節嚴重違背日語等時拍原則。',
            'zh-CN': '拍数破坏错误。「すし」是独立的 2 拍（su-shi），压缩成单音节严重违背日语等时拍原则。',
            en: 'Mora violation. "Sushi" has 2 independent morae; collapsing them into one syllable distorts rhythm.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hiragana-sa-ta-001'],
};
