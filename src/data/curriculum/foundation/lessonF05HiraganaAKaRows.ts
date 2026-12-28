import { CurriculumLesson } from '../types';

export const LESSON_F05_HIRAGANA_A_KA_ROWS: CurriculumLesson = {
  id: 'lesson-f05-hiragana-a-ka-rows',
  displayCode: 'F05',
  curriculumOrder: 5,
  legacyIds: ['f05-hiragana-a-ka-rows', 'f05'],
  courseId: 'course-academy-foundations',
  slug: 'hiragana-a-and-ka-rows',
  title: {
    'zh-TW': '第 5 課：平假名 あ行與か行：基礎清音與手寫重心',
    'zh-CN': '第 5 课：平假名 あ行与か行：基础清音与手写重心',
    en: 'Lesson 5: Hiragana A & Ka Rows: Core Voiceless Consonants & Stroke Balance',
    ja: '第5課：平仮名あ行とか行：基本清音と筆順重心',
  },
  subtitle: {
    'zh-TW': '掌握五十音首兩行之草書演變、/k/ 不送氣清音特徵與手寫重心平衡',
    'zh-CN': '掌握五十音首两行之草书演变、/k/ 不送气清音特征与手写重心平衡',
    en: 'Mastering the first two rows of Gojuon: Cursive origins, unaspirated /k/, and stroke balance',
    ja: '五十音の最初の2行：草書起源・/k/の無気音特性と筆順バランス',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 20,
  canDoObjectives: [
    {
      'zh-TW': '能正確認讀與書寫あ行（あ、い、う、え、お）與か行（か、き、く、け、こ）共 10 個平假名，保持字形骨架重心平衡。',
      'zh-CN': '能正确认读与书写あ行（あ、い、う、え、お）与か行（か、き、く、け、こ）共 10 个平假名，保持字形骨架重心平衡。',
      en: 'Accurately read and write all 10 Hiragana in the A and Ka rows, maintaining calligraphic center-of-gravity balance.',
    },
    {
      'zh-TW': '能掌握軟顎塞音 /k/ 的發音要領，特別是詞中不送氣清音特徵，避免發成過重英語送氣音或混淆為濁音。',
      'zh-CN': '能掌握软腭塞音 /k/ 的发音要领，特别是词中不送气清音特征，避免发成过重英语送气音或混淆为浊音。',
      en: 'Master velar stop /k/ articulation, especially unaspirated word-medial features, without confusing them with voiced stops.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-hiragana-a-row',
    'kp-fnd-hiragana-ka-row',
    'kp-fnd-stroke-order-principles',
  ],
  kanaIds: [
    'h_a', 'h_i', 'h_u', 'h_e', 'h_o',
    'h_ka', 'h_ki', 'h_ku', 'h_ke', 'h_ko',
  ],
  teachingSections: [
    {
      id: 'sec-f05-a-row-review-cursive',
      title: {
        'zh-TW': '1. あ行五母音的草書源流與視覺骨架重心',
        'zh-CN': '1. あ行五元音的草书源流与视觉骨架重心',
        en: '1. A-Row Pure Vowels: Cursive Origins and Visual Balance',
      },
      content: {
        'zh-TW': 'あ行由五個純母音組成（あ、い、う、え、お），是五十音圖的母音基石。\n\n在手寫平假名時，理解它們源自漢字草書的脈絡能大幅提升筆順直覺：\n• あ 源自「安」：先寫水平短橫，次寫自上而下的微弧豎筆，第三筆由中央順時針畫出圓潤水滴狀大圈，重心穩在中央偏下。\n• い 源自「以」：左長右短，左筆帶回鉤，右筆輕盈對應，兩筆之間保留飽滿虛擬氣流空間。\n• う 源自「宇」：首筆為微斜短點，第二筆順勢向下彎出弧度，注意下腹不可過度扁平。\n• え 源自「衣」：點筆居中，主筆一筆劃出如波浪般的起伏，底端保持水平托住整體字形。\n• お 源自「於」：先橫後豎再順時鐘畫大圓圈，右上方點筆不可遺漏，象徵漢字的右側點畫。\n\n練習時請放鬆手腕，感受筆尖連貫的弧度與流暢感。',
        'zh-CN': 'あ行由五个纯元音组成（あ、い、う、え、お），是五十音图的元音基石。\n\n在手写平假名时，理解它们源自汉字草书的脉络能大幅提升笔顺直觉：\n• あ 源自「安」：先写水平短横，次写自上而下的微弧竖笔，第三笔由中央顺时针画出圆润水滴状大圈，重心稳在中央偏下。\n• い 源自「以」：左长右短，左笔带回钩，右笔轻盈对应，两笔之间保留饱满虚拟气流空间。\n• う 源自「宇」：首笔为微斜短点，第二笔顺势向下弯出弧度，注意下腹不可过度扁平。\n• え 源自「衣」：点笔居中，主笔一笔画出如波浪般的起伏，底端保持水平托住整体字形。\n• お 源自「於」：先横后竖再顺时钟画大圆圈，右上方点笔不可遗漏，象征汉字的右侧点画。\n\n练习时请放松手腕，感受笔尖连贯的弧度与流畅感。',
        en: 'The A-row consists of five pure vowels (あ, い, う, え, お), forming the foundation of the gojūon chart. Understanding their cursive kanji derivations helps build intuitive stroke order:\n• あ (from 安): short horizontal first, slightly curved vertical second, then a clockwise rounded drop-shaped loop from the center, balancing weight slightly below center.\n• い (from 以): left stroke longer with a small upward hook, paired lightly with the shorter right stroke, leaving open breathing space between them.\n• う (from 宇): brief slanted top dot first, followed by a smoothly curved downward sweep without flattening the lower curve.\n• え (from 衣): centered top dot, then a continuous wave-like main stroke whose base remains level to support the glyph.\n• お (from 於): horizontal first, vertical second into a clockwise loop, and do not omit the upper-right dot representing the right-side dot of the source kanji.\nRelax your wrist during practice to maintain smooth, connected arcs.',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'CORE',
    },
    {
      id: 'sec-f05-ka-row-articulation',
      title: {
        'zh-TW': '2. か行軟顎塞音 /k/ 的調音技巧：不送氣清音的秘密',
        'zh-CN': '2. か行软腭塞音 /k/ 的调音技巧：不送气清音的秘密',
        en: '2. Articulating the Ka-Row: The Secret of Unaspirated Voiceless /k/',
      },
      content: {
        'zh-TW': 'か行由舌後部貼緊軟顎形成閉鎖、隨後驟然釋放氣流的清塞音 /k/ 與五母音拼合：か (ka)、き (ki)、く (ku)、け (ke)、こ (ko)。\n\n【初學關鍵：送氣 vs 不送氣】\n• 詞頭較常帶微弱送氣：當か行出現在單字詞首時（如「かさ」的「か」），閉鎖釋放後通常帶有輕微送氣氣流 [kʰ]。\n• 詞中多呈現不送氣：當か行出現在詞中或詞尾時（如「あかい」的「か」、「えき」的「き」），聲門在閉鎖釋放後較快接合，送氣量通常極微弱 [k]。\n\n注意：詞中不送氣的 /k/「絕對不是濁音（が行）」！在 /k/ 的閉鎖與釋放瞬間聲帶保持不振動，之後再平滑接續帶聲母音 /a/。對比練習時可用持續子音 [s]/[z] 感受差別，切勿把整顆音節強制憋氣或刻意震動發成 ga。',
        'zh-CN': 'か行由舌后部贴紧软腭形成闭锁、随后骤然释放气流的清塞音 /k/ 与五元音拼合：か (ka)、き (ki)、く (ku)、け (ke)、こ (ko)。\n\n【初学关键：送气 vs 不送气】\n• 词头较常带微弱送气：当か行出现在单词词首时（如「かさ」的「か」），闭锁释放后通常带有轻微送气气流 [kʰ]。\n• 词中多呈现不送气：当か行出现在词中或词尾时（如「あかい」的「か」、「えき」的「き」），声门在闭锁释放后较快接合，送气量通常极微弱 [k]。\n\n注意：词中不送气的 /k/「绝对不是浊音（が行）」！在 /k/ 的闭锁与释放瞬间声带保持不振动，之后再平滑接续带声元音 /a/。对比练习时可用持续辅音 [s]/[z] 感受差别，切勿把整颗音节强制憋气或刻意震动发成 ga。',
        en: 'The Ka-row pairs voiceless velar stop /k/ with vowels. Word-medially the /k/ release typically has minimal aspiration while remaining unvoiced during consonant occlusion/release before the voiced vowel, distinct from voiced /g/.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f05-stroke-dynamics-depth',
      title: {
        'zh-TW': '3. か行的草書骨架與進階筆畫節奏（選讀進階）',
        'zh-CN': '3. か行的草书骨架与进阶笔画节奏（选读进阶）',
        en: '3. Ka-Row Cursive Origins and Calligraphic Stroke Rhythm (Extended)',
      },
      content: {
        'zh-TW': 'か行假名的漢字草化演變與常見筆畫結構如下（日語假名並無法定單一筆順，以下依 KanjiVG 教學慣例說明）：\n• か（共三筆，源自「加」）：第一筆從左側橫起筆向右微揚後折轉向下彎曲、末端向左鈎起（橫折彎鈎）；第二筆由上方起筆向左下方長撇貫穿第一筆；第三筆於右側從右上向右下斜出短斜畫，形成穩定三角結構。\n• き（源自「幾」）：兩道等距平行橫筆，第三筆由右上穿過雙橫斜下劃出，第四筆獨立在下方畫出半月弧，現代手寫體兩筆常不相連。\n• く（源自「久」）：一筆完成的銳角折筆，開口向右，折角約 60 至 70 度，不宜過扁亦不宜過直。\n• け（共三筆，源自「計」）：第一筆為左側微帶外弧之豎筆，末端向右上方提筆；第二筆為右側上方獨立橫筆；第三筆由右側較高處起筆垂直向下並微向左彎收尾，呈左高右低之動態平衡。\n• こ（源自「己」）：上下兩道橫弧平行呼應，上短下微長，切忌寫成生硬的直角方塊。',
        'zh-CN': 'か行假名的汉字草化演变与常见笔画结构如下（日语假名并无法定单一笔顺，以下依 KanjiVG 教学惯例说明）：\n• か（共三笔，源自「加」）：第一笔从左侧横起笔向右微扬后折转向下弯曲、末端向左钩起（横折弯钩）；第二笔由上方起笔向左下方长撇贯穿第一笔；第三笔于右侧从右上向右下斜出短斜画，形成稳定三角结构。\n• き（源自「幾」）：两道等距平行横笔，第三笔由右上穿过双横斜下划出，第四笔独立在下方画出半月弧，现代手写体两笔常不相连。\n• く（源自「久」）：一笔完成的锐角折笔，开口向右，折角约 60 至 70 度，不宜过扁亦不宜过直。\n• け（共三笔，源自「計」）：第一笔为左侧微带外弧之竖笔，末端向右上方提笔；第二笔为右侧上方独立横笔；第三笔由右侧较高处起笔垂直向下并微向左弯收尾，呈左高右低之动态平衡。\n• こ（源自「己」）：上下两道横弧平行呼應，上短下微长，切忌写成生硬的直角方块。',
        en: 'Extended analysis of Ka-row cursive derivations and stroke structure (no statutory kana stroke order exists; conventions follow KanjiVG):\n• か (three strokes, from 加): (1) horizontal-turn-curve-hook stroke on the left; (2) long downward-left diagonal intersecting stroke 1; (3) short rightward-downward diagonal stroke on the right for balanced triangular support.\n• き (from 幾): two parallel horizontals, a diagonal stroke intersecting both, and a separate lower crescent arc in modern handwriting.\n• く (from 久): single acute-angle stroke opening right (~60–70 degrees).\n• け (three strokes, from 計): (1) slightly curved left vertical with an upward flick at the end; (2) separate horizontal stroke across the upper-middle right; (3) right vertical stroke starting high and curving gently down-left for balanced left-high/right-low rhythm.\n• こ (from 己): two parallel curved horizontals, upper shorter than lower, avoiding rigid right-angle corners.',
      },
      pedagogicalRole: 'ORTHOGRAPHY',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f05-01',
      japanese: 'かさ',
      reading: 'kasa',
      romaji: 'kasa',
      meaning: {
        'zh-TW': '雨傘',
        'zh-CN': '雨伞',
        en: 'umbrella',
      },
      sentence: 'かさを かいます。',
      sentenceReading: 'かさを かいます。',
      sentenceRomaji: 'kasa o kaimasu.',
      sentenceMeaning: {
        'zh-TW': '買雨傘。',
        'zh-CN': '买雨伞。',
        en: 'I buy an umbrella.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f05-02',
      japanese: 'あさ',
      reading: 'asa',
      romaji: 'asa',
      meaning: {
        'zh-TW': '早晨',
        'zh-CN': '早晨',
        en: 'morning',
      },
      sentence: 'あさの えきです。',
      sentenceReading: 'あさの えきです。',
      sentenceRomaji: 'asa no eki desu.',
      sentenceMeaning: {
        'zh-TW': '早晨的車站。',
        'zh-CN': '早晨的车站。',
        en: "It is the station in the morning.",
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f05-03',
      japanese: 'えき',
      reading: 'eki',
      romaji: 'eki',
      meaning: {
        'zh-TW': '車站',
        'zh-CN': '车站',
        en: 'station',
      },
      sentence: 'えきへ いきます。',
      sentenceReading: 'えきへ いきます。',
      sentenceRomaji: 'eki e ikimasu.',
      sentenceMeaning: {
        'zh-TW': '去車站。',
        'zh-CN': '去车站。',
        en: 'I go to the station.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f05-04',
      japanese: 'かお',
      reading: 'kao',
      romaji: 'kao',
      meaning: {
        'zh-TW': '臉龐',
        'zh-CN': '脸庞',
        en: 'face',
      },
      sentence: 'かおを あらいます。',
      sentenceReading: 'かおを あらいます。',
      sentenceRomaji: 'kao o araimasu.',
      sentenceMeaning: {
        'zh-TW': '洗臉。',
        'zh-CN': '洗脸。',
        en: 'I wash my face.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
    {
      id: 'ex-f05-05',
      japanese: 'あかい',
      reading: 'akai',
      romaji: 'akai',
      meaning: {
        'zh-TW': '紅色的',
        'zh-CN': '红色的',
        en: 'red',
      },
      sentence: 'あかい かさです。',
      sentenceReading: 'あかい かさです。',
      sentenceRomaji: 'akai kasa desu.',
      sentenceMeaning: {
        'zh-TW': '是紅色的雨傘。',
        'zh-CN': '是红色的雨伞。',
        en: 'It is a red umbrella.',
      },
      exampleType: 'VOCABULARY',
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f05-01',
      incorrect: {
        'zh-TW': '將單字「あかい（紅色的）」中間的「か」發出強烈送氣的「ㄎ（kʰ）」音',
        'zh-CN': '将单词「あかい（红色的）」中间的「か」发出强烈送气的「ㄎ（kʰ）」音',
        en: 'Over-aspirating the medial "か" in "あかい (red)" as a strong [kʰ].',
      },
      correct: {
        'zh-TW': '以詞中不送氣清音 [k] 輕快發音，聲帶保持不振動',
        'zh-CN': '以词中不送气清音 [k] 轻快发音，声带保持不振动',
        en: 'Pronounce medial [k] lightly with minimal aspiration while keeping the vocal folds unvoiced.',
      },
      explanation: {
        'zh-TW': '華語母語者常把所有 k 音都發成強烈送氣的「ㄎ」，但在日語詞中強送氣聽感極為生硬甚至失真；請維持氣流輕收。',
        'zh-CN': '华语母语者常把所有 k 音都发成强烈送气的「ㄎ」，但在日语词中强送气听感极为生硬甚至失真；请维持气流轻收。',
        en: 'Learners accustomed to heavily aspirated /kʰ/ should soften airflow word-medially to sound natural.',
      },
      remedyTip: {
        'zh-TW': '將手掌置於嘴前 5 公分，唸「あかい」時感受到「か」沒有爆發氣流吹拂在手掌上即可。',
        'zh-CN': '将手掌置于嘴前 5 公分，念「あかい」时感受到「か」没有爆发气流吹拂在手掌上即可。',
        en: 'Hold your palm 5cm from lips: feel minimal burst of air when pronouncing medial "ka".',
      },
    },
    {
      id: 'mis-f05-02',
      incorrect: {
        'zh-TW': '手寫平假名「き」時將第三筆與第四筆直接連成一條封閉的大肚圓弧',
        'zh-CN': '手写平假名「き」时将第三笔与第四笔直接连成一条封闭的大肚圆弧',
        en: 'Connecting strokes 3 and 4 of handwritten Hiragana "き" into a single closed loop.',
      },
      correct: {
        'zh-TW': '手寫規範中第三筆斜撇與第四筆下月牙弧筆分離不相連',
        'zh-CN': '手写规范中第三笔斜撇与第四笔下月牙弧笔分离不相连',
        en: 'In standard handwriting, stroke 3 and the bottom crescent stroke 4 of "き" remain separated.',
      },
      explanation: {
        'zh-TW': '印刷明體字常因字型連刀設計將三、四筆黏合，但標準楷手寫體必須分筆書寫以確保字形疏朗。',
        'zh-CN': '印刷明体字常因字型连刀设计将三、四笔黏合，但标准楷手写体必须分笔书写以确保字形疏朗。',
        en: 'While fonts may merge the lower curves of "ki", standard handwriting separates stroke 3 and stroke 4.',
      },
      remedyTip: {
        'zh-TW': '寫完穿過雙橫的第三斜筆後稍作提筆，在正下方再起筆寫出圓滑月牙弧。',
        'zh-CN': '写完穿过双横的第三斜笔后稍作提笔，在正下方再起笔写出圆滑月牙弧。',
        en: 'Lift pen after the third diagonal stroke, then start the fourth curved stroke below it.',
      },
    },
  ],
  practiceActivities: ['grid', 'writing', 'review'],
  assessmentItems: [
    {
      id: 'q-f05-01',
      question: {
        'zh-TW': '在日語發音中，單字「あかい（紅色的）」中間的「か」，其標準發音特徵為何？',
        'zh-CN': '在日语发音中，单字「あかい（紅色的）」中间的「か」，其标准发音特征为何？',
        en: 'In Japanese phonology, what is the standard articulatory feature of "ka" in "akai"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ka-row',
      options: [
        {
          id: 'opt-q-f05-01-a',
          text: '子音 /k/ 在詞中通常為不送氣清音，在塞音閉鎖釋放階段聲帶不振動（後接母音 /a/ 正常帶聲）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。か行在詞中常呈較低送氣的清音 [k]，其子音閉鎖與釋放階段不提前振動聲帶，與濁音 が [ɡ] 區別。',
            'zh-CN': '正确。か行在词中常呈较低送气的清音 [k]，其辅音闭锁与释放阶段不提前振动声带，与浊音 が [ɡ] 区别。',
            en: 'Correct. The medial /k/ consonant typically has reduced aspiration without pre-release vocal fold voicing, before the voiced vowel /a/.',
          },
        },
        {
          id: 'opt-q-f05-01-b',
          text: '因為處於詞中且送氣減弱，子音部分自動濁化為聲帶振動的 [ɡ]',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤認知。詞中不送氣清音的子音階段依然為清音，不會在閉鎖釋放前轉成濁音 が。',
            'zh-CN': '错误认知。词中不送气清音的辅音阶段依然为清音，不会在闭锁释放前转成浊音 が。',
            en: 'Incorrect misconception. Unaspirated voiceless /k/ keeps voiceless consonantal articulation distinct from voiced /g/.',
          },
        },
        {
          id: 'opt-q-f05-01-c',
          text: '必須帶有強烈爆發性送氣氣流 [kʰ]，如同英語單字 "key"',
          isCorrect: false,
          explanation: {
            'zh-TW': '錯誤方式。在日語詞中強烈送氣會使節奏斷裂，聽覺感受生硬不自然。',
            'zh-CN': '错误方式。在日语词中强烈送气会使节奏断裂，听觉感受生硬不自然。',
            en: 'Incorrect approach. Heavy aspiration disrupts moraic fluidity and sounds unnatural in Japanese.',
          },
        },
        {
          id: 'opt-q-f05-01-d',
          text: '發音時舌面緊貼齒齦，氣流轉由鼻腔共鳴流出',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆發音部位。這是齒齦鼻音 /n/（な行）的特徵，而非軟顎塞音 /k/。',
            'zh-CN': '混淆发音部位。这是齿龈鼻音 /n/（な行）的特征，而非软腭塞音 /k/。',
            en: 'Confused articulatory place. This describes the alveolar nasal /n/, not velar stop /k/.',
          },
        },
      ],
    },
    {
      id: 'q-f05-02',
      question: {
        'zh-TW': '關於平假名「あ行」與「か行」的字形演變，下列哪一組草書漢字源流對應完全正確？',
        'zh-CN': '关于平假名「あ行」与「か行」的字形演变，下列哪一组草书汉字源流对应完全正确？',
        en: 'Regarding the cursive origins of A and Ka rows, which pair is completely correct?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-a-row',
      options: [
        {
          id: 'opt-q-f05-02-a',
          text: '「あ」源自「安」的草書，「か」源自「加」的草書',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。平假名「あ」取自「安」的草書化體態，「か」取自「加」的左部與點筆草化。',
            'zh-CN': '正确。平假名「あ」取自「安」的草书化体态，「か」取自「加」的左部与点笔草化。',
            en: 'Correct. Hiragana "a" derives from cursive "安", and "ka" derives from cursive "加".',
          },
        },
        {
          id: 'opt-q-f05-02-b',
          text: '「あ」源自「阿」的楷書偏旁，「か」源自「可」的草書',
          isCorrect: false,
          explanation: {
            'zh-TW': '混淆文字源流。「阿」的左偏旁是片假名「ア」的源流，平假名「あ」源自草書「安」。',
            'zh-CN': '混淆文字源流。「阿」的左偏旁是片假名「ア」的源流，平假名「あ」源自草书「安」。',
            en: 'Confused origin. Radical of "阿" formed Katakana "a", whereas Hiragana "a" came from cursive "安".',
          },
        },
        {
          id: 'opt-q-f05-02-c',
          text: '「い」源自「伊」的楷書部首，「き」源自「幾」的隸書',
          isCorrect: false,
          explanation: {
            'zh-TW': '源流錯誤。「伊」的單人旁演變成片假名「イ」，平假名「い」源自漢字「以」的草書。',
            'zh-CN': '源流错误。「伊」的单人旁演变成片假名「イ」，平假名「い」源自汉字「以」的草书。',
            en: 'Incorrect history. Katakana "i" came from "伊", while Hiragana "i" evolved from cursive "以".',
          },
        },
        {
          id: 'opt-q-f05-02-d',
          text: '「お」源自「悪」的草書，「こ」源自「口」的草書',
          isCorrect: false,
          explanation: {
            'zh-TW': '源流錯誤。「お」源自漢字「於」，而「こ」源自漢字「己」的草書，並非「口」。',
            'zh-CN': '源流错误。「お」源自汉字「於」，而「こ」源自汉字「己」的草书，并非「口」。',
            en: 'Incorrect characters. "o" derived from "於", and "ko" derived from cursive "己".',
          },
        },
      ],
    },
    {
      id: 'q-f05-03',
      question: {
        'zh-TW': '書寫平假名「か」時，為了保持字體視覺重心的穩固與美感，下列哪一項運筆原則正確？',
        'zh-CN': '书写平假名「か」时，为了保持字体视觉重心的稳固与美感，下列哪一项运笔原则正确？',
        en: 'When writing Hiragana "ka", which stroke principle correctly stabilizes visual balance?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-stroke-order-principles',
      options: [
        {
          id: 'opt-q-f05-03-a',
          text: '先寫左側橫折彎鈎，再寫第二筆長撇貫穿，最後於右側寫出第三筆短斜畫以取得平衡',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。依常見教學筆順（對齊 KanjiVG），第一筆橫折彎鈎構成左側主體，第二筆長撇貫穿第一筆，第三筆右側短斜畫提供整體平衡。',
            'zh-CN': '正确。依常见教学笔顺（对齐 KanjiVG），第一笔横折弯钩构成左侧主体，第二笔长撇贯穿第一笔，第三笔右侧短斜画提供整体平衡。',
            en: 'Correct. Following common instructional convention (aligned with KanjiVG), draw the left horizontal-turn-curve-hook first, intersect it with the second long diagonal stroke, and finish with the third short diagonal stroke on the right.',
          },
        },
        {
          id: 'opt-q-f05-03-b',
          text: '必須先寫右側第三筆短斜畫，再一筆畫完成左邊所有折筆與貫穿撇',
          isCorrect: false,
          explanation: {
            'zh-TW': '筆順與結構錯誤。常見教學筆順通常先寫左側橫折彎鈎與貫穿長撇，最後才寫右側斜畫。',
            'zh-CN': '笔顺与结构错误。常见教学笔顺通常先写左侧横折弯钩与贯穿长撇，最后才写右侧斜画。',
            en: 'Reversed sequence and merged strokes. Instructional conventions typically draw the left hook and intersecting diagonal before finishing with the right diagonal stroke.',
          },
        },
        {
          id: 'opt-q-f05-03-c',
          text: '橫折角必須寫成 90 度方正直角，不可帶任何圓弧過渡',
          isCorrect: false,
          explanation: {
            'zh-TW': '風格失真。平假名本質源自草書，線條應圓潤柔美，寫成生硬直角違背平假名美學。',
            'zh-CN': '风格失真。平假名本质源自草书，线条应圆润柔美，写成生硬直角违背平假名美学。',
            en: 'Distorted aesthetic. Hiragana is cursive and rounded; rigid right angles contradict its style.',
          },
        },
        {
          id: 'opt-q-f05-03-d',
          text: '第二筆豎撇不可與第一筆相交，必須完全分離於右側',
          isCorrect: false,
          explanation: {
            'zh-TW': '骨架錯誤。第二斜撇筆必須自橫畫內部穿過斜出，若完全脫節字體結構會散架。',
            'zh-CN': '骨架错误。第二斜撇笔必须自横画内部穿过斜出，若完全脱节字体结构会散架。',
            en: 'Structural error. The second stroke must intersect the top horizontal segment for cohesion.',
          },
        },
      ],
    },
    {
      id: 'q-f05-04',
      question: {
        'zh-TW': '初學者在聆聽單字「えき（車站）」時，容易將詞中的「き」聽成濁音「ぎ」，最主要的心理聲學原因為何？',
        'zh-CN': '初学者在聆听单字「えき（車站）」时，容易将词中的「き」听成浊音「ぎ」，最主要的心理声学原因为何？',
        en: 'Why do beginners often hear medial "ki" in "eki" as voiced "gi"?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-hiragana-ka-row',
      options: [
        {
          id: 'opt-q-f05-04-a',
          text: '詞中清音無爆發性送氣氣流，不熟悉不送氣清音的耳朵容易誤判為聲帶振動的濁音',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。缺乏送氣氣流容易被習慣強送氣的耳朵誤當作濁音，事實上聲帶並無振動。',
            'zh-CN': '正确。缺乏送气气流容易被习惯强送气的耳朵误当作浊音，事实上声带并无振动。',
            en: 'Correct. Lack of strong aspiration leads ears accustomed to aspirated stops to perceive voicing.',
          },
        },
        {
          id: 'opt-q-f05-04-b',
          text: '日語母語者在日常口語中一律會把詞中「き」替換成濁音「ぎ」來省力',
          isCorrect: false,
          explanation: {
            'zh-TW': '觀念錯誤。日語清濁對立是嚴格區分詞義的音位，詞中「き」依然保持清音本質。',
            'zh-CN': '观念错误。日语清浊对立是严格区分词义的音位，词中「き」依然保持清音本质。',
            en: 'Factually wrong. Voicing contrast distinguishes meaning in Japanese; ki never morphs into gi randomly.',
          },
        },
        {
          id: 'opt-q-f05-04-c',
          text: '因為「えき」是外來語單字，外來語規則要求所有子音皆濁化',
          isCorrect: false,
          explanation: {
            'zh-TW': '詞彙類別錯誤。「えき（駅）」是日語傳統漢字詞，並非外來語，且外來語無此濁化規定。',
            'zh-CN': '词汇类别错误。「えき（駅）」是日语传统汉字词，并非外来语，且外来语无此浊化规定。',
            en: 'Wrong category. "Eki" is a native/Sino-Japanese word, not a loanword, and no such rule exists.',
          },
        },
        {
          id: 'opt-q-f05-04-d',
          text: '這是因為受母音 /e/ 的同化影響，所有塞音自動轉變為摩擦音',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻機制混淆。前母音 /e/ 並不會使軟顎塞音 /k/ 轉變為摩擦音或濁音。',
            'zh-CN': '音韵机制混淆。前元音 /e/ 并不会使软腭塞音 /k/ 转变为摩擦音或浊音。',
            en: 'Phonological confusion. The front vowel /e/ does not cause fricatization or voicing of /k/.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-hiragana-ka-001', 'ext-fnd-vowel-a-001'],
};
