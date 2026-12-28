import { CurriculumLesson } from '../types';

export const LESSON_F01_WRITING_SYSTEMS: CurriculumLesson = {
  id: 'lesson-f01-writing-systems',
  displayCode: 'F01',
  curriculumOrder: 1,
  legacyIds: ['f01-writing-systems-origins', 'f01'],
  courseId: 'course-academy-foundations',
  slug: 'japanese-writing-systems',
  title: {
    'zh-TW': '第 1 課：日語文字系統：漢字、平假名與片假名的分工',
    'zh-CN': '第 1 课：日语文字系统：汉字、平假名与片假名的分工',
    en: 'Lesson 1: Japanese Writing Systems: Roles of Kanji, Hiragana & Katakana',
    ja: '第1課：日本語の文字体系：漢字・平仮名・片仮名の役割分担',
  },
  subtitle: {
    'zh-TW': '平假名、片假名、漢字與羅馬字的各自角色與現代共構',
    'zh-CN': '平假名、片假名、汉字与罗马字的各自角色与现代共构',
    en: 'Roles and Synergy of Hiragana, Katakana, Kanji, and Romaji',
    ja: '平仮名・片仮名・漢字・ローマ字の役割と現代的共存',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 15,
  canDoObjectives: [
    {
      'zh-TW': '能理解漢字、平假名、片假名在現代日語中的各自職能，並在真實街頭招牌與文章中準確辨識其文字類別。',
      'zh-CN': '能理解汉字、平假名、片假名在现代日语中的各自职能，并在真实街头招牌与文章中准确辨识其文字类别。',
      en: 'Understand the distinct functions of Kanji, Hiragana, and Katakana, accurately identifying each script type in authentic contexts.',
    },
    {
      'zh-TW': '能正確認識羅馬字作為鍵盤輸入法工具與發音輔助的定位，避免過度依賴羅馬字而忽略假名與漢字消除同音異義的核心功能。',
      'zh-CN': '能正确认识罗马字作为键盘输入法工具与发音辅助的定位，避免过度依赖罗马字而忽略假名与汉字消除同音异义的核心功能。',
      en: 'Recognize Romaji as an auxiliary input and pronunciation aid, avoiding over-reliance while understanding how Kana and Kanji disambiguate homophones.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-kanji-concept',
    'kp-fnd-hiragana-origin',
    'kp-fnd-katakana-origin',
    'kp-fnd-romaji-script',
    'kp-fnd-script-mixing',
  ],
  kanaIds: [
    'h_a', 'h_i', 'h_u', 'h_e', 'h_o',
    'k_a', 'k_i', 'k_u', 'k_e', 'k_o',
  ],
  teachingSections: [
    {
      id: 'sec-f01-tripartite-overview',
      title: {
        'zh-TW': '1. 現代日語的三位一體：漢字、平假名與片假名',
        'zh-CN': '1. 现代日语的三位一体：汉字、平假名与片假名',
        en: '1. The Modern Tripartite System: Kanji, Hiragana, and Katakana',
      },
      content: {
        'zh-TW': '現代日語是一門高度精緻的複合書寫系統。在同一篇文章甚至同一個句子中，漢字、平假名與片假名各自承擔著不可替代的分工：\n\n• 漢字（Kanji）：主要承擔「實詞核心語義」（如名詞、動詞語幹、形容詞語幹）。例如「日本」、「食べる」。漢字能迅速傳遞表意資訊，消除大量同音異義詞的歧義。\n• 平假名（Hiragana）：線條圓潤流暢，主要承擔「文法結構功能」（助詞如 は、を、が，以及用言活用語尾）與日語固有詞彙。\n• 片假名（Katakana）：線條剛勁筆直，專門用於標記「外來語（外来語）」、外國人名地名、動植物的日文名稱（尤其標準和名）及視覺強調。\n\n初學者不需要感到畏懼，三者的分工就像樂團中的不同樂器，各司其職構成了日語清晰易讀的視覺節奏。',
        'zh-CN': '现代日语是一门高度精致的复合书写系统。在同一篇文章甚至同一个句子中，汉字、平假名与片假名各自承担着不可替代的分工：\n\n• 汉字（Kanji）：主要承担「实词核心语义」（如名词、动词词干、形容词词干）。例如「日本」、「食べる」。汉字能迅速传递表意信息，消除大量同音异义词的歧义。\n• 平假名（Hiragana）：线条圆润流畅，主要承担「文法结构功能」（助词如 は、を、が，以及用言活用词尾）与日语固有词汇。\n• 片假名（Katakana）：线条刚劲笔直，专门用于标记「外来语（外来语）」、外国人名地名、动植物的日文名称（尤其标准和名）及视觉强调。\n\n初学者不需要感到畏惧，三者的分工就像乐团中的不同乐器，各司其职构成了日语清晰易读的视觉节奏。',
        en: 'Modern Japanese orthography employs a tripartite combination: Kanji conveys core ideographic concepts (nouns, stems), Hiragana handles grammatical structure (particles, inflections), and Katakana transcribes loanwords, standard Japanese names of plants and animals, and emphasis.',
      },
      diagramConcept: 'Tripartite Venn diagram showing Kanji (Semantics), Hiragana (Grammar), and Katakana (Loanwords) intersecting in standard sentence structures.',
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
    },
    {
      id: 'sec-f01-hiragana-katakana-origins',
      title: {
        'zh-TW': '2. 平假名與片假名的字形特徵與源流趣味',
        'zh-CN': '2. 平假名与片假名的字形特征与源流趣味',
        en: '2. Morphological Traits and Origins of Hiragana and Katakana',
      },
      content: {
        'zh-TW': '平假名與片假名在發音上是完全「一對一對應」的，兩者的差異在於歷史起源與視覺性格：\n\n• 平假名源自「草書」：古代文人將漢字草書化，因此筆劃多連筆、轉折圓弧流暢（如「安」草化為「あ」、「以」草化為「い」）。給人柔和、典雅的視覺感受。\n• 片假名源自「楷書偏旁」：古代僧侶在研讀佛經時，為了快速筆記，直接截取楷書漢字的局部部首或偏旁（如取「阿」的左耳旁「阝」演變為「ア」，取「伊」的單人旁「亻」演變為「イ」）。因此字形方正俐落、稜角分明。\n\n發音完全相同，但看到片假名時，大腦就要切換到「外來語或強調」的認知模式！',
        'zh-CN': '平假名与片假名在发音上是完全「一对一对应」的，两者的差异在于历史起源与视觉性格：\n\n• 平假名源自「草书」：古代文人将汉字草书化，因此笔画多连笔、转折圆弧流畅（如「安」草化为「あ」、「以」草化为「い」）。给人柔和、典雅的视觉感受。\n• 片假名源自「楷书偏旁」：古代僧侣在研读佛经时，为了快速笔记，直接截取楷书汉字的局部部首或偏旁（如取「阿」的左耳旁「阝」演变为「ア」，取「伊」的单人旁「亻」演变为「イ」）。因此字形方正俐落、棱角分明。\n\n发音完全相同，但看到片假名时，大脑就要切换到「外来语或强调」的认知模式！',
        en: 'Hiragana and Katakana share identical phonetic values. Hiragana evolved from cursive script with organic curves, while Katakana was extracted from rigid radical components of regular script.',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
    },
    {
      id: 'sec-f01-romaji-and-orthography-depth',
      title: {
        'zh-TW': '3. 羅馬字的輔助工具定位與進階分詞原理（選讀進階）',
        'zh-CN': '3. 罗马字的辅助工具定位与进阶分词原理（选读进阶）',
        en: '3. Role of Romaji as an Input Aid and Visual Boundary Parsing (Extended)',
      },
      content: {
        'zh-TW': '許多初學者常問：「既然有羅馬字（Romaji），為什麼不能只用 ABC 學日語？」\n\n羅馬字在現代社會具有兩大不可或缺的功用：\n1. 鍵盤輸入法（IME）：電腦與智慧型手機普及後，以英文字母拼寫日語發音（如鍵入 "ta-be-ru" 轉換為「食べる」）已成為全民最通用的日文輸入手段。\n2. 國際標示：外國人護照姓名轉寫、車站站名牌與國際商標。\n\n然而，日語是「不使用空格（Space）分詞」的語言。如果全文只用羅馬字或純平假名書寫，文章將失去邊界，且日語中存在數以千計的同音詞（例如 "koukou" 可能是高校、孝行、航行、咬合等），唯有仰賴「漢字＋假名混用」，讀者才能在幾毫秒內看懂詞界與語意。因此，羅馬字是輸入與發音的拐杖，學會假名與漢字才能真正自由閱讀。\n\n【教學鷹架：分かち書き（Wakachigaki）】\n日語在正常成年人的自然書寫中「完全不使用空格（Space）分詞」，全靠漢字與假名交錯切分詞界。而在初學教科書、兒童繪本或本課程的基礎例句中（如「わたし は がくせい です。」），特意在單詞與助詞之間留出空格，是為了幫助初學者一眼辨析單詞邊界與文法結構，此教學手法在日語教育學中稱為「分かち書き（わかちがき，Wakachigaki）」。學員建立語感後，將自然過渡到成年人不帶空格的連綿閱讀。',
        'zh-CN': '许多初学者常问：「既然有罗马字（Romaji），为什么不能只用 ABC 学日语？」\n\n罗马字在现代社会具有两大不可或缺的功用：\n1. 键盘输入法（IME）：电脑与智慧型手机普及后，以英文字母拼写日语发音（如键入 "ta-be-ru" 转换为「食べる」）已成为全民最通用的日文输入手段。\n2. 国际标示：外国人护照姓名转写、车站站名牌与国际商标。\n\n然而，日语是「不使用空格（Space）分词」的语言。如果全文只用罗马字或纯平假名书写，文章将失去边界，且日语中存在数以千计的同音词（例如 "koukou" 可能是高校、孝行、航行、咬合等），唯有仰赖「汉字＋假名混用」，读者才能在几毫秒内看懂词界与语义。因此，罗马字是输入与发音的拐杖，学会假名与汉字才能真正自由阅读。\n\n【教学脚手架：分かち书き（Wakachigaki）】\n日语在正常成年人的自然书写中「完全不使用空格（Space）分词」，全靠汉字与假名交错切分词界。而在初学教科书、儿童绘本或本课程的基础例句中（如「わたし は がくせい です。」），特意在单词与助词之间留出空格，是为了帮助初学者一眼辨析单词边界与文法结构，此教学手法在日语教育学中称为「分かち書き（わかちがき，Wakachigaki）」。学员建立语感后，将自然过渡到成年人不带空格的连绵阅读。',
        en: 'Romaji serves as an essential typing medium (IME) and international signage format. However, because Japanese does not use spaces between words, Kanji and Kana mixture provides essential visual boundary parsing and homophone disambiguation. Note that spaces in beginner materials represent "Wakachigaki" (pedagogical word spacing scaffolding), which adult natural texts do not employ.',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f01-01',
      japanese: 'わたし',
      reading: 'watashi',
      romaji: 'watashi',
      meaning: {
        'zh-TW': '我（平假名固有詞）',
        'zh-CN': '我（平假名固有词）',
        en: 'I, me (native Japanese word in Hiragana)',
      },
      sentence: 'わたし は がくせい です。',
      sentenceReading: 'わたし は がくせい です。',
      sentenceRomaji: 'watashi wa gakusei desu.',
      sentenceMeaning: {
        'zh-TW': '我是學生。',
        'zh-CN': '我是学生。',
        en: 'I am a student.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '「わたし」為平假名固有詞，句子中的「は」為文法主題提示助詞。',
        'zh-CN': '「わたし」为平假名固有词，句子中的「は」为文法主题提示助词。',
        en: '"watashi" is a native Japanese noun written in Hiragana; "wa" is the topic marker particle.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f01-02',
      japanese: 'ラーメン',
      reading: 'rāmen',
      romaji: 'raamen',
      meaning: {
        'zh-TW': '拉麵（片假名外來詞/料理名）',
        'zh-CN': '拉面（片假名外来词/料理名）',
        en: 'Ramen (loanword / food noun in Katakana)',
      },
      sentence: 'ラーメン を たべます。',
      sentenceReading: 'ラーメン を たべます。',
      sentenceRomaji: 'raamen o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃拉麵。',
        'zh-CN': '吃拉面。',
        en: 'I eat ramen.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '外來料理名稱習慣以片假名表記，後方接續平假名受格助詞「を」。',
        'zh-CN': '外来料理名称习惯以片假名表记，后方接续平假名受格助词「を」。',
        en: 'Foreign culinary names are customarily written in Katakana, followed by Hiragana particle "o".',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f01-03',
      japanese: '日本',
      reading: 'にほん',
      romaji: 'nihon',
      meaning: {
        'zh-TW': '日本（漢字國名實詞）',
        'zh-CN': '日本（汉字国名实词）',
        en: 'Japan (Kanji country noun)',
      },
      sentence: '日本 に いきます。',
      sentenceReading: 'にほん に いきます。',
      sentenceRomaji: 'nihon ni ikimasu.',
      sentenceMeaning: {
        'zh-TW': '去日本。',
        'zh-CN': '去日本。',
        en: 'I go to Japan.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '漢字傳遞核心概念「日本」，平假名「に」標記目的地格助詞。',
        'zh-CN': '汉字传递核心概念「日本」，平假名「に」标记目的地格助词。',
        en: 'Kanji conveys substantive concept "Japan", followed by Hiragana directional particle "ni".',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f01-04',
      japanese: '食べます',
      reading: 'たべます',
      romaji: 'tabemasu',
      meaning: {
        'zh-TW': '吃（漢字語幹＋平假名活用語尾）',
        'zh-CN': '吃（汉字词干＋平假名活用词尾）',
        en: 'to eat (Kanji root + Hiragana inflectional suffix)',
      },
      sentence: 'あさごはん を 食べます。',
      sentenceReading: 'あさごはん を たべます。',
      sentenceRomaji: 'asagohan o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃早餐。',
        'zh-CN': '吃早餐。',
        en: 'I eat breakfast.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '「食」為漢字詞幹，「べます」為平假名送假名與禮貌語尾，展現日語典型的混用結構。',
        'zh-CN': '「食」为汉字词干，「べます」为平假名送假名与礼貌词尾，展现日语典型的混用结构。',
        en: '"Shoku" is the Kanji verbal stem, followed by Hiragana okurigana and polite suffix.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f01-05',
      japanese: '東京駅',
      reading: 'とうきょうえき',
      romaji: 'toukyoueki',
      meaning: {
        'zh-TW': '東京車站（漢字複合專有名詞）',
        'zh-CN': '东京车站（汉字复合专有名词）',
        en: 'Tokyo Station (Kanji proper compound noun)',
      },
      sentence: '東京駅 は ここ です。',
      sentenceReading: 'とうきょうえき は ここ です。',
      sentenceRomaji: 'toukyoueki wa koko desu.',
      sentenceMeaning: {
        'zh-TW': '東京車站在這裡。',
        'zh-CN': '东京车站在这里。',
        en: 'Tokyo Station is here.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '專有名詞與地名以漢字表意，街道標誌下常搭配羅馬字 "Tokyo Sta." 供國際旅客辨識。',
        'zh-CN': '专有名词与地名以汉字表意，街道标志下常搭配罗马字 "Tokyo Sta." 供国际旅客辨识。',
        en: 'Proper nouns utilize Kanji for clarity, accompanied by Romaji on international signs.',
      },
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f01-01',
      incorrect: {
        'zh-TW': '以為片假名是另一套「完全不同讀音」的音標系統。',
        'zh-CN': '以为片假名是另一套「完全不同读音」的音标系统。',
        en: 'Assuming Katakana is a separate phonetic system with completely different pronunciations.',
      },
      correct: {
        'zh-TW': '平假名與片假名是一對一完全等音的，差別在於書寫場景（外來語用片假名）。',
        'zh-CN': '平假名与片假名是一对一完全等音的，差别在于书写场景（外来语用片假名）。',
        en: 'Hiragana and Katakana map 1-to-1 to the exact same sounds; they differ only in usage context (e.g., Katakana for loanwords).',
      },
      explanation: {
        'zh-TW': '部分初學者誤以為平假名與片假名發音不同，其實「あ」和「ア」的音值完全一致，只是字形與使用用途不同。',
        'zh-CN': '部分初学者误以为平假名与片假名发音不同，其实「あ」和「ア」的音值完全一致，只是字形与使用用途不同。',
        en: 'Beginners sometimes assume Katakana has different pronunciations; in reality, phonetic values are strictly 1-to-1 equivalent.',
      },
      remedyTip: {
        'zh-TW': '記憶時將相同讀音的平假名與片假名成對對照，牢記片假名專門標記外來語即可。',
        'zh-CN': '记忆时将相同读音的平假名与片假名成对对照，牢记片假名专门标记外来语即可。',
        en: 'Study kana in parallel pairs (e.g., あ and ア) to anchor that only usage contexts differ.',
      },
    },
    {
      id: 'mis-f01-02',
      incorrect: {
        'zh-TW': '只背羅馬字拼音，忽視假名與漢字的書寫學習。',
        'zh-CN': '只背罗马字拼音，忽视假名与汉字的书写学习。',
        en: 'Memorizing only Romaji while neglecting Hiragana, Katakana, and Kanji literacy.',
      },
      correct: {
        'zh-TW': '羅馬字僅作為輸入輔助工具，日文閱讀必須依賴假名與漢字來消除同音詞與切分詞界。',
        'zh-CN': '罗马字仅作为输入辅助工具，日文阅读必须依赖假名与汉字来消除同音词与切分词界。',
        en: 'Romaji is only an input aid; real Japanese reading relies on Kana and Kanji to disambiguate homophones and mark word boundaries.',
      },
      explanation: {
        'zh-TW': '過度依賴羅馬字會導致看到真實日文書籍或標誌時完全無法閱讀，且日文同音詞極多，純羅馬字無法辨義。',
        'zh-CN': '过度依赖罗马字会导致看到真实日文书籍或标志时完全无法阅读，且日文同音词极多，纯罗马字无法辨义。',
        en: 'Exclusive reliance on Romaji prevents real-world reading literacy and leaves massive homophone ambiguities unresolved.',
      },
      remedyTip: {
        'zh-TW': '隨學習進度穩定提升後逐步減少依賴羅馬字，儘早改以平假名與片假名進行閱讀與記憶練習。',
        'zh-CN': '随学习进度稳定提升后逐步减少依赖罗马字，尽早改以平假名与片假名进行阅读与记忆练习。',
        en: 'Gradually phase out Romaji as your kana familiarity grows so you rely on native kana recognition early on.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing'],
  assessmentItems: [
    {
      id: 'q-f01-01',
      question: {
        'zh-TW': '在現代標準日語文章中，「片假名」最主要的專門職能是什麼？',
        'zh-CN': '在现代标准日语文章中，「片假名」最主要的专门职能是什么？',
        en: 'What is the primary specialized function of Katakana in modern standard Japanese orthography?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-origin',
      options: [
        {
          id: 'opt-f01-01-a',
          text: '標記外來語、外國人名地名及特定強調詞彙',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名源自楷書偏旁，在現代日語中主要用於表記源自外國的外來語、外國專有名詞及動植物名。',
            'zh-CN': '正确。片假名源自楷书偏旁，在现代日语中主要用于表记源自外国的外来语、外国专有名词及动植物名。',
            en: 'Correct. Katakana is historically and standardly employed for loanwords, foreign names, and stylistic emphasis.',
          },
        },
        {
          id: 'opt-f01-01-b',
          text: '標記句子中的所有文法助詞（如 は、を、が）',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤混淆。文法助詞（如 は、を、が）在現代日語中一律使用平假名標記，不可使用片假名。',
            'zh-CN': '错误混淆。文法助词（如 は、を、が）在现代日语中一律使用平假名标记，不可使用片假名。',
            en: 'Incorrect confusion. Grammatical particles are strictly written in Hiragana, not Katakana.',
          },
        },
        {
          id: 'opt-f01-01-c',
          text: '取代漢字用來書寫所有的名詞與動詞語幹',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤認知。名詞與用言語幹主要由漢字表記，只有外來語名詞才會使用片假名，不可顛倒主從關係。',
            'zh-CN': '错误认知。名词与用言词干主要由汉字表记，只有外来语名词才会使用片假名，不可颠倒主从关系。',
            en: 'Incorrect assumption. Kanji expresses core content stems, except for foreign loanwords.',
          },
        },
        {
          id: 'opt-f01-01-d',
          text: '專門用來標記日語固有的名詞與形容詞語幹（與平假名功能顛倒）',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤混淆。名詞與用言語幹主要由漢字表記，平假名負責詞尾變化與助詞，外來語名詞才由片假名表記。',
            'zh-CN': '错误混淆。名词与用言词干主要由汉字表记，平假名负责词尾变化与助词，外来语名词才由片假名表记。',
            en: 'Incorrect confusion. Kanji expresses core content stems, Hiragana handles inflections and particles, while Katakana transcribes loanwords.',
          },
        },
      ],
    },
    {
      id: 'q-f01-02',
      question: {
        'zh-TW': '關於平假名（ひらがな）與片假名（カタカナ）的發音關係，下列何者正確？',
        'zh-CN': '关于平假名（ひらがな）与片假名（カタカナ）的发音关系，下列何者正确？',
        en: 'Regarding the phonetic relationship between Hiragana and Katakana, which statement is accurate?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-origin',
      options: [
        {
          id: 'opt-f01-02-a',
          text: '兩者發音完全一對一對應，同一音節的平假名與片假名讀音完全相同',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。平假名與片假名在音值上嚴格對應（例如 あ 與 ア 皆發 [a]），僅字體字形與使用場景不同。',
            'zh-CN': '正确。平假名与片假名在音值上严格对应（例如 あ 与 ア 皆发 [a]），仅字体字形与使用场景不同。',
            en: 'Correct. Hiragana and Katakana possess exact 1-to-1 phonetic equivalence across all kana rows.',
          },
        },
        {
          id: 'opt-f01-02-b',
          text: '片假名只代表濁音，平假名只代表清音',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤混淆。平假名與片假名各自皆具備完整的清音、濁音與半濁音系統，兩者在音值上完全對應。',
            'zh-CN': '错误混淆。平假名与片假名各自皆具备完整的清音、浊音与半浊音系统，两者在音值上完全对应。',
            en: 'Incorrect confusion. Both scripts possess full phonetic inventories corresponding exactly to each other.',
          },
        },
        {
          id: 'opt-f01-02-c',
          text: '平假名只代表母音，片假名則專門代表子音',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤混淆。平假名與片假名都是音節文字（Mora），各自都能代表完整的「子音＋母音」或純母音。',
            'zh-CN': '错误混淆。平假名与片假名都是音节文字（Mora），各自都能代表完整的「辅音＋元音」或纯元音。',
            en: 'Incorrect confusion. Both scripts represent full moraic syllables combining consonants and vowels.',
          },
        },
        {
          id: 'opt-f01-02-d',
          text: '平假名源自西方拉丁字母，片假名源自中國古代漢字',
          isCorrect: false,
          explanation: {
            'zh-TW': '歷史起源錯誤。平假名（源自草書）與片假名（源自楷書偏旁）兩者皆源自漢字，並非源自西方拉丁字母。',
            'zh-CN': '历史起源错误。平假名（源自草书）与片假名（源自楷书偏旁）两者皆源自汉字，并非源自西方拉丁字母。',
            en: 'Historical error. Both scripts originated organically from Kanji through different calligraphic paths.',
          },
        },
      ],
    },
    {
      id: 'q-f01-03',
      question: {
        'zh-TW': '在句子「わたしはパンを食べます（我吃麵包）」中，文法助詞「は」與「を」屬於哪一種文字系統？',
        'zh-CN': '在句子「わたしはパンを食べます（我吃面包）」中，文法助词「は」与「を」属于哪一种文字系统？',
        en: 'In the sentence "わたしはパンを食べます", which script system do grammatical particles "は" and "を" belong to?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-origin',
      options: [
        {
          id: 'opt-f01-03-a',
          text: '平假名（Hiragana）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在現代日語中，文法助詞（如 は、を、に、で、が）嚴格由平假名書寫，扮演語法骨架功能。',
            'zh-CN': '正确。在现代日语中，文法助词（如 は、を、に、で、が）严格由平假名书写，扮演语法骨架功能。',
            en: 'Correct. Grammatical case particles are systematically rendered in Hiragana in modern Japanese.',
          },
        },
        {
          id: 'opt-f01-03-b',
          text: '片假名（Katakana）',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤混淆。句中的片假名是外來語名詞「パン（麵包）」，助詞「は」與「を」絕不使用片假名。',
            'zh-CN': '错误混淆。句中的片假名是外来语名词「パン（面包）」，助词「は」与「を」绝不使用片假名。',
            en: 'Incorrect confusion. "Pan" is Katakana; particles "wa" and "o" are exclusively Hiragana.',
          },
        },
        {
          id: 'opt-f01-03-c',
          text: '漢字（Kanji）',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤分類。句中的漢字是動詞語幹「食」，「は」與「を」是表音的平假名字元，並非漢字。',
            'zh-CN': '错误分类。句中的汉字是动词词干「食」，「は」与「を」是表音的平假名字元，并非汉字。',
            en: 'Incorrect classification. "Tabe" contains the Kanji root; particles are pure Hiragana.',
          },
        },
        {
          id: 'opt-f01-03-d',
          text: '羅馬字（Romaji）',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤判定。該句子完全採用日語假名與漢字書寫，完全沒有出現任何拉丁字母的羅馬字。',
            'zh-CN': '错误判定。该句子完全采用日语假名与汉字书写，完全没有出现任何拉丁字母的罗马字。',
            en: 'Incorrect determination. No Latin characters are present in this authentic sentence.',
          },
        },
      ],
    },
    {
      id: 'q-f01-04',
      question: {
        'zh-TW': '關於羅馬字（Romaji）在日語學習與現代應用中的定位，下列何者符合客觀語言學事實？',
        'zh-CN': '关于罗马字（Romaji）在日语学习与现代应用中的定位，下列何者符合客观语言学事实？',
        en: 'Regarding the status of Romaji in Japanese learning and modern usage, which conforms to objective facts?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-romaji-script',
      options: [
        {
          id: 'opt-f01-04-a',
          text: '是現代電腦/手機鍵盤輸入的核心工具，但因日語無空格分詞且同音詞眾多，無法取代假名與漢字',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。羅馬字是輸入法與國際路標的強大工具，但日常閱讀必須依賴假名與漢字消除歧義與切分詞界。',
            'zh-CN': '正确。罗马字是输入法与国际路标的强大工具，但日常阅读必须依赖假名与汉字消除歧义与切分词界。',
            en: 'Correct. Romaji powers IME input and signage, but cannot replace Kanji/Kana for parsing and disambiguation.',
          },
        },
        {
          id: 'opt-f01-04-b',
          text: '只要精通羅馬字即可完全看懂所有日本報紙與官方公文，無需學習假名',
          isCorrect: false,
          explanation: {
            'zh-TW': '嚴重誤區。日本報紙公文全部以漢字與假名混用印刷，完全不使用羅馬字，只學羅馬字將導致完全文盲。',
            'zh-CN': '严重误区。日本报纸公文全部以汉字与假名混用印刷，完全不使用罗马字，只学罗马字将导致完全文盲。',
            en: 'Severe misconception. Japanese print media does not publish in Romaji; literacy requires Kanji and Kana.',
          },
        },
        {
          id: 'opt-f01-04-c',
          text: '羅馬字是日語古代最早的原生文字，後來才演變為假名',
          isCorrect: false,
          explanation: {
            'zh-TW': '歷史起源錯誤。日語古代並無原生文字，借用漢字後衍生出假名，羅馬字是十六世紀西方交流後才傳入的轉寫系統。',
            'zh-CN': '历史起源错误。日语古代并无原生文字，借用汉字后衍生出假名，罗马字是十六世纪西方交流后才传入的转写系统。',
            en: 'Historical error. Native Japanese lacked indigenous writing; Romaji was introduced via European contact centuries later.',
          },
        },
        {
          id: 'opt-f01-04-d',
          text: '只要在正式出版品中使用羅馬字，就必須全面取代所有漢字',
          isCorrect: false,
          explanation: {
            'zh-TW': '嚴重誤解錯誤。日語出版品嚴格維持漢字假名混寫體，羅馬字僅作為輔助標記或國際索引。',
            'zh-CN': '严重误解错误。日语出版品严格维持汉字假名混写体，罗马字仅作为辅助标记或国际索引。',
            en: 'Severe misconception. Japanese orthography preserves Kanji-Kana mixed script; Romaji never supersedes Kanji in formal text.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-writing-001'],
};
