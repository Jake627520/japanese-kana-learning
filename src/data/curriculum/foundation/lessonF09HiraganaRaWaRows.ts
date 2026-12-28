import { CurriculumLesson } from '../types';

export const LESSON_F09_HIRAGANA_RA_WA_ROWS: CurriculumLesson = {
  id: 'lesson-f09-hiragana-ra-wa-rows',
  displayCode: 'F09',
  curriculumOrder: 9,
  legacyIds: ['f09-hiragana-ra-wa-rows', 'f09'],
  courseId: 'course-academy-foundations',
  slug: 'hiragana-ra-wa-and-n-rows',
  title: {
    'zh-TW': '第 9 課：平假名 ら行與わ行：彈舌音、撥音與助詞「を」',
    'zh-CN': '第 9 课：平假名 ら行与わ行：弹舌音、拨音与助词「を」',
    en: 'Lesson 9: Hiragana Ra & Wa Rows: Alveolar Tap, Syllabic Nasal & Particle "wo"',
    ja: '第9課：平仮名ら行・わ行：弾き音・撥音と助詞「を」',
  },
  subtitle: {
    'zh-TW': '掌握齒齦閃音 [ɾ] 輕觸彈開（非 English L/R）、格助詞「を」同音事實與獨立撥音「ん」',
    'zh-CN': '掌握齿龈闪音 [ɾ] 轻触弹开（非 English L/R）、格助词「を」同音事实与独立拨音「ん」',
    en: 'Mastering the alveolar tap [ɾ] (neither L nor English R), particle "wo" -> [o], and moraic nasal "n"',
    ja: '歯茎弾き音[ɾ]のタップ・助詞「を」の現代発音と独立した撥音「ん」の修得',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫ら行（ら、り、る、れ、ろ）、わ行（わ、を）以及撥音（ん）共 8 個平假名。',
      'zh-CN': '能正确认读与书写ら行（ら、り、る、れ、ろ）、わ行（わ、を）以及拨音（ん）共 8 个平假名。',
      en: 'Accurately read and write all 8 Hiragana in Ra-row, Wa-row, and moraic nasal "n".',
    },
    {
      'zh-TW': '能掌握齒齦閃音 [ɾ] 的單次彈擊要領，並正確認識格助詞「を」在現代標準語中讀作純母音 [o] 的事實。',
      'zh-CN': '能掌握齿龈闪音 [ɾ] 的单次弹击要领，并正确认识格助词「を」在现代标准语中读作纯元音 [o] 的事实。',
      en: 'Produce the single-tap alveolar [ɾ], and recognize that particle "wo" is pronounced identical to vowel [o].',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hiragana-ra-row',
    'kp-fnd-hiragana-wa-row',
  ],
  kanaIds: [
    'h_ra', 'h_ri', 'h_ru', 'h_re', 'h_ro',
    'h_wa', 'h_wo', 'h_n',
  ],
  teachingSections: [
    {
      id: 'sec-f09-ra-row-alveolar-tap',
      title: {
        'zh-TW': '1. ら行齒齦閃音 [ɾ] 的調音生理：既不是 L，更不是英語 R！',
        'zh-CN': '1. ら行齿龈闪音 [ɾ] 的调音生理：既不是 L，更不是英语 R！',
        en: '1. Articulating the Ra-Row Alveolar Tap [ɾ]: Neither English L nor R',
      },
      content: {
        'zh-TW': 'ら行包含：ら (ra)、り (ri)、る (ru)、れ (re)、ろ (ro)。\n\n【最常見的初學發音困境】\n許多學習者會將ら行發成英語的捲舌音 [ɹ]（舌尖向喉嚨方向捲起不碰任何地方），或者發成英語的邊音 [l]（舌尖死死抵住齒齦，氣流由舌側長久流出）。這兩種都是不符合標準日語音色的外語腔調！\n\n【標準生理調音機制：齒齦閃音 [ɾ]】\n• 動作要領：舌尖如同小鼓槌，向上輕快地「彈擊」上齒齦一次，隨後以極快的速度立即彈開。\n• 關鍵禁忌：舌尖「不可停留」，接觸時間僅有幾十毫秒；舌兩側不可漏氣。\n\n【草書演變與手寫】\n• ら 源自「良」：上部微斜短橫，下部如數字 5 般向下圓弧迴旋。\n• り 源自「利」：左短右長，左筆向下稍作回帶，右筆高起筆順暢向下微拋。\n• る 源自「留」：一氣呵成，底端向內打出飽滿小圓圈結尾。\n• ろ 源自「呂」：外型酷似數字 3，底端自然收筆「不打圈」，與「る」形成關鍵辨析。',
        'zh-CN': 'ら行包含：ら (ra)、り (ri)、る (ru)、れ (re)、ろ (ro)。\n\n【最常见的初学发音困境】\n许多学习者会将ら行发成英语的卷舌音 [ɹ]（舌尖向喉咙方向卷起不碰任何地方），或者发成英语的边音 [l]（舌尖死死抵住齿龈，气流由舌侧长久流出）。这两种都是不符合标准日语音色的外语腔调！\n\n【标准生理调音机制：齿龈闪音 [ɾ]】\n• 动作要领：舌尖如同小鼓槌，向上轻快地「弹击」上齿龈一次，随后以极快的速度立即弹开。\n• 关键禁忌：舌尖「不可停留」，接触时间仅有几十毫秒；舌两侧不可漏气。\n\n【草书演变与手写】\n• ら 源自「良」：上部微斜短横，下部如数字 5 般向下圆弧回旋。\n• り 源自「利」：左短右长，左笔向下稍作回带，右笔高起笔顺畅向下微抛。\n• る 源自「留」：一气呵成，底端向内打出饱满小圆圈结尾。\n• ろ 源自「呂」：外型酷似数字 3，底端自然收笔「不打圈」，与「る」形成关键辨析。',
        en: 'The Ra-row includes ら (ra), り (ri), る (ru), れ (re), and ろ (ro).\n[Common Beginner Pitfall]\nMany learners pronounce the Ra-row as English retroflex [ɹ] (tongue curled back without contact) or lateral [l] (tongue held firmly against the ridge with side airflow). Neither matches standard Japanese.\n[Standard Articulation: Alveolar Tap [ɾ]]\n• Action: the tongue tip lightly taps the upper alveolar ridge once like a drumstick and releases immediately (though natural speech realization can vary slightly by speaker and context).\n• Key rule: do not hold contact (only tens of milliseconds) and do not let air escape around the sides of the tongue.\n[Cursive Forms & Handwriting]\n• ら (from 良): short slanted top stroke, then a sweeping curve resembling the numeral 5.\n• り (from 利): left stroke shorter with a slight return hook; right stroke starts higher and sweeps downward.\n• る (from 留): single continuous stroke ending in a closed inner loop.\n• ろ (from 呂): resembles the numeral 3, ending cleanly without a loop (key contrast against る).',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f09-wa-row-and-particle-wo',
      title: {
        'zh-TW': '2. わ行結構、格助詞「を」的現代讀音 [o] 與獨立撥音「ん」',
        'zh-CN': '2. わ行结构、格助词「を」的现代读音 [o] 与独立拨音「ん」',
        en: '2. Wa-Row Structure, Particle "Wo" -> [o], and Moraic Nasal "N"',
      },
      content: {
        'zh-TW': '現代日語的わ行僅保留兩個假名：\n• わ (wa)：雙唇軟顎半母音 /w/ 與母音 [a] 結合，雙唇微收後迅速放開。\n• を (wo)：在現代標準東京日語口語中，其發音與母音「お」[o]「完全一模一樣」！現代日語中「を」不作任何單字的詞頭或詞身，其唯一職責就是擔任「賓格助詞（受詞標記，如 ほんを よむ）」。\n\n【獨立的音韻節奏之王：撥音「ん」】\n• ん 源自「无」：平假名最後一個文字，一筆完成如波浪起伏。\n• 拍數法則：撥音「ん」是日語音韻中獨立的「一拍（1 Mora）」！例如「にほん（日本）」是由「に（1拍）＋ほ（1拍）＋ん（1拍）」組成的整齊 3 拍；在音節層次上「ほん」雖可分析為 1 個閉音節，但節奏上仍須唸足 2 拍（ほ・ん），切勿快讀壓縮或吞掉撥音！',
        'zh-CN': '现代日语的わ行仅保留两个假名：\n• わ (wa)：双唇软腭半元音 /w/ 与元音 [a] 结合，双唇微收后迅速放开。\n• を (wo)：在现代标准东京日语口语中，其发音与元音「お」[o]「完全一模一样」！现代日语中「を」不作任何单字的词头或词身，其唯一职责就是担任「宾格助词（受词标记，如 ほんを よむ）」。\n\n【独立的音韵节奏之王：拨音「ん」】\n• ん 源自「无」：平假名最后一个文字，一笔完成如波浪起伏。\n• 拍数法则：拨音「ん」是日语音韵中独立的「一拍（1 Mora）」！例如「にほん（日本）」是由「に（1拍）＋ほ（1拍）＋ん（1拍）」组成的整齐 3 拍；在音节层次上「ほん」虽可分析为 1 个闭音节，但节奏上仍须念足 2 拍（ほ・ん），切勿快读压缩或吞掉拨音！',
        en: 'The modern Wa-row contains "wa" and objective particle "wo", which is phonetically identical to vowel [o]. Moraic nasal "n" acts as an independent 1-mora rhythm unit.',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
    },
    {
      id: 'sec-f09-hatsuon-assimilation-depth',
      title: {
        'zh-TW': '3. 撥音「ん」在後續環境中的同位異音同化現象（選讀進階）',
        'zh-CN': '3. 拨音「ん」在后续环境中的同位异音同化现象（选读进阶）',
        en: '3. Allophonic Place Assimilation of Moraic Nasal /N/ (Extended)',
      },
      content: {
        'zh-TW': '許多初學者常困惑：「ん 到底該唸 m、n 還是 ng？」\n\n在日語音韻中，撥音「ん」是獨立 1 拍的鼻音單位，並非固定單一 [n]，其調音部位會依後續語音環境自然產生變化傾向（細部環境劃分詳見 F17）：\n• 後接雙唇音 /p, b, m/ 時常呈現雙唇鼻音 [m]（如「さんぽ（散步）」）。\n• 後接齒齦音 /t, d, n/ 時常呈現齒齦鼻音 [n]（如「おんな（女人）」、「ほんとう」）。\n• 後接軟顎音 /k, g/ 時常呈現軟顎鼻音 [ŋ]（如「てんき（天氣）」、「まんが（漫畫）」）。\n• 後接母音、半母音或擦音時常呈現鼻化母音，詞尾則可能呈現小舌鼻音 [ɴ] 或鼻化母音（如「ほん（書本）」）。\n\n【初學建議】入門階段先建立「ん 佔 1 拍」的節奏感；實際口語時自然準備下一個假名口型即可，詳細條件變異將於 F17 進一步練習。',
        'zh-CN': '许多初学者常困惑：「ん 到底该念 m、n 还是 ng？」\n\n在日语音韵中，拨音「ん」是独立 1 拍的鼻音单位，并非固定单一 [n]，其调音部位会依后续语音环境自然产生变化倾向（细部环境划分详见 F17）：\n• 后接双唇音 /p, b, m/ 时常呈现双唇鼻音 [m]（如「さんぽ（散步）」）。\n• 后接齿龈音 /t, d, n/ 时常呈现齿龈鼻音 [n]（如「おんな（女人）」、「ほんとう」）。\n• 后接软腭音 /k, g/ 时常呈现软腭鼻音 [ŋ]（如「てんき（天气）」、「まんが（漫画）」）。\n• 后接元音、半元音或擦音时常呈现鼻化元音，词尾则可能呈现小舌鼻音 [ɴ] 或鼻化元音（如「ほん（书本）」）。\n\n【初学建议】入门阶段先建立「ん 占 1 拍」的节奏感；实际口语时自然准备下一个假名口型即可，详细条件变异将于 F17 进一步练习。',
        en: 'Moraic nasal /N/ (ん) is an independent 1-mora unit rather than a fixed [n]. Its realization varies naturally by following context—typically [m] before p/b/m, [n] before t/d/n, [ŋ] before k/g, nasalized-vowel realizations before vowels/glides/fricatives, and variable word-final realizations such as [ɴ] or a nasalized vowel (detailed contextual patterns are covered in F17).',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f09-01',
      japanese: 'さくら',
      reading: 'sakura',
      romaji: 'sakura',
      meaning: {
        'zh-TW': '櫻花',
        'zh-CN': '樱花',
        en: 'cherry blossom',
      },
      sentence: 'きれいな さくらです。',
      sentenceReading: 'きれいな さくらです。',
      sentenceRomaji: 'kireina sakura desu.',
      sentenceMeaning: {
        'zh-TW': '是美麗的櫻花。',
        'zh-CN': '是美丽的樱花。',
        en: 'It is a beautiful cherry blossom.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f09-02',
      japanese: 'とり',
      reading: 'tori',
      romaji: 'tori',
      meaning: {
        'zh-TW': '鳥',
        'zh-CN': '鸟',
        en: 'bird',
      },
      sentence: 'あおい とりです。',
      sentenceReading: 'あおい とりです。',
      sentenceRomaji: 'aoi tori desu.',
      sentenceMeaning: {
        'zh-TW': '是藍色的鳥。',
        'zh-CN': '是蓝色的鸟。',
        en: 'It is a blue bird.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f09-03',
      japanese: 'かわ',
      reading: 'kawa',
      romaji: 'kawa',
      meaning: {
        'zh-TW': '河流',
        'zh-CN': '河流',
        en: 'river',
      },
      sentence: 'おおきな かわです。',
      sentenceReading: 'おおきな かわです。',
      sentenceRomaji: 'ookina kawa desu.',
      sentenceMeaning: {
        'zh-TW': '是大條的河。',
        'zh-CN': '是大条的河。',
        en: 'It is a large river.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f09-04',
      japanese: 'ほん',
      reading: 'hon',
      romaji: 'hon',
      meaning: {
        'zh-TW': '書本',
        'zh-CN': '书本',
        en: 'book',
      },
      sentence: 'ほんを よみます。',
      sentenceReading: 'ほんを よみます。',
      sentenceRomaji: 'hon o yomimasu.',
      sentenceMeaning: {
        'zh-TW': '看書。',
        'zh-CN': '看书。',
        en: 'I read a book.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f09-05',
      japanese: 'にほん',
      reading: 'nihon',
      romaji: 'nihon',
      meaning: {
        'zh-TW': '日本',
        'zh-CN': '日本',
        en: 'Japan',
      },
      sentence: 'にほんの えきです。',
      sentenceReading: 'にほんの えきです。',
      sentenceRomaji: 'nihon no eki desu.',
      sentenceMeaning: {
        'zh-TW': '是日本的車站。',
        'zh-CN': '是日本的车站。',
        en: 'It is a Japanese train station.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f09-01',
      incorrect: {
        'zh-TW': '發ら行時將舌尖頂在齒齦上長時間漏氣，發成英語側邊音 [l]',
        'zh-CN': '发ら行时将舌尖顶在齿龈上长时间漏气，发成英语侧边音 [l]',
        en: 'Holding the tongue tip against the alveolar ridge for a sustained English lateral [l] in the ら-row.',
      },
      correct: {
        'zh-TW': '舌尖極短暫向上彈擊齒齦一次即放開，發出清脆的齒齦閃音 [ɾ]',
        'zh-CN': '舌尖极短暂向上弹击齿龈一次即放开，发出清脆的齿龈闪音 [ɾ]',
        en: 'Tap the tongue tip briefly against the alveolar ridge once and release for a crisp alveolar tap [ɾ].',
      },
      explanation: {
        'zh-TW': '英語 [l] 氣流自舌頭兩側持續逸出，而日語ら行是瞬態閉鎖後立即釋放的拍擊音，舌側無氣流漏出。',
        'zh-CN': '英语 [l] 气流自舌头两侧持续逸出，而日语ら行是瞬态闭锁后立即释放的拍击音，舌侧无气流漏出。',
        en: 'English [l] lets air flow continuously around tongue flanks; Japanese [ɾ] is an instantaneous tap.',
      },
      remedyTip: {
        'zh-TW': '想像美式英語單字 "water" 或 "butter" 中間迅速彈過一次的 "t" 音，正是這個乾淨的彈舌感。',
        'zh-CN': '想像美式英语单字 "water" 或 "butter" 中间迅速弹过一次的 "t" 音，正是这个干净的弹舌感。',
        en: 'Think of American English flap "t" in "butter": a quick light tap against the gum ridge.',
      },
    },
    {
      id: 'mis-f09-02',
      incorrect: {
        'zh-TW': '朗讀句子時將格助詞「を」唸成帶有強烈圓唇滑音的 "wo"（如同中文「窩」）',
        'zh-CN': '朗读句子时将格助词「を」念成带有强烈圆唇滑音的 "wo"（如同中文「窝」）',
        en: 'Pronouncing the object particle "を" with a heavy rounded glide "wo".',
      },
      correct: {
        'zh-TW': '現代東京標準語中格助詞「を」口語讀音與母音「お」完全相同，讀為純母音 [o]',
        'zh-CN': '现代东京标准语中格助词「を」口语读音与元音「お」完全相同，读为纯元音 [o]',
        en: 'In modern Standard Tokyo Japanese, the particle "を" is pronounced identically to pure vowel "お" ([o]).',
      },
      explanation: {
        'zh-TW': '古代確實曾帶有 w 滑音，但現代標準日語口語中該滑音早已脫落，讀為 [o] 才是道地母語習慣。',
        'zh-CN': '古代确实曾带有 w 滑音，但现代标准日语口语中该滑音早已脱落，读为 [o] 才是道地母语习惯。',
        en: 'While historically pronounced with a glide, in standard modern Japanese "wo" is purely [o].',
      },
      remedyTip: {
        'zh-TW': '把「ほんを（hon o）」當作平順的母音過渡連讀，切勿刻意縮起嘴唇發出贅音 "wo"。',
        'zh-CN': '把「ほんを（hon o）」当作平顺的元音过渡连读，切勿刻意缩起嘴唇发出赘音 "wo"。',
        en: 'Flow smoothly from preceding mora directly into pure [o] without pursing lips into "w".',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'review'],
  assessmentItems: [
    {
      id: 'q-f09-01',
      question: {
        'zh-TW': '在標準日語語音學中，平假名「ら行（ら、り、る、れ、ろ）」的子音調音機制為何？',
        'zh-CN': '在标准日语语音学中，平假名「ら行（ら、り、る、れ、ろ）」的辅音调音机制为何？',
        en: 'In standard Japanese phonetics, what is the articulatory mechanism for the Ra-row consonant?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ra-row',
      options: [
        {
          id: 'opt-q-f09-01-a',
          text: '齒齦閃音 [ɾ]，舌尖向上齒齦快速輕觸彈擊一次後立即釋放，舌側無氣流溢出',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。ら行子音為齒齦閃音（Alveolar tap [ɾ]），特色為單次輕觸、無側流亦無顫動。',
            'zh-CN': '正确。ら行辅音为齿龈闪音（Alveolar tap [ɾ]），特色为单次轻触、无侧流亦无颤动。',
            en: 'Correct. The Ra-row uses an alveolar tap [ɾ], characterized by a single rapid ridge contact.',
          },
        },
        {
          id: 'opt-q-f09-01-b',
          text: '齒齦側邊近音 [l]，舌尖緊貼齒齦不動，氣流長時間自舌身兩側持續流出',
          isCorrect: false,
          explanation: {
            'zh-TW': '口型機制錯誤。這是英語 [l] 的側邊音特徵，若用於日語ら行會產生濃重外國腔。',
            'zh-CN': '口型机制错误。这是英语 [l] 的侧边音特征，若用于日语ら行会产生浓重外国腔。',
            en: 'Incorrect mechanism. This describes English lateral [l], which sounds unnatural in Japanese.',
          },
        },
        {
          id: 'opt-q-f09-01-c',
          text: '後齒齦捲舌近音 [ɹ]，舌尖必須朝硬顎後方極度彎曲捲起，舌頭全程懸空不碰任何部位',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音部位嚴重失真。這是英語美式 R 的捲舌音特徵，標準日語完全不具備捲舌音。',
            'zh-CN': '调音部位严重失真。这是英语美式 R 的卷舌音特征，标准日语完全不具备卷舌音。',
            en: 'Gross articulatory distortion. This is the American retroflex [ɹ], absent in standard Japanese.',
          },
        },
        {
          id: 'opt-q-f09-01-d',
          text: '雙唇清破擦音 [pf]，上下嘴唇劇烈閉合後爆發摩擦',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音器官混淆。ら行是由舌尖與齒齦調音，絕非雙唇破擦音。',
            'zh-CN': '调音器官混淆。ら行是由舌尖与齿龈调音，绝非双唇破擦音。',
            en: 'Organ confusion. Ra-row is alveolar tap involving tongue tip, not a bilabial affricate.',
          },
        },
      ],
    },
    {
      id: 'q-f09-02',
      question: {
        'zh-TW': '在日語句子「ほんを よみます（讀書）」中，關於格助詞「を」的現代標準口語讀音，下列何者正確？',
        'zh-CN': '在日语句子「ほんを よみます（讀書）」中，关于格助词「を」的现代标准口语读音，下列何者正确？',
        en: 'In the sentence "ほんを よみます", which is correct regarding the modern spoken pronunciation of particle "を"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-wa-row',
      options: [
        {
          id: 'opt-q-f09-02-a',
          text: '發音與母音「お」[o] 完全相同，現代標準口語中不再帶有 "w" 滑音',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。現代東京標準日語中，格助詞「を」口語發音與母音「お」完全一致，讀為 [o]。',
            'zh-CN': '正确。现代东京标准日语中，格助词「を」口语发音与元音「お」完全一致，读为 [o]。',
            en: 'Correct. In standard modern Tokyo Japanese, particle "wo" is pronounced identically to vowel [o].',
          },
        },
        {
          id: 'opt-q-f09-02-b',
          text: '必須強烈圓唇吹出 "wo" 的聲音，否則會被視為文法不通順的嚴重錯誤',
          isCorrect: false,
          explanation: {
            'zh-TW': '認知觀念顛倒。刻意強調 "wo" 反而是不自然的過度矯飾，現代母語者均自然發為 [o]。',
            'zh-CN': '认知观念颠倒。刻意强调 "wo" 反而是不自然的过度矫饰，现代母语者均自然发为 [o]。',
            en: 'Inverted fact. Exaggerating "wo" is considered unnatural hypercorrection in modern Japanese.',
          },
        },
        {
          id: 'opt-q-f09-02-c',
          text: '因為後面接著動詞，助詞「を」必須完全省略不念，屬於默音字母',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數破壞錯誤。日語格助詞「を」佔據完整的 1 拍，絕對不可任意省略或當成默音。',
            'zh-CN': '拍数破坏错误。日语格助词「を」占据完整的 1 拍，绝对不可任意省略或当成默音。',
            en: 'Mora violation error. Particle "wo" commands a full 1-mora duration and is never silent.',
          },
        },
        {
          id: 'opt-q-f09-02-d',
          text: '讀音與「え」完全相同，這是日語助詞共通的強制母音規則',
          isCorrect: false,
          explanation: {
            'zh-TW': '讀音混淆錯誤。讀作「え」的是方向助詞「へ」，受詞助詞「を」讀為 [o]。',
            'zh-CN': '读音混淆错误。读作「え」的是方向助词「へ」，受词助词「を」读为 [o]。',
            en: 'Sound confusion. The directional particle "he" sounds like [e]; objective "wo" sounds like [o].',
          },
        },
      ],
    },
    {
      id: 'q-f09-03',
      question: {
        'zh-TW': '關於撥音「ん」在單字「ほん（書本）」中的音韻地位，下列何者敘述正確？',
        'zh-CN': '关于拨音「ん」在单字「ほん（書本）」中的音韵地位，下列何者叙述正确？',
        en: 'Regarding the phonological status of moraic nasal "n" in "hon", which statement is correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-wa-row',
      options: [
        {
          id: 'opt-q-f09-03-a',
          text: '獨立佔據完整的一拍（1 Mora），使「ほん」在日語節奏中成為標準的 2 拍單字（ho-n）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。撥音「ん」具有自成一拍的音韻重量，「ほん」是由「ほ」與「ん」組成的等時 2 拍。',
            'zh-CN': '正确。拨音「ん」具有自成一拍的音韵重量，「ほん」是由「ほ」与「ん」组成的等时 2 拍。',
            en: 'Correct. Moraic nasal "n" carries full moraic weight; "hon" is a 2-mora word (ho-n).',
          },
        },
        {
          id: 'opt-q-f09-03-b',
          text: '只是附屬在「ほ」後方的輕微尾音，不佔據任何拍數，單字全體只有 1 拍',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數計算法錯誤。若將撥音當作不計拍的尾音，會嚴重破壞日語等時拍節奏感。',
            'zh-CN': '拍数计算法错误。若将拨音当作不计拍的尾音，会严重破坏日语等时拍节奏感。',
            en: 'Timing error. Treating moraic nasals as zero-duration codas destroys Japanese rhythmic isochrony.',
          },
        },
        {
          id: 'opt-q-f09-03-c',
          text: '只能在單字開頭出現，出現在結尾屬於非正規書寫',
          isCorrect: false,
          explanation: {
            'zh-TW': '正書法規則顛倒。日語固有單字中「ん」絕對不可能出現在詞頭，只能在詞中或詞尾。',
            'zh-CN': '正书法规则颠倒。日语固有单字中「ん」绝对不可能出现在词头，只能在词中或词尾。',
            en: 'Inverted orthography. In native Japanese words, "n" never occurs word-initially.',
          },
        },
        {
          id: 'opt-q-f09-03-d',
          text: '發音時必須完全停止聲帶振動，轉為無聲吸氣音',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音機制錯誤。撥音「ん」是聲帶全程振動的濁音鼻音，絕非無聲吸氣。',
            'zh-CN': '发音机制错误。拨音「ん」是声带全程振动的浊音鼻音，绝非无声吸气。',
            en: 'Articulatory error. Moraic nasal "n" is inherently voiced with continuous vocal fold vibration.',
          },
        },
      ],
    },
    {
      id: 'q-f09-04',
      question: {
        'zh-TW': '在書寫平假名「わ」與「れ」時，初學者最常混淆右側筆畫，下列哪一項字形辨析特徵最正確？',
        'zh-CN': '在书写平假名「わ」与「れ」时，初学者最常混淆右侧笔画，下列哪一项字形辨析特征最正确？',
        en: 'When writing Hiragana "wa" and "re", which distinctive stroke feature resolves confusion?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-wa-row',
      options: [
        {
          id: 'opt-q-f09-04-a',
          text: '兩者左側皆為直挺豎筆，「わ」右側向內彎成圓潤水滴狀大肚，而「れ」右側向外向上踢出銳利揚筆',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「わ」右腹圓潤收在內側，而「れ」右側末筆明顯向外上方挑出，為核心視覺差異。',
            'zh-CN': '正确。「わ」右腹圆润收在内侧，而「れ」右侧末笔明显向外上方挑出，为核心视觉差异。',
            en: 'Correct. "Wa" has a rounded inward belly, whereas "re" kicks outwards and upwards.',
          },
        },
        {
          id: 'opt-q-f09-04-b',
          text: '「わ」的右側向外踢出鉤筆，而「れ」的右側圓潤內收',
          isCorrect: false,
          explanation: {
            'zh-TW': '末筆特徵顛倒。「わ」右腹圓潤向內收斂，「れ」右側末筆才是向外上方銳利挑起。',
            'zh-CN': '末笔特征颠倒。「わ」右腹圆润向内收敛，「れ」右侧末笔才是向外上方锐利挑起。',
            en: 'Inverted terminal feature. "Wa" curves inwardly, whereas "re" sweeps sharply outwards.',
          },
        },
        {
          id: 'opt-q-f09-04-c',
          text: '「わ」的末端必須打一個封閉小圓環，而「れ」完全沒有任何筆畫起伏',
          isCorrect: false,
          explanation: {
            'zh-TW': '特徵混淆錯誤。末端打小圓環的是「ね（ne）」，「わ」是圓潤圓弧收尾而不結圈。',
            'zh-CN': '特征混淆错误。末端打小圆环的是「ね（ne）」，「わ」是圆润圆弧收尾而不结圈。',
            en: 'Feature confusion. Ending in a small closed loop defines "ne", not "wa".',
          },
        },
        {
          id: 'opt-q-f09-04-d',
          text: '兩者首筆皆為橫畫，僅次筆轉折方向不同',
          isCorrect: false,
          explanation: {
            'zh-TW': '首筆筆順錯誤。「わ」與「れ」的首筆皆為垂直直挺之豎筆，絕非橫畫。',
            'zh-CN': '首笔笔顺错误。「わ」与「れ」的首笔皆为垂直直挺之竖笔，绝非横画。',
            en: 'Stroke order error. Initial strokes of both "wa" and "re" are vertical stems, not horizontal bars.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hiragana-ra-wa-001', 'ext-fnd-hatsuon-mora-001'],
};
