import type { KnowledgePoint } from '../types';

export const WRITING_SYSTEM_POINTS: KnowledgePoint[] = [
  {
    id: 'kp-fnd-kanji-concept',
    schemaVersion: '1.0.0',
    category: 'writing-system',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '日語中的漢字角色與音訓二讀',
      'zh-CN': '日语中的汉字角色与音训二读',
      en: 'Role of Kanji and On-Kun Readings',
    },
    canonicalFact: {
      'zh-TW': '現代日語廣泛採用漢字（Kanji）表意。漢字在日語中主要分為源自古代漢語發音的「音讀」（Onyomi）與源自固有日語對應詞彙的「訓讀」（Kunyomi）。',
      'zh-CN': '现代日语广泛采用汉字（Kanji）表意。汉字在日语中主要分为源自古代汉语发音的「音读」（Onyomi）与源自固有日语对应词汇的「训读」（Kunyomi）。',
      en: 'Modern Japanese uses Kanji for ideographic meaning, categorized mainly into Onyomi (derived from Chinese pronunciations) and Kunyomi (native Japanese pronunciations).',
    },
    prerequisites: [],
    relatedKnowledgeIds: ['kp-fnd-hiragana-origin', 'kp-fnd-script-mixing'],
    unitIds: ['u0'],
    kanaIds: [],
    assessmentIds: ['q-fnd-kanji-reading-types'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為日語漢字與現代中文發音完全相同；實際上音讀保留中古漢語特徵，訓讀則是純日語固有發音。',
        'zh-CN': '误以为日语汉字与现代中文发音完全相同；实际上音读保留中古汉语特征，训读则是纯日语固有发音。',
        en: 'Assuming Japanese Kanji pronunciation is identical to modern Mandarin, whereas Onyomi reflects Middle Chinese phonology and Kunyomi is native Japanese.',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '能區分音讀與訓讀的基本概念，理解同一個漢字在不同語境下有不同讀音。',
        'zh-CN': '能区分音读与训读的基本概念，理解同一个汉字在不同语境下有不同读音。',
        en: 'Distinguish between Onyomi and Kunyomi concepts in Japanese orthography.',
      },
    ],
    provenanceIds: ['ref-jf-standard-orthography-1'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
  {
    id: 'kp-fnd-hiragana-origin',
    schemaVersion: '1.0.0',
    category: 'writing-system',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '平假名的草書源流與文法標記功能',
      'zh-CN': '平假名的草书源流与文法标记功能',
      en: 'Hiragana Origin and Grammatical Function',
    },
    canonicalFact: {
      'zh-TW': '平假名（ひらがな）由漢字草書簡化演變而來，線條圓潤流暢。在現代日語中主要用於標記固有詞彙、文法助詞（如 は、を、が）及用言活用語尾（送假名）。',
      'zh-CN': '平假名（ひらがな）由汉字草书简化演变而来，线条圆润流畅。在现代日语中主要用于标记固有词汇、文法助词（如 は、を、が）及用言活用词尾（送假名）。',
      en: 'Hiragana evolved from cursive script (sousho) of Kanji and is used primarily for native Japanese words, grammatical particles, and verb/adjective inflections (okurigana).',
    },
    prerequisites: ['kp-fnd-kanji-concept'],
    relatedKnowledgeIds: ['kp-fnd-katakana-origin', 'kp-fnd-script-mixing'],
    unitIds: ['u0', 'u1'],
    kanaIds: ['h_a', 'h_i', 'h_u', 'h_e', 'h_o'],
    assessmentIds: ['q-fnd-hiragana-role'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為平假名可以拼出所有外來語；外來語習慣上以片假名標記以示區別。',
        'zh-CN': '误以为平假名可以拼出所有外来语；外来语习惯上以片假名标记以示区别。',
        en: 'Thinking Hiragana is used for foreign loanwords, which are customarily written in Katakana.',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '能指出平假名在句子中的主要語法定位，並識別其圓弧筆劃特徵。',
        'zh-CN': '能指出平假名在句子中的主要语法定位，并识别其圆弧笔画特征。',
        en: 'Identify the grammatical role of Hiragana and recognize its curved stroke traits.',
      },
    ],
    provenanceIds: ['ref-jf-standard-orthography-1'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
  {
    id: 'kp-fnd-katakana-origin',
    schemaVersion: '1.0.0',
    category: 'writing-system',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '片假名的楷書部首源流與外來語功能',
      'zh-CN': '片假名的楷书部首源流与外来语功能',
      en: 'Katakana Origin and Loanword Representation',
    },
    canonicalFact: {
      'zh-TW': '片假名（カタカナ）截取漢字楷書之偏旁部首演變而來，字形方正剛勁。主要用於外來語（外来語）、外國人名地名、動植物的日文名稱（標準和名）、擬聲擬態語及強調語氣。',
      'zh-CN': '片假名（カタカナ）截取汉字楷书之偏旁部首演变而来，字形方正刚劲。主要用于外来语（外来语）、外国人名地名、动植物的日文名称（标准和名）、拟声拟态语及强调语气。',
      en: 'Katakana was formed from isolated components of regular script (kaisho) Kanji, featuring sharp, angular strokes. It represents foreign loanwords, onomatopoeia, standard Japanese names of plants and animals (Wamei), and emphasis.',
    },
    prerequisites: ['kp-fnd-kanji-concept'],
    relatedKnowledgeIds: ['kp-fnd-hiragana-origin', 'kp-fnd-script-mixing'],
    unitIds: ['u0'],
    kanaIds: ['k_a', 'k_i', 'k_u', 'k_e', 'k_o'],
    assessmentIds: ['q-fnd-katakana-role'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為片假名發音與平假名不同；兩者在音值上完全一對一對應，僅書寫字體與使用場景不同。',
        'zh-CN': '误以为片假名发音与平假名不同；两者在音值上完全一对一对应，仅书写字体与使用场景不同。',
        en: 'Believing Katakana has different pronunciations from Hiragana; phonetic values are identical, differing only in script form and usage.',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '理解平假名與片假名的對等發音關係及片假名在外來語表記中的專屬角色。',
        'zh-CN': '理解平假名与片假名的对等发音关系及片假名在外来语表记中的专属角色。',
        en: 'Recognize the 1-to-1 phonetic correspondence between Hiragana and Katakana.',
      },
    ],
    provenanceIds: ['ref-jf-standard-orthography-1'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
  {
    id: 'kp-fnd-romaji-script',
    schemaVersion: '1.0.0',
    category: 'writing-system',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '羅馬字的拉丁化轉寫與現代鍵盤輸入定位',
      'zh-CN': '罗马字的拉丁化转写与现代键盘输入定位',
      en: 'Romaji Transcription and Keyboard Input Function',
    },
    canonicalFact: {
      'zh-TW': '羅馬字（Rōmaji）採用拉丁字母轉寫日語發音。在現代社會主要用於國際路標、護照姓名、商標以及電腦/手機鍵盤的羅馬字輸入法。常見體系有赫本式（Hepburn）與訓令式（Kunrei-shiki）。',
      'zh-CN': '罗马字（Rōmaji）采用拉丁字母转写日语发音。在现代社会主要用于国际路标、护照姓名、商标以及电脑/手机键盘的罗马字输入法。常见体系有赫本式（Hepburn）与训令式（Kunrei-shiki）。',
      en: 'Romaji uses Latin alphabets to transcribe Japanese speech, utilized globally for street signs, passports, branding, and standard keyboard input (Hepburn and Kunrei-shiki systems).',
    },
    prerequisites: ['kp-fnd-hiragana-origin'],
    relatedKnowledgeIds: ['kp-fnd-ime-principles'],
    unitIds: ['u0', 'u13'],
    kanaIds: [],
    assessmentIds: ['q-fnd-romaji-systems'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為依靠羅馬字就能學好日語，忽視漢字與假名在消除大量同音異義詞時的決定性作用。',
        'zh-CN': '误以为依靠罗马字就能学好日语，忽视汉字与假名在消除大量同音异义词时的决定性作用。',
        en: 'Relying exclusively on Romaji for long-term learning, ignoring how Kanji and Kana resolve homophones in Japanese.',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '能運用羅馬字輔助理解發音，並掌握利用羅馬字進行日文輸入的基本概念。',
        'zh-CN': '能运用罗马字辅助理解发音，并掌握利用罗马字进行日文输入的基本概念。',
        en: 'Use Romaji effectively as an auxiliary transcription and typing tool without dependency.',
      },
    ],
    provenanceIds: ['ref-iso-3602-transcription'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
  {
    id: 'kp-fnd-script-mixing',
    schemaVersion: '1.0.0',
    category: 'writing-system',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '日語四種文字系統的共構混用規範',
      'zh-CN': '日语四种文字系统的共构混用规范',
      en: 'Integrated Usage of Japanese Writing Systems',
    },
    canonicalFact: {
      'zh-TW': '標準日語句子通常在同一個語句中同時混用漢字（名詞、動詞/形容詞語幹）、平假名（助詞、活用語尾）、片假名（外來語）與羅馬字/阿拉伯數字，形成高度精準的視覺分詞效果。',
      'zh-CN': '标准日语句子通常在同一个语句中同时混用汉字（名词、动词/形容词词干）、平假名（助词、活用词尾）、片假名（外来语）与罗马字/阿拉伯数字，形成高度精准的视觉分词效果。',
      en: 'A standard Japanese sentence seamlessly integrates Kanji (stems), Hiragana (grammatical inflections and particles), Katakana (loanwords), and Arabic numerals/Romaji for visual segmentation.',
    },
    prerequisites: ['kp-fnd-kanji-concept', 'kp-fnd-hiragana-origin', 'kp-fnd-katakana-origin'],
    relatedKnowledgeIds: [],
    unitIds: ['u0'],
    kanaIds: [],
    assessmentIds: ['q-fnd-script-mixing-id'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為日語單詞之間有像英語一樣的空格；日文無空格書寫依靠漢字與假名的交替自然形成分詞視覺邊界。',
        'zh-CN': '误以为日语单词之间有像英语一样的空格；日文无空格书写依靠汉字与假名的交替自然形成分词视觉边界。',
        en: 'Expecting spaces between Japanese words; alternating Kanji and Kana scripts provides natural visual boundaries.',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '能在一段真實日語文本中正確辨識出漢字、平假名與片假名的不同區塊。',
        'zh-CN': '能在一段真实日语文本中正确辨识出汉字、平假名与片假名的不同区块。',
        en: 'Distinguish Kanji, Hiragana, and Katakana components in authentic Japanese sentences.',
      },
    ],
    provenanceIds: ['ref-mext-kokugo-standard'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
];
