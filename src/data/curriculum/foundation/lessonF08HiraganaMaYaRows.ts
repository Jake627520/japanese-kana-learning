import { CurriculumLesson } from '../types';

export const LESSON_F08_HIRAGANA_MA_YA_ROWS: CurriculumLesson = {
  id: 'lesson-f08-hiragana-ma-ya-rows',
  displayCode: 'F08',
  curriculumOrder: 8,
  legacyIds: ['f08-hiragana-ma-ya-rows', 'f08'],
  courseId: 'course-academy-foundations',
  slug: 'hiragana-ma-and-ya-rows',
  title: {
    'zh-TW': '第 8 課：平假名 ま行與や行：閉唇鼻音與半母音滑音',
    'zh-CN': '第 8 课：平假名 ま行与や行：闭唇鼻音与半元音滑音',
    en: 'Lesson 8: Hiragana Ma & Ya Rows: Bilabial Nasal & Palatal Glides',
    ja: '第8課：平仮名ま行とや行：両唇鼻音と硬口蓋半母音',
  },
  subtitle: {
    'zh-TW': '掌握雙唇鼻音 /m/、や行半母音滑音 /j/（3 字結構）與前行詞彙綜合拼讀',
    'zh-CN': '掌握双唇鼻音 /m/、や行半元音滑音 /j/（3 字结构）与前行词汇综合拼读',
    en: 'Mastering bilabial nasal /m/, palatal approximant /j/ in a 3-kana row, and vocabulary synthesis',
    ja: 'ま行の両唇鼻音・や行の半母音滑音（3音構造）と前行語彙の総合読解',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫ま行（ま、み、む、め、も）與や行（や、ゆ、よ）共 8 個平假名，保持字形比例均勻。',
      'zh-CN': '能正确认读与书写ま行（ま、み、む、め、も）与や行（や、ゆ、よ）共 8 个平假名，保持字形比例均匀。',
      en: 'Accurately read and write all 8 Hiragana in Ma and Ya rows, keeping balanced structural proportions.',
    },
    {
      'zh-TW': '能理解や行僅具備「や、ゆ、よ」3 個現代假名的五十音圖結構，掌握半母音 /j/ 圓滑流暢的滑動發音。',
      'zh-CN': '能理解や行仅具备「や、ゆ、よ」3 个现代假名的五十音图结构，掌握半元音 /j/ 圆滑流畅的滑动发音。',
      en: 'Understand why the modern Ya-row contains only 3 kana (や, ゆ, よ) and articulate palatal glide /j/ smoothly.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hiragana-ma-row',
    'kp-fnd-hiragana-ya-row',
  ],
  kanaIds: [
    'h_ma', 'h_mi', 'h_mu', 'h_me', 'h_mo',
    'h_ya', 'h_yu', 'h_yo',
  ],
  teachingSections: [
    {
      id: 'sec-f08-ma-row-bilabial-nasal',
      title: {
        'zh-TW': '1. ま行的雙唇閉合鼻音 /m/ 與手寫字形辨析',
        'zh-CN': '1. ま行的双唇闭合鼻音 /m/ 与手写字形辨析',
        en: '1. Ma-Row Bilabial Nasal /m/ and Orthographic Distinction',
      },
      content: {
        'zh-TW': 'ま行包含：ま (ma)、み (mi)、む (mu)、め (me)、も (mo)。\n\n【發音機理】\n• 子音為雙唇鼻音 /m/：上下嘴唇完全閉合阻斷口腔氣流，軟顎下垂，聲帶振動使氣流完全經由鼻腔共鳴流出，隨後雙唇開啟與母音結合。\n• 「み」的顎化音 [mʲi]：雙唇閉合的同時舌面朝硬顎抬起，呈現清亮集中的音色。\n\n【草書形變與易混防呆】\n• ま 源自「末」：兩道平行橫筆，直豎筆由上方「直接穿透第一橫並向上出頭」，隨後向下繞出圓環打結。這與「ほ」上方不出頭的特徵形成重要區別！\n• み 源自「美」：行書連筆優美，一筆向右下折回帶圈，再獨立劃出一筆長斜撇。\n• む 源自「武」：先橫後豎繞小圈向右拉出長鉤，右上方獨立點出一點。\n• め 源自「女」：一撇一捺圓潤交錯，末端不結圈（結圈即成「ぬ」）。\n• も 源自「毛」：先寫中豎長鉤，再補上下兩道橫筆。',
        'zh-CN': 'ま行包含：ま (ma)、み (mi)、む (mu)、め (me)、も (mo)。\n\n【发音机理】\n• 辅音为双唇鼻音 /m/：上下嘴唇完全闭合阻断口腔气流，软腭下垂，声带振动使气流完全经由鼻腔共鸣流出，随后双唇开启与元音结合。\n• 「み」的颚化音 [mʲi]：双唇闭合的同时舌面朝硬腭抬起，呈现清亮集中的音色。\n\n【草书形变与易混防呆】\n• ま 源自「末」：两道平行横笔，直竖笔由上方「直接穿透第一横并向上出头」，随后向下绕出圆环打结。这与「ほ」上方不出头的特征形成重要区别！\n• み 源自「美」：行书连笔优美，一笔向右下折回带圈，再独立划出一笔长斜撇。\n• む 源自「武」：先横后竖绕小圈向右拉出长钩，右上方独立点出一点。\n• め 源自「女」：一撇一捺圆润交错，末端不结圈（结圈即成「ぬ」）。\n• も 源自「毛」：先写中竖长钩，再补上下两道横笔。',
        en: 'The Ma-row includes ま (ma), み (mi), む (mu), め (me), and も (mo).\n[Articulation]\n• Bilabial nasal /m/: both lips close completely to block oral airflow while the lowered soft palate routes voiced resonance through the nose, then release into the vowel.\n• Palatalized み [mʲi]: lips close while the tongue body simultaneously raises toward the hard palate.\n[Cursive Forms & Confusable Safeguards]\n• ま (from 末): two parallel horizontals intersected by a vertical stroke that protrudes above the top bar before looping at the bottom—key contrast against ほ (which does not protrude above the top bar).\n• み (from 美): flowing main stroke looping back to the lower right, followed by an independent diagonal stroke.\n• む (from 武): horizontal, vertical with small loop and rightward hook, plus an independent upper-right dot.\n• め (from 女): two intersecting curves without a closing loop (adding a loop turns it into ぬ).\n• も (from 毛): central vertical hook first, followed by two horizontal bars.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f08-ya-row-palatal-glide',
      title: {
        'zh-TW': '2. や行硬顎半母音 /j/ 的滑動口型與 3 假名特殊架構',
        'zh-CN': '2. や行硬腭半元音 /j/ 的滑动口型与 3 假名特殊架构',
        en: '2. Ya-Row Palatal Approximant /j/ and the Unique 3-Kana Grid Structure',
      },
      content: {
        'zh-TW': '在五十音圖中，や行非常特殊：現代日語中「只有 3 個假名」！\n• や (ya)：舌面由硬顎前高母音 [i] 的位置，極迅速地滑向央開母音 [a]。\n• ゆ (yu)：舌面由硬顎前高位置，迅速滑向後高扁唇母音 [ɯᵝ]。\n• よ (yo)：舌面由硬顎前高位置，迅速滑向中後圓唇母音 [o]。\n\n【為什麼表格裡只有三個字？】\n現代五十音圖在や行的「い段」與「え段」留下空位，代表現代日語沒有為這兩格另設獨立常用的假名字形；這只是版面行列的對應空缺，不表示歷史上這兩個位置都曾同時存在過各自獨立後又統一合併的現代雙音位。初學者只需要確實掌握「や・ゆ・よ」這 3 個現代常用假名即可（關於古典音韻演變如「え」段歷史音別屬於音韻史專題，不在入門必修範圍）。',
        'zh-CN': '在五十音图中，や行非常特殊：现代日语中「只有 3 个假名」！\n• や (ya)：舌面由硬腭前高元音 [i] 的位置，极迅速地滑向央开元音 [a]。\n• ゆ (yu)：舌面由硬腭前高位置，迅速滑向后高扁唇元音 [ɯᵝ]。\n• よ (yo)：舌面由硬腭前高位置，迅速滑向中后圆唇元音 [o]。\n\n【为什么表格里只有三个字？】\n现代五十音图在や行的「い段」与「え段」留下空位，代表现代日语没有为这两格另设独立常用的假名字形；这只是版面行列的对应空缺，不表示历史上这两个位置都曾同时存在过各自独立后又统一合并的现代双音位。初学者只需要确实掌握「や・ゆ・よ」这 3 个现代常用假名即可（关于古典音韵演变如「え」段历史音别属于音韵史专题，不在入门必修范围）。',
        en: 'The modern Ya-row has only 3 active kana: ya, yu, and yo. Empty grid cells at i-row and e-row simply indicate no separate modern standard kana occupy those matrix slots—not a uniform claim that both historical phonemes once existed and merged alike.',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
    },
    {
      id: 'sec-f08-glide-to-youon-bridge',
      title: {
        'zh-TW': '3. 半母音滑音向未來拗音（Youon）的橋接定位（選讀進階）',
        'zh-CN': '3. 半元音滑音向未来拗音（Youon）的桥接定位（选读进阶）',
        en: '3. The Palatal Glide as the Architectural Bridge to Future Youon (Extended)',
      },
      content: {
        'zh-TW': '在基礎學習階段，我們學習的「や、ゆ、よ」全部都是獨立佔據 1 拍的「清音（Seion）」。例如單字「やま（山）」是完整均勻的 2 拍（ya-ma）。\n\n然而，や行的硬顎滑動特性，使其在未來的日語音韻結構中扮演不可或缺的「拗音（Youon）」成分。當や、ゆ、よ縮小寫在い段假名右下角時（如「きゃ、きゅ、きょ」），它們會與前方子音拼合為 1 個單拍。\n\n【初學分界守則】\n現在請牢牢掌握「全尺寸、獨立 1 拍」的や、ゆ、よ。切勿在單字中自行縮讀或吞音，維持每個假名如節拍器般的等時長度，就能奠定最扎實的拍數基石！',
        'zh-CN': '在基础学习阶段，我们学习的「や、ゆ、よ」全部都是独立占据 1 拍的「清音（Seion）」。例如单字「やま（山）」是完整均匀的 2 拍（ya-ma）。\n\n然而，や行的硬腭滑动特性，使其在未来的日语音韵结构中扮演不可或缺的「拗音（Youon）」成分。当や、ゆ、よ缩小写在い段假名右下角时（如「きゃ、きゅ、きょ」），它们会与前方辅音拼合为 1 个单拍。\n\n【初学分界守则】\n现在请牢牢掌握「全尺寸、独立 1 拍」的や、ゆ、よ。切勿在单字中自行缩读或吞音，维持每个假名如节拍器般的等时长度，就能奠定最扎实的拍数基石！',
        en: 'In this foundation stage, ya, yu, yo function as full-sized independent 1-mora kana. Mastering their full duration now prepares learners for future contracted sounds.',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f08-01',
      japanese: 'やま',
      reading: 'yama',
      romaji: 'yama',
      meaning: {
        'zh-TW': '山',
        'zh-CN': '山',
        en: 'mountain',
      },
      sentence: 'たかい やまです。',
      sentenceReading: 'たかい やまです。',
      sentenceRomaji: 'takai yama desu.',
      sentenceMeaning: {
        'zh-TW': '是高山。',
        'zh-CN': '是高山。',
        en: 'It is a tall mountain.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f08-02',
      japanese: 'ゆき',
      reading: 'yuki',
      romaji: 'yuki',
      meaning: {
        'zh-TW': '雪',
        'zh-CN': '雪',
        en: 'snow',
      },
      sentence: 'しろい ゆきです。',
      sentenceReading: 'しろい ゆきです。',
      sentenceRomaji: 'shiroi yuki desu.',
      sentenceMeaning: {
        'zh-TW': '是白色的雪。',
        'zh-CN': '是白色的雪。',
        en: 'It is white snow.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f08-03',
      japanese: 'まち',
      reading: 'machi',
      romaji: 'machi',
      meaning: {
        'zh-TW': '城鎮 / 街道',
        'zh-CN': '城镇 / 街道',
        en: 'town / city',
      },
      sentence: 'しずかな まちです。',
      sentenceReading: 'しずかな まちです。',
      sentenceRomaji: 'shizukana machi desu.',
      sentenceMeaning: {
        'zh-TW': '是安靜的城鎮。',
        'zh-CN': '是安静的城镇。',
        en: 'It is a quiet town.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f08-04',
      japanese: 'め',
      reading: 'me',
      romaji: 'me',
      meaning: {
        'zh-TW': '眼睛',
        'zh-CN': '眼睛',
        en: 'eye',
      },
      sentence: 'めを とじます。',
      sentenceReading: 'めを とじます。',
      sentenceRomaji: 'me o tojimasu.',
      sentenceMeaning: {
        'zh-TW': '閉上眼睛。',
        'zh-CN': '闭上眼睛。',
        en: 'I close my eyes.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f08-05',
      japanese: 'よる',
      reading: 'yoru',
      romaji: 'yoru',
      meaning: {
        'zh-TW': '夜晚',
        'zh-CN': '夜晚',
        en: 'night',
      },
      sentence: 'あかるい よるです。',
      sentenceReading: 'あかるい よるです。',
      sentenceRomaji: 'akarui yoru desu.',
      sentenceMeaning: {
        'zh-TW': '是明亮的夜晚。',
        'zh-CN': '是明亮的夜晚。',
        en: 'It is a bright night.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f08-01',
      incorrect: {
        'zh-TW': '手寫平假名「ま」時直豎筆沒有穿出第一橫，導致外型與「ほ」混淆',
        'zh-CN': '手写平假名「ま」时直竖笔没有穿出第一横，导致外型与「ほ」混淆',
        en: 'Failing to extend the vertical stroke of "ま" above the top horizontal bar, making it look like "ほ".',
      },
      correct: {
        'zh-TW': '「ま」的豎直主筆必須筆直穿過上第一橫並向上出頭，與「ほ」形成明確對比',
        'zh-CN': '「ま」的竖直主笔必须笔直穿过上第一横并向上出头，与「ほ」形成明确对比',
        en: 'The vertical stroke of "ま" must pass cleanly above the top horizontal bar, clearly contrasting with "ほ".',
      },
      explanation: {
        'zh-TW': '「ま」源自「末」，上方出頭；「ほ」源自「保」，上方不出頭且左邊有豎筆支撐。',
        'zh-CN': '「ま」源自「末」，上方出头；「ほ」源自「保」，上方不出头且左边有竖笔支撑。',
        en: 'In "ma" the vertical stroke must extend above the top crossbar, whereas in "ho" it never extends above.',
      },
      remedyTip: {
        'zh-TW': '記憶口訣：「ま」是週末的末，出人頭地往上衝；「ほ」是保護的保，屋簷擋雨不出頭。',
        'zh-CN': '记忆口诀：「ま」是周末的末，出人头地往上冲；「ほ」是保护的保，屋檐挡雨不出头。',
        en: 'Mnemonic: "ma" shoots through the roof; "ho" stays safely sheltered under the horizontal roof.',
      },
    },
    {
      id: 'mis-f08-02',
      incorrect: {
        'zh-TW': '誤以為五十音圖每個音行都一定是 5 個字，強行在や行尋找 "yi" 與 "ye"',
        'zh-CN': '误以为五十音图每个音行都一定是 5 个字，强行在や行寻找 "yi" 与 "ye"',
        en: 'Assuming every Gojuuon row has 5 characters and searching for "yi" and "ye" in the や-row.',
      },
      correct: {
        'zh-TW': '熟記現代五十音圖や行僅有「や、ゆ、よ」3 個假名，い段與え段位置不另設假名',
        'zh-CN': '熟记现代五十音图や行仅有「や、ゆ、よ」3 个假名，い段与え段位置不另设假名',
        en: 'Remember that the modern や-row has only 3 kana ("や、ゆ、よ"), with no separate kana for the い and え slots.',
      },
      explanation: {
        'zh-TW': '現代日語五十音圖や行僅包含「や、ゆ、よ」3 個假名，い段與え段為空位（直接使用「い」「え」），避免以對稱「yi / ye 合流」簡化歷史演變。',
        'zh-CN': '现代日语五十音图や行仅包含「や、ゆ、よ」3 个假名，い段与え段为空位（直接使用「い」「え」），避免以对称「yi / ye 合流」简化历史演变。',
        en: 'Modern Gojuon Ya-row contains only 3 kana (や, ゆ, よ); the i and e slots are left empty (using い and え directly), avoiding oversimplified symmetric yi/ye merger claims.',
      },
      remedyTip: {
        'zh-TW': '背誦五十音時，朗讀到や行固定念：「や、ゆ、よ」，心中明白空位是自然歷史演變。',
        'zh-CN': '背诵五十音时，朗读到や行固定念：「や、ゆ、よ」，心中明白空位是自然历史演变。',
        en: 'When chanting Gojuon, recite "ya, yu, yo" smoothly, accepting the historical empty slots.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'review'],
  assessmentItems: [
    {
      id: 'q-f08-01',
      question: {
        'zh-TW': '在現代日語五十音圖中，關於「や行」的行段架構，下列何者敘述完全正確？',
        'zh-CN': '在现代日语五十音图中，关于「や行」的行段架构，下列何者叙述完全正确？',
        en: 'In the modern Gojuon chart, which statement regarding the Ya-row is completely correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ya-row',
      options: [
        {
          id: 'opt-q-f08-01-a',
          text: '僅包含「や (ya)、ゆ (yu)、よ (yo)」3 個現代常用假名，表格中另外兩格保留空位而不另設現代假名',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。現代標準日語や行僅有「や、ゆ、よ」3 個常用假名，五十音圖其餘兩格為現代空位（不必推論為對稱的古代雙音位合流）。',
            'zh-CN': '正确。现代标准日语や行仅有「や、ゆ、よ」3 个常用假名，五十音图其余两格为现代空位（不必推论为对称的古代双音位合流）。',
            en: 'Correct. The modern Ya-row contains only 3 standard kana (ya, yu, yo), with two empty grid positions.',
          },
        },
        {
          id: 'opt-q-f08-01-b',
          text: '和所有音行一樣完整保留 5 個假名，只是最後兩個假名禁止在課本中印出',
          isCorrect: false,
          explanation: {
            'zh-TW': '觀念錯誤。日語並無禁止印出的假名；現代標準や行僅設「や、ゆ、よ」三個假名，五十音圖其餘兩格為現代空位（不必推論兩個位置曾對稱存在後一律合流消失）。',
            'zh-CN': '观念错误。日语并无禁止印出的假名；现代标准や行仅设「や、ゆ、よ」三个假名，五十音图其余两格为现代空位（不必推论两个位置曾对称存在后一律合流消失）。',
            en: 'Factually wrong. There are no forbidden kana; the modern Ya-row simply defines ya, yu, and yo with two empty grid slots, without assuming symmetric historical phonemes merged identically.',
          },
        },
        {
          id: 'opt-q-f08-01-c',
          text: '「や行」全部都是外來語專用假名，傳統和語文章中完全不可使用',
          isCorrect: false,
          explanation: {
            'zh-TW': '類別混淆。やま、ゆき、よる 皆是日語歷史悠久的大和固有詞彙，絕非外來語。',
            'zh-CN': '类别混淆。やま、ゆき、よる 皆是日语历史悠久的大和固有词汇，绝非外来语。',
            en: 'Category confusion. "Yama", "yuki", and "yoru" are quintessential native Yamato words.',
          },
        },
        {
          id: 'opt-q-f08-01-d',
          text: 'や行的假名在發音時雙唇必須用力閉合，發出類似鼻音的共鳴',
          isCorrect: false,
          explanation: {
            'zh-TW': '發音方式錯誤。閉唇共鳴是「ま行」鼻音的特徵，や行是硬顎半母音滑音，嘴唇不閉合。',
            'zh-CN': '发音方式错误。闭唇共鸣是「ま行」鼻音的特征，や行是硬腭半元音滑音，嘴唇不闭合。',
            en: 'Incorrect manner. Bilabial closure defines Ma-row nasals, not Ya-row palatal glides.',
          },
        },
      ],
    },
    {
      id: 'q-f08-02',
      question: {
        'zh-TW': '在書寫平假名「ま」與「ほ」時，哪一項筆順與結構特徵能夠有效防止兩字混淆？',
        'zh-CN': '在书写平假名「ま」与「ほ」时，哪一项笔顺与结构特征能够有效防止两字混淆？',
        en: 'When writing Hiragana "ma" and "ho", which structural stroke feature prevents confusion?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ma-row',
      options: [
        {
          id: 'opt-q-f08-02-a',
          text: '「ま」的直豎筆必須穿透上方第一橫並向上出頭，而「ほ」的直筆絕不出頭且左側有獨立豎筆',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「ま」上方穿透出頭，「ほ」上方不出頭且具備左豎偏旁，為兩字核心視覺差異。',
            'zh-CN': '正确。「ま」上方穿透出头，「ほ」上方不出头且具备左竖偏旁，为两字核心视觉差异。',
            en: 'Correct. In "ma" the vertical stroke crosses above the top bar; in "ho" it never crosses above.',
          },
        },
        {
          id: 'opt-q-f08-02-b',
          text: '「ま」是橫筆只有 1 道，而「ほ」的橫筆有 2 道（橫筆數量記反）',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形特徵記反錯誤。「ま」的主體橫筆為 2 道，「ほ」右側主體橫筆亦為 2 道，差異在於豎筆是否向上出頭與左旁。',
            'zh-CN': '字形特征记反错误。「ま」的主体横笔为 2 道，「ほ」右侧主体横笔亦为 2 道，差异在于竖笔是否向上出头与左旁。',
            en: 'Inverted stroke fact. Both feature 2 horizontal bars; difference lies in vertical penetration and left stem.',
          },
        },
        {
          id: 'opt-q-f08-02-c',
          text: '「ま」底部帶有圓環，而「ほ」底部必須寫成鋒利的方正直角鉤',
          isCorrect: false,
          explanation: {
            'zh-TW': '特徵顛倒錯誤。兩者右下側均為圓潤的打結小圈，差異不在圓環而在上方穿透與左偏旁。',
            'zh-CN': '特征颠倒错误。两者右下侧均为圆润的打结小圈，差异不在圆环而在上方穿透与左偏旁。',
            en: 'Inverted feature. Both end in a soft loop; the real difference lies in top penetration and the left stem.',
          },
        },
        {
          id: 'opt-q-f08-02-d',
          text: '「ま」的豎筆不出頭，而「ほ」的豎筆必須向上穿透橫筆',
          isCorrect: false,
          explanation: {
            'zh-TW': '核心穿透特徵顛倒。「ま」的直豎筆向上穿透第一橫出頭，「ほ」右側豎筆嚴格不出頭。',
            'zh-CN': '核心穿透特征颠倒。「ま」的直竖笔向上穿透第一横出头，「ほ」右侧竖笔严格不出头。',
            en: 'Inverted penetration feature. In "ma" the vertical stroke crosses above, while in "ho" it never crosses.',
          },
        },
      ],
    },
    {
      id: 'q-f08-03',
      question: {
        'zh-TW': '關於發出平假名「ま行（ま、み、む、め、も）」時的生理調音部位，下列何者正確？',
        'zh-CN': '关于发出平假名「ま行（ま、み、む、め、も）」时的生理调音部位，下列何者正确？',
        en: 'Regarding the physiological place of articulation for the Ma-row, which is correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ma-row',
      options: [
        {
          id: 'opt-q-f08-03-a',
          text: '雙唇完全閉合阻斷口腔，軟顎下垂使氣流經由鼻腔共鳴逸出的雙唇鼻音 /m/',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。ま行子音為典型的雙唇鼻音 /m/，聲帶全程振動，氣流自鼻腔共鳴導出。',
            'zh-CN': '正确。ま行辅音为典型的双唇鼻音 /m/，声带全程振动，气流自鼻腔共鸣导出。',
            en: 'Correct. The Ma-row uses bilabial closure with velum lowering, routing voiced airflow through the nose.',
          },
        },
        {
          id: 'opt-q-f08-03-b',
          text: '舌尖用力抵住軟顎，氣流由舌頭兩側強烈噴發的清塞音',
          isCorrect: false,
          explanation: {
            'zh-TW': '部位顛倒混淆。雙唇鼻音是由上下嘴唇調音，舌尖抵住軟顎在解剖學上無法成立。',
            'zh-CN': '部位颠倒混淆。双唇鼻音是由上下嘴唇调音，舌尖抵住软腭在解剖学上无法成立。',
            en: 'Anatomically impossible. Bilabial sounds are formed by the lips, not tongue-velum contact.',
          },
        },
        {
          id: 'opt-q-f08-03-c',
          text: '完全由喉頭聲門摩擦發出，上下嘴唇全程保持大張不碰觸',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆音行。這是「は行」聲門擦音的特徵，ま行必須雙唇緊密閉合。',
            'zh-CN': '混淆音行。这是「は行」声门擦音的特征，ま行必须双唇紧密闭合。',
            en: 'Row confusion. This describes glottal fricative /h/ (Ha-row); Ma-row mandates complete lip closure.',
          },
        },
        {
          id: 'opt-q-f08-03-d',
          text: '牙齒緊咬下嘴唇，發出類似英語 "v" 的濁摩擦音',
          isCorrect: false,
          explanation: {
            'zh-TW': '口型失真。這是英語唇齒音 [v]，日語既無 [v] 音位，ま行亦絕不咬牙下唇。',
            'zh-CN': '口型失真。这是英语唇齿音 [v]，日语既无 [v] 音位，ま行亦绝不咬牙下唇。',
            en: 'Distorted posture. This describes English labiodental [v], nonexistent in standard Japanese kana.',
          },
        },
      ],
    },
    {
      id: 'q-f08-04',
      question: {
        'zh-TW': '初學者在朗讀單字「ゆき（雪）」時，首音「ゆ」的發音要領為何？',
        'zh-CN': '初学者在朗读单字「ゆき（雪）」时，首音「ゆ」的发音要领为何？',
        en: 'When reading the word "yuki", what is the key articulation tip for the initial sound "yu"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ya-row',
      options: [
        {
          id: 'opt-q-f08-04-a',
          text: '舌面自硬顎前高位置順暢滑向扁唇母音 [ɯᵝ]，維持獨立完整 1 拍的均勻長度',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。半母音 /j/ 起始於硬顎滑向 [ɯᵝ]，並佔據完整的一拍時長（1 Mora）。',
            'zh-CN': '正确。半元音 /j/ 起始于硬腭滑向 [ɯᵝ]，并占据完整的一拍时长（1 Mora）。',
            en: 'Correct. The palatal glide smoothly transitions into [ɯᵝ], occupying a full 1-mora duration.',
          },
        },
        {
          id: 'opt-q-f08-04-b',
          text: '必須把舌尖捲至硬顎後方發出捲舌音',
          isCorrect: false,
          explanation: {
            'zh-TW': '調音部位錯誤。日語半母音 /j/ 是舌面前部朝硬顎抬起的滑音，標準日語完全不存在捲舌音。',
            'zh-CN': '调音部位错误。日语半元音 /j/ 是舌面前部朝硬腭抬起的滑音，标准日语完全不存在卷舌音。',
            en: 'Articulatory place error. Japanese glide /j/ raises the front tongue toward the hard palate; no retroflexion exists.',
          },
        },
        {
          id: 'opt-q-f08-04-c',
          text: '將子音讀成濁音 [ɡu]，發成「ぐき」',
          isCorrect: false,
          explanation: {
            'zh-TW': '音行混淆。「ゆ」是や行半母音滑音，子音並非軟顎濁塞音 /g/。',
            'zh-CN': '音行混淆。「ゆ」是や行半元音滑音，辅音并非软腭浊塞音 /g/。',
            en: 'Row confusion. "Yu" is a palatal glide, not a voiced velar stop [g].',
          },
        },
        {
          id: 'opt-q-f08-04-d',
          text: '把嘴唇噘成圓形突出的長管狀，發出類似法語 "u" 的前圓唇音 [y]',
          isCorrect: false,
          explanation: {
            'zh-TW': '外語口型混淆。日語母音不具備前圓唇音 [y]，雙唇應保持日語天然的放鬆扁平外壓。',
            'zh-CN': '外语口型混淆。日语元音不具备前圆唇音 [y]，双唇应保持日语天然的放松扁平外压。',
            en: 'Foreign vowel confusion. Japanese lacks the French rounded front vowel [y]; lips stay compressed.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hiragana-ma-ya-001'],
};
