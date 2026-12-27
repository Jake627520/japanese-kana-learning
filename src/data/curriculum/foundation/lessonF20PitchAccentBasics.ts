import { CurriculumLesson } from '../types';

export const LESSON_F20_PITCH_ACCENT_BASICS: CurriculumLesson = {
  id: 'lesson-f20-pitch-accent-basics',
  displayCode: 'F20',
  curriculumOrder: 20,
  legacyIds: ['f20-pitch-accent-four-types', 'f20', 'lesson-f20-pitch-accent-four-types'],
  courseId: 'course-academy-foundations',
  slug: 'pitch-accent-basics',
  title: {
    'zh-TW': '第 20 課：日語音高重音：四大調型與同音異義詞辨析',
    'zh-CN': '第 20 课：日语音高重音：四大调型与同音异义词辨析',
    en: 'Lesson 20: Japanese Pitch Accent: Four Core Patterns & Homophone Contrasts',
    ja: '第20課：日本語アクセント概論：4大パターンと同音異義語弁別',
  },
  subtitle: {
    'zh-TW': '掌握高低音（Pitch）本質、重音核概念、四大核心調型與「雨/飴」「橋/箸」同音詞辨析',
    'zh-CN': '掌握高低音（Pitch）本质、重音核概念、四大核心调型与「雨/饴」「桥/箸」同音词辨析',
    en: 'Master pitch vs stress, the accent kernel concept, the four core tonal patterns, and homophone disambiguation',
    ja: '高低アクセントの本質・アクセント核・4大基本パターンと同音異義語弁別',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能理解日語重音為「音高重音（Pitch Accent）」而非英語「強弱重音（Stress Accent）」，避免以放大音量或重讀喉部發音。',
      'zh-CN': '能理解日语重音为「音高重音（Pitch Accent）」而非英语「强弱重音（Stress Accent）」，避免以放大音量或重读喉部发音。',
      en: 'Understand that Japanese accent is pitch-based (fundamental frequency) rather than stress/intensity-based.',
    },
    {
      'zh-TW': '能掌握東京式重音核心（Accent Kernel）的高處驟降規律，辨識平板型（0型）、頭高型（1型）、中高型、尾高型四大基本調型輪廓。',
      'zh-CN': '能掌握东京式重音核心（Accent Kernel）的高处骤降规律，辨识平板型（0型）、头高型（1型）、中高型、尾高型四大基本调型轮廓。',
      en: 'Grasp the accent kernel drop-off mechanism and identify the four basic pitch patterns: heiban, atamadaka, nakadaka, and odaka.',
    },
    {
      'zh-TW': '能精準辨析「あめ（雨🌧️ vs 飴🍬）」與「はし（箸🥢 vs 橋🌉 vs 端）」等高頻同音詞的聲調起伏。',
      'zh-CN': '能精准辨析「あめ（雨🌧️ vs 飴🍬）」与「はし（箸🥢 vs 橋🌉 vs 端）」等高频同音词的声调起伏。',
      en: 'Accurately distinguish pitch contours of high-frequency homophone pairs such as ame (rain vs candy) and hashi (chopsticks vs bridge).',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-pitch-accent-concept',
    'kp-fnd-accent-heiban',
    'kp-fnd-accent-atamadaka',
    'kp-fnd-accent-nakadaka',
    'kp-fnd-accent-odaka',
    'kp-fnd-homophone-distinction',
  ],
  kanaIds: [
    'h_a', 'h_me', 'h_ha', 'h_shi',
  ],
  teachingSections: [
    {
      id: 'sec-f20-pitch-vs-stress',
      title: {
        'zh-TW': '1. 日語重音的本質：高低（Pitch）而不是大小聲（Stress）',
        'zh-CN': '1. 日语重音的本质：高低（Pitch）而不是大小声（Stress）',
        en: '1. The Essence of Japanese Accent: Pitch, Not Loudness',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '許多初學者最常見的發音誤區，就是把日語的重音當成英語的「強重音（Stress Accent）」——用力大聲念某個音節。但在日語中：\n\n【日語是高低音（Pitch Accent）】\n• 它的本質如同音階的高低變化（相對音高），音量維持自然均勻，主要改變聲帶振動的音高走勢。\n• 每個假名拍的節拍基礎大致等距，不因音高起伏而任意改變詞彙拍數。\n\n【入門 H/L 模型與適用界線】\n• 本課使用的 H/L 是東京式重音的相對高低入門示意，並非每拍基頻的固定物理數值。\n• 對從短語開頭示範、至少兩拍且起頭為普通拍的基本詞，頭高型常示為 H-L…，其餘基本型常示為 L-H…；重音核標示詞彙性下降的位置，平板型則無此下降核。\n• 特殊拍（如促音・撥音・長音）、母音無聲化、句子語調及前後語境都會影響實際音高實現，切勿把入門模型的頭兩拍示意當成毫無例外的聲學定律。',
        'zh-CN': '许多初学者最常见的发音误区，就是把日语的重音当成英语的「强重音（Stress Accent）」——用力大声念某个音节。但在日语中：\n\n【日语是高低音（Pitch Accent）】\n• 它的本质如同音阶的高低变化（相对音高），音量维持自然均匀，主要改变声带振动的音高走势。\n• 每个假名拍的节拍基础大致等距，不因音高起伏而任意改变词汇拍数。\n\n【入门 H/L 模型与适用界线】\n• 本课使用的 H/L 是东京式重音的相对高低入门示意，并非每拍基频的固定物理数值。\n• 对从短语开头示范、至少两拍且起头为普通拍的基本词，头高型常示为 H-L…，其余基本型常示为 L-H…；重音核标示词汇性下降的位置，平板型则无此下降核。\n• 特殊拍（如促音・拨音・长音）、元音清化、句子语调及前后语境都会影响实际音高实现，切勿把入门模型的头两拍示意当成毫无例外的声学定律。',
        en: 'H/L in this lesson is an introductory representation of relative Tokyo-accent pitch, not loudness/stress or a fixed F0 value for every mora. For basic words of at least two morae with ordinary initial morae demonstrated at phrase onset, head-accented words are commonly modeled H-L… and other basic types L-H…. A lexical accent nucleus marks a fall; unaccented words have none. Special morae, vowel devoicing, intonation, and context affect actual pitch realization—do not treat phrase-initial H/L contrast as an exceptionless acoustic law.',
      },
    },
    {
      id: 'sec-f20-four-patterns',
      title: {
        'zh-TW': '2. 東京式音高重音四大調型詳解',
        'zh-CN': '2. 东京式音高重音四大调型详解',
        en: '2. Four Fundamental Pitch Accent Patterns in Tokyo Japanese',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '東京標準音根據「重音核（下降點，下がり目）」所在的位置，將所有單詞歸納為四大調型：\n\n【1. 平板型（◎ 0型）——起步升，平順不降】\n• 輪廓：第 1 拍低，第 2 拍開始升為高，後續所有拍及「後接助詞（如 が/を）」全部保持高音，無詞彙重音核引發的下降！\n• 代表詞：さくら（櫻花，sa-ku-ra-ga 低-高-高-高）、みず（水，mi-zu-ga 低-高-高）。\n\n【2. 頭高型（① 1型）——第一拍最高，後續驟降】\n• 輪廓：第 1 拍為高音，第 2 拍立刻驟降為低音，後續助詞維持低音。\n• 代表詞：あめ（雨🌧️，a-me-ga 高-低-低）、ねこ（貓🐱，ne-ko-ga 高-低-低）。\n\n【3. 中高型（②/③等中間型）——第1拍低，中間衝高後驟降】\n• 輪廓：第 1 拍低，中間特定拍升至高音後立刻驟降，語末及助詞為低音。\n• 代表詞：たまご（雞蛋，ta-ma-go-ga 低-高-低-低，②型）、あなた（你，a-na-ta-ga 低-高-低-低，②型）。\n\n【4. 尾高型（最後一拍型）——單詞最後一拍高，助詞驟降】\n• 輪廓：單詞內部走勢與平板型完全相同（低-高-高），但一旦「接上助詞」，助詞立刻暴跌至低音！\n• 代表詞：はな（花🌸，ha-na-ga 低-高-低）、おとこ（男人👨，o-to-ko-ga 低-高-高-低）。',
        'zh-CN': '东京标准音根据「重音核（下降點，下がり目）」所在的位置，将所有单词归纳为四大调型：\n\n【1. 平板型（◎ 0型）——起步升，平顺不降】\n• 轮廓：第 1 拍低，第 2 拍开始升为高，后续所有拍及「後接助詞（如 が/を）」全部保持高音，无词汇重音核引发的下降！\n• 代表词：さくら（樱花，sa-ku-ra-ga 低-高-高-高）、みず（水，mi-zu-ga 低-高-高）。\n\n【2. 头高型（① 1型）——第一拍最高，后续骤降】\n• 轮廓：第 1 拍为高音，第 2 拍立刻骤降为低音，后续助词维持低音。\n• 代表词：あめ（雨🌧️，a-me-ga 高-低-低）、ねこ（猫🐱，ne-ko-ga 高-低-低）。\n\n【3. 中高型（②/③等中间型）——第1拍低，中间冲高后骤降】\n• 轮廓：第 1 拍低，中间特定拍升至高音后立刻骤降，语末及助词为低音。\n• 代表词：たまご（鸡蛋，ta-ma-go-ga 低-高-低-低，②型）、あなた（你，a-na-ta-ga 低-高-低-低，②型）。\n\n【4. 尾高型（最后一拍型）——单词最后一拍高，助词骤降】\n• 轮廓：单词内部走势与平板型完全相同（低-高-高），但一旦「接上助词」，助词立刻暴跌至低音！\n• 代表词：はな（花🌸，ha-na-ga 低-高-低）、おとこ（男人👨，o-to-ko-ga 低-高-高-低）。',
        en: 'Standard Tokyo Japanese has four core pitch-accent patterns (described by relative H/L steps across morae):\n1. Heiban (平板型, [0]): pitch starts low on mora 1, rises on mora 2, and stays high across the word and any attached particle (e.g., わたし [wa-ta-shi-ga: L-H-H-H], さくら [sa-ku-ra-ga: L-H-H-H]).\n2. Atamadaka (頭高型, [①]): mora 1 is highest, then drops sharply on mora 2 and stays low (e.g., あめ "rain" [a-me-ga: H-L-L], ねこ [ne-ko-ga: H-L-L]).\n3. Nakadaka (中高型, [②/③...]): starts low, rises internally, then drops after the accented mora (e.g., たまご [ta-ma-go-ga: L-H-L-L, ②], あなた [a-na-ta-ga: L-H-L-L, ②]).\n4. Odaka (尾高型, final-mora accent): matches Heiban inside the isolated word (L-H-H), but drops sharply on an attached particle (e.g., はな "flower" [ha-na-ga: L-H-L], おとこ [o-to-ko-ga: L-H-H-L]).',
      },
    },
    {
      id: 'sec-f20-homophone-drills',
      title: {
        'zh-TW': '3. 關鍵高頻同音異義詞辨析實戰',
        'zh-CN': '3. 关键高频同音异义词辨析实战',
        en: '3. Homophone Disambiguation Drills',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': '在日語日常溝通中，重音調型直接承擔了區分詞義的決定性任務：\n\n【案例一：あめ（雨 vs 糖果）】\n• あめ（① 頭高型，高-低）：雨（あ高 め低，天上下雨 🌧️）。例：あめがふります（下雨）。\n• あめ（◎ 平板型，低-高）：飴（あ低 め高，甜甜的糖果 🍬）。例：あめをたべます（吃糖果）。\n\n【案例二：はし（筷子 vs 橋 vs 邊緣）】\n• はし（① 頭高型，高-低）：箸（筷子 🥢）。例：はしでたべます（用筷子吃）。\n• はし（② 尾高型，低-高[助詞低]）：橋（橋樑 🌉）。例：はしをわたります（過橋）。\n• はし（◎ 平板型，低-高[助詞高]）：端（路邊/角落）。例：はしをあるきます（走在路邊）。\n\n【初學秘訣】\n日常初學請勿感到壓力！只要掌握「雨🌧️頭高、糖果🍬平順；筷子🥢頭高、橋樑🌉後降」，即可建立日常高頻基礎詞彙的辨義方向（實務溝通仍須配合句調與語境）！',
        'zh-CN': '在日语日常沟通中，重音调型直接承担了区分词义的决定性任务：\n\n【案例一：あめ（雨 vs 糖果）】\n• あめ（① 头高型，高-低）：雨（あ高 め低，天上下雨 🌧️）。例：あめがふります（下雨）。\n• あめ（◎ 平板型，低-高）：饴（あ低 め高，甜甜的糖果 🍬）。例：あめをたべます（吃糖果）。\n\n【案例二：はし（筷子 vs 桥 vs 边缘）】\n• はし（① 头高型，高-低）：箸（筷子 🥢）。例：はしでたべます（用筷子吃）。\n• はし（② 尾高型，低-高[助词低]）：桥（桥梁 🌉）。例：はしをわたります（过桥）。\n• はし（◎ 平板型，低-高[助词高]）：端（路边/角落）。例：はしをあるきます（走在路边）。\n\n【初学秘诀】\n日常初学请勿感到压力！只要掌握「雨🌧️头高、糖果🍬平顺；筷子🥢头高、桥梁🌉后降」，即可建立日常高频基础词汇的辨义方向（实务沟通仍须配合句调与语境）！',
        en: 'Pitch-accent patterns distinguish everyday homophones:\n• あめ (ame): ① Atamadaka (H-L) = 雨 (rain, あめがふります) vs ◎ Heiban (L-H) = 飴 (candy, あめをたべます).\n• はし (hashi): ① Atamadaka (H-L) = 箸 (chopsticks, はしでたべます) vs ② Odaka (L-H-[L]) = 橋 (bridge, はしをわたります) vs ◎ Heiban (L-H-[H]) = 端 (edge, はしをあるきます).\n• かき (kaki): ① Atamadaka = 牡蠣 (oyster) vs ◎ Heiban = 柿 (persimmon).\nRemembering high-frequency pairs provides practical direction while real-world comprehension still relies on sentence intonation and context.',
      },
    },
    {
      id: 'sec-f20-phonological-acoustics',
      title: {
        'zh-TW': '4. 聲學語音學與重音核深層原理（選讀進階）',
        'zh-CN': '4. 声学语音学与重音核深层原理（选读进阶）',
        en: '4. Laboratory Acoustic Phonology & Accent Kernel Theory (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '在現代日語實驗語音學（Experimental Phonetics）中，音高重音由基頻（F0, Fundamental Frequency）決定：\n\n1. 重音核（Accent Kernel / 下がり目）：\n   • 標記為圈號內數字（如 [①], [②]）。數字代表「第幾拍之後音高驟降」。\n   • 平板型標記為 [0]，代表「該詞無重音核」，基頻維持在高音平原（Pitch Plateau），後接格助詞不引起基頻下傾。\n\n2. 尾高型與平板型的本質區別：\n   • 在孤立發音時，「はな（花，尾高）」與「はな（鼻，平板）」的音頻曲線極其相似（皆為低到高）。\n   • 只有在後接格助詞（如 主格 が）時，尾高型的重音核發揮作用，使「が」產生明顯的基頻下降；而平板型後接的「が」則無此詞彙性下降。\n\n3. 方言對比（東京式 vs 京阪式）：\n   • 關西京阪式重音擁有獨立完備的調音系統，不僅有音高下降核（Accent Kernel），更有「高起式」與「低起式」之音韻對立（例如「雨」在東京為①型頭高[高-低]，在關西則為低起高走的調型）。\n   • 坊間常有「關西腔就是東京腔完全顛倒」的說法，這是不符合現代語言學的過度簡化。京阪式是二維多調型的完備體系，初學者應以標準日語（東京共通語）為首要基準，待基礎穩固後再探索方言豐富色彩。',
        'zh-CN': '在现代日语实验语音学（Experimental Phonetics）中，音高重音由基频（F0, Fundamental Frequency）决定：\n\n1. 重音核（Accent Kernel / 下がり目）：\n   • 标记为圈号内数字（如 [①], [②]）。数字代表「第几拍之后音高骤降」。\n   • 平板型标记为 [0]，代表「该词无重音核」，基频维持在高音平原（Pitch Plateau），后接格助词不引起基频下倾。\n\n2. 尾高型与平板型的本质区别：\n   • 在孤立发音时，「はな（花，尾高）」与「はな（鼻，平板）」的音频曲线极其相似（皆为低到高）。\n   • 只有在后接格助词（如 主格 が）时，尾高型的重音核发挥作用，使「が」产生明显的基频下降；而平板型后接的「が」则无此词汇性下降。\n\n3. 方言对比（东京式 vs 京坂式）：\n   • 关西京坂式重音拥有独立完备的调音系统，不仅有音高下降核（Accent Kernel），更有「高起式」与「低起式」之音韵对立（例如「雨」在东京为①型头高[高-低]，在关西则为低起高走的调型）。\n   • 坊间常有「关西腔就是东京腔完全颠倒」的说法，这是不符合现代语言学的过度简化。京坂式是二维多调型的完备体系，初学者应以标准日语（东京共通语）为首要基准，待基础稳固后再探索方言丰富色彩。',
        en: 'In experimental phonetics, pitch accent is governed by Fundamental Frequency (F0) contours (Hz):\n1. Accent Kernel (下がり目): marked by circled numbers ([①], [②]) indicating the mora after which F0 drops sharply; [0] (Heiban) has no lexical pitch drop.\n2. Odaka vs Heiban: in isolation, はな (flower, Odaka) and はな (nose, Heiban) have similar F0 curves; only when followed by a case particle such as が does Odaka trigger a lexical F0 drop.\n3. Dialect Comparison (Tokyo vs Keihan/Kansai): Kansai Keihan pitch accent has an independent 2-dimensional system (both accent kernel and high-start vs low-start registers; e.g. 雨 in Tokyo is ① H-L, whereas in Kansai it is low-start rising). Reducing Kansai to "the exact opposite of Tokyo" is an oversimplification; beginners should anchor on Standard Tokyo Japanese first.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f20-01',
      japanese: 'あめ（雨）',
      reading: 'あめ',
      romaji: 'ame',
      meaning: {
        'zh-TW': '雨（頭高型 ①，高-低）',
        'zh-CN': '雨（头高型 ①，高-低）',
        en: 'rain (atamadaka, high-low)',
      },
      usageNote: {
        'zh-TW': '第 1 拍「あ」高，第 2 拍「め」低。',
        'zh-CN': '第 1 拍「あ」高，第 2 拍「め」低。',
        en: 'High on first mora, drops on second.',
      },
      sentence: 'きょうはあめがふっています。',
      sentenceReading: 'きょうはあめがふっています。',
      sentenceRomaji: 'Kyou wa ame ga futte imasu.',
      sentenceMeaning: {
        'zh-TW': '今天正在下雨。',
        'zh-CN': '今天正在下雨。',
        en: 'It is raining today.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f20-02',
      japanese: 'あめ（飴）',
      reading: 'あめ',
      romaji: 'ame',
      meaning: {
        'zh-TW': '糖果（平板型 ◎，低-高）',
        'zh-CN': '糖果（平板型 ◎，低-高）',
        en: 'candy (heiban, low-high)',
      },
      usageNote: {
        'zh-TW': '第 1 拍「あ」低，第 2 拍「め」高，後接助詞維持高。',
        'zh-CN': '第 1 拍「あ」低，第 2 拍「め」高，后接助词维持高。',
        en: 'Low on first mora, rises on second and stays high.',
      },
      sentence: 'あまいあめをたべます。',
      sentenceReading: 'あまいあめをたべます。',
      sentenceRomaji: 'Amai ame o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃甜甜的糖果。',
        'zh-CN': '吃甜甜的糖果。',
        en: 'Eating sweet candy.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f20-03',
      japanese: 'はし（箸）',
      reading: 'はし',
      romaji: 'hashi',
      meaning: {
        'zh-TW': '筷子（頭高型 ①，高-低）',
        'zh-CN': '筷子（头高型 ①，高-低）',
        en: 'chopsticks (atamadaka, high-low)',
      },
      usageNote: {
        'zh-TW': '第 1 拍「は」高，第 2 拍「し」低。',
        'zh-CN': '第 1 拍「は」高，第 2 拍「し」低。',
        en: 'High on first mora, low on second.',
      },
      sentence: 'はしでごはんをたべます。',
      sentenceReading: 'はしでごはんをたべます。',
      sentenceRomaji: 'Hashi de gohan o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '用筷子吃飯。',
        'zh-CN': '用筷子吃饭。',
        en: 'Eating a meal with chopsticks.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f20-04',
      japanese: 'はし（橋）',
      reading: 'はし',
      romaji: 'hashi',
      meaning: {
        'zh-TW': '橋樑（尾高型 ②，低-高[助詞低]）',
        'zh-CN': '桥梁（尾高型 ②，低-高[助词低]）',
        en: 'bridge (odaka, low-high with drop on particle)',
      },
      usageNote: {
        'zh-TW': '單獨念低-高，後接助詞（如 を/が）時助詞驟降為低音。',
        'zh-CN': '单独念低-高，后接助词（如 を/が）时助词骤降为低音。',
        en: 'Low-high alone, drops on attached particle.',
      },
      sentence: 'ながいはしをわたります。',
      sentenceReading: 'ながいはしをわたります。',
      sentenceRomaji: 'Nagai hashi o watarimasu.',
      sentenceMeaning: {
        'zh-TW': '穿過長長的橋樑。',
        'zh-CN': '穿过长长的桥梁。',
        en: 'Crossing a long bridge.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f20-05',
      japanese: 'さくら（桜）',
      reading: 'さくら',
      romaji: 'sakura',
      meaning: {
        'zh-TW': '櫻花（平板型 ◎，低-高-高）',
        'zh-CN': '樱花（平板型 ◎，低-高-高）',
        en: 'cherry blossom (heiban, low-high-high)',
      },
      usageNote: {
        'zh-TW': '第 1 拍低，後續拍與助詞皆平穩維持高音。',
        'zh-CN': '第 1 拍低，后续拍与助词皆平稳维持高音。',
        en: 'First mora low, subsequent morae and particles stay high.',
      },
      sentence: 'こうえんのさくらがきれいですね。',
      sentenceReading: 'こうえんのさくらがきれいですね。',
      sentenceRomaji: 'Kouen no sakura ga kirei desu ne.',
      sentenceMeaning: {
        'zh-TW': '公園的櫻花真漂亮呢。',
        'zh-CN': '公园的樱花真漂亮呢。',
        en: 'The cherry blossoms in the park are lovely.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f20-01',
      incorrect: {
        'zh-TW': '把日語重音當成英語強重音，用力吼叫加重音量',
        'zh-CN': '把日语重音当作英语强重音，用力吼叫加重音量',
        en: 'Treating Japanese pitch accent as English stress accent by increasing volume.',
      },
      correct: {
        'zh-TW': '保持整體音量均勻，僅像哼歌一樣轉換聲帶音高（高音與低音）',
        'zh-CN': '保持整体音量均匀，仅像哼歌一样转换声带音高（高音与低音）',
        en: 'Keep volume even and shift only pitch height (High vs. Low), as if humming a melody.',
      },
      explanation: {
        'zh-TW': '日語是音高重音（Pitch Accent），強烈加大音量或重重頓擊會破壞等時節奏與自然日語語感。',
        'zh-CN': '日语是音高重音（Pitch Accent），强烈加大音量或重重顿击会破坏等时节奏与自然日语语感。',
        en: 'Japanese relies on pitch modulation, not dynamic volume pounding.',
      },
      remedyTip: {
        'zh-TW': '練習時輕輕哼唱音階，感受「音高」而非「聲量」的差別。',
        'zh-CN': '练习时轻轻哼唱音阶，感受「音高」而非「声量」的差别。',
        en: 'Hum the pitch melody lightly instead of stressing vocal force.',
      },
    },
    {
      id: 'err-f20-02',
      incorrect: {
        'zh-TW': '只孤立練習單詞，不接助詞，導致無法分辨尾高型與平板型',
        'zh-CN': '只孤立练习单词，不接助词，导致无法分辨尾高型与平板型',
        en: 'Practicing words in isolation without particles, making Odaka (tail-high) and Heiban (flat) indistinguishable.',
      },
      correct: {
        'zh-TW': '在單詞後帶上助詞「が」或「を」一起朗讀，以助詞音高確認是否驟降',
        'zh-CN': '在单词后带上助词「が」或「を」一起朗读，以助词音高确认是否骤降',
        en: 'Practice words followed by a particle like "が" or "を" to hear whether the pitch drops on the particle.',
      },
      explanation: {
        'zh-TW': '尾高型與平板型在單詞本體音高走勢完全相同，決定性的分水嶺在於後接助詞是否驟降。',
        'zh-CN': '尾高型与平板型在单词本体音高走势完全相同，决定性的分水岭在于后接助词是否骤降。',
        en: 'Tail-high and flat nouns sound identical in isolation; the attached particle reveals the drop.',
      },
      remedyTip: {
        'zh-TW': '練習朗讀「はな(花)が」與「はな(鼻)が」，感受「花が」在助詞降下的落差感。',
        'zh-CN': '练习朗读「はな(花)が」与「はな(鼻)が」，感受「花が」在助词降下的落差感。',
        en: 'Compare "hana(flower) ga" (drops) with "hana(nose) ga" (stays flat).',
      },
    },
  ],
  practiceActivities: ['shadowing', 'jlpt'],
  assessmentItems: [
    {
      id: 'q-f20-01',
      question: {
        'zh-TW': '日語標準語的重音本質主要依靠何種語音要素來區分詞義？',
        'zh-CN': '日语标准语的重音本质主要依靠何种语音要素来区分词义？',
        en: 'What acoustic feature primarily characterizes pitch accent in standard Tokyo Japanese?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-pitch-accent-concept',
      options: [
        {
          id: 'opt-q-f20-01-a',
          text: '音高的起伏轉換（高音與低音的頻率差別，Pitch Accent）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語屬於音高重音語言，依靠聲帶振動頻率的高低階梯變化來區分語義與調型。',
            'zh-CN': '正确。日语属于音高重音语言，依靠声带振动频率的高低阶梯变化来区分语义与调型。',
            en: 'Correct. Japanese relies on fundamental frequency (pitch) contrasts.',
          },
        },
        {
          id: 'opt-q-f20-01-b',
          text: '音量的大聲與小聲（強弱重音，Stress Accent）',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念嚴重混淆錯誤。英語等語言依靠強弱重音，日語各拍音量維持均勻，絕非強弱重音。',
            'zh-CN': '概念严重混淆错误。英语等语言依靠强弱重音，日语各拍音量维持均匀，绝非强弱重音。',
            en: 'Incorrect confusion with stress accent languages.',
          },
        },
        {
          id: 'opt-q-f20-01-c',
          text: '說話速度的任意忽快忽慢',
          isCorrect: false,
          explanation: {
            'zh-TW': '律動本質錯誤。日語保持拍數等時性（Mora Isochrony），速度不可任意忽快忽慢。',
            'zh-CN': '律动本质错误。日语保持拍数等时性（Mora Isochrony），速度不可任意忽快忽慢。',
            en: 'Incorrect violation of moraic rhythm.',
          },
        },
        {
          id: 'opt-q-f20-01-d',
          text: '音節的長度是否被刻意拉長三倍',
          isCorrect: false,
          explanation: {
            'zh-TW': '語音要素混淆。日語依賴音高（Pitch）起伏區分詞義，各拍長度保持均等，並非靠拉長時長。',
            'zh-CN': '语音要素混淆。日语依赖音高（Pitch）起伏区分词义，各拍长度保持均等，并非靠拉长时长。',
            en: 'Feature confusion. Japanese relies on fundamental frequency (pitch), maintaining equal beat durations.',
          },
        },
      ],
    },
    {
      id: 'q-f20-02',
      question: {
        'zh-TW': '東京標準語中，單詞「あめ」在採用「頭高型（①型，第1拍高、第2拍驟降為低）」發音時，所代表的意義是什麼？',
        'zh-CN': '东京标准语中，单词「あめ」在采用「头高型（①型，第1拍高、第2拍骤降为低）」发音时，所代表的意义是什么？',
        en: 'In Tokyo standard Japanese, what does "あめ" mean when pronounced in pattern 1 (atamadaka, high-low)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-homophone-distinction',
      options: [
        {
          id: 'opt-q-f20-02-a',
          text: '雨（天上下雨 🌧️）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。頭高型「あめ（高-低）」代表雨水；平板型「あめ（低-高）」才代表糖果。',
            'zh-CN': '正确。头高型「あめ（高-低）」代表雨水；平板型「あめ（低-高）」才代表糖果。',
            en: 'Correct. High-low signifies rain; low-high signifies candy.',
          },
        },
        {
          id: 'opt-q-f20-02-b',
          text: '飴（含在嘴裡的糖果 🍬）',
          isCorrect: false,
          explanation: {
            'zh-TW': '同音詞調型混淆錯誤。糖果在東京語中是「平板型（0型，低-高）」，不可讀成頭高型。',
            'zh-CN': '同音词调型混淆错误。糖果在东京语中是「平板型（0型，低-高）」，不可读成头高型。',
            en: 'Incorrect pitch contour. Candy is heiban (pattern 0, low-high).',
          },
        },
        {
          id: 'opt-q-f20-02-c',
          text: '天空中的星星 ✨',
          isCorrect: false,
          explanation: {
            'zh-TW': '詞彙對應錯誤。星星是「ほし」，與「あめ」無關。',
            'zh-CN': '词汇对应错误。星星是「ほし」，与「あめ」无关。',
            en: 'Lexical error. Star is hoshi, unrelated to ame.',
          },
        },
        {
          id: 'opt-q-f20-02-d',
          text: '盛開的花朵 🌸',
          isCorrect: false,
          explanation: {
            'zh-TW': '詞彙對應錯誤。花朵是「はな」，與「あめ」無關。',
            'zh-CN': '词汇对应错误。花朵是「はな」，与「あめ」无关。',
            en: 'Lexical error. Flower is hana, unrelated to ame.',
          },
        },
      ],
    },
    {
      id: 'q-f20-03',
      question: {
        'zh-TW': '在本課短語開頭、起頭為普通拍且至少兩拍的名詞入門示意中，平板型（◎ 0型）的特徵是什麼？',
        'zh-CN': '在本课短语开头、起头为普通拍且至少两拍的名词入门示意中，平板型（◎ 0型）的特征是什么？',
        en: 'In this lesson’s phrase-initial model for nouns of at least two ordinary morae, what characterizes unaccented (pattern 0) words?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-accent-heiban',
      options: [
        {
          id: 'opt-q-f20-03-a',
          text: '常示為低起後升高；詞內沒有詞彙重音核引發的下降，接助詞時也不出現尾高型那種詞彙性下降',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在普通拍入門模型中，平板型無詞彙重音核，短語開頭常示為低起升高並平順延續至後接助詞（實務音高仍受語調影響）。',
            'zh-CN': '正确。在普通拍入门模型中，平板型无词汇重音核，短语开头常示为低起升高并平顺延续至后接助词（实务音高仍受语调影响）。',
            en: 'Correct. They are commonly modeled as starting low and rising, with no lexical accent fall in the word or the odaka-type fall onto the following particle.',
          },
        },
        {
          id: 'opt-q-f20-03-b',
          text: '第 1 拍高，後續所有拍驟降為低（誤將平板型與頭高型混淆）',
          isCorrect: false,
          explanation: {
            'zh-TW': '調型特徵混淆。第 1 拍高、第 2 拍驟降是「頭高型（①型）」的特徵，平板型在本課普通拍模型中第 1 拍示為低音。',
            'zh-CN': '调型特征混淆。第 1 拍高、第 2 拍骤降是「头高型（①型）」的特征，平板型在本课普通拍模型中第 1 拍示为低音。',
            en: 'Contour confusion. Pattern 1 starts high and drops; pattern 0 is modeled starting low without a lexical fall.',
          },
        },
        {
          id: 'opt-q-f20-03-c',
          text: '後接助詞時音高必須出現詞彙性驟降',
          isCorrect: false,
          explanation: {
            'zh-TW': '調型特徵混淆錯誤。後接助詞出現詞彙性下降是「尾高型」的特徵，平板型無詞彙重音核。',
            'zh-CN': '调型特征混淆错误。后接助词出现词汇性下降是「尾高型」的特征，平板型无词汇重音核。',
            en: 'Incorrect confusion with odaka (tail-high) pattern.',
          },
        },
        {
          id: 'opt-q-f20-03-d',
          text: '第 1 拍與第 2 拍皆為低音，至第 3 拍才突然拔高（依本課普通拍模型）',
          isCorrect: false,
          explanation: {
            'zh-TW': '在本題限定的普通拍入門模型中，以 L-H… 表示平板型較合適；若第 2 拍為特殊拍或語境不同，實際上升位置可能改變，不能泛稱前兩拍同低在日語中絕對不可能。',
            'zh-CN': '在本题限定的普通拍入门模型中，以 L-H… 表示平板型较合适；若第 2 拍为特殊拍或语境不同，实际上升位置可能改变，不能泛称前两拍同低在日语中绝对不可能。',
            en: 'L-H… represents the unaccented pattern in the ordinary-mora model specified here. Special second morae or a different context may shift the actual rise, so the first two morae are not universally required to differ.',
          },
        },
      ],
    },
    {
      id: 'q-f20-04',
      question: {
        'zh-TW': '若要準確區分單獨念時發音曲線相同的「尾高型」與「平板型」名詞，最有效的驗證方法是什麼？',
        'zh-CN': '若要准确区分单独念时发音曲线相同的「尾高型」与「平板型」名词，最有效的验证方法是什么？',
        en: 'What is the most effective diagnostic method to distinguish Odaka (tail-high) from Heiban (flat) nouns?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-accent-odaka',
      options: [
        {
          id: 'opt-q-f20-04-a',
          text: '在單詞後面加上助詞（如 が/を）一起念：尾高型的助詞會驟降為低音，平板型助詞維持高音',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。尾高型的重音核位於詞末，接上助詞時引發音高驟降；平板型無核，助詞延續高音。',
            'zh-CN': '正确。尾高型的重音核位于词末，接上助词时引发音高骤降；平板型无核，助词延续高音。',
            en: 'Correct. Adding a particle demonstrates whether the accent kernel triggers a subsequent drop.',
          },
        },
        {
          id: 'opt-q-f20-04-b',
          text: '單獨念誦時放大音量，看哪個單詞聽起來比較響亮',
          isCorrect: false,
          explanation: {
            'zh-TW': '音量與音高混淆。日語重音為音高重音而非強弱重音，放大音量無法判斷重音核。',
            'zh-CN': '音量与音高混淆。日语重音为音高重音而非强弱重音，放大音量无法判断重音核。',
            en: 'Acoustic confusion. Japanese pitch accent is defined by frequency, not decibel loudness.',
          },
        },
        {
          id: 'opt-q-f20-04-c',
          text: '將單詞的所有母音全部無聲化進行耳語測試',
          isCorrect: false,
          explanation: {
            'zh-TW': '無聲化誤導錯誤。母音無聲化會使聲帶停止振動，反而喪失基頻音高資訊，無法辨析重音。',
            'zh-CN': '清化误导错误。元音清化会使声带停止振动，反而丧失基频音高信息，无法辨析重音。',
            en: 'Devoicing misconception. Devoicing eliminates fundamental frequency, making pitch inaudible.',
          },
        },
        {
          id: 'opt-q-f20-04-d',
          text: '只看假名文字的筆劃多寡來推斷重音核位置',
          isCorrect: false,
          explanation: {
            'zh-TW': '文字與語音混淆。假名是表音字母，文字筆畫與單詞的重音型態毫無關聯。',
            'zh-CN': '文字与语音混淆。假名是表音字母，文字笔画与单词的重音型态毫无关联。',
            en: 'Orthography confusion. Kana stroke counts have zero relation to pitch accent kernels.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-pitch-accent-001'],
};
