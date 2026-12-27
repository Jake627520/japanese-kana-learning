import { CurriculumLesson } from '../types';

export const LESSON_F22_LISTENING_BASIC_SHADOWING: CurriculumLesson = {
  id: 'lesson-f22-listening-basic-shadowing',
  displayCode: 'F22',
  curriculumOrder: 22,
  legacyIds: ['f22-perception-shadowing-workshop', 'f22', 'lesson-f22-perception-shadowing-workshop'],
  courseId: 'course-academy-foundations',
  slug: 'listening-basic-shadowing',
  title: {
    'zh-TW': '第 22 課：影子跟讀工作坊：微延遲聽覺反饋與日常寒暄語感',
    'zh-CN': '第 22 课：影子跟读工作坊：微延迟听觉反馈与日常寒暄语感',
    en: 'Lesson 22: Shadowing Workshop: Micro-Delay Auditory Feedback & Daily Greeting Fluency',
    ja: '第22課：シャドーイング演習：微小遅延聴覚フィードバックと挨拶語感',
  },
  subtitle: {
    'zh-TW': '掌握聽辨理解、同步微延遲鏡像跟讀、慢速與常速雙軌訓練與自我發音比對閉環',
    'zh-CN': '掌握听辨理解、同步微延迟镜像跟读、慢速与常速双轨训练与自我发音比对闭环',
    en: 'Master auditory perception, real-time mirror tracking, dual-speed training, and self-monitoring loop',
    ja: '微小遅延シャドーイング・低速/通常速デュアルトラック・現地音声比較と聴覚フィードバック',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 25,
  canDoObjectives: [
    {
      'zh-TW': '能掌握影子跟讀（Shadowing）「如影隨形、同步鏡像跟讀」的操作核心（聆聽、理解、模仿、逐步跟讀、自我比較），擺脫依賴文字視讀的發音習慣。',
      'zh-CN': '能掌握影子跟读（Shadowing）「如影随形、同步镜像跟读」的操作核心（聆听、理解、模仿、逐步跟读、自我比较），摆脱依赖文字视读的发音习惯。',
      en: 'Master the core five-step shadowing methodology (listen, comprehend, imitate, progressive tracking, self-comparison), decoupling pronunciation from text dependency.',
    },
    {
      'zh-TW': '能透過慢速（0.8x）與常速（1.0x）雙軌訓練，掌握自然日語的拍數等時性、抑揚頓挫與語末語調。',
      'zh-CN': '能通过慢速（0.8x）与常速（1.0x）双轨训练，掌握自然日语的拍数等时性、抑扬顿挫与语末语调。',
      en: 'Master moraic timing, intonation, and sentence-final pitch through slow and normal speed audio tracking.',
    },
    {
      'zh-TW': '能利用自我發音聽覺回放比對，自覺辨識發音偏差並建立即時聽說回饋閉環。',
      'zh-CN': '能利用自我发音听觉回放比对，自觉辨识发音偏差并建立即时听说回馈闭环。',
      en: 'Utilize self-recording and playback comparison to self-monitor pronunciation deviations.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-perception-shadowing',
  ],
  kanaIds: [
    'h_a', 'h_ri', 'hd_ga', 'h_to', 'h_u', 'h_ko', 'h_n', 'h_ni', 'h_chi', 'h_wa',
  ],
  teachingSections: [
    {
      id: 'sec-f22-what-is-shadowing',
      title: {
        'zh-TW': '1. 什麼是影子跟讀（Shadowing）？為何它是語感之王？',
        'zh-CN': '1. 什么是影子跟读（Shadowing）？为何它是语感之王？',
        en: '1. What is Shadowing? The Royal Road to Authentic Fluency',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '「影子跟讀（シャドーイング，Shadowing）」原本是同聲傳譯員（口譯員）的專業訓練手法：\n\n【影子跟讀的操作定義】\n• 核心是「理解詞義後不依賴文字、專注聆聽音軌」，在聽見語音開口後以自己負擔得了的短延遲緊隨發聲模仿（一般教學法常建議使用自然母語語音；本課程實際練習音檔採用合成 VOICEVOX 語音，非真人母語錄音，亦未經合格母語者發音認證或自動化聲學評測）。\n• 常見五階學習路徑（可依程度搭配四步節奏調整）：\n  1. 純聽感知（Blind Listening）：先不看文字專注聽 2–3 遍，掌握語句停頓與音高走勢。\n  2. 對稿理解（Synchronous Reading）：對照假名原稿小聲同步確認字音與語意。\n  3. 慢速跟讀（Slow Delay Shadowing，如 0.8x）：移開視線不看稿，以可負荷之個人化短延遲（無固定毫秒或單拍及格限制）同步模仿節奏。\n  4. 常速跟讀（1.0x Full Shadowing）：挑戰原速音訊，建立流暢口型轉換。\n  5. 自我比對（Self-Comparison）：錄音回聽並對照原聲微調。\n\n【傳統朗讀 vs 影子跟讀的教學差別】\n1. 傳統看字朗讀：高度依賴視覺文字提示，常容易只顧著逐字辨識假名而忽略真實語流節奏與抑揚。\n2. 影子跟讀：減少文字視覺干擾，把注意力集中在聽覺節奏與語調模仿上，幫助耳朵與發音肌肉建立協調。',
        'zh-CN': '「影子跟读（シャドーイング，Shadowing）」原本是同声传译员（口译员）的专业训练手法：\n\n【影子跟读的操作定义】\n• 核心是「理解词义后不依赖文字、专注聆听音轨」，在听见语音开口后以自己负担得了的短延迟紧随发声模仿（一般教学法常建议使用自然母语语音；本课程实际练习音档采用合成 VOICEVOX 语音，非真人母语录音，亦未经合格母语者发音认证或自动化声学评测）。\n• 常见五阶学习路径（可依程度搭配四步节奏调整）：\n  1. 纯听感知（Blind Listening）：先不看文字专注听 2–3 遍，掌握语句停顿与音高走势。\n  2. 对稿理解（Synchronous Reading）：对照假名原稿小声同步确认字音与语意。\n  3. 慢速跟读（Slow Delay Shadowing，如 0.8x）：移开视线不看稿，以可负荷之个性化短延迟（无固定毫秒或单拍及格限制）同步模仿节奏。\n  4. 常速跟读（1.0x Full Shadowing）：挑战原速音讯，建立流畅口型转换。\n  5. 自我比对（Self-Comparison）：录音回听并对照原声微调。\n\n【传统朗读 vs 影子跟读的教学差别】\n1. 传统看字朗读：高度依赖视觉文字提示，常容易只顾着逐字辨识假名而忽略真实语流节奏与抑扬。\n2. 影子跟读：减少文字视觉干扰，把注意力集中在听觉节奏与语调模仿上，帮助耳朵与发音肌肉建立协调。',
        en: 'Shadowing (シャドーイング) originated in simultaneous interpreter training:\n• Core definition: after confirming word meanings, listen without relying on text and echo the audio at a comfortable short delay.\n• Five-step workflow: (1) Blind Listening (2–3 passes for rhythm and pitch); (2) Synchronous Reading (quietly verify script and meaning); (3) Slow Shadowing (e.g. 0.7x/0.8x time-stretched playback at a comfortable delay, with no rigid millisecond cutoff); (4) Full-Speed Shadowing (1.0x); (5) Self-Comparison (record and compare).\n• Note on Audio: lesson practice clips use synthesized VOICEVOX speech audio (not human-native speech or automated acoustic certification). Unlike reading aloud from text, shadowing reduces visual interference so your ear and articulators coordinate directly.',
      },
    },
    {
      id: 'sec-f22-four-step-method',
      title: {
        'zh-TW': '2. 零基礎初學者漸進練習指引（理解、短句、重複）',
        'zh-CN': '2. 零基础初学者渐进练习指引（理解、短句、重复）',
        en: '2. Beginner Progressive Practice Guide (Comprehension, Short Phrases, Repetition)',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': '初學者練習影子跟讀時，以「先聽懂短句、再分段重複」為原則：\n\n【階段一：盲聽與對稿確認（Blind Listening -> Script Check）】\n• 先不看稿盲聽 2–3 遍感受停頓與高低走勢；再短暫對照假名原稿確認語意與每個拍點（特別留意促音與長音位置）。\n\n【階段二：慢速跟讀（0.8x Delay Shadowing）】\n• 移開視線不看文字，選擇 0.8x 慢速音軌，依自己覺得自然能接得上的短延遲即時模仿（不需以單拍或秒數作機械計時達標），先穩定拍數節奏與促音／長音長度。\n\n【階段三：常速與自我比對（1.0x Shadowing & Self-Check）】\n• 熟悉短句後再進階至 1.0x 原速，完成後建議錄音回聽比對原聲，反覆重複數次即可逐步建立語感！',
        'zh-CN': '初学者练习影子跟读时，以「先听懂短句、再分段重复」为原则：\n\n【阶段一：盲听与对稿确认（Blind Listening -> Script Check）】\n• 先不看稿盲听 2–3 遍感受停顿与高低走势；再短暂对照假名原稿确认语意与每个拍点（特别留意促音与长音位置）。\n\n【阶段二：慢速跟读（0.8x Delay Shadowing）】\n• 移开视线不看文字，选择 0.8x 慢速音轨，依自己觉得自然能接得上的短延迟即时模仿（不需以单拍或秒数作机械计时达标），先稳定拍数节奏与促音／长音长度。\n\n【阶段三：常速与自我比对（1.0x Shadowing & Self-Check）】\n• 熟悉短句后再进阶至 1.0x 原速，完成后建议录音回听比对原声，反复重复数次即可逐步建立语感！',
        en: 'Focus on short comprehensible phrases and repetition: combine blind listening and brief script verification before 0.8x slow tracking at a comfortable personal lag, then progress to 1.0x shadowing and self-playback review.',
      },
    },
    {
      id: 'sec-f22-greeting-phrases-drills',
      title: {
        'zh-TW': '3. 高頻日常招呼寒暄實戰影子演練',
        'zh-CN': '3. 高频日常招呼寒暄实战影子演练',
        en: '3. Core Daily Greeting Shadowing Drills',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': '日常寒暄是練習影子跟讀的絕佳素材，因為它們具有高度固定的自然語調：\n\n【句型一：早安】\n• おはようございます（o-ha-yo-u-go-za-i-ma-su）\n• 語感要點：おはよう 為平板型（0型）：お低、はよう高，一路平穩不降；ございます 平穩銜接，最後 su 弱化閉氣。\n\n【句型二：你好】\n• こんにちは（ko-n-ni-chi-wa）\n• 語感要點：撥音 ん 獨立 1 拍（ko-n-ni-chi-wa 共 5 拍），注意末尾是「は」但讀作「wa」！\n\n【句型三：非常感謝】\n• ありがとうございます（a-ri-ga-to-u-go-za-i-ma-su）\n• 語感要點：ありがとう 為平板型（0型）：低-高-高-高-高，一路平穩不降（頭高型僅見於帶感情的呼喚語氣，非標準讀法）；to-u 為長音 2 拍，不可縮減。',
        'zh-CN': '日常寒暄是练习影子跟读的绝佳素材，因为它们具有高度固定的自然语调：\n\n【句型一：早安】\n• おはようございます（o-ha-yo-u-go-za-i-ma-su）\n• 语感要点：おはよう 为平板型（0型）：お低、はよう高，一路平稳不降；ございます 平稳衔接，最后 su 弱化闭气。\n\n【句型二：你好】\n• こんにちは（ko-n-ni-chi-wa）\n• 语感要点：拨音 ん 独立 1 拍（ko-n-ni-chi-wa 共 5 拍），注意末尾是「は」但读作「wa」！\n\n【句型三：非常感谢】\n• ありがとうございます（a-ri-ga-to-u-go-za-i-ma-su）\n• 语感要点：ありがとう 为平板型（0型）：低-高-高-高-高，一路平稳不降（头高型仅见于带感情的呼唤语气，非标准读法）；to-u 为长音 2 拍，不可缩减。',
        en: 'Daily greetings provide ideal shadowing practice with stable intonation contours:\n1. おはようございます (`o-ha-yo-u-go-za-i-ma-su`): おはよう is heiban (0-type, flat: low お then high はよう without dropping), continuing smoothly into ございます with a devoiced/soft final `su`.\n2. こんにちは (`ko-n-ni-chi-wa`): moraic nasal ん occupies 1 full mora (5 morae total); final は is pronounced `wa`.\n3. ありがとうございます (`a-ri-ga-to-u-go-za-i-ma-su`): ありがとう is heiban (0-type, L-H-H-H-H flat pitch), with 2-mora long vowel `to-u` (do not shorten); also practice polite apology すみません (`su-mi-ma-se-n`).',
      },
    },
    {
      id: 'sec-f22-neurolinguistics-extended',
      title: {
        'zh-TW': '4. 神經語言學視角：鏡像神經元與音韻迴路（選讀進階）',
        'zh-CN': '4. 神经语言学视角：镜像神经元与音韵回路（选读进阶）',
        en: '4. Neurolinguistics of Shadowing: Mirror Neurons & Phonological Loop (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '認知心理學與語音習得研究常從聽覺工作記憶與語言節奏模仿來理解影子跟讀的練習價值（以下文獻背景尚待課程主責教師補核第一手原始頁碼與實驗細節，僅供參考，不構成學習者統一達標時限）：\n\n1. 語音工作記憶（Phonological Working Memory）：\n   • 相關研究探討在聽到音訊後以極短延遲即時跟讀（部分實驗文獻常討論短反應延遲區間）如何維持語音迴路專注與節奏對齊；實務練習不預設固定毫秒達標線。\n\n2. 聽覺-發音動作協調（Auditory-Motor Coordination）：\n   • 反覆對照已理解的短句音軌與自我錄音回放，能協助學習者將抽象發音規則逐步轉化為流暢的口腔動作習慣。',
        'zh-CN': '认知心理学与语音习得研究常从听觉工作记忆与语言节奏模仿来理解影子跟读的练习价值（以下文献背景尚待课程主责教师补核第一手原始页码与实验细节，仅供参考，不构成学习者统一达标时限）：\n\n1. 语音工作记忆（Phonological Working Memory）：\n   • 相关研究探讨在听到音讯后以极短延迟即时跟读（部分实验文献常讨论短反应延迟区间）如何维持语音回路专注与节奏对齐；实务练习不预设固定毫秒达标线。\n\n2. 听觉-发音动作协调（Auditory-Motor Coordination）：\n   • 反复对照已理解的短句音轨与自我录音回放，能协助学习者将抽象发音规则逐步转化为流畅的口腔动作习惯。',
        en: 'Research perspectives (unverified primary citations reserved as non-prescriptive instructor notes): short-lag vocal tracking supports phonological loop attention and auditory-motor coordination without imposing fixed millisecond benchmarks on beginners.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f22-01',
      japanese: 'おはようございます',
      reading: 'おはようございます',
      romaji: 'Ohayou gozaimasu.',
      meaning: {
        'zh-TW': '早安（早晨禮貌問候）',
        'zh-CN': '早安（早晨礼貌问候）',
        en: 'Good morning (polite).',
      },
      usageNote: {
        'zh-TW': 'o-ha-yo-u 長音 2 拍，末尾 su 母音微弱無聲化。',
        'zh-CN': 'o-ha-yo-u 长音 2 拍，末尾 su 元音微弱清化。',
        en: 'Long vowel on you (2 beats), devoiced final su.',
      },
      sentence: 'せんせい、おはようございます。',
      sentenceReading: 'せんせい、おはようございます。',
      sentenceRomaji: 'Sensei, ohayou gozaimasu.',
      sentenceMeaning: {
        'zh-TW': '老師，早安。',
        'zh-CN': '老师，早安。',
        en: 'Good morning, teacher.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f22-02',
      japanese: 'こんにちは',
      reading: 'こんにちは',
      romaji: 'Konnichiwa.',
      meaning: {
        'zh-TW': '你好 / 午安（日間一般問候）',
        'zh-CN': '你好 / 午安（日间一般问候）',
        en: 'Hello / Good afternoon.',
      },
      usageNote: {
        'zh-TW': '共 5 拍：ko(1) + n(1) + ni(1) + chi(1) + wa(1)，末尾「は」讀作 wa。',
        'zh-CN': '共 5 拍：ko(1) + n(1) + ni(1) + chi(1) + wa(1)，末尾「は」读作 wa。',
        en: '5 morae: ko-n-ni-chi-wa. Particle ha pronounced wa.',
      },
      sentence: 'みなさん、こんにちは。',
      sentenceReading: 'みなさん、こんにちは。',
      sentenceRomaji: 'Minasan, konnichiwa.',
      sentenceMeaning: {
        'zh-TW': '各位，你們好。',
        'zh-CN': '各位，你们好。',
        en: 'Hello, everyone.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f22-03',
      japanese: 'ありがとうございます',
      reading: 'ありがとうございます',
      romaji: 'Arigatou gozaimasu.',
      meaning: {
        'zh-TW': '非常感謝（標準禮貌道謝）',
        'zh-CN': '非常感谢（标准礼貌道谢）',
        en: 'Thank you very much (polite).',
      },
      usageNote: {
        'zh-TW': 'to-u 長音 2 拍，維持等時律動。',
        'zh-CN': 'to-u 长音 2 拍，维持等时律动。',
        en: 'Prolonged vowel on to-u (2 beats).',
      },
      sentence: 'ごしどうありがとうございます。',
      sentenceReading: 'ごしどうありがとうございます。',
      sentenceRomaji: 'Goshidou arigatou gozaimasu.',
      sentenceMeaning: {
        'zh-TW': '感謝您的指導。',
        'zh-CN': '感谢您的指导。',
        en: 'Thank you for your guidance.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f22-04',
      japanese: 'すみません',
      reading: 'すみません',
      romaji: 'Sumimasen.',
      meaning: {
        'zh-TW': '不好意思 / 借過 / 對不起',
        'zh-CN': '不好意思 / 借过 / 对不起',
        en: 'Excuse me / Sorry.',
      },
      usageNote: {
        'zh-TW': 'su(1) + mi(1) + ma(1) + se(1) + n(1) 共 5 拍，末尾撥音獨立 1 拍。',
        'zh-CN': 'su(1) + mi(1) + ma(1) + se(1) + n(1) 共 5 拍，末尾拨音独立 1 拍。',
        en: '5 morae, final nasal counts as a full beat.',
      },
      sentence: 'すみません、メニューをください。',
      sentenceReading: 'すみません、メニューをください。',
      sentenceRomaji: 'Sumimasen, menyu- o kudasai.',
      sentenceMeaning: {
        'zh-TW': '不好意思，請給我菜單。',
        'zh-CN': '不好意思，请给我菜单。',
        en: 'Excuse me, please give me the menu.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f22-05',
      japanese: 'さようなら',
      reading: 'さようなら',
      romaji: 'Sayounara.',
      meaning: {
        'zh-TW': '再見（鄭重告別）',
        'zh-CN': '再见（郑重告别）',
        en: 'Goodbye (formal farewell).',
      },
      usageNote: {
        'zh-TW': 'yo-u 為長音 2 拍，全詞共 5 拍。',
        'zh-CN': 'yo-u 为长音 2 拍，全词共 5 拍。',
        en: 'Long vowel on yo-u, total 5 beats.',
      },
      sentence: 'それでは、またあした、さようなら。',
      sentenceReading: 'それでは、またあした、さようなら。',
      sentenceRomaji: 'Soredewa, mata ashita, sayounara.',
      sentenceMeaning: {
        'zh-TW': '那麼，明天見，再見。',
        'zh-CN': '那么，明天见，再见。',
        en: 'Well then, see you tomorrow, goodbye.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f22-01',
      incorrect: {
        'zh-TW': '眼睛死盯著日語文本，等整句念完後才像翻譯一樣大聲朗讀',
        'zh-CN': '眼睛死盯着日语文本，等整句念完后才像翻译一样大声朗读',
        en: 'Staring at the text and waiting until the whole sentence ends before reading aloud.',
      },
      correct: {
        'zh-TW': '移開視線，耳朵專注聆聽，在音頻起步後如影隨形即時同步跟隨發聲（採「聽→懂→仿→讀→比」循序演練）',
        'zh-CN': '移开视线，耳朵专注聆听，在音频起步后如影随形即时同步跟随发声（采「听→懂→仿→读→比」循序演练）',
        en: 'Look away from the script, focus on listening, and shadow closely behind the audio in real time (Listen → Understand → Imitate → Read → Compare).',
      },
      explanation: {
        'zh-TW': '等整句念完再重複是「複誦（Repetition）」，不是影子跟讀；影子跟讀要求即時、無縫跟隨，訓練大腦音韻自動化反應。',
        'zh-CN': '等整句念完再重复是「复诵（Repetition）」，不是影子跟读；影子跟读要求即时、无缝跟随，训练大脑音韵自动化反应。',
        en: 'Waiting for the entire sentence is repetition; shadowing demands immediate micro-delay tracking.',
      },
      remedyTip: {
        'zh-TW': '練習暫時移開視線、維持耳機適中音量，依個人可負荷節奏以短延遲自然跟隨開口（無固定毫秒或半秒達標限制）。',
        'zh-CN': '练习暂时移开视线、维持耳机适中音量，依个人可负荷节奏以短延迟自然跟随开口（无固定毫秒或半秒达标限制）。',
        en: 'Look away from the script at a comfortable headphone volume and follow with a manageable, individualized short delay (with no fixed millisecond deadline).',
      },
    },
    {
      id: 'err-f22-02',
      incorrect: {
        'zh-TW': '遇到不認識的單字就立刻按暫停查字典，打斷節奏',
        'zh-CN': '遇到不认识的单词就立刻按暂停查字典，打断节奏',
        en: 'Pausing immediately to look up every unfamiliar word, breaking shadowing flow.',
      },
      correct: {
        'zh-TW': '即使遇到不懂的詞彙也保持嘴型運動跟隨下去，優先培養節奏感與音調輪廓',
        'zh-CN': '即使遇到不懂的词汇也保持嘴型运动跟随下去，优先培养节奏感与音调轮廓',
        en: 'Keep shadowing through unfamiliar words to prioritize rhythm, pacing, and intonation contour.',
      },
      explanation: {
        'zh-TW': '影子跟讀的核心目標是神經肌肉運動記憶與語音感知，查閱單字釋義應在跟讀訓練之前或之後進行。',
        'zh-CN': '影子跟读的核心目标是神经肌肉运动记忆与语音感知，查阅单字释义应在跟读训练之前或之后进行。',
        en: 'Shadowing targets phonological motor entrainment; vocabulary lookups should be done separately.',
      },
      remedyTip: {
        'zh-TW': '當作唱歌哼旋律一樣，就算歌詞是「啦啦啦」也要把節奏與音高走完。',
        'zh-CN': '当作唱歌哼旋律一样，就算歌词是「啦啦啦」也要把节奏与音高走完。',
        en: 'Treat it like humming a song melody smoothly without interrupting flow.',
      },
    },
  ],
  practiceActivities: ['shadowing', 'jlpt'],
  assessmentItems: [
    {
      id: 'q-f22-01',
      question: {
        'zh-TW': '在語音神經語言學中，「影子跟讀（Shadowing）」的核心操作定義是什麼？',
        'zh-CN': '在语音神经语言学中，「影子跟读（Shadowing）」的核心操作定义是什么？',
        en: 'What is the core operational definition of Shadowing in speech neurolinguistics?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-perception-shadowing',
      options: [
        {
          id: 'opt-q-f22-01-a',
          text: '專注聆聽母語音訊，在其開口後嘴部如影子般即時同步跟隨發聲，不依賴文字稿進行聽覺與發音神經閉環訓練',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。影子跟讀的核心操作在於「邊聽邊即時如影隨形跟讀」，透過聆聽、理解、模仿、跟讀與自我比較，直接訓練語音神經迴路，非等全句放完才背誦。',
            'zh-CN': '正确。影子跟读的核心操作在于「边听边即时如影随形跟读」，通过聆听、理解、模仿、跟读与自我比较，直接训练语音神经回路，非等全句放完才背诵。',
            en: 'Correct. Shadowing entails immediate tracking behind incoming speech without reading text, training the auditory-motor loop.',
          },
        },
        {
          id: 'opt-q-f22-01-b',
          text: '等整篇長文完全放完 10 分鐘後，憑記憶背誦全文',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念嚴重混淆錯誤。這是長時記憶背誦，並非影子跟讀。',
            'zh-CN': '概念严重混淆错误。这是长时记忆背诵，并非影子跟读。',
            en: 'Incorrect long-term recall memorization confusion.',
          },
        },
        {
          id: 'opt-q-f22-01-c',
          text: '每聽完一個假名就按暫停，先在筆記本抄滿整行假名與羅馬字拼音後才開始朗讀',
          isCorrect: false,
          explanation: {
            'zh-TW': '訓練方式混淆錯誤。反覆暫停手寫抄錄無法形成連續語流下的即時聽覺模仿與跟讀節奏訓練。',
            'zh-CN': '训练方式混淆错误。反复暂停手写抄录无法形成连续语流下的即时听觉模仿与跟读节奏训练。',
            en: 'Training method confusion. Repeatedly pausing to copy kana/romaji does not practice continuous auditory shadowing.',
          },
        },
        {
          id: 'opt-q-f22-01-d',
          text: '將日文音訊翻譯為母語中文後，同步用中文口譯輸出',
          isCorrect: false,
          explanation: {
            'zh-TW': '訓練目標混淆錯誤。同步口譯需要高度語意轉譯，影子跟讀專注於聽覺-發音器官的即時純語音鏡像模仿。',
            'zh-CN': '训练目标混淆错误。同步口译需要高度语义转译，影子跟读专注于听觉-发音器官的即时纯语音镜像模仿。',
            en: 'Training goal confusion. Simultaneous interpreting is translation; shadowing trains direct phonological tracking.',
          },
        },
      ],
    },
    {
      id: 'q-f22-02',
      question: {
        'zh-TW': '日常生活高頻寒暄「こんにちは（Konnichiwa）」在音韻拍數（Mora）上總共占幾拍？',
        'zh-CN': '日常生活高频寒暄「こんにちは（Konnichiwa）」在音韵拍数（Mora）上总共占几拍？',
        en: 'How many morae does the daily greeting "こんにちは" (konnichiwa) count in Japanese phonology?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-perception-shadowing',
      options: [
        {
          id: 'opt-q-f22-02-a',
          text: '5 拍（ko、n、ni、chi、wa 每一個拍長度均勻相等）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。こ (1) + ん (1) + に (1) + ち (1) + は[wa] (1) ＝ 5 拍，撥音「ん」獨立占 1 拍。',
            'zh-CN': '正确。こ (1) + ん (1) + に (1) + ち (1) + は[wa] (1) ＝ 5 拍，拨音「ん」独立占 1 拍。',
            en: 'Correct. 5 distinct morae, with hatsuon counting as a full autonomous beat.',
          },
        },
        {
          id: 'opt-q-f22-02-b',
          text: '4 拍（誤將撥音與長母音壓縮為 4 個音節）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數計算錯誤。「こんにちは」包含こ(1)・ん(1)・に(1)・ち(1)・は(1)共 5 拍，撥音不可縮減。',
            'zh-CN': '拍数计算错误。「こんにちは」包含こ(1)・ん(1)・に(1)・ち(1)・は(1)共 5 拍，拨音不可缩减。',
            en: 'Timing error. Konnichiwa comprises 5 full morae (ko-n-ni-chi-wa).',
          },
        },
        {
          id: 'opt-q-f22-02-c',
          text: '3 拍（誤以三個詞彙單位計拍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '單位混淆錯誤。日語等時節奏以拍（Mora）計算，絕不可按中文詞彙習慣縮減為 3 拍。',
            'zh-CN': '单位混淆错误。日语等时节奏以拍（Mora）计算，绝不可按中文词汇习惯缩减为 3 拍。',
            en: 'Unit error. Japanese rhythm counts morae, not lexical compounds.',
          },
        },
        {
          id: 'opt-q-f22-02-d',
          text: '1 拍（誤將整句寒暄視為單一瞬發感嘆音）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數嚴重壓縮錯誤。日常寒暄句由完整的 5 個拍節構成，絕非單拍感嘆詞。',
            'zh-CN': '拍数严重压缩错误。日常寒暄句由完整的 5 个拍节构成，绝非单拍感叹词。',
            en: 'Compression fallacy. The greeting requires 5 distinct beats.',
          },
        },
      ],
    },
    {
      id: 'q-f22-03',
      question: {
        'zh-TW': '初學者進行影子跟讀訓練時，若遇到跟不上的長句，最科學合理的降階調整策略是什麼？',
        'zh-CN': '初学者进行影子跟读训练时，若遇到跟不上的长句，最科学合理的降阶调整策略是什么？',
        en: 'When beginners struggle with shadowing rapid sentences, what is the most pedagogically sound adjustment?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-perception-shadowing',
      options: [
        {
          id: 'opt-q-f22-03-a',
          text: '切換為慢速音軌（如 0.8x）或先進行一輪「看稿同步小聲朗讀」，熟悉口型轉換後再挑戰無稿常速',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。透過慢速降階或視讀過渡，能幫助發音器官逐步建立肌肉記憶，避免產生挫折感。',
            'zh-CN': '正确。通过慢速降阶或视读过渡，能帮助发音器官逐步建立肌肉记忆，避免产生挫折感。',
            en: 'Correct. Utilizing 0.8x slow audio or synchronized script reading builds motor coordination.',
          },
        },
        {
          id: 'opt-q-f22-03-b',
          text: '立刻將音檔加速調至 1.5x–2.0x 倍速硬跟，認為越快就能練好發音',
          isCorrect: false,
          explanation: {
            'zh-TW': '倍速誤區。當原速已跟不上時盲目加速只會讓發音與拍數更失真，應先降至 0.8x 或對稿熟悉短句後再漸進加速。',
            'zh-CN': '倍速误区。当原速已跟不上时盲目加速只会让发音与拍数更失真，应先降至 0.8x 或对稿熟悉短句后再渐进加速。',
            en: 'Incorrect pacing misconception. Speeding up while struggling degrades mora precision; slow down or verify the script first.',
          },
        },
        {
          id: 'opt-q-f22-03-c',
          text: '全程完全不開口也不聽音檔，只反覆默唸羅馬字筆記直到背起來',
          isCorrect: false,
          explanation: {
            'zh-TW': '學習方法誤區。脫離語音示範只背羅馬字筆記無法調整實際重音走勢與日語拍感，仍須回歸降階音檔同步練習。',
            'zh-CN': '学习方法误区。脱离语音示范只背罗马字笔记无法调整实际重音走势与日语拍感，仍须回归降阶音档同步练习。',
            en: 'Methodology error. Memorizing romaji notes silently without audio cannot train pitch contour or moraic timing.',
          },
        },
        {
          id: 'opt-q-f22-03-d',
          text: '一開始就關閉字幕並強迫自己全程盲跟長難句，遇到卡頓也不切換慢速音軌',
          isCorrect: false,
          explanation: {
            'zh-TW': '盲目硬跟誤區。若尚未確認語意與聲音斷句便強迫無稿硬跟，只會累積錯誤動作，應先搭配慢速或看稿階段過渡。',
            'zh-CN': '盲目硬跟误区。若尚未确认语义与声音断句便强迫无稿硬跟，只会累积错误动作，应先搭配慢速或看稿阶段过渡。',
            en: 'Blind-overload misconception. Forcing unassisted rapid shadowing before mastering segmentation and pacing reinforces errors; step down to slower audio or script support first.',
          },
        },
      ],
    },
    {
      id: 'q-f22-04',
      question: {
        'zh-TW': '依照本課日常寒暄語示範中「陳述禮貌道謝」的練習語境，詞尾「ございます」最常見的發音與語調示範特徵為何？',
        'zh-CN': '依照本课日常寒暄语示范中「陈述礼貌道谢」的练习语境，词尾「ございます」最常见的发音与语调示范特征为何？',
        en: 'In this lesson\'s demonstrated context of polite declarative gratitude ("ありがとうございます"), what is the typical cadence of "ございます"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-perception-shadowing',
      options: [
        {
          id: 'opt-q-f22-04-a',
          text: '平穩微降，詞尾「す（su）」的母音自然弱化收斂，展現禮貌莊重感',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。句末丁寧形「ございます」平穩收斂，末尾 su 母音微弱無聲化，整體典雅自然。',
            'zh-CN': '正确。句末丁宁形「ございます」平稳收敛，末尾 su 元音微弱清化，整体典雅自然。',
            en: 'Correct. Gentle descending pitch with natural devoicing of final su produces polite cadence.',
          },
        },
        {
          id: 'opt-q-f22-04-b',
          text: '語末必須強烈向上挑高三度，讀成疑問句句調',
          isCorrect: false,
          explanation: {
            'zh-TW': '句調走向錯誤。陳述性寒暄語尾平穩微降收斂，只有在表疑問時句末才挑高。',
            'zh-CN': '句调走向错误。陈述性寒暄词尾平稳微降收敛，只有在表疑问时句末才挑高。',
            en: 'Intonation error. Polite declarative greetings gently descend; rising contour marks questions.',
          },
        },
        {
          id: 'opt-q-f22-04-c',
          text: '每個音節音量漸次增強，至最後一個字達到最大聲',
          isCorrect: false,
          explanation: {
            'zh-TW': '語調禮儀失真。日語敬體句尾通常自然弱化收斂，音量漸強會產生不自然的突兀感。',
            'zh-CN': '语调礼仪失真。日语敬体句尾通常自然弱化收敛，音量渐强会产生不自然的突兀感。',
            en: 'Manner error. Japanese polite cadence softens toward the end rather than crescendoing.',
          },
        },
        {
          id: 'opt-q-f22-04-d',
          text: '必須發出英語的顫舌捲舌音',
          isCorrect: false,
          explanation: {
            'zh-TW': '外語干擾錯誤。日語無英語捲舌音，發音部位完全不符。',
            'zh-CN': '外语干扰错误。日语无英语卷舌音，发音部位完全不符。',
            en: 'Incorrect foreign phonetic interference.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-shadowing-001'],
};
