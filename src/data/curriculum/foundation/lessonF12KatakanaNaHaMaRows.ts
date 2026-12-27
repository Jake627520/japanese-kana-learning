import { CurriculumLesson } from '../types';

export const LESSON_F12_KATAKANA_NA_HA_MA_ROWS: CurriculumLesson = {
  id: 'lesson-f12-katakana-na-ha-ma-rows',
  displayCode: 'F12',
  curriculumOrder: 12,
  legacyIds: ['f12-katakana-na-ha-ma-rows', 'f12'],
  courseId: 'course-academy-foundations',
  slug: 'katakana-na-ha-ma-rows',
  title: {
    'zh-TW': '第 12 課：片假名 ナ行至マ行：筆順交叉與字形防呆',
    'zh-CN': '第 12 课：片假名 ナ行至マ行：笔顺交叉与字形防呆',
    en: 'Lesson 12: Katakana Na to Ma Rows: Stroke Intersections & Geometry Diagnostics',
    ja: '第12課：片仮名ナ行〜マ行：筆順交差と字形弁別',
  },
  subtitle: {
    'zh-TW': '掌握片假名中段 15 字之筆畫交叉、斜線走勢、平片假名對照與高頻生活外來語',
    'zh-CN': '掌握片假名中段 15 字之笔画交叉、斜线走势、平片假名对照与高频生活外来语',
    en: 'Master 15 Katakana in Na, Ha, and Ma rows: Stroke intersections, diagonal sweeps, and daily loanwords',
    ja: 'ナ行〜マ行15字のマスター：筆順交差・斜線ストロークと生活外来語の実践',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫片假名 ナ行、ハ行、マ行 共 15 個基礎假名，掌握平片假名雙向聯想。',
      'zh-CN': '能正确认读与书写片假名 ナ行、ハ行、マ行 共 15 个基础假名，掌握平片假名双向联想。',
      en: 'Accurately read and write all 15 Katakana in Na, Ha, and Ma rows, linking them with corresponding Hiragana.',
    },
    {
      'zh-TW': '能精準辨識「ナ」、「メ」、「ヌ」之交叉結構與斜向筆劃角度，避免筆畫散漫或倒置。',
      'zh-CN': '能精准辨识「ナ」、「メ」、「ヌ」之交叉结构与斜向笔画角度，避免笔画散漫或倒置。',
      en: 'Master the intersections and diagonal angles of "Na" (ナ), "Me" (メ), and "Nu" (ヌ).',
    },
    {
      'zh-TW': '能流暢拼讀「ノート」、「ホテル」、「トマト」等結合已學字的生活外來語詞彙。',
      'zh-CN': '能流畅拼读「ノート」、「ホテル」、「トマト」等结合已学字的生活外来语词汇。',
      en: 'Fluently read authentic daily loanwords such as "nooto" (notebook), "hoteru" (hotel), and "tomato".',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-katakana-na-row',
    'kp-fnd-katakana-ha-row',
    'kp-fnd-katakana-ma-row',
  ],
  kanaIds: [
    'k_na', 'k_ni', 'k_nu', 'k_ne', 'k_no',
    'k_ha', 'k_hi', 'k_fu', 'k_he', 'k_ho',
    'k_ma', 'k_mi', 'k_mu', 'k_me', 'k_mo',
  ],
  teachingSections: [
    {
      id: 'sec-f12-na-ha-rows-cross-strokes',
      title: {
        'zh-TW': '1. ナ行與ハ行：橫豎交叉與八字外撇',
        'zh-CN': '1. ナ行与ハ行：横竖交叉与八字外撇',
        en: '1. Na-Row & Ha-Row: Intersecting Strokes & Splayed Lines',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
      content: {
        'zh-TW': 'ナ行與ハ行包含日語外來語與外國人名表記中極高頻的假名，筆劃結構簡約俐落（日語假名並無法定單一筆順規範，以下書寫順序為常見教學慣例）：\n\n【ナ行五字 (na, ni, nu, ne, no)】\n• ナ (na)：先寫微仰的橫劃，第二筆從中央向左下方弧形撇出。\n• ニ (ni)：由上短下長的兩條水平平行橫線構成。\n• ヌ (nu)：第一筆橫折撇，第二筆斜長點貫穿交叉（注意與「ス」區分）。\n• ネ (ne)：先寫頂點，第二筆橫折撇，再寫中豎與右側短點。\n• ノ (no)：單一俐落的向左下方弧形斜撇。\n\n【ハ行五字 (ha, hi, fu, he, ho)】\n• ハ (ha)：左撇右捺兩筆分立，上窄下寬。\n• ヒ (hi)：先寫一短橫折，再寫一弧形豎折。\n• フ (fu)：先橫後向左下方弧形折出，一筆成形。\n• ヘ (he)：短折角形狀，平片假名字形相近。\n• ホ (ho)：先寫頂橫與中豎鈎，再於左右兩側各寫一短點撇。',
        'zh-CN': 'ナ行与ハ行包含日语外来语与外国人名表记中极高频的假名，笔画结构简约俐落（日语假名并无法定单一笔顺规范，以下书写顺序为常见教学惯例）：\n\n【ナ行五字 (na, ni, nu, ne, no)】\n• ナ (na)：先写微仰的横划，第二笔从中央向左下方弧形撇出。\n• ニ (ni)：由上短下长的两条水平平行横线构成。\n• ヌ (nu)：第一笔横折撇，第二笔斜长点贯穿交叉（注意与「ス」区分）。\n• ネ (ne)：先写顶点，第二笔横折撇，再写中竖与右侧短点。\n• ノ (no)：单一俐落的向左下方弧形斜撇。\n\n【ハ行五字 (ha, hi, fu, he, ho)】\n• ハ (ha)：左撇右捺两笔分立，上窄下宽。\n• ヒ (hi)：先写一短横折，再写一弧形竖折。\n• フ (fu)：先横后向左下方弧形折出，一笔成形。\n• ヘ (he)：短折角形状，平片假名字形相近。\n• ホ (ho)：先写顶横与中竖钩，再于左右两侧各写一短点撇。',
        en: 'Na-row (ナ, ニ, ヌ, ネ, ノ) and Ha-row (ハ, ヒ, フ, ヘ, ホ) are high-frequency katakana in loanwords and foreign names. Focus on their concise angular geometry, intersections, and proportions (such as ヌ vs ス); taught stroke orders serve as practical conventions since no statutory kana stroke-order rule exists.',
      },
    },
    {
      id: 'sec-f12-ma-row-and-diagonals',
      title: {
        'zh-TW': '2. マ行假名與斜線走勢：三點三撇與角度防呆',
        'zh-CN': '2. マ行假名与斜线走势：三点三撇与角度防呆',
        en: '2. Ma-Row & Diagonal Trajectories: Stroke Angles & Diagnostics',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
      content: {
        'zh-TW': 'マ行假名呈現豐富的對角線走勢，需特別注意角度平衡：\n\n【マ行五字 (ma, mi, mu, me, mo)】\n• マ (ma)：源自「末」之草書省劃，第一筆橫折撇，第二筆右側斜點。\n• ミ (mi)：源自「三」，由三條等距、向右下方傾斜的平行斜撇構成，自上而下逐筆稍長。\n• ム (mu)：源自「牟」之頂部「厶」，三角形折筆。\n• メ (me)：源自「女」之內部相交兩筆，第一筆左撇，第二筆右下撇貫穿相交。\n• モ (mo)：源自「毛」之簡化，先寫兩條水平橫線，再寫自上而下貫穿的彎鈎。\n\n【「メ」vs「ヌ」幾何防呆】\n• メ (me) 是單純的「兩條斜線相交」如英文字母 X 的變形。\n• ヌ (nu) 第一筆頂部帶有「橫折」，第二筆才是交叉斜劃，切勿省略頂部橫折！',
        'zh-CN': 'マ行假名呈现丰富的对角线走势，需特别注意角度平衡：\n\n【マ行五字 (ma, mi, mu, me, mo)】\n• マ (ma)：源自「末」之草书省划，第一笔横折撇，第二笔右侧斜点。\n• ミ (mi)：源自「三」，由三条等距、向右下方倾斜的平行斜撇构成，自上而下逐笔稍长。\n• ム (mu)：源自「牟」之顶部「厶」，三角形折笔。\n• メ (me)：源自「女」之内部相交两笔，第一笔左撇，第二笔右下撇贯穿相交。\n• モ (mo)：源自「毛」之简化，先写两条水平横线，再写自上而下贯穿的弯钩。\n\n【「メ」vs「ヌ」几何防呆】\n• メ (me) 是单纯的「两条斜线相交」如英文字母 X 的变形。\n• ヌ (nu) 第一笔顶部带有「横折」，第二笔才是交叉斜划，切勿省略顶部横折！',
        en: 'The Ma-row emphasizes diagonal trajectories and balanced angles:\n[Ma-Row (ma, mi, mu, me, mo)]\n• マ (ma, from 末): horizontal-fold-sweep first, slanted dot on the right second.\n• ミ (mi, from 三): three parallel downward-right strokes, slightly lengthening from top to bottom.\n• ム (mu, from 牟): two-stroke triangular fold (slanted fold plus short right finishing stroke).\n• メ (me, from 女): two intersecting diagonal strokes.\n• モ (mo, from 毛): two horizontal bars first, then a vertical curved hook intersecting both.\n[Geometric Safeguard: メ vs ヌ]\n• メ (me) is a clean X-like two-stroke cross.\n• ヌ (nu) starts with a horizontal-turn fold at the top before the intersecting stroke—never omit that top horizontal fold.',
      },
    },
    {
      id: 'sec-f12-loanwords-evolution',
      title: {
        'zh-TW': '3. 外來語中ハ行音變與早期西洋借詞演進（選讀進階）',
        'zh-CN': '3. 外来语中ハ行音变与早期西洋借词演进（选读进阶）',
        en: '3. Historical Ha-Row Phonology in Loanwords (Extended Reading)',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
      content: {
        'zh-TW': '在 16 世紀葡萄牙傳教士抵達日本及 18 世紀蘭學興起（1720 年代解禁、1774《解體新書》）時，大量歐洲詞彙進入日語表記。\n\n【フ [ɸɯᵝ] 承載歐洲 F 輔音】\n日語本身無齒唇音 /f/（上齒咬下唇），但因「フ」具備雙唇清擦音特徵，日語早期全面以「フ」來轉寫西方語言中的 F- 音節（如 フランス France, フィルム film）。在現代日語中，更進一步結合小假名發展出「ファ、フィ、フェ、フォ」等現代特殊音。',
        'zh-CN': '在 16 世纪葡萄牙传教士抵达日本及 18 世纪兰学兴起（1720 年代解禁、1774《解体新书》）时，大量欧洲词汇进入日语表记。\n\n【フ [ɸɯᵝ] 承载欧洲 F 辅音】\n日语本身无齿唇音 /f/（上齿咬下唇），但因「フ」具备双唇清擦音特征，日语早期全面以「フ」来转写西方语言中的 F- 音节（如 フランス France, フィルム film）。在现代日语中，更进一步结合小假名发展出「ファ、フィ、フェ、フォ」等现代特殊音。',
        en: 'Historical linguistics: Early contact with Portuguese and Dutch traders introduced foreign vocabulary where the bilabial fricative Fu was employed to transcribe Western /f/ sounds.',
      },
    },
  ],
  originalExamples: [
    {
      id: 'ex-f12-01',
      japanese: 'ノート',
      reading: 'ノート',
      romaji: 'nooto',
      meaning: {
        'zh-TW': '筆記本',
        'zh-CN': '笔记本',
        en: 'notebook',
      },
      usageNote: {
        'zh-TW': '源自英語 notebook，日常學生與辦公室最核心詞彙。',
        'zh-CN': '源自英语 notebook，日常学生与办公室最核心词汇。',
        en: 'Everyday loanword for notebook.',
      },
      sentence: 'あたらしいノートにかきます。',
      sentenceReading: 'あたらしいノートにかきます。',
      sentenceRomaji: 'Atarashii nooto ni kakimasu.',
      sentenceMeaning: {
        'zh-TW': '寫在新的筆記本上。',
        'zh-CN': '写在新的笔记本上。',
        en: 'Write in a new notebook.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f12-02',
      japanese: 'ホテル',
      reading: 'ホテル',
      romaji: 'hoteru',
      meaning: {
        'zh-TW': '飯店 / 旅館',
        'zh-CN': '饭店 / 旅馆',
        en: 'hotel',
      },
      usageNote: {
        'zh-TW': '源自英語 hotel，全由ハ行「ホ」與タ行「テ」組成（末字ル稍後正式介紹）。',
        'zh-CN': '源自英语 hotel，全由ハ行「ホ」与タ行「テ」组成（末字ル稍后正式介绍）。',
        en: 'Loanword for hotel.',
      },
      sentence: 'きょうはホテルにとまります。',
      sentenceReading: 'きょうはホテルにとまります。',
      sentenceRomaji: 'Kyou wa hoteru ni tomarimasu.',
      sentenceMeaning: {
        'zh-TW': '今天住在飯店。',
        'zh-CN': '今天住在饭店。',
        en: 'Staying at a hotel today.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f12-03',
      japanese: 'トマト',
      reading: 'トマト',
      romaji: 'tomato',
      meaning: {
        'zh-TW': '番茄',
        'zh-CN': '番茄',
        en: 'tomato',
      },
      usageNote: {
        'zh-TW': '由タ行「ト」與マ行「マ」夾心拼合而成，三個假名均為基礎清音。',
        'zh-CN': '由タ行「ト」与マ行「マ」夹心拼合而成，三个假名均为基础清音。',
        en: 'Everyday vegetable loanword.',
      },
      sentence: 'あかいトマトをたべます。',
      sentenceReading: 'あかいトマトをたべます。',
      sentenceRomaji: 'Akai tomato o tabemasu.',
      sentenceMeaning: {
        'zh-TW': '吃紅番茄。',
        'zh-CN': '吃红番茄。',
        en: 'Eat red tomatoes.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f12-04',
      japanese: 'ミルク',
      reading: 'ミルク',
      romaji: 'miruku',
      meaning: {
        'zh-TW': '牛奶',
        'zh-CN': '牛奶',
        en: 'milk',
      },
      usageNote: {
        'zh-TW': '源自英語 milk，首字為マ行「ミ」，次字為カ行「ル/ク」。',
        'zh-CN': '源自英语 milk，首字为マ行「ミ」，次字为カ行「ル/ク」。',
        en: 'Common loanword for milk.',
      },
      sentence: 'あさミルクをのみます。',
      sentenceReading: 'あさミルクをのみます。',
      sentenceRomaji: 'Asa miruku o nomimasu.',
      sentenceMeaning: {
        'zh-TW': '早上喝牛奶。',
        'zh-CN': '早上喝牛奶。',
        en: 'Drink milk in the morning.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f12-05',
      japanese: 'アニメ',
      reading: 'アニメ',
      romaji: 'anime',
      meaning: {
        'zh-TW': '動畫 / 卡通',
        'zh-CN': '动画 / 卡通',
        en: 'anime / animation',
      },
      usageNote: {
        'zh-TW': '源自 animation 的日語簡化詞，包含ア行「ア」、ナ行「ニ」與マ行「メ」。',
        'zh-CN': '源自 animation 的日语简化词，包含ア行「ア」、ナ行「ニ」与マ行「メ」。',
        en: 'Japanese abbreviation of animation.',
      },
      sentence: 'にほんのアニメがすきです。',
      sentenceReading: 'にほんのアニメがすきです。',
      sentenceRomaji: 'Nihon no anime ga suki desu.',
      sentenceMeaning: {
        'zh-TW': '喜歡日本動畫。',
        'zh-CN': '喜欢日本动画。',
        en: 'I like Japanese anime.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'err-f12-01',
      incorrect: {
        'zh-TW': '把片假名「メ（me）」寫成帶有迴圈的平假名「め」',
        'zh-CN': '把片假名「メ（me）」写成带有回圈的平假名「め」',
        en: 'Writing Katakana "メ (me)" with a loop like Hiragana "め".',
      },
      correct: {
        'zh-TW': '片假名「メ」僅有兩條筆直交叉的斜線，毫無內部弧圈',
        'zh-CN': '片假名「メ」仅有两条笔直交叉的斜线，毫无内部弧圈',
        en: 'Katakana "メ" consists strictly of two straight crossing diagonal strokes with no loop.',
      },
      explanation: {
        'zh-TW': '「メ」是源自漢字「女」中相交的兩撇，絕不可畫出如「め」的圓弧肚腹。',
        'zh-CN': '「メ」是源自汉字「女」中相交的两撇，绝不可画出如「め」的圆弧肚腹。',
        en: 'Katakana メ consists solely of two intersecting diagonal strokes without any loops.',
      },
      remedyTip: {
        'zh-TW': '在手寫時想像寫一個微傾斜的叉叉「X」，第一筆向左撇，第二筆順勢穿過。',
        'zh-CN': '在手写时想像写一个微倾斜的叉叉「X」，第一笔向左撇，第二笔顺势穿过。',
        en: 'Think of writing an inclined cross "X" with clean straight lines.',
      },
    },
    {
      id: 'err-f12-02',
      incorrect: {
        'zh-TW': '忘記片假名「ヌ（nu）」頂部的橫折，直接寫成「又」的簡筆「メ」',
        'zh-CN': '忘记片假名「ヌ（nu）」顶部的横折，直接写成「又」的简笔「メ」',
        en: 'Omitting the top horizontal turn of Katakana "ヌ (nu)", making it look like "メ".',
      },
      correct: {
        'zh-TW': '「ヌ」第一筆必定先向右橫劃再向左下撇出，形成橫折',
        'zh-CN': '「ヌ」第一笔必定先向右横划再向左下撇出，形成横折',
        en: 'Stroke 1 of "ヌ" must go right horizontally first, then turn sharply down-left.',
      },
      explanation: {
        'zh-TW': '若省略頂部的橫折，「ヌ」便會失真退化成「メ」，造成讀音由 nu 混淆成 me 的重大誤讀。',
        'zh-CN': '若省略顶部的横折，「ヌ」便会失真退化成「メ」，造成读音由 nu 混淆成 me 的重大误读。',
        en: 'Omitting the initial horizontal fold turns Nu into Me, corrupting the intended pronunciation.',
      },
      remedyTip: {
        'zh-TW': '口訣：ヌ有橫頂帽子，メ是乾淨交叉。',
        'zh-CN': '口诀：ヌ有横顶帽子，メ是干净交叉。',
        en: 'Mnemonic: Nu wears a folded cap at top, Me is a pure naked cross.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'confusable', 'review'],
  assessmentItems: [
    {
      id: 'q-f12-01',
      question: {
        'zh-TW': '平假名「の」對應的標準片假名表記是下列哪一個？',
        'zh-CN': '平假名「の」对应的标准片假名表记是下列哪一个？',
        en: 'Which Katakana character corresponds to the Hiragana "の"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-na-row',
      options: [
        {
          id: 'opt-q-f12-01-a',
          text: 'ノ',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名「ノ」對應平假名「の」，讀音為 [no]。',
            'zh-CN': '正确。片假名「ノ」对应平假名「の」，读音为 [no]。',
            en: 'Correct. Katakana ノ corresponds to Hiragana の, pronounced [no].',
          },
        },
        {
          id: 'opt-q-f12-01-b',
          text: 'ニ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。片假名「ニ」對應平假名「に」[ni]，而非「の」。',
            'zh-CN': '混淆错误。片假名「ニ」对应平假名「に」[ni]，而非「の」。',
            en: 'Incorrect confusion. ニ corresponds to に [ni].',
          },
        },
        {
          id: 'opt-q-f12-01-c',
          text: 'ナ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。片假名「ナ」對應平假名「な」而非「の」。',
            'zh-CN': '混淆错误。片假名「ナ」对应平假名「な」而非「の」。',
            en: 'Incorrect confusion. ナ corresponds to な [na].',
          },
        },
        {
          id: 'opt-q-f12-01-d',
          text: 'ネ',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆錯誤。片假名「ネ」對應平假名「ね」而非「の」。',
            'zh-CN': '混淆错误。片假名「ネ」对应平假名「ね」而非「の」。',
            en: 'Incorrect confusion. ネ corresponds to ね [ne].',
          },
        },
      ],
    },
    {
      id: 'q-f12-02',
      question: {
        'zh-TW': '關於片假名「ヌ（nu）」與「メ（me）」的字形結構差異，下列敘述何者正確？',
        'zh-CN': '关于片假名「ヌ（nu）」与「メ（me）」的字形结构差异，下列叙述何者正确？',
        en: 'Which description accurately distinguishes the structural difference between "ヌ" (nu) and "メ" (me)?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-na-row',
      options: [
        {
          id: 'opt-q-f12-02-a',
          text: '「ヌ」第一筆帶有橫折，「メ」則是由純粹兩條斜線交叉構成',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「ヌ」首筆為橫撇（橫折向左下），第二筆斜點；「メ」則無橫折，僅為兩撇相交。',
            'zh-CN': '正确。「ヌ」首笔为横撇（横折向左下），第二笔斜点；「メ」则无横折，仅为两撇相交。',
            en: 'Correct. ヌ has a folded horizontal stroke at top, whereas メ is a simple intersection.',
          },
        },
        {
          id: 'opt-q-f12-02-b',
          text: '「ヌ」只有一筆斜撇，而「メ」有三筆折畫（筆劃數記反）',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆劃結構錯誤。「ヌ」為 2 筆（橫撇加斜點），「メ」亦為 2 筆（撇加相交短撇），兩者皆為 2 筆。',
            'zh-CN': '笔画结构错误。「ヌ」为 2 笔（横撇加斜点），「メ」亦为 2 笔（撇加相交短撇），两者皆为 2 笔。',
            en: 'Stroke count misconception. Both ヌ and メ consist of exactly 2 strokes.',
          },
        },
        {
          id: 'opt-q-f12-02-c',
          text: '「メ」的兩筆完全平行不相交，如同漢字「二」',
          isCorrect: false,
          explanation: {
            'zh-TW': '字形結構錯誤。「メ」的兩道筆劃呈斜向交叉相交，完全平行的則是片假名「ニ（ni）」。',
            'zh-CN': '字形结构错误。「メ」的两道笔画呈斜向交叉相交，完全平行的则是片假名「ニ（ni）」。',
            en: 'Structural error. The two strokes of メ intersect diagonally, unlike parallel lines in ニ (ni).',
          },
        },
        {
          id: 'opt-q-f12-02-d',
          text: '「ヌ」的讀音是 [ma]，「メ」的讀音是 [ta]',
          isCorrect: false,
          explanation: {
            'zh-TW': '讀音全錯。「ヌ」讀音為 [nu]，「メ」讀音為 [me]，不應張冠李戴。',
            'zh-CN': '读音全错。「ヌ」读音为 [nu]，「メ」读音为 [me]，不应张冠李戴。',
            en: 'Incorrect pronunciation. ヌ is [nu] and メ is [me].',
          },
        },
      ],
    },
    {
      id: 'q-f12-03',
      question: {
        'zh-TW': '日常外來語單詞「トマト（番茄）」的標準片假名拼寫，包含下列哪一行的假名？',
        'zh-CN': '日常外来语单词「トマト（番茄）」的标准片假名拼写，包含下列哪一行的假名？',
        en: 'The loanword "トマト" (tomato) contains characters from which kana rows?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-ma-row',
      options: [
        {
          id: 'opt-q-f12-03-a',
          text: 'タ行與マ行',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。「トマト」由タ行「ト」兩字與マ行「マ」一字拼合而成（to-ma-to）。',
            'zh-CN': '正确。「トマト」由タ行「ト」两字与マ行「マ」一字拼合而成（to-ma-to）。',
            en: 'Correct. ト (Ta row) + マ (Ma row) + ト (Ta row).',
          },
        },
        {
          id: 'opt-q-f12-03-b',
          text: 'サ行與ナ行',
          isCorrect: false,
          explanation: {
            'zh-TW': '行別判定錯誤。「トマト」無サ行假名，亦無ナ行假名，不可任意推測。',
            'zh-CN': '行别判定错误。「トマト」无サ行假名，亦无ナ行假名，不可任意推测。',
            en: 'Incorrect row attribution. Tomato contains neither Sa nor Na row characters.',
          },
        },
        {
          id: 'opt-q-f12-03-c',
          text: 'ハ行與カ行',
          isCorrect: false,
          explanation: {
            'zh-TW': '音行混淆錯誤。番茄讀音為 [tomato]，與ハ行或カ行完全無關。',
            'zh-CN': '音行混淆错误。番茄读音为 [tomato]，与ハ行或カ行完全无关。',
            en: 'Incorrect confusion. Pronunciation does not involve Ha or Ka rows.',
          },
        },
        {
          id: 'opt-q-f12-03-d',
          text: 'ア行與ラ行',
          isCorrect: false,
          explanation: {
            'zh-TW': '拼讀錯誤。單詞中沒有母音行或ラ行假名，不可盲目選擇。',
            'zh-CN': '拼读错误。单词中没有元音行或ラ行假名，不可盲目选择。',
            en: 'Incorrect reading. There are no pure vowels or Ra-row kana in トマト.',
          },
        },
      ],
    },
    {
      id: 'q-f12-04',
      question: {
        'zh-TW': '片假名「ミ（mi）」的字形源流源自下列哪一個漢字？',
        'zh-CN': '片假名「ミ（mi）」的字形源流源自下列哪一个汉字？',
        en: 'From which Chinese character was Katakana "ミ" (mi) derived?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-katakana-ma-row',
      options: [
        {
          id: 'opt-q-f12-04-a',
          text: '漢字「三」的斜化省劃',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。片假名「ミ」直接源自數字「三」的三條橫線草寫為斜向三撇而來。',
            'zh-CN': '正确。片假名「ミ」直接源自数字「三」的三条横线草写为斜向三撇而来。',
            en: 'Correct. Katakana ミ evolved from the three parallel lines of the numeral 三 (three).',
          },
        },
        {
          id: 'opt-q-f12-04-b',
          text: '漢字「木」之樹枝分叉',
          isCorrect: false,
          explanation: {
            'zh-TW': '杜撰錯誤。「木」並非「ミ」的源流漢字，不可主觀穿鑿附會。',
            'zh-CN': '杜撰错误。「木」并非「ミ」的源流汉字，不可主观穿凿附会。',
            en: 'Incorrect fabrication. 木 is not the source character of ミ.',
          },
        },
        {
          id: 'opt-q-f12-04-c',
          text: '漢字「美」的下半部',
          isCorrect: false,
          explanation: {
            'zh-TW': '源流混淆錯誤。「美」是平假名「み」的草書源頭，片假名「ミ」源自「三」。',
            'zh-CN': '源流混淆错误。「美」是平假名「み」的草书源头，片假名「ミ」源自「三」。',
            en: 'Incorrect origin confusion. 美 evolved into Hiragana み, while Katakana ミ comes from 三.',
          },
        },
        {
          id: 'opt-q-f12-04-d',
          text: '漢字「見」的部首偏旁',
          isCorrect: false,
          explanation: {
            'zh-TW': '考證錯誤。漢字「見」並非片假名「ミ」的來源，依標準字源解說「ミ」源自數字「三」（與「シ」通常解說為「之」不同）。',
            'zh-CN': '考证错误。汉字「見」并非片假名「ミ」的来源，依标准字源解说「ミ」源自数字「三」（与「シ」通常解说为「之」不同）。',
            en: 'Incorrect historical attribution. Katakana ミ derives from 三, not 見.',
          },
        },
      ],
    },
  ],
  origin: 'REFERENCE_BASED',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-katakana-na-ma-001'],
};
