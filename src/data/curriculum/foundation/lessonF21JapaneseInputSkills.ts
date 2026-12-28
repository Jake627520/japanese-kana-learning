import { CurriculumLesson } from '../types';

export const LESSON_F21_JAPANESE_INPUT_SKILLS: CurriculumLesson = {
  id: 'lesson-f21-japanese-input-skills',
  displayCode: 'F21',
  curriculumOrder: 21,
  legacyIds: ['f21-ime-keyboard-input-rules', 'f21', 'lesson-f21-ime-keyboard-input-rules'],
  courseId: 'course-academy-foundations',
  slug: 'japanese-input-skills',
  title: {
    'zh-TW': '第 21 課：日語鍵盤輸入法：打字通則、促音撥音與小假名',
    'zh-CN': '第 21 课：日语键盘输入法：打字通则、促音拨音与小假名',
    en: 'Lesson 21: Japanese Keyboard Input: Typing Rules, Sokuon, Hatsuon & Small Kana',
    ja: '第21課：日本語キーボード入力：ローマ字通則・促音撥音と小書き仮名',
  },
  subtitle: {
    'zh-TW': '掌握電腦與手機 QWERTY 羅馬字輸入法則、促音雙寫、撥音 nn 條件、小假名 x/l 前綴與互動練習',
    'zh-CN': '掌握电脑与手机 QWERTY 罗马字输入法则、促音双写、拨音 nn 条件、小假名 x/l 前缀与互动练习',
    en: 'Master computer & mobile QWERTY romaji typing, double consonants for sokuon, nn for hatsuon, x/l prefix for small kana, and interactive practice',
    ja: 'パソコン・スマホのQWERTYローマ字入力通則・促音・撥音・小文字入力演習',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能熟練掌握主流 QWERTY 羅馬字輸入法則，在電腦或手機順暢鍵入基本清音假名（支援 shi/si, tsu/tu, chi/ti 多態輸入）。',
      'zh-CN': '能熟练掌握主流 QWERTY 罗马字输入法则，在电脑或手机顺畅键入基本清音假名（支持 shi/si, tsu/tu, chi/ti 多态输入）。',
      en: 'Master QWERTY romaji typing for kana with standard polyphonic variant support (shi/si, tsu/tu, chi/ti).',
    },
    {
      'zh-TW': '能正確使用「連續雙寫子音」鍵入促音「っ/ッ」（如 kitte -> きって），以及在母音前使用「nn」正確鍵入撥音「ん」（如 konya -> こにゃ vs konnya -> こんや）。',
      'zh-CN': '能正确使用「连续双写辅音」键入促音「っ/ッ」（如 kitte -> きって），以及在元音前使用「nn」正确键入拨音「ん」（如 konya -> こにゃ vs konnya -> こんや）。',
      en: 'Correctly type sokuon via double consonants and hatsuon via "nn" before vowels and y-row.',
    },
    {
      'zh-TW': '能使用「x」或「l」前綴單獨鍵入小寫假名（如 xa -> ぁ, xtsu -> っ, xya -> ゃ），並熟練完成漢字變換（Space）與確定（Enter）。',
      'zh-CN': '能使用「x」或「l」前缀单独键入小写假名（如 xa -> ぁ, xtsu -> っ, xya -> ゃ），并熟练完成汉字变换（Space）与确定（Enter）。',
      en: 'Use x/l prefix for independent small kana and execute kanji conversion and confirmation.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-ime-principles',
    'kp-fnd-ime-small-kana',
    'kp-fnd-ime-hatsuon-typing',
    'kp-fnd-ime-special-diphthong',
  ],
  kanaIds: [
    'h_a', 'h_ka', 'h_shi', 'h_tsu', 'h_te', 'h_n', 'k_a', 'k_tsu',
  ],
  teachingSections: [
    {
      id: 'sec-f21-basic-romaji-ime',
      title: {
        'zh-TW': '1. 日語羅馬字輸入法核心原理與多態拼寫',
        'zh-CN': '1. 日语罗马字输入法核心原理与多态拼写',
        en: '1. Core Principles of Japanese Romaji IME & Polyphonic Variations',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
      content: {
        'zh-TW': '現代電腦與智慧型手機普遍採用「羅馬字輸入法（Romaji Input）」：鍵入英文字母，輸入法即時將其轉換為對應的假名。\n\n【主流多態拼寫皆相容】\n日語輸入法引擎（如 MS-IME, Google 日文輸入法, macOS/iOS 內建輸入法）同時相容黑本式（Hepburn）與訓令式（Kunrei）：\n• し：輸入 `shi` 或 `si` 皆可。\n• ち：輸入 `chi` 或 `ti` 皆可。\n• つ：輸入 `tsu` 或 `tu` 皆可。\n• ふ：輸入 `fu` 或 `hu` 皆可。\n• じ：輸入 `ji` 或 `zi` 皆可。\n• づ：輸入 `du`（區別於 ず `zu`）。\n• ぢ：輸入 `di`（區別於 じ `ji`）。\n\n【操作基本心法】\n只要依序打出假名的羅馬音標，畫面就會即時跳出平假名！',
        'zh-CN': '现代电脑与智慧型手机普遍采用「罗马字输入法（Romaji Input）」：键入英文字母，输入法即时将其转换为对应的假名。\n\n【主流多态拼写皆相容】\n日语输入法引擎（如 MS-IME, Google 日文输入法, macOS/iOS 内建输入法）同时相容黑本式（Hepburn）与训令式（Kunrei）：\n• し：输入 `shi` 或 `si` 皆可。\n• ち：输入 `chi` 或 `ti` 皆可。\n• つ：输入 `tsu` 或 `tu` 皆可。\n• ふ：输入 `fu` 或 `hu` 皆可。\n• じ：输入 `ji` 或 `zi` 皆可。\n• づ：输入 `du`（区别于 ず `zu`）。\n• ぢ：输入 `di`（区别于 じ `ji`）。\n\n【操作基本心法】\n只要依序打出假名的罗马音标，画面就会即时跳出平假名！',
        en: 'Modern computers and smartphones use Romaji Input (typing Latin letters that the IME converts into kana). Mainstream IMEs (MS-IME, Google Japanese Input, macOS/iOS) support both Hepburn and Kunrei-shiki variants (though exact alias support depends on the IME platform):\n• し: `shi` or `si`\n• ち: `chi` or `ti`\n• つ: `tsu` or `tu`\n• ふ: `fu` or `hu`\n• じ: `ji` or `zi`\n• づ: `du` (distinct from ず `zu`)\n• ぢ: `di` (distinct from じ `ji`)',
      },
    },
    {
      id: 'sec-f21-sokuon-and-hatsuon-rules',
      title: {
        'zh-TW': '2. 促音與撥音的關鍵鍵入規則',
        'zh-CN': '2. 促音与拨音的关键键入规则',
        en: '2. Golden Rules for Sokuon (っ) & Hatsuon (ん)',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
      content: {
        'zh-TW': '輸入日語時最容易卡關的兩個特殊音，是促音「っ」與撥音「ん」。請記住本課推薦的常用做法：\n\n【規則一：促音「っ」——雙寫下一個假名的子音字母】\n• きって（切手，郵票）：不用特別找小っ！下一個假名是「て（te）」，直接連打兩次 t：`k-i-t-t-e` 即可。\n• がっこう（学校）：下一個是「こ（ko）」，連打兩次 k：`g-a-k-k-o-u`。\n• ざっし（雑誌）：下一個是「し（shi）」，雙寫 s：`z-a-s-s-h-i`。\n\n【規則二：撥音「ん」——本課先推薦穩定使用「nn」（並註記常見輸入法相容做法）】\n• 若後面接子音（如 ほん `hon`），許多輸入法單按一個 n 也能轉換，但這容易在後續字母相接時引發歧義！\n• 常見陷阱：當後面接「母音（a, i, u, e, o）」或「y 行（ya, yu, yo）」時，打單個 n 會與後音拼成別的假名：\n  • こにゃ（ko-nya）：鍵入 `konya`。\n  • こんや（今夜，ko-n-ya）：本課先推薦鍵入 `k-o-n-n-y-a`；支援相關規則的輸入法也可用 `n’` 或 `xn`（如 Apple 內建輸入法亦列 `n’`、`xn`）明確切分。\n  • ほんや（本屋/書店）：推薦鍵入 `h-o-n-n-y-a`。\n• 實用原則：初學階段養成「nn」連打習慣最不容易誤拼，同時知道主流輸入法也容許對應分隔寫法（實際按鍵規則以所用系統/輸入法設定為準）。',
        'zh-CN': '输入日语时最容易卡关的两个特殊音，是促音「っ」与拨音「ん」。请记住本课推荐的常用做法：\n\n【规则一：促音「っ」——双写下一个假名的辅音字母】\n• きって（切手，邮票）：不用特别找小っ！下一个假名是「て（te）」，直接连打两次 t：`k-i-t-t-e` 即可。\n• がっこう（学校）：下一个是「こ（ko）」，连打两次 k：`g-a-k-k-o-u`。\n• ざっし（杂志）：下一个是「し（shi）」，双写 s：`z-a-s-s-h-i`。\n\n【规则二：拨音「ん」——本课先推荐稳定使用「nn」（并注记常见输入法兼容做法）】\n• 若后面接辅音（如 ほん `hon`），许多输入法单按一个 n 也能转换，但这容易在后续字母相接时引发歧义！\n• 常见陷阱：当后面接「元音（a, i, u, e, o）」或「y 行（ya, yu, yo）」时，打单个 n 会与后音拼成别的假名：\n  • こにゃ（ko-nya）：键入 `konya`。\n  • こんや（今夜，ko-n-ya）：本课先推荐键入 `k-o-n-n-y-a`；支持相关规则的输入法也可用 `n’` 或 `xn` 明确切分。\n  • ほんや（本屋/书店）：推荐键入 `h-o-n-n-y-a`。\n• 实用原则：初学阶段养成「nn」连打习惯最不容易误拼，同时知道主流输入法也容许对应分隔写法（实际按键规则以所用系统/输入法设置为准）。',
        en: 'Two special sounds commonly trip up learners during IME typing:\n1. Sokuon (っ): double the consonant of the following kana—きって (kitte) → `k-i-t-t-e`, がっこう (gakkou) → `g-a-k-k-o-u`, ざっし (zasshi) → `z-a-s-s-h-i` (or `xtu`/`ltu` for isolated っ).\n2. Hatsuon (ん): this lesson recommends typing `nn` consistently before vowels and the y-row to avoid ambiguity—e.g. こにゃ (`konya`) vs こんや (`k-o-n-n-y-a`) and ほんや (`h-o-n-n-y-a`). Compatible IMEs also accept separators like `n’` or `xn` (exact keybindings depend on the platform/IME configuration).',
      },
    },
    {
      id: 'sec-f21-small-kana-and-kanji-conversion',
      title: {
        'zh-TW': '3. 小寫假名前綴（x / l）與漢字變換確認流程',
        'zh-CN': '3. 小写假名前缀（x / l）与汉字变换确认流程',
        en: '3. Small Kana Prefix (x/l) and Kanji Conversion Flow',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
      content: {
        'zh-TW': '若遇到特殊外來語或需要「單獨輸入一個小寫假名」時：\n\n【單獨輸入小假名前綴：x 或 l（代表 little）】\n• ぁ：鍵入 `xa` 或 `la`。\n• ぃ：鍵入 `xi` 或 `li`。\n• ぇ：鍵入 `xe` 或 `le`。\n• ぉ：鍵入 `xo` 或 `lo`。\n• ゃ/ゅ/ょ：鍵入 `xya` / `xyu` / `xyo`（或 `lya` / `lyu` / `lyo`）。\n• っ：鍵入 `xtsu` 或 `ltsu`。\n\n【常用拗音直接拼寫即可】\n• きゃ：直接鍵入 `kya`（不必先打 ki 再打 xya）。\n• しゃ：直接鍵入 `sha` 或 `sya`。\n• ちょ：直接鍵入 `cho` 或 `tyo`。\n\n【漢字轉換與確認操作】\n1. 鍵入假名完畢後，按【空白鍵（Space）】：展開漢字候選詞清單，繼續按空白鍵向下選詞。\n2. 選定正確候選詞後，按【Enter 鍵】：鎖定文字並結束輸入。\n3. 外來語長音符號「ー」：直接按數字鍵 0 右側的【減號鍵（-）】。',
        'zh-CN': '若遇到特殊外来语或需要「单独输入一个小写假名」时：\n\n【单独输入小假名前缀：x 或 l（代表 little）】\n• ぁ：键入 `xa` 或 `la`。\n• ぃ：键入 `xi` 或 `li`。\n• ぇ：键入 `xe` 或 `le`。\n• ぉ：键入 `xo` 或 `lo`。\n• ゃ/ゅ/ょ：键入 `xya` / `xyu` / `xyo`（或 `lya` / `lyu` / `lyo`）。\n• っ：键入 `xtsu` 或 `ltsu`。\n\n【常用拗音直接拼写即可】\n• きゃ：直接键入 `kya`（不必先打 ki 再打 xya）。\n• しゃ：直接键入 `sha` 或 `sya`。\n• ちょ：直接键入 `cho` 或 `tyo`。\n\n【汉字转换与确认操作】\n1. 键入假名完毕后，按【空白键（Space）】：展开汉字候选词清单，继续按空白键向下选词。\n2. 选定正确候选词后，按【Enter 键】：锁定文字并结束输入。\n3. 外来语长音符号「ー」：直接按数字键 0 右侧的【减号键（-）】。',
        en: 'To type an isolated small kana, prefix `x` or `l` (for "little"): `xa`/`la` → ぁ, `xi`/`li` → ぃ, `xe`/`le` → ぇ, `xo`/`lo` → ぉ, `xya`/`xyu`/`xyo` (or `lya`/`lyu`/`lyo`) → ゃ/ゅ/ょ, `xtsu`/`ltsu` → っ.\n• Standard youon can be typed directly (`kya` → きゃ, `sha`/`sya` → しゃ, `cho`/`tyo` → ちょ); extended loanword digraphs like ティ (`thi`/`texi`) and ファ (`fa`) are also supported.\n• Kanji Conversion: press Space to open/cycle kanji candidates, Enter to confirm, and hyphen `-` for the katakana chōonpu mark ー.',
      },
    },
    {
      id: 'sec-f21-extended-jis-ime-specs',
      title: {
        'zh-TW': '4. 主流系統 IME 映射、歷史參考與智慧選詞（選讀進階）',
        'zh-CN': '4. 主流系统 IME 映射、历史参考与智慧选词（选读进阶）',
        en: '4. Platform IME Mapping, Historical Context & Predictive Text (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '主流系統日語輸入法（Apple macOS/iOS、Microsoft Windows IME 等）各自提供羅馬字轉換表（JIS X 4063:2000 已於 2010-01-20 廢止，僅屬歷史鍵位參考而非現行強制標準）：\n\n1. 常見鍵位映射習慣：\n   • 主流系統（如 macOS、Windows、Google 日語輸入法預設模式）多同時支援黑本式（`shi`/`chi`/`tsu`）與訓令式（`si`/`ti`/`tu`）常見拼寫，實際依所用輸入法為準。\n\n2. 智慧語境分詞與候選詞預測：\n   • 現代日文輸入法並非逐字查字典，而是結合語境與統計／機器學習模型（歷史上曾廣泛採用隱馬爾可夫模型 HMM 等統計方法，當代各家產品亦可能採用神經網路等不同演算法）進行分詞與候選漢字預測（如「貴社の記者が汽車で帰社した」）。\n\n3. 12 鍵手機宮格滑動輸入（Flick Input）：\n   • 在智慧手機觸控螢幕上，日本使用者廣泛使用「フリック入力（Flick Input）」：按住中央母音「あ」段，向左滑為「い」、向上為「う」、向右為「え」、向下為「お」，是極度高效之單手日文輸入法。',
        'zh-CN': '主流系统日语输入法（Apple macOS/iOS、Microsoft Windows IME 等）各自提供罗马字转换表（JIS X 4063:2000 已于 2010-01-20 废止，仅属历史键位参考而非现行强制标准）：\n\n1. 常见键位映射习惯：\n   • 主流系统（如 macOS、Windows、Google 日语输入法默认模式）多同时支持黑本式（`shi`/`chi`/`tsu`）与训令式（`si`/`ti`/`tu`）常见拼写，实际依所用输入法为准。\n\n2. 智慧语境分词与候选词预测：\n   • 现代日文输入法并非逐字查字典，而是结合语境与统计／机器学习模型（历史上曾广泛采用隐马尔可夫模型 HMM 等统计方法，当代各家产品亦可能采用神经网络等不同算法）进行分词与候选汉字预测（如「貴社の記者が汽車で帰社した」）。\n\n3. 12 键手机宫格滑动输入（Flick Input）：\n   • 在智慧手机触控屏幕上，日本使用者广泛使用「フリック入力（Flick Input）」：按住中央元音「あ」段，向左滑为「い」、向上为「う」、向右为「え」、向下为「お」，是极度高效之单手日文输入法。',
        en: 'Major OS IMEs (Apple macOS/iOS, Microsoft Windows Japanese IME) define their own Romaji conversion tables (JIS X 4063:2000 was withdrawn on 2010-01-20 and is historical reference only) and often support both Hepburn and Kunrei variants depending on platform mode. Modern IMEs apply contextual segmentation and statistical/machine-learning candidate prediction (historically including techniques such as HMMs, while contemporary implementations vary across vendors).',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f21-01',
      japanese: 'きって（切手）',
      reading: 'きって',
      romaji: 'kitte',
      meaning: {
        'zh-TW': '郵票（IME鍵入：k-i-t-t-e）',
        'zh-CN': '邮票（IME键入：k-i-t-t-e）',
        en: 'postage stamp (type: kitte)',
      },
      usageNote: {
        'zh-TW': '雙寫子音 t 自動產生小促音「っ」。',
        'zh-CN': '双写辅音 t 自动产生小促音「っ」。',
        en: 'Double consonant "t" generates small tsu.',
      },
      sentence: 'てがみにきってをはります。',
      sentenceReading: 'てがみにきってをはります。',
      sentenceRomaji: 'Tegami ni kitte o harimasu.',
      sentenceMeaning: {
        'zh-TW': '在信封上貼郵票。',
        'zh-CN': '在信封上贴邮票。',
        en: 'Sticking a stamp on an envelope.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f21-02',
      japanese: 'こんや（今夜）',
      reading: 'こんや',
      romaji: 'konnya',
      meaning: {
        'zh-TW': '今晚（IME鍵入：k-o-n-n-y-a）',
        'zh-CN': '今晚（IME键入：k-o-n-n-y-a）',
        en: 'tonight (type: konnya)',
      },
      usageNote: {
        'zh-TW': '必須敲兩次 n（nn），避免打成「こにゃ（konya）」。',
        'zh-CN': '必须敲两次 n（nn），避免打成「こにゃ（konya）」。',
        en: 'Must type double n (nn) to avoid konya (こにゃ).',
      },
      sentence: 'こんやはつきがきれいです。',
      sentenceReading: 'こんやはつきがきれいです。',
      sentenceRomaji: 'Konnya wa tsuki ga kirei desu.',
      sentenceMeaning: {
        'zh-TW': '今晚的月色真美麗。',
        'zh-CN': '今晚的月色真美丽。',
        en: 'The moon is beautiful tonight.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f21-03',
      japanese: 'とうきょう（東京）',
      reading: 'とうきょう',
      romaji: 'toukyou',
      meaning: {
        'zh-TW': '東京（IME鍵入：t-o-u-k-y-o-u）',
        'zh-CN': '东京（IME键入：t-o-u-k-y-o-u）',
        en: 'Tokyo (type: toukyou)',
      },
      usageNote: {
        'zh-TW': '直接鍵入 kya/kyo 等拗音組合。',
        'zh-CN': '直接键入 kya/kyo 等拗音组合。',
        en: 'Type contracted sounds directly via kya/kyo.',
      },
      sentence: 'とうきょうへいきたいです。',
      sentenceReading: 'とうきょうへいきたいです。',
      sentenceRomaji: 'Toukyou e ikitai desu.',
      sentenceMeaning: {
        'zh-TW': '想要去東京。',
        'zh-CN': '想要去东京。',
        en: 'I want to go to Tokyo.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f21-04',
      japanese: 'がっこう（学校）',
      reading: 'がっこう',
      romaji: 'gakkou',
      meaning: {
        'zh-TW': '學校（IME鍵入：g-a-k-k-o-u）',
        'zh-CN': '学校（IME键入：g-a-k-k-o-u）',
        en: 'school (type: gakkou)',
      },
      usageNote: {
        'zh-TW': '雙寫子音 k 產生促音。',
        'zh-CN': '双写辅音 k 产生促音。',
        en: 'Double k produces sokuon.',
      },
      sentence: 'あしたはがっこうがやすみです。',
      sentenceReading: 'あしたはがっこうがやすみです。',
      sentenceRomaji: 'Ashita wa gakkou ga yasumi desu.',
      sentenceMeaning: {
        'zh-TW': '明天學校放假。',
        'zh-CN': '明天学校放假。',
        en: 'School is closed tomorrow.',
      },
      exampleType: 'SENTENCE',
      isOriginal: true,
    },
    {
      id: 'ex-f21-05',
      japanese: 'コーヒー（珈琲）',
      reading: 'コーヒー',
      romaji: 'ko-hi-',
      meaning: {
        'zh-TW': '咖啡（IME鍵入：k-o - h-i -）',
        'zh-CN': '咖啡（IME键入：k-o - h-i -）',
        en: 'coffee (type: ko-hi-)',
      },
      usageNote: {
        'zh-TW': '長音符號使用減號「-」鍵鍵入。',
        'zh-CN': '长音符号使用减号「-」键键入。',
        en: 'Type hyphen "-" key for prolonged mark.',
      },
      sentence: 'あたたかいコーヒーをのみます。',
      sentenceReading: 'あたたかいコーヒーをのみます。',
      sentenceRomaji: 'Atatakai ko-hi- o nomimasu.',
      sentenceMeaning: {
        'zh-TW': '喝熱咖啡。',
        'zh-CN': '喝热咖啡。',
        en: 'Drinking warm coffee.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f21-01',
      incorrect: {
        'zh-TW': '輸入撥音「ん」時只按單個 n，導致在母音或 y 行前拼成平假名',
        'zh-CN': '输入拨音「ん」时只按单个 n，导致在元音或 y 行前拼成平假名',
        en: 'Typing a single "n" for "ん", which merges with a following vowel or y-row kana.',
      },
      correct: {
        'zh-TW': '輸入撥音「ん」時養成按兩次「nn」的肌肉記憶習慣',
        'zh-CN': '输入拨音「ん」时养成按两次「nn」的肌肉记忆习惯',
        en: 'Build the habit of typing double "nn" reliably whenever entering "ん".',
      },
      explanation: {
        'zh-TW': '例如想輸入「こんや（今夜）」，只按 konya 會被輸入法自動拼成「こにゃ」，必須打 konnya 才是正解。',
        'zh-CN': '例如想输入「こんや（今夜）」，只按 konya 会被输入法自动拼成「こにゃ」，必须打 konnya 才是正解。',
        en: 'Typing single n before vowels or y-row fuses into another syllable; always use nn.',
      },
      remedyTip: {
        'zh-TW': '每次遇到撥音，手指默念「n-n」連敲兩下。',
        'zh-CN': '每次遇到拨音，手指默念「n-n」连敲两下。',
        en: 'Train finger muscle memory to double-tap "nn" for hatsuon.',
      },
    },
    {
      id: 'err-f21-02',
      incorrect: {
        'zh-TW': '輸入促音「っ」時不知道可以雙寫子音，四處手動尋找小促音按鍵',
        'zh-CN': '输入促音「っ」时不知道可以双写辅音，四处手动寻找小促音按键',
        en: 'Searching manually for a small "っ" key instead of doubling the following consonant.',
      },
      correct: {
        'zh-TW': '直接連續輸入下一個假名的聲母英文字母（如 kitte 得到 きって）',
        'zh-CN': '直接连续输入下一个假名的辅音英文字母（如 kitte 得到 きって）',
        en: 'Simply double the initial consonant of the next kana (e.g., type "kitte" to produce "きって").',
      },
      explanation: {
        'zh-TW': '現代所有日文羅馬字輸入法皆原生支援子音雙寫自動轉促音，雙寫輸入比單獨找小字快 5 倍。',
        'zh-CN': '现代所有日文罗马字输入法皆原生支持辅音双写自动转促音，双写输入比单独找小字快 5 倍。',
        en: 'Double consonants instantly generate sokuon without manual small-kana lookup.',
      },
      remedyTip: {
        'zh-TW': '練習輸入完整假名序列：例如 tto 得到 っと、kko 得到 っこ（雙寫子音並補上後接母音），以及 kitte -> きって。',
        'zh-CN': '练习输入完整假名序列：例如 tto 得到 っと、kko 得到 っこ（双写辅音并补上后接元音），以及 kitte -> きって。',
        en: 'Practice typing complete consonant-doubled sequences such as tto -> っと, kko -> っこ, and kitte -> きって.',
      },
    },
  ],
  practiceActivities: ['writing', 'review'],
  assessmentItems: [
    {
      id: 'q-f21-01',
      question: {
        'zh-TW': '在日語標準 QWERTY 鍵盤輸入法中，鍵入「切手（きって）」最標準、迅速的英文字母序列為何？',
        'zh-CN': '在日语标准 QWERTY 键盘输入法中，键入「切手（きって）」最标准、迅速的英文字母序列为何？',
        en: 'In standard QWERTY Japanese IME, what is the fastest and standard keystroke sequence to type "きって" (kitte)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-principles',
      options: [
        {
          id: 'opt-q-f21-01-a',
          text: 'kitte（雙寫子音 t 自動產生小促音「っ」）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。下一個假名是 te，雙寫其子音字母 t（kitte）即可直接生成「きって」。',
            'zh-CN': '正确。下一个假名是 te，双写其辅音字母 t（kitte）即可直接生成「きって」。',
            en: 'Correct. Doubling the initial consonant "t" automatically yields the sokuon.',
          },
        },
        {
          id: 'opt-q-f21-01-b',
          text: 'kixtsute（必須先手動輸入小っ再輸入te）',
          isCorrect: false,
          explanation: {
            'zh-TW': '效率低落之非推薦做法錯誤。雖然能拼出，但繁瑣笨重，絕非標準迅速之打法。',
            'zh-CN': '效率低落之非推荐做法错误。虽然能拼出，但繁琐笨重，绝非标准迅速之打法。',
            en: 'Incorrect inefficient method.',
          },
        },
        {
          id: 'opt-q-f21-01-c',
          text: 'kite（只打一個 t）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拼讀結果錯誤。kite 只會打出「きて（前來）」，缺少了促音。',
            'zh-CN': '拼读结果错误。kite 只会打出「きて（前來）」，缺少了促音。',
            en: 'Incorrect result. "kite" yields きて without sokuon.',
          },
        },
        {
          id: 'opt-q-f21-01-d',
          text: 'ki-tsu-te（直接打大字 つ）',
          isCorrect: false,
          explanation: {
            'zh-TW': '假名字形混淆錯誤。這樣會打出「きつて」，促音必須是縮小的小字。',
            'zh-CN': '假名字形混淆错误。这样会打出「きつて」，促音必须是缩小的小字。',
            en: 'Incorrect full-sized tsu confusion.',
          },
        },
      ],
    },
    {
      id: 'q-f21-02',
      question: {
        'zh-TW': '使用標準日語羅馬字輸入法輸入「今夜（こんや）」時，為什麼推薦使用「konnya」（或相容的分隔輸入如 n\'）而非直接只敲「konya」？',
        'zh-CN': '使用标准日语罗马字输入法输入「今夜（こんや）」时，为什么推荐使用「konnya」（或兼容的分隔输入如 n\'）而非直接只敲「konya」？',
        en: 'When typing "こんや" (tonight) in a standard Romaji IME, why is "konnya" (or compatible separator like n\') recommended over "konya"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-hatsuon-typing',
      options: [
        {
          id: 'opt-q-f21-02-a',
          text: '若只輸入 konya，輸入法會將 n 與 ya 拼合成平假名「こにゃ」，以 nn（或相容分隔碼如 n\'）可確保撥音「ん」獨立轉換',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在母音與 y 行前，單個 n 會與後續字母拼合成 na/nya 行音節；使用本課推薦的 nn（以及支援相容輸入法中的分隔寫法）即可確實隔斷撥音。',
            'zh-CN': '正确。在元音与 y 行前，单个 n 会与后续字母拼合成 na/nya 行音节；使用本课推荐的 nn（以及支持兼容输入法中的分隔写法）即可确实隔断拨音。',
            en: 'Correct. Single n merges with y-row into nya (こにゃ); nn (or compatible separator) keeps hatsuon separate.',
          },
        },
        {
          id: 'opt-q-f21-02-b',
          text: '直接在 n 後面加上空白鍵：打完 kon 先按一次空白鍵就能當作撥音與後續的 ya 自動分開',
          isCorrect: false,
          explanation: {
            'zh-TW': '轉換操作誤區。輸入未配對完整的 n 後直接按空白鍵容易觸發漢字選詞轉換或中斷拼音組成，推薦仍以 nn 明確打出撥音「ん」。',
            'zh-CN': '转换操作误区。输入未配对完整的 n 后直接按空格键容易触发汉字选词转换或中断拼音组成，推荐仍以 nn 明确打出拨音「ん」。',
            en: 'Conversion operation misconception. Pressing Space on pending single "n" triggers candidate conversion instead of clean nasal separation.',
          },
        },
        {
          id: 'opt-q-f21-02-c',
          text: '在子音前補入長音符號變成 ko-nya，輸入法就能把「ん」與後面的 y 隔開',
          isCorrect: false,
          explanation: {
            'zh-TW': '分隔符號混淆錯誤。減號「-」在日語輸入法中會輸出長音符號「ー」，導致變成「こーにゃ」而非撥音「こんや」。',
            'zh-CN': '分隔符号混淆错误。减号「-」在日语输入法中会输出长音符号「ー」，导致变成「こーにゃ」而非拨音「こんや」。',
            en: 'Separator misconception. A hyphen yields prolonged mark ー (こーにゃ), not moraic nasal ん.',
          },
        },
        {
          id: 'opt-q-f21-02-d',
          text: '只敲 konya 會自動將全句切換為片假名模式',
          isCorrect: false,
          explanation: {
            'zh-TW': '功能混淆錯誤。全句切換片假名通常使用快捷鍵（如 F7），敲擊 konya 只會拼出「こにゃ」。',
            'zh-CN': '功能混淆错误。全句切换片假名通常使用快捷键（如 F7），敲击 konya 只会拼出「こにゃ」。',
            en: 'Function confusion. Typing konya yields konya (こにゃ); it does not trigger script conversion.',
          },
        },
      ],
    },
    {
      id: 'q-f21-03',
      question: {
        'zh-TW': '在日語羅馬字輸入法中，若想「單獨輸入一個小寫假名」（例如小寫「ぁ」或小寫「っ」），可以使用哪兩個英文字母作為前綴？',
        'zh-CN': '在日语罗马字输入法中，若想「单独输入一个小写假名」（例如小写「ぁ」或小写「っ」），可以使用哪两个英文字母作为前缀？',
        en: 'Which two Latin letters serve as standard prefixes to type isolated small kana (e.g. ぁ, っ)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-small-kana',
      options: [
        {
          id: 'opt-q-f21-03-a',
          text: 'x 或 l（如 xa -> ぁ，xtsu / ltsu -> っ）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。常見日語輸入法支援以 x 或 l（little）作為單獨產生小寫假名的前綴鍵。',
            'zh-CN': '正确。常见日语输入法支持以 x 或 l（little）作为单独产生小写假名的前缀键。',
            en: 'Correct. Both "x" and "l" (little) are standard IME prefixes for standalone small kana.',
          },
        },
        {
          id: 'opt-q-f21-03-b',
          text: 'Shift 或 CapsLock 大寫鎖定鍵',
          isCorrect: false,
          explanation: {
            'zh-TW': '鍵位功能理解錯誤。大寫鍵輸入羅馬字通常會轉出片假名或半形英文字母，不能單獨生出小假名。',
            'zh-CN': '键位功能理解错误。大写键输入罗马字通常会转出片假名或半形英文字母，不能单独生出小假名。',
            en: 'Incorrect modifier key misunderstanding.',
          },
        },
        {
          id: 'opt-q-f21-03-c',
          text: 's（代表 small）作為前綴（如打 sa 想生出小「ぁ」）',
          isCorrect: false,
          explanation: {
            'zh-TW': '前綴字母混淆錯誤。輸入 sa 會產出 さ行假名「さ」，無法作為小假名前綴；代表小假名的是 x 或 l。',
            'zh-CN': '前缀字母混淆错误。输入 sa 会产出 さ行假名「さ」，无法作为小假名前缀；代表小假名的是 x 或 l。',
            en: 'Prefix letter misconception. Typing "sa" generates さ; standalone small kana use x or l.',
          },
        },
        {
          id: 'opt-q-f21-03-d',
          text: '連續輸入兩次相同母音或加括號（如打 aa 想得到小「ぁ」）',
          isCorrect: false,
          explanation: {
            'zh-TW': '雙寫規則混淆錯誤。子音雙寫會生出促音「っ」，但母音連打 aa 只會輸出兩個大字「ああ」，無法單獨產生小假名「ぁ」。',
            'zh-CN': '双写规则混淆错误。辅音双写会生出促音「っ」，但元音连打 aa 只会输出两个大字「ああ」，无法单独产生小假名「ぁ」。',
            en: 'Doubling rule confusion. Doubling vowels yields two full vowels (ああ), not small kana ぁ.',
          },
        },
      ],
    },
    {
      id: 'q-f21-04',
      question: {
        'zh-TW': '在日語輸入法鍵入假名後，要將假名變換為對應的漢字候選詞，以及最終鎖定確認輸入，分別使用鍵盤上的哪兩個最核心按鍵？',
        'zh-CN': '在日语输入法键入假名后，要将假名变换为对应的汉字候选词，以及最终锁定确认输入，分别使用键盘上的哪两个最核心按键？',
        en: 'Which two primary keys are used to cycle kanji candidates and confirm the final input, respectively?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-ime-principles',
      options: [
        {
          id: 'opt-q-f21-04-a',
          text: '按「空白鍵（Space）」轉換漢字，按「Enter 鍵」鎖定確認',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。空白鍵觸發並循環切換漢字候選詞，Enter 鍵確認選擇並結束當次組合。',
            'zh-CN': '正确。空白键触发并循环切换汉字候选词，Enter 键确认选择并结束当次组合。',
            en: 'Correct. Space triggers candidate conversion and Enter commits the selection.',
          },
        },
        {
          id: 'opt-q-f21-04-b',
          text: '按「Backspace」轉換漢字，按「Escape」鎖定確認',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵功能完全顛倒錯誤。Backspace 是刪除前一個字符，Escape 是取消當前輸入。',
            'zh-CN': '按键功能完全颠倒错误。Backspace 是删除前一个字符，Escape 是取消当前输入。',
            en: 'Incorrect reverse mapping. Backspace deletes and Escape cancels.',
          },
        },
        {
          id: 'opt-q-f21-04-c',
          text: '按「Backspace」鍵變換候選漢字',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵功能錯誤。Backspace 鍵是刪除前一個字符，空白鍵才是循環候選詞。',
            'zh-CN': '按键功能错误。Backspace 键是删除前一个字符，空白键才是循环候选词。',
            en: 'Key function error. Backspace deletes characters, whereas Space cycles candidates.',
          },
        },
        {
          id: 'opt-q-f21-04-d',
          text: '按「Caps Lock」大寫鎖定鍵確認輸入',
          isCorrect: false,
          explanation: {
            'zh-TW': '按鍵功能錯誤。Caps Lock 鎖定大寫英文字母，確認漢字轉換必須按 Enter 鍵。',
            'zh-CN': '按键功能错误。Caps Lock 锁定大写英文字母，确认汉字转换必须按 Enter 键。',
            en: 'Key function error. Caps Lock toggles case, whereas Enter commits candidate conversion.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-ime-input-001'],
};
