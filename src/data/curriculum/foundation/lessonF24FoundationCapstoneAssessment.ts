import { CurriculumLesson } from '../types';

export const LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT: CurriculumLesson = {
  id: 'lesson-f24-foundation-capstone-assessment',
  displayCode: 'F24',
  curriculumOrder: 24,
  legacyIds: ['f24-foundation-capstone-assessment', 'f24'],
  courseId: 'course-academy-foundations',
  slug: 'foundation-capstone-assessment',
  title: {
    'zh-TW': '第 24 課：Foundation 基礎學階結業綜合診斷評量',
    'zh-CN': '第 24 课：Foundation 基础学阶结业综合诊断测评',
    en: 'Lesson 24: Foundation Stage Capstone: Comprehensive Diagnostic Assessment',
    ja: '第24課：Foundation基礎ステージ修了総合診断アセスメント',
  },
  subtitle: {
    'zh-TW': '跨越 7 大核心能力維度之 30 題綜合診斷、弱點雷達圖與確定性複習引導',
    'zh-CN': '跨越 7 大核心能力维度之 30 题综合诊断、弱点雷达图与确定性复习引导',
    en: 'Comprehensive 30-item diagnostic across 7 core capability domains with deterministic remediation',
    ja: '7大能力領域を横断する30問総合診断・弱点レーダーと確定的復習ガイダンス',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 35,
  canDoObjectives: [
    {
      'zh-TW': '能通過跨越平假名、片假名、特殊音、聽力音調、生活詞彙、輸入法與易混字 7 大維度之 30 題綜合形成性評量（總體及格門檻 70%）。',
      'zh-CN': '能通过跨越平假名、片假名、特殊音、听力音调、生活词汇、输入法与易混字 7 大维度之 30 题综合形成性测评（总体及格门槛 70%）。',
      en: 'Pass a 30-item comprehensive formative assessment across 7 essential competency domains (70% overall benchmark).',
    },
    {
      'zh-TW': '能根據分項診斷評估結果（Domain Breakdown），獲得針對個別未達標領域之確定性補救學習路徑指引，達到結業精熟度。',
      'zh-CN': '能根据分项诊断评估结果（Domain Breakdown），获得针对个别未达标领域之确定性补救学习路径指引，达到结业精通度。',
      en: 'Receive deterministic lesson remediation recommendations for any specific domain scoring below proficiency threshold.',
    },
  ],
  knowledgePointIds: [],
  kanaIds: [
    'h_a', 'h_ka', 'h_sa', 'h_ta', 'h_na', 'h_ha', 'h_ma', 'h_ya', 'h_ra', 'h_wa', 'h_n',
    'k_a', 'k_ka', 'k_sa', 'k_ta', 'k_na', 'k_ha', 'k_ma', 'k_ya', 'k_ra', 'k_wa', 'k_n',
  ],
  teachingSections: [
    {
      id: 'sec-f24-capstone-overview',
      title: {
        'zh-TW': '1. Foundation 基礎學階結業評量架構與 7 大核心維度',
        'zh-CN': '1. Foundation 基础学阶结业测评架构与 7 大核心维度',
        en: '1. Foundation Capstone Architecture & Seven Core Competency Domains',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '恭喜你抵達日語假名與語音基礎的最後一站！本評量並非傳統刁難學生的死記硬背考試，而是一套「形成性診斷工具（Formative Diagnostic Tool）」：\n\n【7 大能力診斷維度】\n1. 平假名認讀辨析（Hiragana, Q1–Q5）：46 基本平假名清音骨架與字形辨識。\n2. 片假名認讀辨析（Katakana, Q6–Q10）：46 基本片假名字形、折角筆勢與平片假名對照。\n3. 特殊音與拍數感（Special Sounds, Q11–Q15）：濁音/半濁音、長音 2 拍、促音頓挫、撥音同化與拗音 1 拍律動。\n4. 重音與聽辨規則知識（Pitch Accent & Auditory Rules, Q16–Q19）：清濁音知識、母音無聲化條件、東京基本重音調型與同音詞辨析（Part A 為概念診斷，實際聽音表現另由 Part B 12 題評量）。\n5. 日常實用詞彙（Everyday Vocabulary, Q20–Q23）：街頭公共招牌、交通搭乘、餐飲點餐與自我介紹規則辨識。\n6. 日語鍵盤輸入法知識（Japanese IME Rules, Q24–Q27）：電腦/手機羅馬字拼寫規則、促音雙寫、撥音 nn 與小假名 x/l（實際打字輸入另由 Part C 8 題實測）。\n7. 易混淆假名幾何（Confusable Kana, Q28–Q30）：さ/ち、シ/ツ、ソ/ン、れ/わ/ね 幾何結構與筆勢防呆。',
        'zh-CN': '恭喜你抵达日语假名与语音基础的最后一站！本测评并非传统刁难学生的死记硬背考试，而是一套「形成性诊断工具（Formative Diagnostic Tool）」：\n\n【7 大能力诊断维度】\n1. 平假名认读辨析（Hiragana, Q1–Q5）：46 基本平假名清音骨架与字形辨识。\n2. 片假名认读辨析（Katakana, Q6–Q10）：46 基本片假名字形、折角笔势与平片假名对照。\n3. 特殊音与拍数感（Special Sounds, Q11–Q15）：浊音/半浊音、长音 2 拍、促音顿挫、拨音同化与拗音 1 拍律动。\n4. 重音与听辨规则知识（Pitch Accent & Auditory Rules, Q16–Q19）：清浊音知识、元音清化条件、东京基本重音调型与同音词辨析（Part A 为概念诊断，实际听音表现另由 Part B 12 题评量）。\n5. 日常实用词汇（Everyday Vocabulary, Q20–Q23）：街头公共招牌、交通搭乘、餐饮点餐与自我介绍规则辨识。\n6. 日语键盘输入法知识（Japanese IME Rules, Q24–Q27）：电脑/手机罗马字拼写规则、促音双写、拨音 nn 与小假名 x/l（实际打字输入另由 Part C 8 题实测）。\n7. 易混淆假名几何（Confusable Kana, Q28–Q30）：さ/ち、シ/ツ、ソ/ン、れ/わ/ね 几何结构与笔势防呆。',
        en: 'Part A diagnoses 7 declarative knowledge domains (Hiragana, Katakana, Special Sounds, Pitch Accent & Auditory Rules, Vocabulary, Japanese IME Rules, and Confusable Kana); actual listening and typing are separately assessed in Part B and Part C, while handwriting and speaking practice in Part D & E remain ungraded.',
      },
    },
    {
      id: 'sec-f24-scoring-and-remediation',
      title: {
        'zh-TW': '2. 評分準則、結業門檻與確定性補救學習機制',
        'zh-CN': '2. 评分准则、结业门槛与确定性补救学习机制',
        en: '2. Scoring Benchmarks, Completion Criteria & Deterministic Remediation',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '本結業評量包含 30 道單一選擇題，各項評核標準如下：\n\n【及格與精熟標準】\n• 結業合格標準：總分達 70%（答對 21 題以上）。\n• 卓越精熟標準：總分達 85%（答對 26 題以上）。\n\n【弱點自動補救映射（Deterministic Remediation）】\n系統會獨立計算 7 大領域的各自分項得分率：\n• 若「平假名認讀辨析」未達 70%：推薦重溫 F05–F10 平假名各行專題。\n• 若「片假名認讀辨析」未達 70%：推薦重溫 F11–F14 片假名各行與外來語擴展。\n• 若「特殊音與拍數感」未達 70%：推薦重溫 F15（濁音）、F16（特殊音）、F17（撥音）、F18（拗音）。\n• 若「重音與聽辨規則知識」未達 70%（本欄測知識規則，實際聽辨請依 Part B）：推薦重溫 F02（母音）、F20（高低重音）、F22（跟讀）。\n• 若「日常實用詞彙」未達 70%：推薦重溫 F23（生活詞彙與情境）。\n• 若「日語鍵盤輸入法知識」未達 70%（實際打字請依 Part C）：推薦重溫 F21（日語輸入法實戰）。\n• 若「易混淆假名幾何」未達 70%：推薦重溫 F19（易混假名幾何辨析）。',
        'zh-CN': '本结业测评包含 30 道单一选择题，各项评核标准如下：\n\n【及格与精通标准】\n• 结业合格标准：总分达 70%（答对 21 题以上）。\n• 卓越精通标准：总分达 85%（答对 26 题以上）。\n\n【弱点自动补救映射（Deterministic Remediation）】\n系统会独立计算 7 大领域的各自分项得分率：\n• 若「平假名认读辨析」未达 70%：推荐重温 F05–F10 平假名各行专题。\n• 若「片假名认读辨析」未达 70%：推荐重温 F11–F14 片假名各行与外来语扩展。\n• 若「特殊音与拍数感」未达 70%：推荐重温 F15（浊音）、F16（特殊音）、F17（拨音）、F18（拗音）。\n• 若「重音与听辨规则知识」未达 70%（本栏测知识规则，实际听辨请依 Part B）：推荐重温 F02（元音）、F20（高低重音）、F22（跟读）。\n• 若「日常实用词汇」未达 70%：推荐重温 F23（生活词汇与情境）。\n• 若「日语键盘输入法知识」未达 70%（实际打字请依 Part C）：推荐重温 F21（日语输入法实战）。\n• 若「易混淆假名几何」未达 70%：推荐重温 F19（易混假名几何辨析）。',
        en: 'This capstone assessment includes 30 single-choice questions:\n[Passing & Mastery Thresholds]\n• Passing threshold: 70% overall (at least 21/30 correct).\n• Mastery threshold: 85% overall (at least 26/30 correct).\n[Deterministic Remediation Across 7 Domains]\nEach domain below 70% triggers targeted lesson recommendations:\n1. Hiragana Recognition & Discrimination → F05–F10.\n2. Katakana Recognition & Loanword Extension → F11–F14.\n3. Special Sounds & Mora Timing → F15 (Voicing), F16 (Sokuon/Chouon), F17 (Hatsuon), F18 (Youon).\n4. Accent & Listening Rules (written knowledge; practical listening is in Part B) → F02 (Vowels), F20 (Pitch Accent), F22 (Shadowing).\n5. Everyday Practical Vocabulary → F23.\n6. Japanese IME Knowledge (practical typing is in Part C) → F21.\n7. Confusable Kana Geometry → F19.',
      },
    },
    {
      id: 'sec-f24-next-learning-roadmap',
      title: {
        'zh-TW': '3. 結業後的日語學習地圖：從 Foundation 邁向 N5',
        'zh-CN': '3. 结业后的日语学习地图：从 Foundation 迈向 N5',
        en: '3. Next Steps: From Foundation Stage to JLPT N5 Grammar',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '當你達到 Part A 知識診斷題組的課內建議門檻後，代表你已掌握大部分基礎文字與語音規則概念（實際聽音辨識仍依 Part B、實際打字依 Part C、手寫與口說依 Part D & E 各別檢核，未完成實作項目列為尚未評量）：\n\n【下一階段推薦學習路徑】\n1. 進入 JLPT N5 核心文法：\n   • 學習三大基本助詞（は、が、を）與核心判斷句「A は B です」。\n   • 學習動詞三大類別（一類/五段、二類/一段、三類/不規則）與 ます 體肯定/否定變換。\n2. 持續每日 SRS 間隔重複複習：\n   • 每天花費 5–10 分鐘在複習工坊（Review Hub）維持假名與高頻字詞的直覺反應。\n3. 持續進行影子跟讀訓練：\n   • 在跟讀工坊運用學會的發音節奏，維持母語者聽覺反饋習慣。',
        'zh-CN': '当你达到 Part A 知识诊断题组的课内建议门槛后，代表你已掌握大部分基础文字与语音规则概念（实际听音辨识仍依 Part B、实际打字依 Part C、手写与口说依 Part D & E 分别检核，未完成实作项目列为尚未评量）：\n\n【下一阶段推荐学习路径】\n1. 进入 JLPT N5 核心文法：\n   • 学习三大基本助词（は、が、を）与核心判断句「A は B です」。\n   • 学习动词三大类别（一类/五段、二类/一段、三类/不规则）与 ます 体肯定/否定变换。\n2. 持续每日 SRS 间隔重复复习：\n   • 每天花费 5–10 分钟在复习工坊（Review Hub）维持假名与高频字词的直觉反应。\n3. 持续进行影子跟读训练：\n   • 在跟读工坊运用学会的发音节奏，维持母语者听觉反馈习惯。',
        en: 'Meeting the Part A threshold reflects declarative mastery of core rules in this 30-item quiz; practical listening (Part B), typing (Part C), and ungraded handwriting/shadowing workshops (Part D & E) are tracked independently without inflating knowledge pass status into full spoken proficiency.',
      },
    },
    {
      id: 'sec-f24-psychometrics-extended',
      title: {
        'zh-TW': '4. 心理計量學與項目反應理論（IRT）解析（選讀進階）',
        'zh-CN': '4. 心理计量学与项目反应理论（IRT）解析（选读进阶）',
        en: '4. Psychometrics & Item Response Theory in Diagnostic E-Learning (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '在現代教育評量理論中，常以項目反應理論（IRT）與規則診斷來設計題庫階層（注意：以下數值僅為教師說明構念難度階梯之「假設性示例」，非本 30 題未經校準樣本試測之實證估計參數）：\n\n1. 難度參數（b）與區分度示意（假設性教學示例）：\n   • 在理論上，題組可視需要涵蓋從基礎字形認讀（例如假設示例 b ≈ -1.5）到跨概念規則辨析（例如假設示例 b ≈ +0.8）的階梯層次。\n\n2. 規則式弱點診斷反饋：\n   • 本測驗在實務計分上採用「70% 分項規則診斷門檻」提供弱點重溫單元建議，而非宣稱對學習者進行經實證校準的潛在特質能力（θ）或 CDM 參數估計。',
        'zh-CN': '在现代教育测评理论中，常以项目反应理论（IRT）与规则诊断来设计题库阶层（注意：以下数值仅为教师说明构念难度阶梯之「假设性示例」，非本 30 题未经校准样本试测之实证估计参数）：\n\n1. 难度参数（b）与区分度示意（假设性教学示例）：\n   • 在理论上，题组可视需要涵盖从基础字形认读（例如假设示例 b ≈ -1.5）到跨概念规则辨析（例如假设示例 b ≈ +0.8）的阶梯层次。\n\n2. 规则式薄弱点诊断反馈：\n   • 本测验在实务计分上采用「70% 分项规则诊断门槛」提供薄弱点重温单元建议，而非宣称对学习者进行经实证校准的潜在特质能力（θ）或 CDM 参数估计。',
        en: 'Educational measurement references Item Response Theory (IRT) conceptually: any parameter numbers shown (e.g., illustrative difficulty b ≈ -1.5 to +0.8) are strictly hypothetical teacher examples of item progression—not calibrated empirical IRT/CDM estimates for these 30 items. In runtime scoring, the capstone provides rule-based domain feedback at a 70% threshold.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f24-01',
      japanese: '総合（そうごう）',
      reading: 'そうごう',
      romaji: 'sougou',
      meaning: {
        'zh-TW': '綜合 / 全面統整（長音 u 兩拍）',
        'zh-CN': '综合 / 全面统整（长音 u 两拍）',
        en: 'synthesis / comprehensive',
      },
      usageNote: {
        'zh-TW': '長音 2 拍，so(1) + u(1) + go(1) + u(1) ＝ 4 拍。',
        'zh-CN': '长音 2 拍，so(1) + u(1) + go(1) + u(1) ＝ 4 拍。',
        en: 'Long vowels on both syllables, 4 morae.',
      },
      sentence: 'きょうはそうごうテストをうけます。',
      sentenceReading: 'きょうはそうごうテストをうけます。',
      sentenceRomaji: 'Kyou wa sougou tesuto o ukemasu.',
      sentenceMeaning: {
        'zh-TW': '今天參加綜合測驗。',
        'zh-CN': '今天参加综合测验。',
        en: 'Taking the comprehensive test today.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f24-02',
      japanese: '合格（ごうかく）',
      reading: 'ごうかく',
      romaji: 'goukaku',
      meaning: {
        'zh-TW': '及格 / 通過測驗',
        'zh-CN': '及格 / 通过测验',
        en: 'passing / qualification',
      },
      usageNote: {
        'zh-TW': '濁音 go 與長音 u，促音前環境。',
        'zh-CN': '浊音 go 与长音 u，促音前环境。',
        en: 'Voiced go with prolonged u.',
      },
      sentence: 'テストにごうかくしました！',
      sentenceReading: 'テストにごうかくしました！',
      sentenceRomaji: 'Tesuto ni goukaku shimashita!',
      sentenceMeaning: {
        'zh-TW': '測驗及格通過了！',
        'zh-CN': '测验及格通过了！',
        en: 'I passed the test!',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f24-03',
      japanese: '復習（ふくしゅう）',
      reading: 'ふくしゅう',
      romaji: 'fukushuu',
      meaning: {
        'zh-TW': '複習 / 重溫學習內容',
        'zh-CN': '复习 / 重温学习内容',
        en: 'review / revision',
      },
      usageNote: {
        'zh-TW': '拗音 shuu，長音 2 拍。',
        'zh-CN': '拗音 shuu，长音 2 拍。',
        en: 'Youon shuu with long vowel.',
      },
      sentence: 'にがてなぶぶんをふくしゅうします。',
      sentenceReading: 'にがてなぶぶんをふくしゅうします。',
      sentenceRomaji: 'Nigate na bubun o fukushuu shimasu.',
      sentenceMeaning: {
        'zh-TW': '複習自己不擅長的部分。',
        'zh-CN': '复习自己不擅长的部分。',
        en: 'Reviewing areas that need improvement.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f24-04',
      japanese: '達成（たっせい）',
      reading: 'たっせい',
      romaji: 'tassei',
      meaning: {
        'zh-TW': '達成 / 完成目標',
        'zh-CN': '达成 / 完成目标',
        en: 'achievement / accomplishment',
      },
      usageNote: {
        'zh-TW': '促音閉鎖與雙寫 s：ta-s-se-i。',
        'zh-CN': '促音闭锁与双写 s：ta-s-se-i。',
        en: 'Sokuon before sibilant.',
      },
      sentence: 'もくひょうをたっせいしました。',
      sentenceReading: 'もくひょうをたっせいしました。',
      sentenceRomaji: 'Mokuhyou o tassei shimashita.',
      sentenceMeaning: {
        'zh-TW': '達成了學習目標。',
        'zh-CN': '达成了学习目标。',
        en: 'Achieved the learning objective.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f24-05',
      japanese: '前進（ぜんしん）',
      reading: 'ぜんしん',
      romaji: 'zenshin',
      meaning: {
        'zh-TW': '前進 / 邁向下一階段',
        'zh-CN': '前进 / 迈向下一阶段',
        en: 'advancement / progress forward',
      },
      usageNote: {
        'zh-TW': '濁音 ze 與撥音 n：ze-n-shi-n。',
        'zh-CN': '浊音 ze 与拨音 n：ze-n-shi-n。',
        en: 'Voiced ze with hatsuon.',
      },
      sentence: 'つぎのステップへぜんしんしましょう。',
      sentenceReading: 'つぎのステップへぜんしんしましょう。',
      sentenceRomaji: 'Tsugi no suteppu e zenshin shimashou.',
      sentenceMeaning: {
        'zh-TW': '讓我們朝著下一個階段邁進吧。',
        'zh-CN': '让我们朝着下一个阶段迈进吧。',
        en: 'Let us advance to the next step.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f24-01',
      incorrect: {
        'zh-TW': '評量未達 100 分就感到挫折灰心，認為自己完全沒學會',
        'zh-CN': '评量未达 100 分就感到挫折灰心，认为自己完全没学会',
        en: 'Feeling discouraged if the capstone score is below 100% and assuming nothing was learned.',
      },
      correct: {
        'zh-TW': '結業評量是診斷學習弱點的工具，針對標記為待加強的領域針對性重溫即可',
        'zh-CN': '结业评量是诊断学习弱点的工具，针对标记为待加强的领域针对性重温即可',
        en: 'The capstone assessment is a diagnostic tool—simply review the specific weak areas it highlights.',
      },
      explanation: {
        'zh-TW': '形成性評量的價值在於精準反饋認知漏洞，70% 即為合格，及時修復弱點正是最高效的學習方式。',
        'zh-CN': '形成性测评的价值在于精准反馈认知漏洞，70% 即为合格，及时修复弱点正是最高效的学习方式。',
        en: 'Formative assessment diagnoses weak spots; reaching 70% is passing and targeted review builds mastery.',
      },
      remedyTip: {
        'zh-TW': '查看各領域得分量表，直接點擊「建議重溫課程」按鈕回顧相關單元。',
        'zh-CN': '查看各领域得分量表，直接点击「建议重温课程」按钮回顾相关单元。',
        en: 'Inspect the domain breakdown and click recommended lesson buttons.',
      },
    },
    {
      id: 'err-f24-02',
      incorrect: {
        'zh-TW': '只憑直覺亂猜選項，做完不看選項錯因深度解析',
        'zh-CN': '只凭直觉乱猜选项，做完不看选项错因深度解析',
        en: 'Guessing answers by intuition and skipping the per-option error explanations after submitting.',
      },
      correct: {
        'zh-TW': '認真閱讀每一題提交後的錯因解析，理解誘答選項為何錯誤',
        'zh-CN': '认真阅读每一题提交后的错因解析，理解诱答选项为何错误',
        en: 'Read every post-submission explanation carefully to understand why each distractor is incorrect.',
      },
      explanation: {
        'zh-TW': '每個誘答選項都代表了典型學習誤區，閱讀解析能大幅增進音韻學與字形幾何深度理解。',
        'zh-CN': '每个诱答选项都代表了典型学习误区，阅读解析能大幅增进音韵学与字形几何深度理解。',
        en: 'Distractor explanations clarify common cognitive traps and solidify deep structural understanding.',
      },
      remedyTip: {
        'zh-TW': '點開答錯題目的燈泡圖標，詳細比對正解與誘答的理由。',
        'zh-CN': '点开答错题目的灯泡图标，详细比对正解与诱答的理由。',
        en: 'Review all lightbulb explanation callouts carefully.',
      },
    },
  ],
  practiceActivities: ['review', 'jlpt'],
  assessmentItems: [
    // ----------------------------------------------------
    // Domain 1: Hiragana (Q1–Q5)
    // ----------------------------------------------------
    {
      id: 'q-f24-hir-01',
      question: {
        'zh-TW': '【平假名】平假名五十音圖「あ行（母音行）」的 5 個基本假名依序為何？',
        'zh-CN': '【平假名】平假名五十音图「あ行（元音行）」的 5 个基本假名依序为何？',
        en: '[Hiragana] What is the correct sequence of the 5 basic vowels in the A-row?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-a-row',
      options: [
        {
          id: 'opt-q-f24-hir-01-a',
          text: 'あ、い、う、え、お（a, i, u, e, o）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。あ行五母音由上而下、由前至後標準排列為 a, i, u, e, o。',
            'zh-CN': '正确。あ行五元音由上而下、由前至后标准排列为 a, i, u, e, o。',
            en: 'Correct. Standard 5 vowels.',
          },
        },
        {
          id: 'opt-q-f24-hir-01-b',
          text: 'か、き、く、け、こ（ka, ki, ku, ke, ko）',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別歸屬混淆錯誤。這是「か行」子音行，非母音「あ行」。',
            'zh-CN': '行别归属混淆错误。这是「か行」辅音行，非元音「あ行」。',
            en: 'Incorrect row confusion.',
          },
        },
        {
          id: 'opt-q-f24-hir-01-c',
          text: 'さ、し、す、せ、そ（sa, shi, su, se, so）',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別歸屬混淆錯誤。這是「さ行」，非「あ行」。',
            'zh-CN': '行别归属混淆错误。这是「さ行」，非「あ行」。',
            en: 'Incorrect row attribution.',
          },
        },
        {
          id: 'opt-q-f24-hir-01-d',
          text: 'ア、イ、ウ、エ、オ（片假名字形）',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形體系顛倒錯誤。這是「片假名」，題目指定詢問「平假名」。',
            'zh-CN': '字形体系颠倒错误。这是「片假名」，题目指定询问「平假名」。',
            en: 'Incorrect katakana glyph confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-hir-02',
      question: {
        'zh-TW': '【平假名】平假名「か行」的第二個假名「き（ki）」由哪種漢字草書演變而來？',
        'zh-CN': '【平假名】平假名「か行」的第二个假名「き（ki）」由哪种汉字草书演变而来？',
        en: '[Hiragana] Which kanji cursive form did the hiragana "き" (ki) evolve from?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ka-row',
      options: [
        {
          id: 'opt-q-f24-hir-02-a',
          text: '「幾」的草書字形',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「き」源自草書「幾」，兩橫一豎帶圓弧提筆。',
            'zh-CN': '正确。「き」源自草书「幾」，两横一竖带圆弧提笔。',
            en: 'Correct. Derived from cursive 幾.',
          },
        },
        {
          id: 'opt-q-f24-hir-02-b',
          text: '「安」的楷書字形',
          isCorrect: false,
          explanation: {
            'zh-TW': '漢字源流混淆錯誤。「安」是平假名「あ」的字源，非「き」。',
            'zh-CN': '汉字源流混淆错误。「安」是平假名「あ」的字源，非「き」。',
            en: 'Incorrect source kanji confusion.',
          },
        },
        {
          id: 'opt-q-f24-hir-02-c',
          text: '「天」的隸書字形',
          isCorrect: false,
          explanation: {
            'zh-TW': '漢字源流混淆錯誤。「天」演變為平假名「て」，非「き」。',
            'zh-CN': '汉字源流混淆错误。「天」演变为平假名「て」，非「き」。',
            en: 'Incorrect source kanji confusion.',
          },
        },
        {
          id: 'opt-q-f24-hir-02-d',
          text: '「木」的甲骨文',
          isCorrect: false,
          explanation: {
            'zh-TW': '字源時代與演變完全失真錯誤。日語假名源自唐代漢字草書，非甲骨文。',
            'zh-CN': '字源时代与演变完全失真错误。日语假名源自唐代汉字草书，非甲骨文。',
            en: 'Incorrect historical era falsehood.',
          },
        },
      ],
    },
    {
      id: 'q-f24-hir-03',
      question: {
        'zh-TW': '【平假名】平假名「さ行」中，屬於無聲齦顎摩擦音 [ɕ] 的假名是哪一個？',
        'zh-CN': '【平假名】平假名「さ行」中，属于无声龈颚摩擦音 [ɕ] 的假名是哪一个？',
        en: '[Hiragana] Which hiragana in the sa-row represents the voiceless alveolo-palatal fricative [ɕ]?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-sa-row',
      options: [
        {
          id: 'opt-q-f24-hir-03-a',
          text: 'し（shi）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「し」在母音 i 前顎化為齦顎摩擦音 [ɕi]（羅馬字拼為 shi）。',
            'zh-CN': '正确。「し」在元音 i 前颚化为龈颚摩擦音 [ɕi]（罗马字拼为 shi）。',
            en: 'Correct. Palatalized to [ɕi].',
          },
        },
        {
          id: 'opt-q-f24-hir-03-b',
          text: 'さ（sa）',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻特徵判斷錯誤。「さ」是齒齦音 [sa]，非顎化摩擦音。',
            'zh-CN': '音韵特征判断错误。「さ」是齿龈音 [sa]，非颚化摩擦音。',
            en: 'Incorrect alveolar non-palatal sound.',
          },
        },
        {
          id: 'opt-q-f24-hir-03-c',
          text: 'す（su）',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻特徵判斷錯誤。「す」是齒齦摩擦音 [sɯᵝ]，非顎化。',
            'zh-CN': '音韵特征判断错误。「す」是齿龈摩擦音 [sɯᵝ]，非颚化。',
            en: 'Incorrect non-palatal fricative.',
          },
        },
        {
          id: 'opt-q-f24-hir-03-d',
          text: 'そ（so）',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻特徵判斷錯誤。「そ」為 [so]，不顎化。',
            'zh-CN': '音韵特征判断错误。「そ」为 [so]，不颚化。',
            en: 'Incorrect non-palatal vowel combination.',
          },
        },
      ],
    },
    {
      id: 'q-f24-hir-04',
      question: {
        'zh-TW': '【平假名】平假名「た行」中，屬於塞擦音 [t͡s] 的假名是哪一個？',
        'zh-CN': '【平假名】平假名「た行」中，属于塞擦音 [t͡s] 的假名是哪一个？',
        en: '[Hiragana] Which hiragana in the ta-row represents the alveolar affricate [t͡s]?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ta-row',
      options: [
        {
          id: 'opt-q-f24-hir-04-a',
          text: 'つ（tsu）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「つ」是齒齦塞擦音 [t͡sɯᵝ]，羅馬字寫作 tsu。',
            'zh-CN': '正确。「つ」是齿龈塞擦音 [t͡sɯᵝ]，罗马字写作 tsu。',
            en: 'Correct. Alveolar affricate tsu.',
          },
        },
        {
          id: 'opt-q-f24-hir-04-b',
          text: 'た（ta）',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音方式混淆錯誤。「た」是單純塞音 [ta]，非塞擦音。',
            'zh-CN': '发音方式混淆错误。「た」是单纯塞音 [ta]，非塞擦音。',
            en: 'Incorrect simple plosive.',
          },
        },
        {
          id: 'opt-q-f24-hir-04-c',
          text: 'て（te）',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音方式混淆錯誤。「て」也是塞音 [te]，非塞擦音。',
            'zh-CN': '发音方式混淆错误。「て」也是塞音 [te]，非塞擦音。',
            en: 'Incorrect simple plosive.',
          },
        },
        {
          id: 'opt-q-f24-hir-04-d',
          text: 'と（to）',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音方式混淆錯誤。「と」亦為塞音 [to]。',
            'zh-CN': '发音方式混淆错误。「と」亦为塞音 [to]。',
            en: 'Incorrect simple plosive.',
          },
        },
      ],
    },
    {
      id: 'q-f24-hir-05',
      question: {
        'zh-TW': '【平假名】平假名筆順原則中，下列何者為最重要的通用運筆核心？',
        'zh-CN': '【平假名】平假名笔顺原则中，下列何者为最重要的通用运笔核心？',
        en: '[Hiragana] What is the most critical core principle in hiragana stroke order?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-stroke-order-principles',
      assessmentConstructKind: 'KP_BOUND',
      options: [
        {
          id: 'opt-q-f24-hir-05-a',
          text: '由上而下、由左至右，維持筆畫氣韻連貫（氣脈不斷）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語平假名源自書法草書，筆勢自上而下、左至右且講究筆意氣脈相連。',
            'zh-CN': '正确。日语平假名源自书法草书，笔势自上而下、左至右且讲究笔意气脉相连。',
            en: 'Correct. Top-to-bottom, left-to-right, dynamic continuity.',
          },
        },
        {
          id: 'opt-q-f24-hir-05-b',
          text: '遇到橫劃與豎劃交叉時，一律先寫垂直豎劃，後寫水平橫劃',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆順通則錯誤。漢字與平假名運筆常規通常為先橫後豎、由上而下（如演化自「十、木」之骨架）。',
            'zh-CN': '笔顺通则错误。汉字与平假名运笔常规通常为先横后竖、由上而下（如演化自「十、木」之骨架）。',
            en: 'Incorrect stroke order convention error; standard rules prioritize horizontal before vertical.',
          },
        },
        {
          id: 'opt-q-f24-hir-05-c',
          text: '所有假名都必須嚴格一筆連寫到底，中間不可有任何提筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '手寫筆劃常識錯誤。平假名包含多筆畫文字（如 き、さ、た、ほ），常見教學手寫模型多採提筆分劃（非強制法定單筆）。',
            'zh-CN': '手写笔画常识错误。平假名包含多笔画文字（如 き、さ、た、ほ），常见教学手写模型多采提笔分划（非强制法定单笔）。',
            en: 'Incorrect continuous cursive dogma; common teaching handwriting models use distinct detached strokes.',
          },
        },
        {
          id: 'opt-q-f24-hir-05-d',
          text: '所有弧筆一律由右向左反向逆推收筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '運筆動線錯誤。平假名弧線通常順應毛筆草化動態由左向右或順時針流暢過渡。',
            'zh-CN': '运笔动线错误。平假名弧线通常顺应毛笔草化动态由左向右或顺时针流畅过渡。',
            en: 'Incorrect reverse curvature trajectory error.',
          },
        },
      ],
    },

    // ----------------------------------------------------
    // Domain 2: Katakana (Q6–Q10)
    // ----------------------------------------------------
    {
      id: 'q-f24-kat-01',
      question: {
        'zh-TW': '【片假名】片假名「ア行（a, i, u, e, o）」的正確字形依序為何？',
        'zh-CN': '【片假名】片假名「ア行（a, i, u, e, o）」的正确字形依序为何？',
        en: '[Katakana] What is the correct katakana glyph sequence for the A-row?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-a-row',
      options: [
        {
          id: 'opt-q-f24-kat-01-a',
          text: 'ア、イ、ウ、エ、オ',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名ア行五母音字形標準對應為 ア、イ、ウ、エ、オ。',
            'zh-CN': '正确。片假名ア行五元音字形标准对应为 ア、イ、ウ、エ、オ。',
            en: 'Correct. Standard Katakana A-row.',
          },
        },
        {
          id: 'opt-q-f24-kat-01-b',
          text: 'カ、キ、ク、ケ、コ',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別混淆錯誤。這是カ行片假名，非ア行。',
            'zh-CN': '行别混淆错误。这是カ行片假名，非ア行。',
            en: 'Incorrect row confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-01-c',
          text: 'あ、い、う、え、お',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形體系顛倒錯誤。這是平假名，非片假名。',
            'zh-CN': '字形体系颠倒错误。这是平假名，非片假名。',
            en: 'Incorrect script confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-01-d',
          text: 'サ、シ、ス、セ、ソ',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別混淆錯誤。這是サ行片假名。',
            'zh-CN': '行别混淆错误。这是サ行片假名。',
            en: 'Incorrect row confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-kat-02',
      question: {
        'zh-TW': '【片假名】片假名「カ行」中，由漢字「久」的左側部分部首演化而來的假名是哪一個？',
        'zh-CN': '【片假名】片假名「カ行」中，由汉字「久」的左侧部分部首演化而来的假名是哪一个？',
        en: '[Katakana] Which katakana in the ka-row evolved from the left part of kanji "久"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-ka-row',
      options: [
        {
          id: 'opt-q-f24-kat-02-a',
          text: 'ク（ku）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名「ク」截取自楷書「久」的左側筆畫。',
            'zh-CN': '正确。片假名「ク」截取自楷书「久」的左侧笔画。',
            en: 'Correct. Derived from 久.',
          },
        },
        {
          id: 'opt-q-f24-kat-02-b',
          text: 'カ（ka）',
          isCorrect: false,
          explanation: {
            'zh-TW': '字源混淆錯誤。「カ」源自「加」的左側「力」，非「久」。',
            'zh-CN': '字源混淆错误。「カ」源自「加」的左侧「力」，非「久」。',
            en: 'Incorrect source kanji confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-02-c',
          text: 'キ（ki）',
          isCorrect: false,
          explanation: {
            'zh-TW': '字源混淆錯誤。「キ」源自「幾」的上部，非「久」。',
            'zh-CN': '字源混淆错误。「キ」源自「幾」的上部，非「久」。',
            en: 'Incorrect source kanji confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-02-d',
          text: 'コ（ko）',
          isCorrect: false,
          explanation: {
            'zh-TW': '字源混淆錯誤。「コ」源自「己」的起筆兩畫，非「久」。',
            'zh-CN': '字源混淆错误。「コ」源自「己」的起笔两画，非「久」。',
            en: 'Incorrect source kanji confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-kat-03',
      question: {
        'zh-TW': '【片假名】在現代片假名外來語表記中，長音符號「ー」的主要功能為何？',
        'zh-CN': '【片假名】在现代片假名外来语表记中，长音符号「ー」的主要功能为何？',
        en: '[Katakana] What is the primary function of the prolonged sound mark (ー) in modern katakana loanwords?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-loanwords',
      options: [
        {
          id: 'opt-q-f24-kat-03-a',
          text: '表示將前一個假名的母音延長整整 1 拍時長（與前音合計為 2 拍）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名長音符「ー」具有獨立 1 拍時長，將前接母音等值延長。',
            'zh-CN': '正确。片假名长音符「ー」具有独立 1 拍时长，将前接元音等值延长。',
            en: 'Correct. The chouonpu adds one full mora duration.',
          },
        },
        {
          id: 'opt-q-f24-kat-03-b',
          text: '表示該假名必須發成英語捲舌 /r/ 音',
          isCorrect: false,
          explanation: {
            'zh-TW': '外來語音符混淆錯誤。長音符號「ー」僅代表將前一個母音拉長 1 拍，並非英語捲舌音。',
            'zh-CN': '外来语音符混淆错误。长音符号「ー」仅代表将前一个元音拉长 1 拍，并非英语卷舌音。',
            en: 'Incorrect rhotic vowel confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-03-c',
          text: '表示必須將前一個假名讀作促音停頓一拍',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻符號混淆錯誤。長音為母音延長 1 拍，促音則為後續子音的閉鎖停頓或摩擦延長（占 1 拍），兩者機制截然不同。',
            'zh-CN': '音韵符号混淆错误。长音为元音延长 1 拍，促音则为后续辅音的闭锁停顿或摩擦延长（占 1 拍），两者机制截然不同。',
            en: 'Incorrect confusion between chouon (prolonged vowel) and sokuon (consonant hold/prolongation).',
          },
        },
        {
          id: 'opt-q-f24-kat-03-d',
          text: '表示此處音高必須驟降至極低點',
          isCorrect: false,
          explanation: {
            'zh-TW': '重音與長音混淆錯誤。長音符號標示的是拍數時長（音長），而非重音核（音高）。',
            'zh-CN': '重音与长音混淆错误。长音符号标示的是拍数时长（音长），而非重音核（音高）。',
            en: 'Incorrect confusion between pitch accent kernel and vowel length.',
          },
        },
      ],
    },
    {
      id: 'q-f24-kat-04',
      question: {
        'zh-TW': '【片假名】對照本課手寫範字，サ行中哪個假名第一筆先向右、再折向左下拉出長撇，第二筆另起向右下撇出？',
        'zh-CN': '【片假名】对照本课手写范字，サ行中哪个假名第一笔先向右、再折向左下拉出长撇，第二笔另起向右下撇出？',
        en: '[Katakana] In the handwritten models shown in this lesson, which sa-row kana is written with a rightward stroke turning down-left, followed by a separate stroke sweeping down-right?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-sa-row',
      options: [
        {
          id: 'opt-q-f24-kat-04-a',
          text: 'ス（su）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。ス為兩筆：先寫上方起筆後向左下延伸的折撇，再寫向右下伸出的第二筆（第二筆並非點畫，請對照所附範字）。',
            'zh-CN': '正确。ス为两笔：先写上方起笔后向左下延伸的折撇，再写向右下伸出的第二笔（第二笔并非点画，请对照所附范字）。',
            en: 'Correct. ス has two strokes: first a top stroke turning down-left, then a separate stroke sweeping down-right (not merely a dot).',
          },
        },
        {
          id: 'opt-q-f24-kat-04-b',
          text: 'サ（sa）',
          isCorrect: false,
          explanation: {
            'zh-TW': '幾何筆畫混淆錯誤。「サ」為三筆（一橫兩豎），非ス之結構。',
            'zh-CN': '几何笔画混淆错误。「サ」为三笔（一横两竖），非ス之结构。',
            en: 'Incorrect stroke count confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-04-c',
          text: 'セ（se）',
          isCorrect: false,
          explanation: {
            'zh-TW': '幾何筆畫混淆錯誤。「セ」由橫折與下橫折構成，非ス。',
            'zh-CN': '几何笔画混淆错误。「セ」由横折与下横折构成，非ス。',
            en: 'Incorrect glyph confusion.',
          },
        },
        {
          id: 'opt-q-f24-kat-04-d',
          text: 'ソ（so）',
          isCorrect: false,
          explanation: {
            'zh-TW': '幾何筆畫混淆錯誤。「ソ」為兩筆斜點與撇，非折鉤。',
            'zh-CN': '几何笔画混淆错误。「ソ」为两笔斜点与撇，非折钩。',
            en: 'Incorrect stroke confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-kat-05',
      question: {
        'zh-TW': '【片假名】對照本課手寫範字，タ行中哪個假名先寫上方由右上向左下的短撇，再寫橫畫，最後自上往下穿過橫畫並向左下彎收？',
        'zh-CN': '【片假名】对照本课手写范字，タ行中哪个假名先写上方由右上向左下的短撇，再写横画，最后自上往下穿过横画并向左下弯收？',
        en: '[Katakana] In the handwritten models, which ta-row kana begins with a short upper stroke from upper-right toward lower-left, then a horizontal stroke, followed by a downward stroke crossing the horizontal and curving left?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-ta-row',
      options: [
        {
          id: 'opt-q-f24-kat-05-a',
          text: 'チ（chi）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。チ為三筆：上方短撇、橫畫、由上往下穿橫並向左下彎收的長筆；常見楷書千字來源的標準手寫順亦如此。',
            'zh-CN': '正确。チ为三笔：上方短撇、横画、由上往下穿横并向左下弯收的长笔；常见楷书千字来源的标准手写顺亦如此。',
            en: 'Correct. チ has three strokes: an upper short slant from upper-right toward lower-left, a horizontal, and a long stroke crossing downward and curving left.',
          },
        },
        {
          id: 'opt-q-f24-kat-05-b',
          text: 'タ（ta）',
          isCorrect: false,
          explanation: {
            'zh-TW': '幾何結構混淆錯誤。「タ」源自「多」之上半，三筆結構不同於チ。',
            'zh-CN': '几何结构混淆错误。「タ」源自「多」之上半，三笔结构不同于チ。',
            en: 'Incorrect glyph confusion with ta.',
          },
        },
        {
          id: 'opt-q-f24-kat-05-c',
          text: 'ツ（tsu）',
          isCorrect: false,
          explanation: {
            'zh-TW': '幾何結構混淆錯誤。「ツ」為三點水筆勢，非チ。',
            'zh-CN': '几何结构混淆错误。「ツ」为三点水笔势，非チ。',
            en: 'Incorrect glyph confusion with tsu.',
          },
        },
        {
          id: 'opt-q-f24-kat-05-d',
          text: 'テ（te）',
          isCorrect: false,
          explanation: {
            'zh-TW': '幾何結構混淆錯誤。「テ」為兩橫加一長撇。',
            'zh-CN': '几何结构混淆错误。「テ」为两横加一长撇。',
            en: 'Incorrect glyph confusion with te.',
          },
        },
      ],
    },

    // ----------------------------------------------------
    // Domain 3: Special Sounds & Mora (Q11–Q15)
    // ----------------------------------------------------
    {
      id: 'q-f24-spe-01',
      question: {
        'zh-TW': '【特殊音】日語濁音右上角的兩點標記（濁點「゛」）在生理語音學上的核心本質是什麼？',
        'zh-CN': '【特殊音】日语浊音右上角的两点标记（浊点「゛」）在生理语音学上的核心本质是什么？',
        en: '[Special Sounds] What is the physiological acoustic essence of dakuten (゛)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-dakuon-concept',
      options: [
        {
          id: 'opt-q-f24-spe-01-a',
          text: '促使聲帶產生實質閉合振動（清音變為帶聲濁音）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。濁點指示聲帶振動，將無聲清音轉為有聲濁音。',
            'zh-CN': '正确。浊点指示声带振动，将无声清音转为有声浊音。',
            en: 'Correct. Dakuten designates vocal fold vibration.',
          },
        },
        {
          id: 'opt-q-f24-spe-01-b',
          text: '表示該假名必須讀作強烈噴氣的送氣清音 [kʰ, tʰ, pʰ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '聲學概念混淆錯誤。濁點標記的是「聲帶振動（有聲性）」，而非送氣強弱。',
            'zh-CN': '声学概念混淆错误。浊点标记的是「声带振动（有声性）」，而非送气强弱。',
            en: 'Incorrect confusion of voicing with aspiration burst.',
          },
        },
        {
          id: 'opt-q-f24-spe-01-c',
          text: '表示這個音必須讀作英語的鼻塞感',
          isCorrect: false,
          explanation: {
            'zh-TW': '生理機制混淆錯誤。鼻音是撥音與鼻化音，非塞音濁化。',
            'zh-CN': '生理机制混淆错误。鼻音是拨音与鼻化音，非塞音浊化。',
            en: 'Incorrect confusion with nasality.',
          },
        },
        {
          id: 'opt-q-f24-spe-01-d',
          text: '表示該假名必須讀成英語的咬舌擦音 [θ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '語音學特徵混淆錯誤。日語濁點使清塞音/清擦音轉變為濁塞音/濁擦音，無齒間咬舌音。',
            'zh-CN': '语音学特征混淆错误。日语浊点使清塞音/清擦音转变为浊塞音/浊擦音，无齿间咬舌音。',
            en: 'Incorrect interdental fricative confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-spe-02',
      question: {
        'zh-TW': '【特殊音】平假名半濁音「ぱ行（ぱ・ぴ・ぷ・ぺ・ぽ）」右上角的圈號（半濁點「゜」）代表何種子音發音？',
        'zh-CN': '【特殊音】平假名半浊音「ぱ行（ぱ・ぴ・ぷ・ぺ・ぽ）」右上角的圈号（半浊点「゜」）代表何种辅音发音？',
        en: '[Special Sounds] What consonant does the handakuten (゜) circle represent in the pa-row?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-handakuon-concept',
      options: [
        {
          id: 'opt-q-f24-spe-02-a',
          text: '雙唇清塞音 [p]（不送氣爆破）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。半濁點標記雙唇清塞音 /p/。',
            'zh-CN': '正确。半浊点标记双唇清塞音 /p/。',
            en: 'Correct. Handakuten designates bilabial plosive [p].',
          },
        },
        {
          id: 'opt-q-f24-spe-02-b',
          text: '齒齦摩擦音 [s]',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音部位混淆錯誤。[s] 是サ行清音，非半濁音。',
            'zh-CN': '发音部位混淆错误。[s] 是サ行清音，非半浊音。',
            en: 'Incorrect consonant confusion.',
          },
        },
        {
          id: 'opt-q-f24-spe-02-c',
          text: '雙唇鼻音 [m]',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音方式混淆錯誤。[m] 是マ行鼻音，非半濁音。',
            'zh-CN': '发音方式混淆错误。[m] 是マ行鼻音，非半浊音。',
            en: 'Incorrect nasal consonant confusion.',
          },
        },
        {
          id: 'opt-q-f24-spe-02-d',
          text: '軟顎塞音 [k]',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音部位混淆錯誤。[k] 是カ行清音。',
            'zh-CN': '发音部位混淆错误。[k] 是カ行清音。',
            en: 'Incorrect velar consonant confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-spe-03',
      question: {
        'zh-TW': '【特殊音】日語單詞「おばあさん（祖母/老奶奶）」中，長音「ばあ」總共占幾拍（Mora）？',
        'zh-CN': '【特殊音】日语单词「おばあさん（祖母/老奶奶）」中，长音「ばあ」总共占几拍（Mora）？',
        en: '[Special Sounds] How many morae does the prolonged syllable "ばあ" count in "おばあさん"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-chouon-concept',
      options: [
        {
          id: 'opt-q-f24-spe-03-a',
          text: '2 拍（ば 占 1 拍，長音 あ 獨立占 1 拍，合計 2 拍等時長）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語長音在音韻節奏上佔 2 拍相對時長，不可壓縮為 1 拍。',
            'zh-CN': '正确。日语长音在音韵节奏上占 2 拍相对时长，不可压缩为 1 拍。',
            en: 'Correct. A long vowel occupies 2 relative morae and should not be shortened to 1 mora.',
          },
        },
        {
          id: 'opt-q-f24-spe-03-b',
          text: '3 拍（誤將長音重複加倍計算）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數多計錯誤。「ばあ」由「ば」(1拍) 與長音「あ」(1拍) 構成，共 2 拍，不可多算為 3 拍。',
            'zh-CN': '拍数多计错误。「ばあ」由「ば」(1拍) 与长音「あ」(1拍) 构成，共 2 拍，不可多算为 3 拍。',
            en: 'Incorrect overcounting error.',
          },
        },
        {
          id: 'opt-q-f24-spe-03-c',
          text: '4 拍（誤將整個單詞的所有母音重複累計）',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻長度多計錯誤。長音僅占獨立 1 拍，不可重複累計。',
            'zh-CN': '音韵长度多计错误。长音仅占独立 1 拍，不可重复累计。',
            en: 'Incorrect cumulative vowel duration fallacy.',
          },
        },
        {
          id: 'opt-q-f24-spe-03-d',
          text: '1 拍（長音純屬裝飾，不占任何時間時長）',
          isCorrect: false,
          explanation: {
            'zh-TW': '長音拍數忽視錯誤。日語長音在節奏上佔獨立 1 拍相對時長，若忽略會將「おばあさん」誤讀為「おばさん」。',
            'zh-CN': '长音拍数忽视错误。日语长音在节奏上占独立 1 拍相对时长，若忽略会将「おばあさん」误读为「おばさん」。',
            en: 'Incorrect zero mora fallacy for prolonged vowel.',
          },
        },
      ],
    },
    {
      id: 'q-f24-spe-04',
      question: {
        'zh-TW': '【特殊音】促音「っ」在單詞「きって（切手）」中的發音生理機制是什麼？',
        'zh-CN': '【特殊音】促音「っ」在单词「きって（切手）」中的发音生理机制是什么？',
        en: '[Special Sounds] What is the physiological mechanism of sokuon (っ) in "きって"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-sokuon-concept',
      options: [
        {
          id: 'opt-q-f24-spe-04-a',
          text: '在後續子音 te 的齒齦部位形成無聲氣流閉鎖，停頓阻氣整整 1 拍時長',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。促音在塞音前形成口腔閉鎖阻氣，維持 1 拍無聲停頓。',
            'zh-CN': '正确。促音在塞音前形成口腔闭锁阻气，维持 1 拍无声停顿。',
            en: 'Correct. Closure and hold for exactly 1 mora.',
          },
        },
        {
          id: 'opt-q-f24-spe-04-b',
          text: '將前一個母音延長 1 拍發出平順長音（如 きいて）',
          isCorrect: false,
          explanation: {
            'zh-TW': '促音與長音混淆錯誤。延長前一個母音是長音（如 きいて），在「きって」中則是後續子音 /t/ 的閉鎖延長 1 拍。',
            'zh-CN': '促音与长音混淆错误。延长前一个元音是长音（如 きいて），在「きって」中则是后续辅音 /t/ 的闭锁延长 1 拍。',
            en: 'Incorrect confusion with vowel lengthening; きって holds consonant closure for /t/, unlike vowel-lengthened きいて.',
          },
        },
        {
          id: 'opt-q-f24-spe-04-c',
          text: '把「つ」大聲完整念出來',
          isCorrect: false,
          explanation: {
            'zh-TW': '大小假名概念混淆錯誤。促音是小字っ閉鎖停頓，不可念出完整 tsu。',
            'zh-CN': '大小假名概念混淆错误。促音是小字っ闭锁停顿，不可念出完整 tsu。',
            en: 'Incorrect full syllable confusion.',
          },
        },
        {
          id: 'opt-q-f24-spe-04-d',
          text: '將前一個母音音調向上挑高三度，不進行任何氣流阻斷',
          isCorrect: false,
          explanation: {
            'zh-TW': '聲調與促音混淆錯誤。促音為拍節停頓，非音高調型變化，無視促音會將「きって」變成「きて」。',
            'zh-CN': '声调与促音混淆错误。促音为拍节停顿，非音高调型变化，无视促音会将「きって」变成「きて」。',
            en: 'Incorrect tonal substitution error for consonant stop.',
          },
        },
      ],
    },
    {
      id: 'q-f24-spe-05',
      question: {
        'zh-TW': '【特殊音】拗音「きゃ（kya）」在日語拍數律動中應計算為幾拍（Mora）？',
        'zh-CN': '【特殊音】拗音「きゃ（kya）」在日语拍数律动中应计算为几拍（Mora）？',
        en: '[Special Sounds] How many morae does the contracted sound "きゃ" (kya) count in Japanese?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-youon-concept',
      options: [
        {
          id: 'opt-q-f24-spe-05-a',
          text: '整整 1 拍（開拗音顎化合成一個獨立拍節）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。拗音由大假名加小假名組成，整體顎化占據且僅占據 1 拍。',
            'zh-CN': '正确。拗音由大假名加小假名组成，整体颚化占据且仅占据 1 拍。',
            en: 'Correct. Yōon palatalized syllable counts as exactly 1 mora.',
          },
        },
        {
          id: 'opt-q-f24-spe-05-b',
          text: '2 拍（拆成 ki 一拍加上 ya 一拍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數拆分顛倒錯誤。拆成 2 拍是直音「きや（ki-ya）」，拗音「きゃ」只有 1 拍。',
            'zh-CN': '拍数拆分颠倒错误。拆成 2 拍是直音「きや（ki-ya）」，拗音「きゃ」只有 1 拍。',
            en: 'Incorrect splitting into 2 morae.',
          },
        },
        {
          id: 'opt-q-f24-spe-05-c',
          text: '3 拍（誤將小字算 2 拍加上大字 1 拍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拗音拍數多計錯誤。拗音由兩個假名字元複合為單一硬顎化音節，整體嚴格占 1 拍。',
            'zh-CN': '拗音拍数多计错误。拗音由两个假名字元复合为单一硬腭化音节，整体严格占 1 拍。',
            en: 'Incorrect overcounting error for contracted digraph.',
          },
        },
        {
          id: 'opt-q-f24-spe-05-d',
          text: '隨後續母音自由浮動，時長不可預測',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍等時性忽視錯誤。日語拗音在拍節律動中具備嚴格的 1 拍等時長地位。',
            'zh-CN': '拍等时性忽视错误。日语拗音在拍节律动中具备严格的 1 拍等时长地位。',
            en: 'Incorrect indeterminate mora fallacy.',
          },
        },
      ],
    },

    // ----------------------------------------------------
    // Domain 4: Listening & Pitch Accent (Q16–Q19)
    // ----------------------------------------------------
    {
      id: 'q-f24-lis-01',
      question: {
        'zh-TW': '【重音與聽辨規則】日語母音 /a/ 在發音時，舌位與口腔開度與華語注音「ㄚ」相較有何差別？',
        'zh-CN': '【重音与听辨规则】日语元音 /a/ 在发音时，舌位与口腔开度与华语注音「ㄚ」相较有何差别？',
        en: '[Accent & Auditory Rules] How does Japanese vowel /a/ compare to Mandarin "a" in articulation?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-vowel-a',
      options: [
        {
          id: 'opt-q-f24-lis-01-a',
          text: '口腔開度稍小，舌位偏中低，肌肉放鬆不刻意大張嘴',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。日語母音 a 開度比漢語 a 略小，發音輕巧自然，不劇烈張大嘴。',
            'zh-CN': '正确。日语元音 a 开度比汉语 a 略小，发音轻巧自然，不剧烈张大嘴。',
            en: 'Correct. Smaller aperture and central-low tongue posture.',
          },
        },
        {
          id: 'opt-q-f24-lis-01-b',
          text: '舌位極度後縮，發出類似英語 "hot" 的後低圓唇音 [ɒ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音部位混淆錯誤。日語 /a/ 為央低不圓唇音，開口度適中自然，舌位不極端後縮。',
            'zh-CN': '调音部位混淆错误。日语 /a/ 为央低不圆唇音，开口度适中自然，舌位不极端后缩。',
            en: 'Incorrect back rounded vowel confusion.',
          },
        },
        {
          id: 'opt-q-f24-lis-01-c',
          text: '必須將雙唇用力縮圓向前突出成圓管狀',
          isCorrect: false,
          explanation: {
            'zh-TW': '圓唇特徵理解錯誤。日語 /a/ 為不圓唇音，雙唇自然微展，不可圓唇突出。',
            'zh-CN': '圆唇特征理解错误。日语 /a/ 为不圆唇音，双唇自然微展，不可圆唇突出。',
            en: 'Incorrect rounded posture error.',
          },
        },
        {
          id: 'opt-q-f24-lis-01-d',
          text: '必須強烈捲舌發出英語的 r 音',
          isCorrect: false,
          explanation: {
            'zh-TW': '外語語音干擾錯誤。日語母音完全不捲舌。',
            'zh-CN': '外语语音干扰错误。日语元音完全不卷舌。',
            en: 'Incorrect rhotic interference error.',
          },
        },
      ],
    },
    {
      id: 'q-f24-lis-02',
      question: {
        'zh-TW': '【重音概念】關於本課以普通拍構成、至少兩拍的東京式單純語之入門高低模型，下列哪一項說明適當？',
        'zh-CN': '【重音概念】关于本课以普通拍构成、至少两拍的东京式单纯语之入门高低模型，下列哪一项说明适当？',
        en: '[Accent concepts] Which statement appropriately describes this lesson’s introductory H/L model for simple Tokyo-accent words of at least two ordinary morae?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-pitch-accent-concept',
      options: [
        {
          id: 'opt-q-f24-lis-02-a',
          text: '在短語開頭示範時，頭高型常示為 H-L…，其餘基本型常示為 L-H…；以詞彙性下降核的位置或有無區別基本型（屬相對高低示意，非所有實際音高曲線之絕對定律）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。H/L 是東京式重音的相對高低入門示意，在短語開頭示範普通拍基本詞時，依詞彙性下降核的位置或有無區別調型；特殊拍、母音無聲化與語境仍會影響實際語流音高實現。',
            'zh-CN': '正确。H/L 是东京式重音的相对高低入门示意，在短语开头示范普通拍基本词时，依词汇性下降核的位置或有无区别调型；特殊拍、元音清化与语境仍会影响实际语流音高实现。',
            en: 'Correct. At phrase onset, H/L models relative Tokyo pitch with head-accented H-L… and other basic types L-H…, distinguished by the presence and position of the lexical fall kernel; special morae, devoicing, and intonation affect actual F0 contours.',
          },
        },
        {
          id: 'opt-q-f24-lis-02-b',
          text: '單純語在入門詞彙音型中可以設為上下自由跳躍多次重音核的調型',
          isCorrect: false,
          explanation: {
            'zh-TW': '重音調型概念錯誤。在東京式單純語的詞彙重音模型中，每個詞至多包含一個詞彙性下降核（平板型則無），而非設為多重詞彙重音核；句中多次起伏通常涉及跨詞邊界或句子語調。',
            'zh-CN': '重音调型概念错误。在东京式单纯语的词汇重音模型中，每个词至多包含一个词汇性下降核（平板型则无），而非设为多重词汇重音核；句中多次起伏通常涉及跨词边界或句子语调。',
            en: 'Incorrect accent kernel model assumption.',
          },
        },
        {
          id: 'opt-q-f24-lis-02-c',
          text: '每個音節的音量大小必須劇烈忽大忽小（強弱重音）',
          isCorrect: false,
          explanation: {
            'zh-TW': '重音類型混淆錯誤。日語為音高重音（Pitch Accent），而非音量強弱重音（Stress Accent）。',
            'zh-CN': '重音类型混淆错误。日语为音高重音（Pitch Accent），而非音量强弱重音（Stress Accent）。',
            en: 'Incorrect stress accent confusion.',
          },
        },
        {
          id: 'opt-q-f24-lis-02-d',
          text: '在東京式基本四類名詞的短語起始入門模型中，所有名詞起頭一律以相同 H-H-H 高平調表示且全無高低對比',
          isCorrect: false,
          explanation: {
            'zh-TW': '調型模型混淆錯誤。在短語開頭示範普通拍基本詞時，頭高型以高起下降（H-L…）與其他基本型（常示為 L-H…）區分，並非毫無音高升降與重音核對比（註：第2拍若為特殊拍或語境不同時，實際上升實現位置可能調整）。',
            'zh-CN': '调型模型混淆错误。在短语开头示范普通拍基本词时，头高型以高起下降（H-L…）与其他基本型（常示为 L-H…）区分，并非毫无音高升降与重音核对比（注：第2拍若为特殊拍或语境不同时，实际上升实现位置可能调整）。',
            en: 'Incorrect uniform flat-high pitch fallacy for all four basic Tokyo classes.',
          },
        },
      ],
    },
    {
      id: 'q-f24-lis-03',
      question: {
        'zh-TW': '【重音與聽辨規則】單詞「さくら（櫻花）」在東京標準語中屬於「平板型（0型）」，後接助詞「が」時音調走向為何？',
        'zh-CN': '【重音与听辨规则】单词「さくら（櫻花）」在东京标准语中属于「平板型（0型）」，后接助词「が」时音调走向为何？',
        en: '[Accent & Auditory Rules] In Tokyo Japanese, "sakura" is heiban (0). What is the pitch contour when followed by "ga"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-accent-heiban',
      options: [
        {
          id: 'opt-q-f24-lis-03-a',
          text: '第 1 拍低，第 2 拍起升高並一路平穩延伸至「が」，高音維持不降',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。平板型無重音核，低-高-高-高，後接助詞延續高音平原。',
            'zh-CN': '正确。平板型无重音核，低-高-高-高，后接助词延续高音平原。',
            en: 'Correct. Low first mora, remaining morae and particle stay high.',
          },
        },
        {
          id: 'opt-q-f24-lis-03-b',
          text: '在助詞「が」的位置立刻暴跌至極低點',
          isCorrect: false,
          explanation: {
            'zh-TW': '調型特徵混淆錯誤。後接助詞暴跌是尾高型的特徵，非平板型。',
            'zh-CN': '调型特征混淆错误。后接助词暴跌是尾高型的特征，非平板型。',
            en: 'Incorrect confusion with odaka pattern.',
          },
        },
        {
          id: 'opt-q-f24-lis-03-c',
          text: '第一拍極高，後續三拍全都微弱無聲',
          isCorrect: false,
          explanation: {
            'zh-TW': '調型顛倒錯誤。第一拍高是頭高型（1型），非平板型。',
            'zh-CN': '调型颠倒错误。第一拍高是头高型（1型），非平板型。',
            en: 'Incorrect confusion with atamadaka.',
          },
        },
        {
          id: 'opt-q-f24-lis-03-d',
          text: '助詞「が」的長度必須縮短為半拍',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍等時性忽視錯誤。助詞「が」同樣占據完整 1 拍時長，不可任意縮短。',
            'zh-CN': '拍等时性忽视错误。助词「が」同样占据完整 1 拍时长，不可任意缩短。',
            en: 'Incorrect mora compression error.',
          },
        },
      ],
    },
    {
      id: 'q-f24-lis-04',
      question: {
        'zh-TW': '【重音與聽辨規則】進行日語「影子跟讀（Shadowing）」訓練時，最核心的操作原則與發聲時機為何？',
        'zh-CN': '【重音与听辨规则】进行日语「影子跟读（Shadowing）」训练时，最核心的操作原则与发声时机为何？',
        en: '[Accent & Auditory Rules] In Japanese Shadowing practice, what is the core operational principle and vocalization timing?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-perception-shadowing',
      options: [
        {
          id: 'opt-q-f24-lis-04-a',
          text: '在母語者語音開口後如影子般即時同步跟隨發聲，不等待句尾停頓亦不依賴文字視讀',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。影子跟讀的核心在於母語音剛出即時緊隨模仿（如影隨形），建立即時聽覺-發音運動神經鏈，無需等整句放完才背誦。',
            'zh-CN': '正确。影子跟读的核心在于母语音刚出即时紧随模仿（如影随形），建立即时听觉-发音运动神经链，无需等整句放完才背诵。',
            en: 'Correct. Shadowing involves immediate vocal tracking as speech unfolds without script reliance.',
          },
        },
        {
          id: 'opt-q-f24-lis-04-b',
          text: '等整篇短文完全放完 5 分鐘後，憑心像默寫全文',
          isCorrect: false,
          explanation: {
            'zh-TW': '操作手法顛倒錯誤。等整篇短文放完默寫是聽寫記憶測驗，非影子跟讀。',
            'zh-CN': '操作手法颠倒错误。等整篇短文放完默写是听写记忆测验，非影子跟读。',
            en: 'Incorrect dictation memory test confusion.',
          },
        },
        {
          id: 'opt-q-f24-lis-04-c',
          text: '搶在音頻播放前搶先念出（預測搶答）',
          isCorrect: false,
          explanation: {
            'zh-TW': '方法錯誤。搶先念無法接受聽覺感知反饋，失去訓練意義。',
            'zh-CN': '方法错误。抢先念无法接受听觉感知反馈，失去训练意义。',
            en: 'Incorrect anticipation error.',
          },
        },
        {
          id: 'opt-q-f24-lis-04-d',
          text: '邊聽邊看繁體中文字幕，腦中默念中文翻譯',
          isCorrect: false,
          explanation: {
            'zh-TW': '視聽干擾錯誤。影子跟讀應脫離文字干擾，專注於語音聽覺神經輸入與口腔肌肉鏡像輸出。',
            'zh-CN': '视听干扰错误。影子跟读应脱离文字干扰，专注于语音听觉神经输入与口腔肌肉镜像输出。',
            en: 'Incorrect visual subtitle interference error.',
          },
        },
      ],
    },

    // ----------------------------------------------------
    // Domain 5: Everyday Vocabulary & Situations (Q20–Q23)
    // ----------------------------------------------------
    {
      id: 'q-f24-voc-01',
      question: {
        'zh-TW': '【實用詞彙】在日本咖啡店點餐時，指著菜單圖片表達「請給我這個」的標準句子為何？',
        'zh-CN': '【实用词汇】在日本咖啡店点餐时，指着菜单图片表达「请给我这个」的标准句子为何？',
        en: '[Everyday Vocabulary] How do you say "Please give me this" when pointing at a café menu in Japan?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f24-voc-01-a',
          text: 'これをください（Kore o kudasai）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。これ（這個）＋ を（受詞助詞）＋ ください（請給我），是最自然實用的點餐金句。',
            'zh-CN': '正确。これ（这个）＋ を（受词助词）＋ ください（请给我），是最自然实用的点餐金句。',
            en: 'Correct. Kore o kudasai is standard polite ordering.',
          },
        },
        {
          id: 'opt-q-f24-voc-01-b',
          text: 'これはいりません（我不需要這個）',
          isCorrect: false,
          explanation: {
            'zh-TW': '意思完全相反錯誤。「いりません」表示不需要、拒絕，非點餐。',
            'zh-CN': '意思完全相反错误。「いりません」表示不需要、拒绝，非点餐。',
            en: 'Incorrect opposite meaning.',
          },
        },
        {
          id: 'opt-q-f24-voc-01-c',
          text: 'これをどうぞ（這給您，把店員遞物用語誤當點餐請求）',
          isCorrect: false,
          explanation: {
            'zh-TW': '施受方向混淆錯誤。「どうぞ」是遞給對方物品時的用語（這給您），點餐向店員請求「請給我這個」應使用「これをください」。',
            'zh-CN': '施受方向混淆错误。「どうぞ」是递给对方物品时的用语（这给您），点餐向店员请求「请给我这个」应使用「これをください」。',
            en: 'Directionality confusion. "Douzo" offers something to the listener, whereas ordering from staff uses "kore o kudasai".',
          },
        },
        {
          id: 'opt-q-f24-voc-01-d',
          text: 'いくらですか（請問這個多少錢）',
          isCorrect: false,
          explanation: {
            'zh-TW': '溝通意圖混淆錯誤。「いくらですか」是用於詢價而非向店員點餐請求「請給我這個」。',
            'zh-CN': '沟通意图混淆错误。「いくらですか」是用于询价而非向店员点餐请求「请给我这个」。',
            en: 'Intent confusion. Ikura desu ka asks for the price rather than ordering.',
          },
        },
      ],
    },
    {
      id: 'q-f24-voc-02',
      question: {
        'zh-TW': '【實用詞彙】初次與日本朋友見面時，最標準禮貌的自我介紹開場問候語為何？',
        'zh-CN': '【实用词汇】初次与日本朋友见面时，最标准礼貌的自我介绍开场问候语为何？',
        en: '[Everyday Vocabulary] What is the standard polite greeting when introducing yourself for the first time?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f24-voc-02-a',
          text: 'はじめまして（Hajimemashite）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「はじめまして」為初次見面固定禮貌開場白。',
            'zh-CN': '正确。「はじめまして」为初次见面固定礼貌开场白。',
            en: 'Correct. Standard introduction opener.',
          },
        },
        {
          id: 'opt-q-f24-voc-02-b',
          text: 'ごちそうさまでした（謝謝款待）',
          isCorrect: false,
          explanation: {
            'zh-TW': '用餐情境混淆錯誤。這是用完餐後的致謝，非初次見面。',
            'zh-CN': '用餐情境混淆错误。这是用完餐后的致谢，非初次见面。',
            en: 'Incorrect post-meal phrase.',
          },
        },
        {
          id: 'opt-q-f24-voc-02-c',
          text: 'おやすみなさい（晚安）',
          isCorrect: false,
          explanation: {
            'zh-TW': '時間情境混淆錯誤。這是睡前晚安用語。',
            'zh-CN': '时间情境混淆错误。这是睡前晚安用语。',
            en: 'Incorrect bedtime greeting.',
          },
        },
        {
          id: 'opt-q-f24-voc-02-d',
          text: 'いってきます（我出門了）',
          isCorrect: false,
          explanation: {
            'zh-TW': '離家情境混淆錯誤。這是在家向家人通報出門的問候。',
            'zh-CN': '离家情境混淆错误。这是在家向家人通报出门的问候。',
            en: 'Incorrect leaving home phrase.',
          },
        },
      ],
    },
    {
      id: 'q-f24-voc-03',
      question: {
        'zh-TW': '【實用詞彙】在日本搭乘電車或新幹線時，購買「車票」所對應的平假名詞彙是哪一個？',
        'zh-CN': '【实用词汇】在日本搭乘电车或新干线时，购买「车票」所对应的平假名词汇是哪一个？',
        en: '[Everyday Vocabulary] Which hiragana word corresponds to train tickets in Japan?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f24-voc-03-a',
          text: 'きっぷ（切符，ki-p-pu）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。車票是「きっぷ」，切勿與郵票混淆。',
            'zh-CN': '正确。车票是「きっぷ」，切勿与邮票混淆。',
            en: 'Correct. Kippu means ticket.',
          },
        },
        {
          id: 'opt-q-f24-voc-03-b',
          text: 'きって（切手，ki-t-te）',
          isCorrect: false,
          explanation: {
            'zh-TW': '詞彙辨析混淆錯誤。「きって」是貼信封的郵票，非車票。',
            'zh-CN': '词汇辨析混淆错误。「きって」是贴信封的邮票，非车票。',
            en: 'Incorrect confusion with postage stamp.',
          },
        },
        {
          id: 'opt-q-f24-voc-03-c',
          text: 'かいさつ（改札，剪票口）',
          isCorrect: false,
          explanation: {
            'zh-TW': '車站設備與車票混淆錯誤。「かいさつ」是車站進出的剪票閘口，不是車票本身（きっぷ）。',
            'zh-CN': '车站设备与车票混淆错误。「かいさつ」是车站进出的检票闸口，不是车票本身（きっぷ）。',
            en: 'Facility vs ticket confusion. "Kaisatsu" refers to the ticket gate, not the ticket itself (kippu).',
          },
        },
        {
          id: 'opt-q-f24-voc-03-d',
          text: 'でぐち（出口，de-gu-chi）',
          isCorrect: false,
          explanation: {
            'zh-TW': '車站詞彙功能混淆錯誤。「でぐち」指車站出口標示，非「車票（きっぷ）」。',
            'zh-CN': '车站词汇功能混淆错误。「でぐち」指车站出口标示，非「车票（きっぷ）」。',
            en: 'Signage confusion. Deguchi refers to an exit sign, not a transit ticket (kippu).',
          },
        },
      ],
    },
    {
      id: 'q-f24-voc-04',
      question: {
        'zh-TW': '【實用詞彙】在日本車站或機場大廳尋找「出口」時，標識看板上的平假名通常標記為？',
        'zh-CN': '【实用词汇】在日本车站或机场大厅寻找「出口」时，标识看板上的平假名通常标记为？',
        en: '[Everyday Vocabulary] How is exit signage marked in hiragana at Japanese stations?',
      },
      type: 'SINGLE_CHOICE',
      assessmentConstructKind: 'INTEGRATIVE_CONTEXTUAL',
      options: [
        {
          id: 'opt-q-f24-voc-04-a',
          text: 'でぐち（出口）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。出口讀作「でぐち（deguchi）」。',
            'zh-CN': '正确。出口读作「でぐち（deguchi）」。',
            en: 'Correct. Deguchi means exit.',
          },
        },
        {
          id: 'opt-q-f24-voc-04-b',
          text: 'いりぐち（入口）',
          isCorrect: false,
          explanation: {
            'zh-TW': '方向顛倒錯誤。いりぐち 是入口。',
            'zh-CN': '方向颠倒错误。いりぐち 是入口。',
            en: 'Incorrect antonym entrance.',
          },
        },
        {
          id: 'opt-q-f24-voc-04-c',
          text: 'えき（車站）',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念範疇混淆錯誤。えき 是車站整體，非特定出口通道。',
            'zh-CN': '概念范畴混淆错误。えき 是车站整体，非特定出口通道。',
            en: 'Incorrect station noun.',
          },
        },
        {
          id: 'opt-q-f24-voc-04-d',
          text: 'ほん（書籍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '無關名詞錯誤干擾項。',
            'zh-CN': '无关名词错误干扰项。',
            en: 'Incorrect irrelevant noun.',
          },
        },
      ],
    },

    // ----------------------------------------------------
    // Domain 6: Japanese Input Skills (Q24–Q27)
    // ----------------------------------------------------
    {
      id: 'q-f24-ime-01',
      question: {
        'zh-TW': '【輸入法】在 QWERTY 羅馬字輸入法中，鍵入促音「っ」最推薦的標準迅速方式是什麼？',
        'zh-CN': '【输入法】在 QWERTY 罗马字输入法中，键入促音「っ」最推荐的标准迅速方式是什么？',
        en: '[Input Skills] What is the recommended standard way to type sokuon (っ) in QWERTY IME?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-principles',
      options: [
        {
          id: 'opt-q-f24-ime-01-a',
          text: '直接連續雙寫下一個假名的子音字母（如 kitte -> きって）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。雙寫下一個假名聲母即可直接自動產生小促音「っ」。',
            'zh-CN': '正确。双写下一个假名声母即可直接自动产生小促音「っ」。',
            en: 'Correct. Doubling the subsequent consonant generates sokuon.',
          },
        },
        {
          id: 'opt-q-f24-ime-01-b',
          text: '每次都要切換到特殊符號鍵盤手動挑選小っ',
          isCorrect: false,
          explanation: {
            'zh-TW': '操作效率低落之錯誤習慣。雙寫子音遠比手動查找迅速。',
            'zh-CN': '操作效率低落之错误习惯。双写辅音远比手动查找迅速。',
            en: 'Incorrect inefficient method.',
          },
        },
        {
          id: 'opt-q-f24-ime-01-c',
          text: '輸入大寫的 TSU',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形大小混淆錯誤。這樣會直接打出大字「つ」，非小促音。',
            'zh-CN': '字形大小混淆错误。这样会直接打出大字「つ」，非小促音。',
            en: 'Incorrect full-sized tsu error.',
          },
        },
        {
          id: 'opt-q-f24-ime-01-d',
          text: '按住 Ctrl 鍵同時輸入大寫 TSU',
          isCorrect: false,
          explanation: {
            'zh-TW': '輸入快捷鍵誤區錯誤。標準輸入法無此組合鍵，最推薦且流暢之鍵入方式為雙寫子音字母。',
            'zh-CN': '输入快捷键误区错误。标准输入法无此组合键，最推荐且流畅之键入方式为双写辅音字母。',
            en: 'Incorrect shortcut error; doubling the consonant is the standard optimal method.',
          },
        },
      ],
    },
    {
      id: 'q-f24-ime-02',
      question: {
        'zh-TW': '【輸入法】鍵入單詞「こんや（今夜）」時，為何在標準羅馬字輸入法中建議輸入「konnya」而非單敲「konya」？',
        'zh-CN': '【输入法】键入单词「こんや（今夜）」时，为何在标准罗马字输入法中建议输入「konnya」而非单敲「konya」？',
        en: '[Input Skills] Why is typing "konnya" (or a compatible separator) recommended over "konya" for "こんや"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-hatsuon-typing',
      options: [
        {
          id: 'opt-q-f24-ime-02-a',
          text: '因為若只輸入 konya，系統會將 n 與 ya 拼合成「こにゃ」，建議連敲兩次 n（konnya）或採相容分隔（如 kon\'ya / koxnya）確保撥音獨立',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在母音與 y-row 前，單個 n 會與後音拼合，因此推薦以 nn（或相容輸入法的 n\' / xn 等分隔寫法）隔斷撥音。',
            'zh-CN': '正确。在元音与 y-row 前，单个 n 会与后音拼合，因此推荐以 nn（或兼容输入法的 n\' / xn 等分隔写法）隔断拨音。',
            en: 'Correct. Single n fuses with ya into nya; double nn (or compatible separators such as n\' or xn) keeps hatsuon separate.',
          },
        },
        {
          id: 'opt-q-f24-ime-02-b',
          text: '因為輸入法單敲 n 會使日語假名自動切換為片假名模式',
          isCorrect: false,
          explanation: {
            'zh-TW': '輸入法行為錯誤。單敲 n 後接 y 會被自動解析為拗音 nya（にゃ），非切換片假名。',
            'zh-CN': '输入法行为错误。单敲 n 后接 y 会被自动解析为拗音 nya（にゃ），非切换片假名。',
            en: 'Incorrect input mode change confusion; single n combines with ya to produce nya.',
          },
        },
        {
          id: 'opt-q-f24-ime-02-c',
          text: '因為電腦輸入法不認識羅馬字 y',
          isCorrect: false,
          explanation: {
            'zh-TW': '技術認知錯誤。輸入法完全相容且倚賴 y 鍵拼寫。',
            'zh-CN': '技术认知错误。输入法完全相容且倚赖 y 键拼写。',
            en: 'Incorrect technical assumption.',
          },
        },
        {
          id: 'opt-q-f24-ime-02-d',
          text: '只敲 konya 會使輸入法強制自動校正刪除所有文字',
          isCorrect: false,
          explanation: {
            'zh-TW': '輸入法反饋錯誤。只敲 konya 不會刪除文字，而是會產出「こにゃ」造成詞義錯誤。',
            'zh-CN': '输入法反馈错误。只敲 konya 不会删除文字，而是会产出「こにゃ」造成词义错误。',
            en: 'Incorrect auto-deletion fallacy.',
          },
        },
      ],
    },
    {
      id: 'q-f24-ime-03',
      question: {
        'zh-TW': '【輸入法】若要在輸入法中「單獨鍵入一個小假名」（例如小寫「ぁ」或小寫「ゃ」），可以使用哪兩個字母作為前綴？',
        'zh-CN': '【输入法】若要在输入法中「单独键入一个小假名」（例如小写「ぁ」或小写「ゃ」），可以使用哪两个字母作为前缀？',
        en: '[Input Skills] Which two letters serve as prefixes to type isolated small kana?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-small-kana',
      options: [
        {
          id: 'opt-q-f24-ime-03-a',
          text: 'x 或 l（例如 xa -> ぁ，xya -> ゃ）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。x 或 l（little）為通用小假名前綴鍵。',
            'zh-CN': '正确。x 或 l（little）为通用小假名前缀键。',
            en: 'Correct. "x" or "l" prefixes small kana.',
          },
        },
        {
          id: 'opt-q-f24-ime-03-b',
          text: 'Ctrl 或 Alt 組合鍵',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵功能混淆錯誤。系統控制鍵不能直接當作假名前綴。',
            'zh-CN': '按键功能混淆错误。系统控制键不能直接当作假名前缀。',
            en: 'Incorrect modifier key confusion.',
          },
        },
        {
          id: 'opt-q-f24-ime-03-c',
          text: 'Caps Lock 大寫鎖定鍵',
          isCorrect: false,
          explanation: {
            'zh-TW': '大寫功能誤解錯誤。大寫鍵會直接輸出全形片假名或英文字母。',
            'zh-CN': '大写功能误解错误。大写键会直接输出全形片假名或英文字母。',
            en: 'Incorrect caps lock confusion.',
          },
        },
        {
          id: 'opt-q-f24-ime-03-d',
          text: 'Delete 鍵',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵功能顛倒錯誤。Delete 鍵是用於刪除字元。',
            'zh-CN': '按键功能颠倒错误。Delete 键是用于删除字元。',
            en: 'Incorrect deletion key confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f24-ime-04',
      question: {
        'zh-TW': '【輸入法】在日文輸入法中鍵入假名後，要將假名轉換為漢字候選詞，以及最終確定輸入，通常按哪兩個鍵？',
        'zh-CN': '【输入法】在日文输入法中键入假名后，要将假名转换为汉字候选词，以及最终确定输入，通常按哪两个键？',
        en: '[Input Skills] Which two keys convert kanji candidates and confirm the input, respectively?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-principles',
      options: [
        {
          id: 'opt-q-f24-ime-04-a',
          text: '按「空白鍵（Space）」轉換漢字，按「Enter 鍵」確定鎖定',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。空白鍵展開選詞候選，Enter 鍵確認選擇結束編輯。',
            'zh-CN': '正确。空白键展开选词候选，Enter 键确认选择结束编辑。',
            en: 'Correct. Space converts, Enter confirms.',
          },
        },
        {
          id: 'opt-q-f24-ime-04-b',
          text: '按「Esc」轉換漢字，按「Backspace」確定鎖定',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵功能完全顛倒錯誤。Esc 是取消，Backspace 是刪除。',
            'zh-CN': '按键功能完全颠倒错误。Esc 是取消，Backspace 是删除。',
            en: 'Incorrect cancellation and backspace confusion.',
          },
        },
        {
          id: 'opt-q-f24-ime-04-c',
          text: '按「Shift」鍵將全句變換為英語大寫字母',
          isCorrect: false,
          explanation: {
            'zh-TW': '鍵盤按鍵功能錯誤。變換候選漢字使用「Space（空白鍵）」，Shift 鍵主要用於英文字母大小寫切換。',
            'zh-CN': '键盘按键功能错误。变换候选汉字使用「Space（空白键）」，Shift 键主要用于英文字母大小写切换。',
            en: 'Incorrect shift key shortcut confusion.',
          },
        },
        {
          id: 'opt-q-f24-ime-04-d',
          text: '按「Delete」鍵變換漢字候選詞',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵操作混淆錯誤。Delete 鍵僅用於刪除游標後方之字元，無法啟動漢字轉換。',
            'zh-CN': '按键操作混淆错误。Delete 键仅用于删除光标后方之字元，无法启动汉字转换。',
            en: 'Incorrect delete key confusion.',
          },
        },
      ],
    },

    // ----------------------------------------------------
    // Domain 7: Confusable Kana Geometry (Q28–Q30)
    // ----------------------------------------------------
    {
      id: 'q-f24-cnf-01',
      question: {
        'zh-TW': '【易混辨析】平假名「さ（sa）」與「ち（chi）」在字形幾何結構上的根本區別是什麼？',
        'zh-CN': '【易混辨析】平假名「さ（sa）」与「ち（chi）」在字形几何结构上的根本区别是什么？',
        en: '[Confusable Kana] What is the fundamental geometric difference between "さ" (sa) and "ち" (chi)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-confusable-sa-chi',
      options: [
        {
          id: 'opt-q-f24-cnf-01-a',
          text: '以本課示範的三筆手寫體為準：「さ」首筆為橫畫且底部為獨立分離弧線（3筆；連筆/印刷體亦可能將下筆相連）；「ち」首筆為上方橫畫，第二筆穿過橫畫向下接出右側圓腹（2筆）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。以本課 3 筆手寫範字為準，「さ」為 3 筆、斜穿橫筆後底部弧線分離（印刷與部分手寫可能連筆，仍屬さ）；「ち」為 2 筆，上方橫畫後第二筆穿橫連出右側圓腹。',
            'zh-CN': '正确。以本课 3 笔手写范字为准，「さ」为 3 笔、斜穿横笔后底部弧线分离（印刷与部分手写可能连笔，仍属さ）；「ち」为 2 笔，上方横画后第二笔穿横连出右侧圆腹。',
            en: 'Correct. Based on this lesson’s 3-stroke handwritten model, さ has a detached lower arc (though connected/printed variants also represent さ); ち has 2 strokes with a crossing stroke forming a continuous rightward loop.',
          },
        },
        {
          id: 'opt-q-f24-cnf-01-b',
          text: '「さ」與「ち」在標準手寫中均為 1 筆劃完成，僅開口朝向不同',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆劃數量常識錯誤。「さ」手寫為 3 筆，「ち」手寫為 2 筆，皆非 1 筆畫。',
            'zh-CN': '笔画数量常识错误。「さ」手写为 3 笔，「ち」手写为 2 笔，皆非 1 笔画。',
            en: 'Incorrect single-stroke dogma.',
          },
        },
        {
          id: 'opt-q-f24-cnf-01-c',
          text: '「さ」的橫筆在最底部，而「ち」的橫筆在最頂部',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形幾何結構顛倒錯誤。「さ」與「ち」橫筆皆在上半部，但「さ」橫被斜筆切穿且底部分離，「ち」橫筆則被第二筆豎劃貫穿連出右大圓腹。',
            'zh-CN': '字形几何结构颠倒错误。「さ」与「ち」横笔皆在上半部，但「さ」横被斜笔切穿且底部分离，「ち」横笔则被第二笔竖划贯穿连出右大圆腹。',
            en: 'Incorrect structural positioning.',
          },
        },
        {
          id: 'opt-q-f24-cnf-01-d',
          text: '「さ」與「ち」是完全相同的假名，手寫時可以任意互換',
          isCorrect: false,
          explanation: {
            'zh-TW': '客觀字形與音韻混淆錯誤。兩者音韻與文字完全不同，不可混淆互換。',
            'zh-CN': '客观字形与音韵混淆错误。两者音韵与文字完全不同，不可混淆互换。',
            en: 'Incorrect false equivalence claim.',
          },
        },
      ],
    },
    {
      id: 'q-f24-cnf-02',
      question: {
        'zh-TW': '【易混辨析】片假名「シ（shi）」與「ツ（tsu）」在筆畫運筆方向與排列幾何上的防呆口訣為何？',
        'zh-CN': '【易混辨析】片假名「シ（shi）」与「ツ（tsu）」在笔画运笔方向与排列几何上的防呆口诀为何？',
        en: '[Confusable Kana] What is the mnemonic diagnostic for katakana "シ" (shi) vs "ツ" (tsu)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-confusable-shi-tsu',
      options: [
        {
          id: 'opt-q-f24-cnf-02-a',
          text: '「シ」如三點水由下向上提筆（橫向齊平開闊），「ツ」由上往下順勢撇下（頂部兩點平齊）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「シ」第三筆自左下向右上提筆出鋒；「ツ」第三筆自右上向左下順撇。',
            'zh-CN': '正确。「シ」第三笔自左下向右上提笔出锋；「ツ」第三笔自右上向左下顺撇。',
            en: 'Correct. Shi sweeps upwards from bottom-left; Tsu sweeps downwards from top-right.',
          },
        },
        {
          id: 'opt-q-f24-cnf-02-b',
          text: '「シ」前兩點橫排，最後一筆由上往下撇；「ツ」前兩點縱排，最後一筆由下往上挑（兩者特徵完全顛倒）',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆勢方向與排列特徵完全顛倒錯誤。「シ」前兩點縱排、挑筆向上；「ツ」前兩點橫排、撇筆向下。',
            'zh-CN': '笔势方向与排列特征完全颠倒错误。「シ」前两点纵排、挑笔向上；「ツ」前两点横排、撇笔向下。',
            en: 'Incorrect total inversion of alignment and sweep direction.',
          },
        },
        {
          id: 'opt-q-f24-cnf-02-c',
          text: '「シ」與「ツ」的筆畫數不同，「シ」有 4 筆而「ツ」只有 2 筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆畫數量計算法失真錯誤。兩者皆為三筆，差異在於起筆基準線與末筆方向。',
            'zh-CN': '笔画数量计算法失真错误。两者皆为三笔，差异在于起笔基准线与末笔方向。',
            en: 'Incorrect stroke count discrepancy claim.',
          },
        },
        {
          id: 'opt-q-f24-cnf-02-d',
          text: '兩者皆由右上向左下落筆，僅起點間距略有不同',
          isCorrect: false,
          explanation: {
            'zh-TW': '末筆向量忽視錯誤。「シ」是由左下向右上提筆出鋒，絕非由右上向左下。',
            'zh-CN': '末笔向量忽视错误。「シ」是由左下向右上提笔出锋，绝非由右上向左下。',
            en: 'Incorrect sweep vector assumption.',
          },
        },
      ],
    },
    {
      id: 'q-f24-cnf-03',
      question: {
        'zh-TW': '【易混辨析】片假名「ソ（so）」與「ン（n）」在字形幾何上的關鍵筆勢辨識要點為何？',
        'zh-CN': '【易混辨析】片假名「ソ（so）」与「ン（n）」在字形几何上的关键笔势辨识要点为何？',
        en: '[Confusable Kana] What is the critical stroke trajectory difference between katakana "ソ" (so) and "ン" (n)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-confusable-so-n',
      options: [
        {
          id: 'opt-q-f24-cnf-03-a',
          text: '「ソ」如「ツ」之縮影，由右上往左下斜撇；「ン」如「シ」之縮影，由左下往右上仰角挑出',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「ソ」點與撇呈由上而下走勢；「ン」點與挑呈由左下向右上仰角走勢。',
            'zh-CN': '正确。「ソ」点与撇呈由上而下走势；「ン」点与挑呈由左下向右上仰角走势。',
            en: 'Correct. So strokes descend from top-right; N strokes ascend from bottom-left.',
          },
        },
        {
          id: 'opt-q-f24-cnf-03-b',
          text: '「ソ」第一點平緩且次筆由左下向上挑；「ン」第一點垂直且次筆由右上向下撇（兩者特徵完全顛倒）',
          isCorrect: false,
          explanation: {
            'zh-TW': '角度與動線完全顛倒錯誤。「ソ」第一點陡峭、次筆由右上向左下撇；「ン」第一點平緩、次筆由左下向右上挑。',
            'zh-CN': '角度与动线完全颠倒错误。「ソ」第一点陡峭、次笔由右上向左下撇；「ン」第一点平缓、次笔由左下向右上挑。',
            en: 'Incorrect total inversion of stroke angles and trajectories.',
          },
        },
        {
          id: 'opt-q-f24-cnf-03-c',
          text: '兩者筆畫方向完全相同，僅長度差別',
          isCorrect: false,
          explanation: {
            'zh-TW': '向量本質混淆錯誤。兩者根本區別在於下撇（ソ）與上挑（ン）的向量差異。',
            'zh-CN': '向量本质混淆错误。两者根本区别在于下撇（ソ）与上挑（ン）的向量差异。',
            en: 'Incorrect direction equivalence fallacy.',
          },
        },
        {
          id: 'opt-q-f24-cnf-03-d',
          text: '「ソ」只能出現在外來語句首，「ン」只能出現在和語句尾',
          isCorrect: false,
          explanation: {
            'zh-TW': '分佈規則捏造錯誤。「ソ」與「ン」在詞中各位置皆可依音韻需求正常使用。',
            'zh-CN': '分布规则捏造错误。「ソ」与「ン」在词中各位置皆可依音韵需求正常使用。',
            en: 'Incorrect fabricated distribution restriction.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-capstone-assessment-001'],
};
