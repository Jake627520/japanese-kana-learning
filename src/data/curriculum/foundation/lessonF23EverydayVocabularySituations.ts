import { CurriculumLesson } from '../types';

export const LESSON_F23_EVERYDAY_VOCABULARY_SITUATIONS: CurriculumLesson = {
  id: 'lesson-f23-everyday-vocabulary-situations',
  displayCode: 'F23',
  curriculumOrder: 23,
  legacyIds: ['f23-practical-vocabulary-life-application', 'f23', 'lesson-f23-practical-vocabulary-life-application'],
  courseId: 'course-academy-foundations',
  slug: 'everyday-vocabulary-situations',
  title: {
    'zh-TW': '第 23 課：生活實用詞彙：街頭招牌、交通搭乘與點餐實戰',
    'zh-CN': '第 23 课：生活实用词汇：街头招牌、交通搭乘与点餐实战',
    en: 'Lesson 23: Everyday Practical Vocabulary: Street Signs, Transit & Dining',
    ja: '第23課：生活実用語彙：街頭サイン・交通利用と注文実践',
  },
  subtitle: {
    'zh-TW': '掌握日常高頻生活語彙、交通與餐廳點餐招牌認讀、實用初學會話場景應用',
    'zh-CN': '掌握日常高频生活语汇、交通与餐厅点餐招牌认读、实用初学会话场景应用',
    en: 'Master everyday high-frequency vocabulary, transit signage, café ordering, and essential practical contexts',
    ja: '日常高頻度語彙・街頭サイン・カフェ注文と基礎対話シチュエーション',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 25,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀日本日常生活高頻必備詞彙（問候、交通、餐飲、方向標誌），將假名知識轉化為實際生活溝通能力。',
      'zh-CN': '能正确认读日本日常生活高频必备词汇（问候、交通、餐饮、方向标志），将假名知识转化为实际生活沟通能力。',
      en: 'Read high-frequency practical Japanese vocabulary across daily greetings, transport, dining, and direction signs.',
    },
    {
      'zh-TW': '能在咖啡店點餐、搭車購票與自我介紹等典型初學情境中，正確認讀菜單與指標假名。',
      'zh-CN': '能在咖啡店点餐、搭车购票与自我介绍等典型初学情境中，正确认读菜单与指标假名。',
      en: 'Navigate authentic café menus, transit signs, and self-introduction phrases using acquired kana mastery.',
    },
  ],
  knowledgePointIds: [],
  kanaIds: [
    'h_ko', 'h_n', 'h_ni', 'h_chi', 'h_wa', 'h_a', 'h_ri', 'hd_ga', 'h_to', 'h_u', 'h_su', 'h_mi', 'h_ma', 'h_se',
  ],
  teachingSections: [
    {
      id: 'sec-f23-daily-transport-signs',
      title: {
        'zh-TW': '1. 日本街頭與大眾運輸公共指標認讀',
        'zh-CN': '1. 日本街头与大众运输公共指标认读',
        en: '1. Japanese Transit & Street Signage Literacy',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '當你抵達日本機場與車站時，立刻會映入眼簾的高頻平片假名標識：\n\n【方向與出入口】\n• いりぐち（入口，i-ri-gu-chi）：進站、進商場的門。\n• でぐち（出口，de-gu-chi）：出站、離場的門。\n• のりば（乗り場，no-ri-ba）：巴士/計程車/電車搭乘處。\n\n【車票與車站】\n• きっぷ（切符，ki-p-pu）：車票、乘車券（注意中文字「切手」是郵票，「切符」才是車票！）。\n• えき（駅，e-ki）：車站（如 とうきょうえき 東京駅）。\n• ちかてつ（地下鉄，chi-ka-te-tsu）：地下鐵/地鐵捷運。',
        'zh-CN': '当你抵达日本机场与车站时，立刻会映入眼帘的高频平片假名标识：\n\n【方向与出入口】\n• いりぐち（入口，i-ri-gu-chi）：进站、进商场的门。\n• でぐち（出口，de-gu-chi）：出站、离场的门。\n• のりば（乗り场，no-ri-ba）：巴士/出租车/电车搭乘处。\n\n【车票与车站】\n• きっぷ（切符，ki-p-pu）：车票、乘车券（注意中文字「切手」是邮票，「切符」才是车票！）。\n• えき（駅，e-ki）：车站（如 とうきょうえき 东京駅）。\n• ちかてつ（地下鉄，chi-ka-te-tsu）：地下铁/地铁。',
        en: 'Essential public signage: iriguchi (entrance), deguchi (exit), noriba (boarding platform), and kippu (ticket - distinct from kitte postage stamp).',
      },
    },
    {
      id: 'sec-f23-cafe-ordering-situations',
      title: {
        'zh-TW': '2. 咖啡廳與便利商店實戰點餐表達',
        'zh-CN': '2. 咖啡厅与便利商店实战点餐表达',
        en: '2. Café & Convenience Store Ordering in Practice',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '走進日本的咖啡店或便利商店，只要學會以下核心句型即可輕鬆點餐：\n\n【萬能點餐句型：[物品] ＋ をください（o kudasai）】\n• これをください（ko-re o ku-da-sa-i）：請給我這個（手指菜單上的圖片）。\n• ホットコーヒーをください（hot-to ko-o-hi-i o ku-da-sa-i）：請給我一杯熱咖啡。\n• おちゃをください（o-cha o ku-da-sa-i）：請給我綠茶。\n• みずをください（mi-zu o ku-da-sa-i）：請給我水（冷水）。\n\n【實戰禮貌心法】\n只要在句尾加上「ください（請）」或「おねがいします（拜託了）」，即使只念一個單字，店員也能完全理解你的禮貌與需求！',
        'zh-CN': '走进日本的咖啡店或便利商店，只要学会以下核心句型即可轻松点餐：\n\n【万能点餐句型：[物品] ＋ をください（o kudasai）】\n• これをください（ko-re o ku-da-sa-i）：请给我这个（手指菜单上的图片）。\n• ホットコーヒーをください（hot-to ko-o-hi-i o ku-da-sa-i）：请给我一杯热咖啡。\n• おちゃをください（o-cha o ku-da-sa-i）：请给我绿茶。\n• みずをください（mi-zu o ku-da-sa-i）：请给我水（冷水）。\n\n【实战礼貌心法】\n只要在句尾加上「ください（請）」或「おねがいします（拜託了）」，即使只念一个单字，店员也能完全理解你的礼貌与需求！',
        en: 'In Japanese cafes and convenience stores, use the universal ordering pattern `[Item] + をください (o kudasai)`:\n• これをください (`ko-re o ku-da-sa-i`): Please give me this (pointing to a menu photo).\n• ホットコーヒーをください (`hot-to ko-o-hi-i o ku-da-sa-i`): Please give me a hot coffee.\n• おちゃをください (`o-cha o ku-da-sa-i`): Please give me green tea.\n• みずをください (`mi-zu o ku-da-sa-i`): Please give me water.\nRelated survival phrases in this unit include いくらですか (How much is it?) and 出口（でぐち, exit). Ending with ください or おねがいします ensures polite, clear communication.',
      },
    },
    {
      id: 'sec-f23-self-intro-basics',
      title: {
        'zh-TW': '3. 初學自我介紹三部曲（はじめまして・～です・よろしく）',
        'zh-CN': '3. 初学自我介绍三部曲（はじめまして・～です・よろしく）',
        en: '3. Three-Step Beginner Self-Introduction',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '與新朋友或日本同事第一次見面時，標準的自我介紹公式：\n\n【第一句：開場初次見面】\n• はじめまして（ha-ji-me-ma-shi-te）：初次見面，你好。\n\n【第二句：通報姓名/身分】\n• わたしは [名字] です（wa-ta-shi wa [name] de-su）：我是……\n• がくせいです（ga-ku-se-i de-su）：我是學生。\n• かいしゃいんです（ka-i-sha-i-n de-su）：我是上班族。\n\n【第三句：收尾請多指教】\n• どうぞよろしくおねがいします（do-u-zo yo-ro-shi-ku o-ne-ga-i-shi-ma-su）：請多多指教。\n（口語簡化版：どうぞよろしく 或 よろしくおねがいします）。',
        'zh-CN': '与新朋友或日本同事第一次见面时，标准的自我介绍公式：\n\n【第一句：开场初次见面】\n• はじめまして（ha-ji-me-ma-shi-te）：初次见面，你好。\n\n【第二句：通报姓名/身分】\n• わたしは [名字] です（wa-ta-shi wa [name] de-su）：我是……\n• がくせいです（ga-ku-se-i de-su）：我是学生。\n• かいしゃいんです（ka-i-sha-i-n de-su）：我是上班族。\n\n【第三句：收尾请多指教】\n• どうぞよろしくおねがいします（do-u-zo yo-ro-shi-ku o-ne-ga-i-shi-ma-su）：请多多指教。\n（口语简化版：どうぞよろしく 或 よろしくおねがいします）。',
        en: 'The classic 3-step intro: "Hajimemashite" (Nice to meet you) -> "Watashi wa ... desu" (I am ...) -> "Douzo yoroshiku onegaishimasu" (Please treat me favorably).',
      },
    },
    {
      id: 'sec-f23-sociolinguistics-politeness',
      title: {
        'zh-TW': '4. 社會語言學：丁寧體（Desu/Masu）的初學安全邊界（選讀進階）',
        'zh-CN': '4. 社会语言学：丁宁体（Desu/Masu）的初学安全边界（选读进阶）',
        en: '4. Sociolinguistics: The Safety Boundary of Teinei-go (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '在日語溝通中，禮貌體現取決於人際距離、語境與說話態度，不能單憑句尾詞形作無語境絕對判斷：\n\n1. 丁寧語（Teinei-go，です / ます 體）：\n   • 初學者與陌生人、店員或正式場合互動時通常優先推薦使用，能提供基本得體的表達架構；但實際是否得體仍須配合用詞、請求表現（如 〜をください／おねがいします）與語氣態度。\n\n2. 常體 / 簡體（Futsu-tai）：\n   • 常見於親近親友對話，以及新聞書報陳述、字典條目、內心思考或引用語句等多種語法功能，並非只能在對晚輩說話時使用。面對服務人員或初次見面者時，直接說缺乏請求結構的短句「これだ！」常顯得唐突而不夠委婉。\n\n3. 初學推薦策略：點餐或向店員求助時，優先選用完整禮貌請求句型（如「これをください」「おねがいします」），並留意當時場合與語氣是否友善。',
        'zh-CN': '在日语沟通中，礼貌体现取决于人际距离、语境与说话态度，不能单凭句尾词形作无语境绝对判断：\n\n1. 丁宁语（Teinei-go，です / ます 体）：\n   • 初学者与陌生人、店员或正式场合互动时通常优先推荐使用，能提供基本得体的表达架构；但实际是否得体仍须配合用词、请求表现（如 〜をください／おねがいします）与语气态度。\n\n2. 常体 / 简体（Futsu-tai）：\n   • 常见于亲近亲友对话，以及新闻书报陈述、字典条目、内心思考或引用语句等多种语法功能，并非只能在对晚辈说话时使用。面对服务人员或初次见面者时，直接说缺乏请求结构的短句「これだ！」常显得唐突而不够委婉。\n\n3. 初学推荐策略：点餐或向店员求助时，优先选用完整礼貌请求句型（如「これをください」「おねがいします」），并留意当时场合与语气是否友善。',
        en: 'Sociolinguistically, beginner polite requests (e.g. "kore o kudasai" or desu/masu) are recommended with unfamiliar listeners, though politeness also depends on context and tone; plain forms have many functions beyond casual intimacy (such as reporting, quoting, and thinking).',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f23-01',
      japanese: 'いりぐち / でぐち',
      reading: 'いりぐち / でぐち',
      romaji: 'Iriguchi / Deguchi',
      meaning: {
        'zh-TW': '入口 / 出口',
        'zh-CN': '入口 / 出口',
        en: 'Entrance / Exit',
      },
      usageNote: {
        'zh-TW': '車站、商場、觀光景點最常見的公共引導方向指標。',
        'zh-CN': '车站、商场、观光景点最常见的公共引导方向指标。',
        en: 'Most ubiquitous public signage in transit and venues.',
      },
      sentence: 'でぐちはあちらです。',
      sentenceReading: 'でぐちはあちらです。',
      sentenceRomaji: 'Deguchi wa achira desu.',
      sentenceMeaning: {
        'zh-TW': '出口在那個方向。',
        'zh-CN': '出口在那个方向。',
        en: 'The exit is over there.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f23-02',
      japanese: 'きっぷ（切符）',
      reading: 'きっぷ',
      romaji: 'kippu',
      meaning: {
        'zh-TW': '車票 / 乘車券',
        'zh-CN': '车票 / 乘车券',
        en: 'ticket (train, transit)',
      },
      usageNote: {
        'zh-TW': '促音閉鎖雙寫 p：ki-p-pu，切勿與郵票（きって）混淆。',
        'zh-CN': '促音闭锁双写 p：ki-p-pu，切勿与邮票（きって）混淆。',
        en: 'Transit ticket, distinct from kitte (postage stamp).',
      },
      sentence: 'きっぷをいちまいかいます。',
      sentenceReading: 'きっぷをいちまいかいます。',
      sentenceRomaji: 'Kippu o ichimai kaimasu.',
      sentenceMeaning: {
        'zh-TW': '買一張車票。',
        'zh-CN': '买一张车票。',
        en: 'Buying one train ticket.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f23-03',
      japanese: 'これをおねがいします',
      reading: 'これをおねがいします',
      romaji: 'Kore o onegaishimasu.',
      meaning: {
        'zh-TW': '麻煩請給我這個（點餐 / 購物通用萬能句）',
        'zh-CN': '麻烦请给我这个（点餐 / 购物通用万能句）',
        en: 'Please give me this (universal ordering phrase).',
      },
      usageNote: {
        'zh-TW': '手指菜單或商品說出這句話，可用於常見的實體店面點餐或購物指物請求。',
        'zh-CN': '手指菜单或商品说出这句话，可用于常见的实体店面点餐或购物指物请求。',
        en: 'Point at a menu item or product with this phrase when ordering or requesting an item.',
      },
      sentence: 'すみません、これをおねがいします。',
      sentenceReading: 'すみません、これをおねがいします。',
      sentenceRomaji: 'Sumimasen, kore o onegaishimasu.',
      sentenceMeaning: {
        'zh-TW': '不好意思，麻煩請給我這個。',
        'zh-CN': '不好意思，麻烦请给我这个。',
        en: 'Excuse me, please give me this.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f23-04',
      japanese: 'はじめまして',
      reading: 'はじめまして',
      romaji: 'Hajimemashite.',
      meaning: {
        'zh-TW': '初次見面（初次見面標準禮貌問候）',
        'zh-CN': '初次见面（初次见面标准礼貌问候）',
        en: 'Nice to meet you (first meeting greeting).',
      },
      usageNote: {
        'zh-TW': '自我介紹的開頭第一句話，附帶微微點頭致意。',
        'zh-CN': '自我介绍的开头第一句话，附带微微点头致意。',
        en: 'Opening formula for first introductions.',
      },
      sentence: 'はじめまして、たなかです。どうぞよろしく。',
      sentenceReading: 'はじめまして、たなかです。どうぞよろしく。',
      sentenceRomaji: 'Hajimemashite, Tanaka desu. Douzo yoroshiku.',
      sentenceMeaning: {
        'zh-TW': '初次見面，我是田中。請多指教。',
        'zh-CN': '初次见面，我是田中。请多指教。',
        en: 'Nice to meet you, I am Tanaka. Pleased to meet you.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f23-05',
      japanese: 'おちゃ（お茶）',
      reading: 'おちゃ',
      romaji: 'ocha',
      meaning: {
        'zh-TW': '綠茶 / 日本茶',
        'zh-CN': '绿茶 / 日本茶',
        en: 'green tea',
      },
      usageNote: {
        'zh-TW': '拗音 cha，前面帶有美化語冠詞「お（o-）」。',
        'zh-CN': '拗音 cha，前面带有美化语冠词「お（o-）」。',
        en: 'Honorific prefix o + cha.',
      },
      sentence: 'つめたいおちゃをのみます。',
      sentenceReading: 'つめたいおちゃをのみます。',
      sentenceRomaji: 'Tsumetai ocha o nomimasu.',
      sentenceMeaning: {
        'zh-TW': '喝冰涼的綠茶。',
        'zh-CN': '喝冰凉的绿茶。',
        en: 'Drinking chilled green tea.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f23-01',
      incorrect: {
        'zh-TW': '在日語中把「切手（きって）」與「切符（きっぷ）」搞混，向車站售票員買切手',
        'zh-CN': '在日语中把「切手（きって）」与「切符（きっぷ）」搞混，向车站售票员买切手',
        en: 'Confusing "切手（きって, postage stamp）" with "切符（きっぷ, transit ticket）" at a station.',
      },
      correct: {
        'zh-TW': '記住「符（ふ/ぷ）＝ 車票券」，「手（て）＝ 貼信郵票」',
        'zh-CN': '记住「符（ふ/ぷ）＝ 车票券」，「手（て）＝ 贴信邮票」',
        en: 'Remember: "符 (ふ/ぷ) = transit ticket", while "手 (て) = postage stamp".',
      },
      explanation: {
        'zh-TW': '切手（kitte）是郵票，切符（kippu）才是交通車票。向車站店員說「きって」會引起溝通困惑。',
        'zh-CN': '切手（kitte）是邮票，切符（kippu）才是交通车票。向车站店员说「きって」会引起沟通困惑。',
        en: 'Kitte is postage stamp; kippu is transit ticket. Confusing them causes confusion.',
      },
      remedyTip: {
        'zh-TW': '口訣：搭電車要有「符（きっぷ）」，寄信要在「手（きって）」上貼郵票。',
        'zh-CN': '口诀：搭电车要有「符（きっぷ）」，寄信要在「手（きって）」上贴邮票。',
        en: 'Mnemonic: kiPpu for Platform transit, kiTte for Title mail.',
      },
    },
    {
      id: 'err-f23-02',
      incorrect: {
        'zh-TW': '在日本餐廳點餐時只說「これ！（這個！）」單字，完全不加禮貌敬語語尾',
        'zh-CN': '在日本餐厅点餐时只说「これ！（这个！）」单词，完全不加礼貌敬语语尾',
        en: 'Saying only "これ! (This!)" abruptly when ordering at a restaurant without polite phrasing.',
      },
      correct: {
        'zh-TW': '永遠加上「〜をください」或「〜をおねがいします」',
        'zh-CN': '永远加上「〜をください」或「〜をおねがいします」',
        en: 'Always add polite request phrasing such as "〜をください" or "〜をおねがいします".',
      },
      explanation: {
        'zh-TW': '單獨講「これ！」帶有命令或命令犬貓的語氣，極其不禮貌；加上「ください」能展現成人社交的文明教養。',
        'zh-CN': '单独讲「これ！」带有命令或命令犬猫的语气，极其不礼貌；加上「ください」能展现成人社交的文明教养。',
        en: 'Bluntly shouting "Kore!" sounds rude and imperious; always append "o kudasai".',
      },
      remedyTip: {
        'zh-TW': '點餐時手指菜單，溫和地說出完整語句：「これをおねがいします」。',
        'zh-CN': '点餐时手指菜单，温和地说出完整语句：「これをおねがいします」。',
        en: 'Form the habit of saying "Kore o onegaishimasu" smoothly.',
      },
    },
  ],
  practiceActivities: ['jlpt', 'review', 'shadowing'],
  assessmentItems: [
    {
      id: 'q-f23-01',
      question: {
        'zh-TW': '在日本的大型地下鐵車站中，若要尋找前往地面的「出口」，應該辨識下列哪一組平假名指標？',
        'zh-CN': '在日本的大型地下铁车站中，若要寻找前往地面的「出口」，应该辨识下列哪一组平假名指标？',
        en: 'When looking for the exit in a Japanese subway station, which hiragana signage should you identify?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f23-01-a',
          text: 'でぐち（出口，de-gu-chi）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。でぐち 意為出口，濁音 de 開頭。',
            'zh-CN': '正确。でぐち 意为出口，浊音 de 开头。',
            en: 'Correct. Deguchi means exit.',
          },
        },
        {
          id: 'opt-q-f23-01-b',
          text: 'いりぐち（入口，i-ri-gu-chi）',
          isCorrect: false,
          explanation: {
            'zh-TW': '方向顛倒錯誤。いりぐち 是入口，進入處，非出口。',
            'zh-CN': '方向颠倒错误。いりぐち 是入口，进入处，非出口。',
            en: 'Incorrect antonym. Iriguchi means entrance.',
          },
        },
        {
          id: 'opt-q-f23-01-c',
          text: 'のりば（乘車處，no-ri-ba）',
          isCorrect: false,
          explanation: {
            'zh-TW': '場所功能混淆錯誤。のりば 是搭乘月台/乘車處，非通往地面的出口。',
            'zh-CN': '场所功能混淆错误。のりば 是搭乘月台/乘车处，非通往地面的出口。',
            en: 'Incorrect platform location confusion.',
          },
        },
        {
          id: 'opt-q-f23-01-d',
          text: 'のりかえ（轉乘指示，no-ri-ka-e）',
          isCorrect: false,
          explanation: {
            'zh-TW': '站內指標功能混淆錯誤。のりかえ是指示轉乘其他鐵道路線，而非前往地面的出口「でぐち」。',
            'zh-CN': '站内指标功能混淆错误。のりかえ是指示换乘其他铁道路线，而非前往地面的出口「でぐち」。',
            en: 'Transit sign confusion. Norikae indicates line transfers, whereas deguchi marks the station exit.',
          },
        },
      ],
    },
    {
      id: 'q-f23-02',
      question: {
        'zh-TW': '在東京的咖啡店向店員點餐時，指著菜單說「麻煩請給我這個」的最得體、標準句子為何？',
        'zh-CN': '在东京的咖啡店向店员点餐时，指着菜单说「麻烦请给我这个」的最得体、标准句子为何？',
        en: 'At a Tokyo café, what is the most polite and natural sentence to say "Please give me this"?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f23-02-a',
          text: 'これをください（或 これをおねがいします）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。これ（這個）＋ を ＋ ください（請給我），是最經典且禮貌的萬能點餐表達。',
            'zh-CN': '正确。これ（这个）＋ を ＋ ください（请给我），是最经典且礼貌的万能点餐表达。',
            en: 'Correct. Kore o kudasai is standard polite dining etiquette.',
          },
        },
        {
          id: 'opt-q-f23-02-b',
          text: 'これだ！（缺乏禮貌請求句尾）',
          isCorrect: false,
          explanation: {
            'zh-TW': '語氣與請求表現不夠適宜之誤區。向陌生店員點餐時缺少「〜をください」或「〜おねがいします」等請求表現，顯得較唐突，不如使用完整溫和的禮貌請求。',
            'zh-CN': '语气与请求表现不够适宜之误区。向陌生店员点餐时缺少「〜をください」或「〜おねがいします」等请求表现，显得较唐突，不如使用完整温和的礼貌请求。',
            en: 'Inappropriate request framing. A bare assertive phrase lacks polite request structure when ordering from staff.',
          },
        },
        {
          id: 'opt-q-f23-02-c',
          text: 'ごちそうさまでした（餐後致謝）',
          isCorrect: false,
          explanation: {
            'zh-TW': '情境顛倒錯誤。這是用完餐後感謝款待的用語，點餐挑選餐點時應使用「これをください」。',
            'zh-CN': '情境颠倒错误。这是用完餐后感谢款待的用语，点餐挑选餐点时应使用「これをください」。',
            en: 'Incorrect scenario confusion. This phrase thanks for a finished meal rather than placing an order.',
          },
        },
        {
          id: 'opt-q-f23-02-d',
          text: 'いくらですか（請問多少錢）',
          isCorrect: false,
          explanation: {
            'zh-TW': '溝通意圖混淆錯誤。「いくらですか」是用來詢問商品價格，若要表達「請給我這個點餐」，應說「これをください」。',
            'zh-CN': '沟通意图混淆错误。「いくらですか」是用来询问商品价格，若要表达「请给我这个点餐」，应说「これをください」。',
            en: 'Intent confusion. Ikura desu ka asks for the price rather than ordering an item.',
          },
        },
      ],
    },
    {
      id: 'q-f23-03',
      question: {
        'zh-TW': '初次與日本朋友見面時，最常見且禮貌的自我介紹開場問候語是什麼？',
        'zh-CN': '初次与日本朋友见面时，最常见且礼貌的自我介绍开场问候语是什么？',
        en: 'When meeting someone for the first time in Japan, what is the standard polite opening greeting?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f23-03-a',
          text: 'はじめまして（初次見面，ha-ji-me-ma-shi-te）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「はじめまして」專門用於人生第一次碰面的開場白。',
            'zh-CN': '正确。「はじめまして」专门用于人生第一次碰面的开场白。',
            en: 'Correct. Hajimemashite is universally used for first-time introductions.',
          },
        },
        {
          id: 'opt-q-f23-03-b',
          text: 'おやすみなさい（晚安好夢）',
          isCorrect: false,
          explanation: {
            'zh-TW': '情境時間錯誤。這是睡前道晚安的用語，非初次見面開場白。',
            'zh-CN': '情境时间错误。这是睡前道晚安的用语，非初次见面开场白。',
            en: 'Incorrect bedtime farewell phrase.',
          },
        },
        {
          id: 'opt-q-f23-03-c',
          text: 'いただきます（開動了）',
          isCorrect: false,
          explanation: {
            'zh-TW': '用餐用語混淆錯誤。這是準備吃飯用餐前的感謝語，不能作為自我介紹開場。',
            'zh-CN': '用餐用语混淆错误。这是准备吃饭用餐前的感谢语，不能作为自我介绍开场。',
            en: 'Incorrect pre-meal phrase confusion.',
          },
        },
        {
          id: 'opt-q-f23-03-d',
          text: 'ごちそうさまでした（吃飽了謝謝招待）',
          isCorrect: false,
          explanation: {
            'zh-TW': '餐後用語混淆錯誤。這是用完餐後的致謝語，完全不符情境。',
            'zh-CN': '餐后用语混淆错误。这是用完餐后的致谢语，完全不符情境。',
            en: 'Incorrect post-meal phrase confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f23-04',
      question: {
        'zh-TW': '在日本搭乘電車或新幹線時，指稱「車票 / 乘車券」的假名拼寫與正確發音為何？',
        'zh-CN': '在日本搭乘电车或新干线时，指称「车票 / 乘车券」的假名拼写与正确发音为何？',
        en: 'What is the correct kana spelling and pronunciation for transit tickets in Japan?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f23-04-a',
          text: 'きっぷ（ki-p-pu，切符）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。切符（きっぷ）包含促音與半濁音，意為乘車票券。',
            'zh-CN': '正确。切符（きっぷ）包含促音与半浊音，意为乘车票券。',
            en: 'Correct. Kippu signifies transit ticket.',
          },
        },
        {
          id: 'opt-q-f23-04-b',
          text: 'きって（ki-t-te，切手）',
          isCorrect: false,
          explanation: {
            'zh-TW': '詞義混淆錯誤。「きって」是貼在信封上的「郵票」，非乘車票券。',
            'zh-CN': '词义混淆错误。「きって」是贴在信封上的「邮票」，非乘车票券。',
            en: 'Incorrect confusion with postage stamp (kitte).',
          },
        },
        {
          id: 'opt-q-f23-04-c',
          text: 'きつて（ki-tsu-te，未縮小的全形大字）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拼寫格式錯誤。促音必須是小字っ，不可寫成大字つ。',
            'zh-CN': '拼写格式错误。促音必须是小字っ，不可写成大字つ。',
            en: 'Incorrect full-sized tsu orthography.',
          },
        },
        {
          id: 'opt-q-f23-04-d',
          text: 'のりば（乘車處月台指標，no-ri-ba）',
          isCorrect: false,
          explanation: {
            'zh-TW': '詞彙混淆錯誤。のりば指乘車處或月台看板，「車票」本身則是「きっぷ（切符）」。',
            'zh-CN': '词汇混淆错误。のりば指乘车处或站台看板，「车票」本身则是「きっぷ（切符）」。',
            en: 'Lexical confusion. Noriba refers to a boarding platform/stop rather than the ticket (kippu).',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-practical-vocab-001'],
};
