import { CurriculumLesson } from '../types';

export const LESSON_F17_HATSUON_ALLOPHONES_ENVIRONMENT: CurriculumLesson = {
  id: 'lesson-f17-hatsuon-allophones-environment',
  displayCode: 'F17',
  curriculumOrder: 17,
  legacyIds: ['f17-hatsuon-allophones-environment', 'f17'],
  courseId: 'course-academy-foundations',
  slug: 'hatsuon-allophones-environment',
  title: {
    'zh-TW': '第 17 課：撥音「ん」：鼻音環境同化與自然聽感',
    'zh-CN': '第 17 课：拨音「ん」：鼻音环境同化与自然听感',
    en: 'Lesson 17: Syllabic Nasal "n": Environmental Assimilation & Natural Perception',
    ja: '第17課：撥音「ん」：環境同化と自然な聴感',
  },
  subtitle: {
    'zh-TW': '掌握「ん/ン」作為獨立一拍之律動、後續子音同化生理口型自然示範與聽辨實踐',
    'zh-CN': '掌握「ん/ン」作为独立一拍之律动、后续辅音同化生理口型自然示范与听辨实践',
    en: 'Master moraic N as an autonomous beat, natural place assimilation before subsequent consonants, and authentic listening discrimination',
    ja: '撥音の自立1拍リズム・後続子音への自然な調音点同化と聴取実践',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀平假名「ん」與片假名「ン」，在單詞中穩定計算撥音拍數（獨立占據 1 拍時長）。',
      'zh-CN': '能正确认读平假名「ん」与片假名「ン」，在单词中稳定计算拨音拍数（独立占据 1 拍时长）。',
      en: 'Recognize both Hiragana ん and Katakana ン, reliably counting moraic N as a full autonomous beat.',
    },
    {
      'zh-TW': '能透過自然示範，掌握撥音隨後續子音產生的生理口型同化（雙唇前閉唇、齒齦前抵齒、軟顎前抵軟顎），不刻意硬發固定僵化音標。',
      'zh-CN': '能通过自然示范，掌握拨音随后续辅音产生的生理口型同化（双唇前闭唇、齿龈前抵齿、软腭前抵软腭），不刻意硬发固定僵化音标。',
      en: 'Naturally execute contextual place assimilation (bilabial, alveolar, velar) without rigid mechanical overthinking.',
    },
    {
      'zh-TW': '能精準聽辨生活詞彙中的撥音拍節（如 ほん、みかん、さんぽ、しんぶん、ぎんこう），避免發成英語附屬尾音。',
      'zh-CN': '能精准听辨生活词汇中的拨音拍节（如 ほん、みかん、さんぽ、しんぶん、ぎんこう），避免发成英语附属尾音。',
      en: 'Discriminate moraic nasal beats in authentic vocabulary, avoiding English coda consonant clipping.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hatsuon-allophone-m',
    'kp-fnd-hatsuon-allophone-n',
    'kp-fnd-hatsuon-allophone-ng',
    'kp-fnd-hatsuon-allophone-uvular',
  ],
  kanaIds: [
    'h_n', 'k_n',
  ],
  teachingSections: [
    {
      id: 'sec-f17-hatsuon-moraic-nature',
      title: {
        'zh-TW': '1. 撥音的本質：獨立的「時間拍（Mora）」',
        'zh-CN': '1. 拨音的本质：独立的「时间拍（Mora）」',
        en: '1. The Essence of Hatsuon: An Autonomous Mora',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '在日語語音學中，撥音「ん / ン」是一個極具特色的語音單位：\n\n【它是獨立的 1 拍，不是尾巴】\n在漢語拼音中，-n / -ng 是韻母的尾巴（如 an, ang 占一拍）；但在日語中，「ん」自己就是完整的一拍！\n• ほん（本，書）：ほ (1拍) + ん (1拍) ＝ 2 拍，不可縮短為英語式的單音節 "hon"。\n• みかん（橘子）：み (1拍) + か (1拍) + ん (1拍) ＝ 3 拍。\n\n【初學節奏練習】\n練習時請以均勻的拍手節奏配合：拍一下「ほ」、拍一下「ん」，兩拍長度均勻等長。',
        'zh-CN': '在日语语音学中，拨音「ん / ン」是一个极具特色的语音单位：\n\n【它是独立的 1 拍，不是尾巴】\n在汉语拼音中，-n / -ng 是韵母的尾巴（如 an, ang 占一拍）；但在日语中，「ん」自己就是完整的一拍！\n• ほん（本，书）：ほ (1拍) + ん (1拍) ＝ 2 拍，不可缩短为英语式的单音节 "hon"。\n• みかん（橘子）：み (1拍) + か (1拍) + ん (1拍) ＝ 3 拍。\n\n【初学节奏练习】\n练习时请以均匀的拍手节奏配合：拍一下「ほ」、拍一下「ん」，两拍长度均匀等长。',
        en: 'The moraic nasal /N/ is an autonomous timing beat. In words like "hon" (book), ho is 1 beat and n is 1 beat, totaling 2 morae.',
      },
    },
    {
      id: 'sec-f17-natural-assimilation',
      title: {
        'zh-TW': '2. 後續子音的自然同化：省力生理機制',
        'zh-CN': '2. 后续辅音的自然同化：省力生理机制',
        en: '2. Natural Assimilation to Subsequent Consonants',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': '撥音「ん」沒有單一不變的唯一固定發音部位，它會如同變色龍般，根據「下一個音是什麼」而提前做好口型準備，這在語言學上稱為「部位同化（Place Assimilation）」：\n\n【三種最常見的自然生理口型】\n1. 後面是 m / b / p（雙唇音）：雙唇自然閉合發音。\n   • さんぽ（散步，sa-n-po）：因後面是 po（雙唇音），發「ん」時雙唇自然閉合，聽感接近 [m]。\n   • しんぶん（報紙，shi-n-bu-n）：因後面是 bu，第一個「ん」雙唇閉合。\n2. 後面是 t / d / n（齒齦音）：舌尖自然抵住上齒齦發音。\n   • おんな（女人，o-n-na）：因後面是 na，舌尖抵住上齒齦，聽感接近 [n]。\n3. 後面是 k / g（軟顎音）：舌後部自然抬起貼緊軟顎發音。\n   • ぎんこう（銀行，gi-n-ko-u）：因後面是 ko，舌後部貼軟顎，聽感接近 [ŋ]（注音 ㄥ 的鼻音部位）。\n\n【初學實戰要領】\n你不必背誦任何複雜的國際音標！只要想著「自然流暢地準備下一個假名的嘴型」，你的口腔肌肉就會自動完成完美的日語撥音！',
        'zh-CN': '拨音「ん」没有单一不变的唯一固定发音部位，它会如同变色龙般，根据「下一个音是什么」而提前做好口型准备，这在语言学上称为「部位同化（Place Assimilation）」：\n\n【三种最常见的自然生理口型】\n1. 后面是 m / b / p（双唇音）：双唇自然闭合发音。\n   • さんぽ（散步，sa-n-po）：因后面是 po（双唇音），发「ん」时双唇自然闭合，听感接近 [m]。\n   • しんぶん（报纸，shi-n-bu-n）：因后面是 bu，第一个「ん」双唇闭合。\n2. 后面是 t / d / n（齿龈音）：舌尖自然抵住上齿龈发音。\n   • おんな（女人，o-n-na）：因后面是 na，舌尖抵住上齿龈，听感接近 [n]。\n3. 后面是 k / g（软腭音）：舌后部自然抬起贴紧软腭发音。\n   • ぎんこう（银行，gi-n-ko-u）：因后面是 ko，舌后部贴软腭，听感接近 [ŋ]（注音 ㄥ 的鼻音部位）。\n\n【初学实战要领】\n你不必背诵任何复杂的国际音标！只要想着「自然流畅地准备下一个假名的口型」，你的口腔肌肉就会自动完成完美的日语拨音！',
        en: 'Hatsuon "ん" has no single fixed place of articulation; like a chameleon, it anticipates the mouth posture of the following sound (place assimilation):\n1. Before bilabials m / b / p: lips close naturally, sounding near [m] (e.g., さんぽ sa-n-po; しんぶん shi-n-bu-n).\n2. Before alveolars t / d / n: tongue tip touches the alveolar ridge, sounding near [n] (e.g., おんな o-n-na).\n3. Before velars k / g: back of tongue raises to the soft palate, sounding near [ŋ] (e.g., ぎんこう gi-n-ko-u).\n[Practical Tip] You do not need to memorize phonetic symbols—simply prepare your mouth naturally for the next kana.',
      },
    },
    {
      id: 'sec-f17-allophonic-phonology-deep-dive',
      title: {
        'zh-TW': '3. 撥音五大同位異音音韻學解析（選讀進階）',
        'zh-CN': '3. 拨音五大同位异音音韵学解析（选读进阶）',
        en: '3. Five Phonetic Allophones of /N/ in Laboratory Phonology (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '在聲學語音學實驗中，日語音位 /N/ 的具體音值可精確劃分為五大環境同位異音（Allophones）：\n\n1. [m]（雙唇鼻音）：出現在雙唇音 /p, b, m/ 之前（如 さんぽ [sampo]、しんぶん [ɕimbɯɴ]）。\n2. [n]（齒齦鼻音）：出現在齒齦音 /t, d, n, ɾ/ 之前（如 おんな [onna]、べんり [benɾi]）。\n3. [ŋ]（軟顎鼻音）：出現在軟顎音 /k, ɡ/ 之前（如 ぎんこう [ɡiŋkoː]、まんが [maŋɡa]）。\n4. [ɴ]（小舌鼻音）：出現在停頓前、語末孤立時，小舌下垂氣流完全由鼻腔流出（如 にほん [ɲihoɴ]）。\n5. [ɰ̃]（鼻化半母音）：出現在母音、半母音 /j, w/ 或摩擦音 /s, z, h/ 之前，舌面不形成完全閉鎖，前母音強烈鼻音化（如 れんあい [ɾẽ̞ɰ̃ai]，あい為兩個獨立拍 /a/＋/i/，非英語式雙母音）。\n\n這些細緻的聲學變異皆源於人類發音器官「省力原則（Principle of Least Effort）」，是自然連續口語的正常生理現象。',
        'zh-CN': '在声学语音学实验中，日语音位 /N/ 的具体音值可精确划分为五大环境同位异音（Allophones）：\n\n1. [m]（双唇鼻音）：出现在双唇音 /p, b, m/ 之前（如 さんぽ [sampo]、しんぶん [ɕimbɯɴ]）。\n2. [n]（齿龈鼻音）：出现在齿龈音 /t, d, n, ɾ/ 之前（如 おんな [onna]、べんり [benɾi]）。\n3. [ŋ]（软腭鼻音）：出现在软腭音 /k, ɡ/ 之前（如 ぎんこう [ɡiŋkoː]、まんが [maŋɡa]）。\n4. [ɴ]（小舌鼻音）：出现在停顿前、语末孤立时，小舌下垂气流完全由鼻腔流出（如 にほん [ɲihoɴ]）。\n5. [ɰ̃]（鼻化半元音）：出现在元音、半元音 /j, w/ 或摩擦音 /s, z, h/ 之前，舌面不形成完全闭锁，前元音强烈鼻音化（如 れんあい [ɾẽ̞ɰ̃ai]，あい为两个独立拍 /a/＋/i/，非英语式双元音）。\n\n这些细致的声学变异皆源于人类发音器官「省力原则（Principle of Least Effort）」，是自然连续口语的正常生理现象。',
        en: 'In acoustic phonetics, the phoneme /N/ exhibits five contextual allophones (noting that exact realizations vary naturally with speech rate and speaker):\n1. [m] (bilabial nasal) before /p, b, m/ (さんぽ [sampo], しんぶん [ɕimbɯɴ]).\n2. [n] (alveolar nasal) before /t, d, n, ɾ/ (おんな [onna], べんり [benɾi]).\n3. [ŋ] (velar nasal) before /k, ɡ/ (ぎんこう [ɡiŋkoː], まんが [maŋɡa]).\n4. [ɴ] (uvular nasal) before a pause or word-finally (にほん [ɲihoɴ]).\n5. [ɰ̃] (nasalized glide/vowel) before vowels, glides /j, w/, or fricatives /s, z, h/ without complete oral closure (れんあい [ɾẽ̞ɰ̃ai], where あい is two separate morae /a/+/i/, not an English-style diphthong).\nThese allophones reflect the Principle of Least Effort in natural connected speech.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f17-01',
      japanese: 'ほん',
      reading: 'ほん',
      romaji: 'hon',
      meaning: {
        'zh-TW': '書 / 書籍',
        'zh-CN': '书 / 书籍',
        en: 'book',
      },
      usageNote: {
        'zh-TW': 'ほ (1拍) + ん (1拍) ＝ 2 拍，語末撥音自然釋放。',
        'zh-CN': 'ほ (1拍) + ん (1拍) ＝ 2 拍，语末拨音自然释放。',
        en: 'Core 2-mora noun for book.',
      },
      sentence: 'おもしろいほんをよみます。',
      sentenceReading: 'おもしろいほんをよみます。',
      sentenceRomaji: 'Omoshiroi hon o yomimasu.',
      sentenceMeaning: {
        'zh-TW': '閱讀有趣的書。',
        'zh-CN': '阅读有趣的书。',
        en: 'Reading an interesting book.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f17-02',
      japanese: 'みかん',
      reading: 'みかん',
      romaji: 'mikan',
      meaning: {
        'zh-TW': '蜜柑 / 橘子',
        'zh-CN': '蜜柑 / 橘子',
        en: 'mandarin orange / tangerine',
      },
      usageNote: {
        'zh-TW': 'み (1拍) + か (1拍) + ん (1拍) ＝ 3 拍。',
        'zh-CN': 'み (1拍) + か (1拍) + ん (1拍) ＝ 3 拍。',
        en: '3-mora fruit noun.',
      },
      sentence: 'あまいみかんをたべます。',
      sentenceReading: 'あまいみかんをたべます。',
      sentenceRomaji: 'Amai mikan o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃甜甜的橘子。',
        'zh-CN': '吃甜甜的橘子。',
        en: 'Eating sweet mandarins.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f17-03',
      japanese: 'さんぽ',
      reading: 'さんぽ',
      romaji: 'sanpo',
      meaning: {
        'zh-TW': '散步',
        'zh-CN': '散步',
        en: 'walk / stroll',
      },
      usageNote: {
        'zh-TW': '後接雙唇音 ぽ，撥音口型自然閉合如 [m]，全詞 3 拍。',
        'zh-CN': '后接双唇音 ぽ，拨音口型自然闭合如 [m]，全词 3 拍。',
        en: 'Demonstrates bilabial assimilation [m] before po.',
      },
      sentence: 'こうえんをさんぽします。',
      sentenceReading: 'こうえんをさんぽします。',
      sentenceRomaji: 'Kouen o sanpo shimasu.',
      sentenceMeaning: {
        'zh-TW': '在公園散步。',
        'zh-CN': '在公园散步。',
        en: 'Taking a walk in the park.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f17-04',
      japanese: 'しんぶん',
      reading: 'しんぶん',
      romaji: 'shinbun',
      meaning: {
        'zh-TW': '報紙',
        'zh-CN': '报纸',
        en: 'newspaper',
      },
      usageNote: {
        'zh-TW': '全詞包含兩個撥音，第一個「ん」閉唇如 [m]，第二個在語末自然釋放，全詞 4 拍。',
        'zh-CN': '全词包含两个拨音，第一个「ん」闭唇如 [m]，第二个在语末自然释放，全词 4 拍。',
        en: '4-mora noun containing two nasal morae.',
      },
      sentence: 'あさしんぶんをよみます。',
      sentenceReading: 'あさしんぶんをよみます。',
      sentenceRomaji: 'Asa shinbun o yomimasu.',
      sentenceMeaning: {
        'zh-TW': '早上讀報紙。',
        'zh-CN': '早上读报纸。',
        en: 'Reading the newspaper in the morning.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f17-05',
      japanese: 'ぎんこう',
      reading: 'ぎんこう',
      romaji: 'ginkou',
      meaning: {
        'zh-TW': '銀行',
        'zh-CN': '银行',
        en: 'bank',
      },
      usageNote: {
        'zh-TW': '後接軟顎音 こ，撥音自然同化為軟顎鼻音 [ŋ]，全詞 4 拍（ぎ-ん-こ-う）。',
        'zh-CN': '后接软腭音 こ，拨音自然同化为软腭鼻音 [ŋ]，全词 4 拍（ぎ-ん-こ-う）。',
        en: 'Demonstrates velar assimilation [ŋ] before kou.',
      },
      sentence: 'ぎんこうでおかねをだします。',
      sentenceReading: 'ぎんこうでおかねをだします。',
      sentenceRomaji: 'Ginkou de okane o dashimasu.',
      sentenceMeaning: {
        'zh-TW': '在銀行提款。',
        'zh-CN': '在银行提款。',
        en: 'Withdrawing money at the bank.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f17-01',
      incorrect: {
        'zh-TW': '死記硬背五種國際音標，每說一個單字前都停頓分析是哪一種 IPA',
        'zh-CN': '死记硬背五种国际音标，每说一个单词前都停顿分析是哪一种 IPA',
        en: 'Memorizing five IPA symbols mechanically and pausing before every word to analyze which allophone to use.',
      },
      correct: {
        'zh-TW': '放鬆口腔，只想著流暢銜接下一個音，生理機制會自然完成部位同化',
        'zh-CN': '放松口腔，只想着流畅衔接下一个音，生理机制会自然完成部位同化',
        en: 'Relax your mouth and transition smoothly into the next consonant; natural coarticulation handles assimilation automatically.',
      },
      explanation: {
        'zh-TW': '音韻同化是人類發音器官省力的自然本能，過度理性分析反而導致肌肉緊繃與發音卡頓。',
        'zh-CN': '音韵同化是人类发音器官省力的自然本能，过度理性分析反而导致肌肉紧绷与发音卡顿。',
        en: 'Assimilation occurs spontaneously by anticipating the subsequent mouth shape; over-intellectualizing causes rigid speech.',
      },
      remedyTip: {
        'zh-TW': '自然朗讀「さんぽ」，感受上下唇自然合在一起的輕快動作即可。',
        'zh-CN': '自然朗读「さんぽ」，感受上下唇自然合在一起的轻快动作即可。',
        en: 'Read "sanpo" casually and observe how your lips close naturally.',
      },
    },
    {
      id: 'err-f17-02',
      incorrect: {
        'zh-TW': '把語末撥音「ん」念得太短促，當作英語字尾輔音忽略拍數',
        'zh-CN': '把语末拨音「ん」念得太短促，当作英语字尾辅音忽略拍数',
        en: 'Cutting word-final "ん" too short as if it were an English coda consonant.',
      },
      correct: {
        'zh-TW': '語末撥音「ん」必須保持完整的 1 拍時長，維持日語等時律動',
        'zh-CN': '语末拨音「ん」必须保持完整的 1 拍时长，维持日语等时律动',
        en: 'Hold word-final "ん" for a full 1-mora duration to preserve Japanese moraic timing.',
      },
      explanation: {
        'zh-TW': '如「ほん（本）」是 2 拍，若將「ん」當作英語 "hon" 的字尾音一閃而過，會破壞整句句子的韻律節拍。',
        'zh-CN': '如「ほん（本）」是 2 拍，若将「ん」当作英语 "hon" 的字尾音一闪而过，会破坏整句句子的韵律节拍。',
        en: 'In word-final position, N still commands an entire independent beat.',
      },
      remedyTip: {
        'zh-TW': '拍手兩下念「ほ(1)・ん(2)」，確認兩拍時間完全相等。',
        'zh-CN': '拍手两下念「ほ(1)・ん(2)」，确认两拍时间完全相等。',
        en: 'Clap two equal beats: Ho(1) - n(2).',
      },
    },
  ],
  practiceActivities: ['shadowing', 'review'],
  assessmentItems: [
    {
      id: 'q-f17-01',
      question: {
        'zh-TW': '日語單詞「ほん（本，書籍）」在音韻拍數（Mora）上總共占幾拍？',
        'zh-CN': '日语单词「ほん（本，書籍）」在音韵拍数（Mora）上总共占几拍？',
        en: 'How many morae does the word "ほん" (hon, book) count in Japanese phonology?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hatsuon-allophone-uvular',
      options: [
        {
          id: 'opt-q-f17-01-a',
          text: '2 拍（ほ 占 1 拍，撥音「ん」獨立占 1 拍）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在日語節奏中，撥音「ん」是獨立的特殊拍，與前面假名時長相等，全詞為 2 拍。',
            'zh-CN': '正确。在日语节奏中，拨音「ん」是独立的特殊拍，与前面假名时长相等，全词为 2 拍。',
            en: 'Correct. Ho (1) + n (1) = 2 distinct morae.',
          },
        },
        {
          id: 'opt-q-f17-01-b',
          text: '1 拍（因為它只是一個單音節詞）',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念混淆錯誤。雖然在音節分析上可把「ほん」看成 1 個重音節，但在日語等時拍計算上（ほ＋ん）嚴格佔據 2 拍。',
            'zh-CN': '概念混淆错误。虽然在音节分析上可把「ほん」看成 1 个重音节，但在日语等时拍计算上（ほ＋ん）严格占据 2 拍。',
            en: 'Incorrect syllable vs mora confusion. While "hon" may form 1 heavy syllable, it strictly counts as 2 morae (ho-n).',
          },
        },
        {
          id: 'opt-q-f17-01-c',
          text: '0 拍（撥音不占任何時間）',
          isCorrect: false,
          explanation: {
            'zh-TW': '嚴重失真錯誤。日語撥音具備實質音韻長度，絕非 0 拍。',
            'zh-CN': '严重失真错误。日语拨音具备实质音韵长度，绝非 0 拍。',
            en: 'Incorrect falsehood. The nasal mora carries definite phonological duration.',
          },
        },
        {
          id: 'opt-q-f17-01-d',
          text: '3 拍（誤將撥音當作長音加鼻音重複計算）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數計算錯誤。「ほん」由ほ(1)與ん(1)構成，共 2 拍，撥音不可重複加成算作 2 拍。',
            'zh-CN': '拍数计算错误。「ほん」由ほ(1)与ん(1)构成，共 2 拍，拨音不可重复加成算作 2 拍。',
            en: 'Calculation error. Hon consists of exactly 2 morae (ho-n).',
          },
        },
      ],
    },
    {
      id: 'q-f17-02',
      question: {
        'zh-TW': '在單詞「さんぽ（散步）」中，發撥音「ん」時口腔雙唇會自然呈現何種生理狀態？',
        'zh-CN': '在单词「さんぽ（散步）」中，发拨音「ん」时口腔双唇会自然呈现何种生理状态？',
        en: 'When pronouncing the moraic N in "さんぽ" (sanpo), what natural physical state do the lips assume?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hatsuon-allophone-m',
      options: [
        {
          id: 'opt-q-f17-02-a',
          text: '因後續子音是雙唇音「ぽ（p）」，雙唇會自然閉合發出類似 [m] 的部位同化',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。受到後續雙唇塞音「ぽ」之生理牽引，撥音「ん」自然閉唇同化為雙唇鼻音 [m]。',
            'zh-CN': '正确。受到后续双唇塞音「ぽ」之生理牵引，拨音「ん」自然闭唇同化为双唇鼻音 [m]。',
            en: 'Correct. Anticipating the bilabial consonant "po", the lips naturally close forming [m].',
          },
        },
        {
          id: 'opt-q-f17-02-b',
          text: '舌尖用力頂住上齒齦，發成英語齒齦鼻音 [n]',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音部位同化錯誤。後接雙唇音「ぽ」時雙唇閉合為 [m]；舌尖頂齒齦 [n] 發生在 t/d/n 前（如「あんない」）。',
            'zh-CN': '调音部位同化错误。后接双唇音「ぽ」时双唇闭合为 [m]；舌尖顶齿龈 [n] 发生在 t/d/n 前（如「あんない」）。',
            en: 'Assimilation error. Lip closure [m] occurs before p/b/m; alveolar [n] occurs before t/d/n.',
          },
        },
        {
          id: 'opt-q-f17-02-c',
          text: '舌根抬起緊貼軟顎，發成軟顎鼻音 [ŋ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音部位同化錯誤。軟顎鼻音 [ŋ] 發生在 k/g 前（如「ぎんこう」），雙唇音前不會形成軟顎接觸。',
            'zh-CN': '调音部位同化错误。软腭鼻音 [ŋ] 发生在 k/g 前（如「ぎんこう」），双唇音前不会形成软腭接触。',
            en: 'Assimilation error. Velar [ŋ] occurs before k/g, not bilabial plosives.',
          },
        },
        {
          id: 'opt-q-f17-02-d',
          text: '聲帶完全停止振動，轉為無聲氣流',
          isCorrect: false,
          explanation: {
            'zh-TW': '清濁生理機制錯誤。撥音「ん」是聲帶全程振動的濁鼻音，絕非無聲氣流。',
            'zh-CN': '清浊生理机制错误。拨音「ん」是声带全程振动的浊鼻音，绝非无声气流。',
            en: 'Phonation error. Moraic nasal "n" is inherently voiced with continuous vocal fold vibration.',
          },
        },
      ],
    },
    {
      id: 'q-f17-03',
      question: {
        'zh-TW': '關於日語撥音「ん」在所有語音環境中的發音特性，下列哪一項敘述最符合客觀語言學事實？',
        'zh-CN': '关于日语拨音「ん」在所有语音环境中的发音特性，下列哪一项叙述最符合客观语言学事实？',
        en: 'Which description best reflects the objective linguistic reality of Japanese moraic N across all environments?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hatsuon-allophone-n',
      options: [
        {
          id: 'opt-q-f17-03-a',
          text: '撥音並非固定單一音值，而是會隨後續子音部位產生自然同化（如 [m]、[n]、[ŋ] 等）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。現代日語音韻學證實撥音是音位性鼻音，其具體語音隨後續環境產生調音部位同化。',
            'zh-CN': '正确。现代日语音韵学证实拨音是音位性鼻音，其具体语音随后续环境产生调音部位同化。',
            en: 'Correct. Moraic N exhibits contextual allophonic place assimilation before following consonants.',
          },
        },
        {
          id: 'opt-q-f17-03-b',
          text: '撥音在任何情況下都必須強制發出唯一的固定英語 [n] 音標，絕不允許任何變化',
          isCorrect: false,
          explanation: {
            'zh-TW': '僵化錯誤觀念。此觀念違背客觀語言學生理同化事實，不可盲目信從。',
            'zh-CN': '僵化错误观念。此观念违背客观语言学生理同化事实，不可盲目信从。',
            en: 'Incorrect rigid misconception violating phonological facts.',
          },
        },
        {
          id: 'opt-q-f17-03-c',
          text: '撥音只能在句首發音，出現在詞中時必須保持沉默',
          isCorrect: false,
          explanation: {
            'zh-TW': '語音規則顛倒錯誤。日語撥音「ん」絕不出現在字首，只出現在詞中與詞尾。',
            'zh-CN': '语音规则颠倒错误。日语拨音「ん」绝不出现在字首，只出现在词中与词尾。',
            en: 'Incorrect reversed distribution rule. Japanese N never initiates words.',
          },
        },
        {
          id: 'opt-q-f17-03-d',
          text: '撥音與長音完全相同，只是一條水平橫線',
          isCorrect: false,
          explanation: {
            'zh-TW': '符號混淆錯誤。水平橫線是片假名長音符「ー」，撥音是假名文字「ん/ン」。',
            'zh-CN': '符号混淆错误。水平横线是片假名长音符「ー」，拨音是假名文字「ん/ン」。',
            en: 'Incorrect symbol confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f17-04',
      question: {
        'zh-TW': '單詞「ぎんこう（銀行）」中，後接カ行清音「こ」，撥音「ん」的發音部位最接近下列何者？',
        'zh-CN': '单词「ぎんこう（銀行）」中，后接カ行清音「こ」，拨音「ん」的发音部位最接近下列何者？',
        en: 'In "ぎんこう" (ginkou), where the nasal precedes "kou", which articulation place is naturally assumed?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hatsuon-allophone-ng',
      options: [
        {
          id: 'opt-q-f17-04-a',
          text: '軟顎部位（舌後部隆起貼近軟顎，發出類似 [ŋ] 的軟顎鼻音）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。因後續假名「こ」是軟顎塞音 /k/，口腔肌肉自然提前在軟顎部位閉鎖，發出 [ŋ]。',
            'zh-CN': '正确。因后续假名「こ」是软腭塞音 /k/，口腔肌肉自然提前在软腭部位闭锁，发出 [ŋ]。',
            en: 'Correct. Anticipating velar plosive /k/, the tongue back naturally contacts the velum yielding [ŋ].',
          },
        },
        {
          id: 'opt-q-f17-04-b',
          text: '雙唇緊閉（發出類似 [m] 的雙唇音）',
          isCorrect: false,
          explanation: {
            'zh-TW': '部位判定錯誤。雙唇閉合發生在 p/b/m 前（如 さんぽ），在 k 前不閉唇。',
            'zh-CN': '部位判定错误。双唇闭合发生在 p/b/m 前（如 さんぽ），在 k 前不闭唇。',
            en: 'Incorrect place attribution. Bilabial closure happens before p/b/m, not k.',
          },
        },
        {
          id: 'opt-q-f17-04-c',
          text: '舌尖緊貼上門齒背',
          isCorrect: false,
          explanation: {
            'zh-TW': '部位錯誤。舌尖貼齒背是齒齦鼻音 [n] 的特徵，遇軟顎音 k/g 時舌根主動抬起貼軟顎。',
            'zh-CN': '部位错误。舌尖贴齿背是齿龈鼻音 [n] 的特征，遇软腭音 k/g 时舌根主动抬起贴软腭。',
            en: 'Place error. Dental contact marks [n]; velars trigger tongue-dorsum elevation.',
          },
        },
        {
          id: 'opt-q-f17-04-d',
          text: '氣流由舌身兩側漏出發成邊音',
          isCorrect: false,
          explanation: {
            'zh-TW': '音類混淆。撥音為鼻音，氣流必經鼻腔，由舌身兩側漏氣為邊音（如 l）。',
            'zh-CN': '音类混淆。拨音为鼻音，气流必经鼻腔，由舌身两侧漏气为边音（如 l）。',
            en: 'Manner confusion. Nasals direct air through the nose; lateral airflow creates [l].',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hatsuon-env-001'],
};
