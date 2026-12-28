import { CurriculumLesson } from '../types';

export const LESSON_F03_MORA_RHYTHM: CurriculumLesson = {
  id: 'lesson-f03-mora-rhythm',
  displayCode: 'F03',
  curriculumOrder: 3,
  legacyIds: ['f03-phonology-mora-isochrony', 'f03'],
  courseId: 'course-academy-foundations',
  slug: 'mora-rhythm-isochrony',
  title: {
    'zh-TW': '第 3 課：日語拍數節奏：Mora 拍節與等時性律動',
    'zh-CN': '第 3 课：日语拍数节奏：Mora 拍节与等时性律动',
    en: 'Lesson 3: Japanese Mora Timing & Isochronous Cadence',
    ja: '第3課：日本語のモーラ拍と等時性リズムの基礎',
  },
  subtitle: {
    'zh-TW': '像節拍器般穩定打拍：掌握日語節奏的基本計量單位',
    'zh-CN': '像节拍器般稳定打拍：掌握日语节奏的基本计量单位',
    en: 'Steady as a Metronome: Mastering the Basic Rhythmic Unit of Japanese',
    ja: 'メトロノームのように等時的に刻む：日本語リズムの基本単位',
  },
  level: 'FOUNDATION',
  estimatedMinutes: 15,
  canDoObjectives: [
    {
      'zh-TW': '能理解「拍（Mora）」作為日語音韻計量單位的本質，並能伴隨等速拍手準確計算單字的拍數。',
      'zh-CN': '能理解「拍（Mora）」作为日语音韵计量单位的本质，并能伴随等速拍手准确计算单字的拍数。',
      en: 'Understand the concept of Mora as the fundamental rhythmic unit of Japanese phonology, calculating beats accurately with claps.',
    },
    {
      'zh-TW': '能理解長音、促音、撥音各自獨立佔據完整 1 拍的規則，克制忽快忽慢壓縮弱讀音節的英語式節奏習慣。',
      'zh-CN': '能理解长音、促音、拨音各自独立占据完整 1 拍的规则，克制忽快忽慢压缩弱读音节的英语式节奏习惯。',
      en: 'Recognize that long vowels, sokuon (pause), and hatsuon (nasal) each command a full mora, avoiding stress-timing compression.',
    },
  ],
  knowledgePointIds: [
    'kp-fnd-mora-concept',
    'kp-fnd-mora-timing',
  ],
  kanaIds: [
    'h_a', 'h_i', 'h_u', 'h_e', 'h_o',
    'k_a', 'k_i', 'k_u', 'k_e', 'k_o',
  ],
  teachingSections: [
    {
      id: 'sec-f03-mora-basics',
      title: {
        'zh-TW': '1. 什麼是「拍（Mora）」？計拍節奏不等於只看音節',
        'zh-CN': '1. 什么是「拍（Mora）」？计拍节奏不等于只看音节',
        en: '1. What is a Mora? Japanese Rhythm vs. Syllable Counting',
      },
      content: {
        'zh-TW': '許多說英語或中文的學習者，習慣只用「音節（Syllable）」來切分語音長度。例如英語裡的 "Tokyo" 常看作 2 個音節，日語裡的「とうきょう（東京）」也可分析為 2 個重音節或「ほん」為 1 個音節。\n\n然而在日語節奏與計時上，基本節奏單位是「拍（モーラ，Mora）」。因此「とうきょう」在日語母語者的等時拍感中是整齊的「4 拍」（と・う・きょ・う），「ほん」則是「2 拍」（ほ・ん）：\n• と（1拍）\n• う（1拍，拉長音）\n• きょ（1拍，拗音合為1拍）\n• う（1拍，拉長音）\n\n理解拍與音節兩種分析層次的差別，是講出一口自然、不搶拍日語的第一道金鑰匙！',
        'zh-CN': '许多说英语或中文的学习者，习惯只用「音节（Syllable）」来切分语音长度。例如英语里的 "Tokyo" 常看作 2 个音节，日语里的「とうきょう（東京）」也可分析为 2 个重音节或「ほん」为 1 个音节。\n\n然而在日语节奏与计时上，基本节奏单位是「拍（モーラ，Mora）」。因此「とうきょう」在日语母语者的等时拍感中是整齐的「4 拍」（と・う・きょ・う），「ほん」则是「2 拍」（ほ・ん）：\n• と（1拍）\n• う（1拍，拉长音）\n• きょ（1拍，拗音合为1拍）\n• う（1拍，拉长音）\n\n理解拍与音节两种分析层次的差别，是讲出一口自然、不抢拍日语的第一道金钥匙！',
        en: 'Learners often count syllables alone—for example, "Tokyo" as 2 syllables or "hon" as 1 syllable. In Japanese timing and rhythm, however, morae (モーラ) act as the key timing units, making とうきょう 4 morae (to-u-kyo-u) and ほん 2 morae (ho-n).',
      },
      diagramConcept: 'Visual metronome ticker showing equal time blocks for と, う, きょ, う (4 equal blocks).',
      pedagogicalRole: 'CONCEPT',
      tier: 'CORE',
    },
    {
      id: 'sec-f03-special-mora-beats',
      title: {
        'zh-TW': '2. 特殊音也是完整的一拍：長音、促音與撥音',
        'zh-CN': '2. 特殊音也是完整的一拍：长音、促音与拨音',
        en: '2. Special Morae: Long Vowels, Sokuon, and Hatsuon Command Full Beats',
      },
      content: {
        'zh-TW': '初學者最容易掉入的陷阱，是以為「沒有母音核心」的延長或停頓不算拍數。請牢記三大特殊拍定時規則：\n\n1. 長音（長音）：母音延長一拍。例如「おばさん（阿姨）」是 4 拍（o-ba-sa-n），而「おばあさん（奶奶）」則是 5 拍（o-ba-a-sa-n）。少發一拍意思完全不同！\n2. 促音（促音，っ）：代表後續子音延長所佔的完整「1 拍時間」——在塞音前（如「きって」郵票，3 拍）為口腔閉鎖停頓，在擦音前（如「ざっし」雜誌，3 拍）則持續發出擦音氣流。兩者皆佔足 1 拍，不可匆忙滑過。\n3. 撥音（撥音，ん）：鼻音共鳴，同樣佔據獨立的「1 拍」。例如「にほん（日本）」是 3 拍（ni-ho-n）。\n\n只要把這三個音當作獨立節拍單位，你的日語節奏就會立刻脫穎而出！',
        'zh-CN': '初学者最容易掉入的陷阱，是以为「没有元音核心」的延长或停顿不算拍数。请牢记三大特殊拍定时规则：\n\n1. 长音（长音）：元音延长一拍。例如「おばさん（阿姨）」是 4 拍（o-ba-sa-n），而「おばあさん（奶奶）」则是 5 拍（o-ba-a-sa-n）。少发一拍意思完全不同！\n2. 促音（促音，っ）：代表后续辅音延长所占的完整「1 拍时间」——在塞音前（如「きって」邮票，3 拍）为口腔闭锁停顿，在擦音前（如「ざっし」杂志，3 拍）则持续发出擦音气流。两者皆占足 1 拍，不可匆忙滑过。\n3. 拨音（拨音，ん）：鼻音共鸣，同样占据独立的「1 拍」。例如「にほん（日本）」是 3 拍（ni-ho-n）。\n\n只要把这三个音当作独立节拍单位，你的日语节奏就会立刻脱颖而出！',
        en: 'Special morae are full beats: Chouon (vowel elongation), Sokuon (1-mora consonant hold—held closure before stops like kitte or prolonged friction before fricatives like zasshi), and Hatsuon (moraic nasal) each command a full mora duration. Omission alters semantic meaning.',
      },
      pedagogicalRole: 'ARTICULATION',
      tier: 'CORE',
    },
    {
      id: 'sec-f03-isochrony-and-natural-elasticity',
      title: {
        'zh-TW': '3. 拍等時性（Isochrony）基準與真實口語的微幅彈性（選讀進階）',
        'zh-CN': '3. 拍等时性（Isochrony）基准与真实口语的微幅弹性（选读进阶）',
        en: '3. Moraic Isochrony Benchmark and Natural Micro-Elasticity (Extended)',
      },
      content: {
        'zh-TW': '語音學中將日語的節拍特性稱為「拍等時性（Moraic Isochrony）」。\n\n在認知心理學上，日語母語者會以等時性作為預期基準（如同心裡內建了一台每分鐘 120 拍的節拍器）。初學練習時，強烈建議配合拍手或節拍器等速朗讀。\n\n但在語音聲學實驗中，真實自然連續口語裡的物理毫秒數（milliseconds）並非絕對的機械式剛性等長。例如開口度較大的母音 [a] 聲學時長通常略長於高閉母音 [i]，而受到子音塞音阻礙時時長亦有微調。這種「心理等時基準＋自然生理微彈性」的結合，構成了日語既平穩流暢又自然生動的聽覺魅力。',
        'zh-CN': '语音学中将日语的节拍特性称为「拍等时性（Moraic Isochrony）」。\n\n在认知心理学上，日语母语者会以等时性作为预期基准（如同心里内建了一台每分钟 120 拍的节拍器）。初学练习时，强烈建议配合拍手或节拍器等速朗读。\n\n但在语音声学实验中，真实自然连续口语里的物理毫秒数（milliseconds）并非绝对的机械式刚性等长。例如开口度较大的元音 [a] 声学时长通常略长于高闭元音 [i]，而受到辅音塞音阻碍时时长亦有微调。这种「心理等时基准＋自然生理微弹性」的结合，构成了日语既平稳流畅又自然生动的听觉魅力。',
        en: 'Moraic isochrony functions as a cognitive perceptual anchor. In acoustic reality, natural physical milliseconds fluctuate slightly based on vowel height and consonants, providing organic flow.',
      },
      pedagogicalRole: 'CONCEPT',
      tier: 'EXTENDED',
    },
  ],
  originalExamples: [
    {
      id: 'ex-f03-01',
      japanese: 'あめ',
      reading: 'ame',
      romaji: 'ame',
      meaning: {
        'zh-TW': '雨 / 糖果（2拍單字：あ・め）',
        'zh-CN': '雨 / 糖果（2拍单字：あ・め）',
        en: 'rain / candy (2-mora word: a-me)',
      },
      sentence: 'あめ が ふります。',
      sentenceReading: 'あめ が ふります。',
      sentenceRomaji: 'ame ga furimasu.',
      sentenceMeaning: {
        'zh-TW': '下雨。',
        'zh-CN': '下雨。',
        en: 'It rains.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '基礎雙拍詞彙，兩拍時長完全等長均勻。',
        'zh-CN': '基础双拍词汇，两拍时长完全等长均匀。',
        en: 'Baseline two-mora word; both beats possess equal duration.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f03-02',
      japanese: 'きつね',
      reading: 'kitsune',
      romaji: 'kitsune',
      meaning: {
        'zh-TW': '狐狸（3拍單字：き・つ・ね）',
        'zh-CN': '狐狸（3拍单字：き・つ・ね）',
        en: 'fox (3-mora word: ki-tsu-ne)',
      },
      sentence: 'きつね が います。',
      sentenceReading: 'きつね が います。',
      sentenceRomaji: 'kitsune ga imasu.',
      sentenceMeaning: {
        'zh-TW': '有狐狸。',
        'zh-CN': '有狐狸。',
        en: 'There is a fox.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '3 個平假名各自佔據 1 拍，拍手打 3 下節奏。',
        'zh-CN': '3 个平假名各自占据 1 拍，拍手打 3 下节奏。',
        en: 'Three distinct kana each claiming one mora; 3 claps tempo.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f03-03',
      japanese: '切手',
      reading: 'きって',
      romaji: 'kitte',
      meaning: {
        'zh-TW': '郵票（3拍促音單字：き・っ・て）',
        'zh-CN': '邮票（3拍促音单字：き・っ・て）',
        en: 'postage stamp (3-mora geminate word: ki-[pause]-te)',
      },
      sentence: '切手 を かいます。',
      sentenceReading: 'きって を かいます。',
      sentenceRomaji: 'kitte o kaimasu.',
      sentenceMeaning: {
        'zh-TW': '買郵票。',
        'zh-CN': '买邮票。',
        en: 'I buy a stamp.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '第二拍為促音停頓拍，必須留出完整一拍的時間長度。',
        'zh-CN': '第二拍为促音停顿拍，必须留出完整一拍的时间长度。',
        en: 'Second beat is the sokuon pause beat, holding silence for 1 full mora.',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f03-04',
      japanese: '日本',
      reading: 'にほん',
      romaji: 'nihon',
      meaning: {
        'zh-TW': '日本（3拍撥音單字：に・ほ・ん）',
        'zh-CN': '日本（3拍拨音单字：に・ほ・ん）',
        en: 'Japan (3-mora nasal word: ni-ho-n)',
      },
      sentence: '日本 は きれい です。',
      sentenceReading: 'にほん は きれい です。',
      sentenceRomaji: 'nihon wa kirei desu.',
      sentenceMeaning: {
        'zh-TW': '日本很漂亮。',
        'zh-CN': '日本很漂亮。',
        en: 'Japan is beautiful.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '末尾撥音「ん」自成獨立一拍，不可草率與「ほ」合併。',
        'zh-CN': '末尾拨音「ん」自成独立一拍，不可草率与「ほ」合并。',
        en: 'Trailing hatsuon "n" commands an independent beat; do not collapse into "ho".',
      },
      isOriginal: true,
    },
    {
      id: 'ex-f03-05',
      japanese: 'おばあさん',
      reading: 'おばあさん',
      romaji: 'obaasan',
      meaning: {
        'zh-TW': '老奶奶、祖母（5拍長音單字：お・ば・あ・さ・ん）',
        'zh-CN': '老奶奶、祖母（5拍长音单字：お・ば・あ・さ・ん）',
        en: 'grandmother, elderly woman (5-mora long-vowel word: o-ba-a-sa-n)',
      },
      sentence: 'おばあさん は やさしい です。',
      sentenceReading: 'おばあさん は やさしい です。',
      sentenceRomaji: 'obaasan wa yasashii desu.',
      sentenceMeaning: {
        'zh-TW': '老奶奶很和藹。',
        'zh-CN': '老奶奶很和蔼。',
        en: 'The grandmother is kind.',
      },
      exampleType: 'VOCABULARY',
      usageNote: {
        'zh-TW': '包含長音「あ」與撥音「ん」，整整發滿 5 拍。若讀成 4 拍則變成「阿姨（おばさん）」。',
        'zh-CN': '包含长音「あ」与拨音「ん」，整整发满 5 拍。若读成 4 拍则变成「阿姨（おばさん）」。',
        en: 'Contains long vowel "a" and hatsuon "n", totaling 5 morae. 4 morae means aunt.',
      },
      isOriginal: true,
    },
  ],
  commonMistakes: [
    {
      id: 'mis-f03-01',
      incorrect: {
        'zh-TW': '把「東京（とうきょう）」以英語音節習慣當作 2 拍匆促念完。',
        'zh-CN': '把「東京（とうきょう）」以英语音节习惯当作 2 拍匆促念完。',
        en: 'Rushing "東京（とうきょう）" as 2 beats using English syllable habits.',
      },
      correct: {
        'zh-TW': '在日語韻律學中，「とうきょう」必須發滿規整的 4 拍（to-u-kyo-u）。',
        'zh-CN': '在日语韵律学中，「とうきょう」必须发满规整的 4 拍（to-u-kyo-u）。',
        en: 'In Japanese moraic rhythm, "とうきょう" must be pronounced across 4 full morae (to-u-kyo-u).',
      },
      explanation: {
        'zh-TW': '英語或中文習慣將長音壓縮在單一音節內，但在日語中每個長音母音都佔有獨立 1 拍，拍數不足會導致嚴重的非母語外國腔。',
        'zh-CN': '英语或中文习惯将长音压缩在单一音节内，但在日语中每个长音元音都占有独立 1 拍，拍数不足会导致严重的非母语外国腔。',
        en: 'Learners often compress long vowels into a single syllable; Japanese treats vowel prolongations as distinct morae.',
      },
      remedyTip: {
        'zh-TW': '練習時手指逐一按下鍵盤或手拍四下：1(to)-2(u)-3(kyo)-4(u)。',
        'zh-CN': '练习时手指逐一按下键盘或手拍四下：1(to)-2(u)-3(kyo)-4(u)。',
        en: 'Tap fingers 4 times deliberately when pronouncing to-u-kyo-u.',
      },
    },
    {
      id: 'mis-f03-02',
      incorrect: {
        'zh-TW': '遇到促音「っ」時直接跳過不留白，例如把「きって」念成「きて」。',
        'zh-CN': '遇到促音「っ」时直接跳过不留白，例如把「きって」念成「きて」。',
        en: 'Skipping the pause for sokuon "っ", turning "きって" into "きて".',
      },
      correct: {
        'zh-TW': '促音「っ」佔據完整 1 拍相對時長：在塞音／塞擦音前（如「きって」）為子音閉鎖延長後釋放，在擦音前（如「ざっし」）則為持續摩擦延長 1 拍（詳見 F16）。',
        'zh-CN': '促音「っ」占据完整 1 拍相对时长：在塞音／塞擦音前（如「きって」）为辅音闭锁延长后释放，在擦音前（如「ざっし」）则为持续摩擦延长 1 拍（详见 F16）。',
        en: 'Sokuon "っ" occupies one full relative mora: before stops/affricates (such as きって) it holds consonant closure before release, while before fricatives (such as ざっし) it prolongs continuous friction (see F16).',
      },
      explanation: {
        'zh-TW': '忽略促音的停頓時間會造成嚴重的詞義混淆（如「切手 kitte（郵票）」變成「来て kite（來）」）。',
        'zh-CN': '忽略促音的停顿时间会造成严重的词义混淆（如「切手 kitte（邮票）」变成「来て kite（來）」）。',
        en: 'Skipping the sokuon pause causes semantic confusion between minimal pairs like kitte (stamp) and kite (come).',
      },
      remedyTip: {
        'zh-TW': '在促音處在心裡默數完整 1 拍時間，並依後續子音調整發音方式：遇到「きって」等塞音／塞擦音時先閉鎖氣流再釋放，遇到「ざっし」等擦音時則持續摩擦延長 1 拍。',
        'zh-CN': '在促音处在心里默数完整 1 拍时间，并依后续辅音调整发音方式：遇到「きって」等塞音／塞擦音时先闭锁气流再释放，遇到「ざっし」等擦音时则持续摩擦延长 1 拍。',
        en: 'Count one full mora of timing at the sokuon; its phonetic realization depends on the following consonant—hold stop closure before release for words like きって, or prolong continuous friction for words like ざっし.',
      },
    },
  ],
  practiceActivities: ['shadowing'],
  assessmentItems: [
    {
      id: 'q-f03-01',
      question: {
        'zh-TW': '單字「東京（とうきょう）」在日語音韻學上的拍數（Mora）計算為何？',
        'zh-CN': '单字「東京（とうきょう）」在日语音韵学上的拍数（Mora）计算为何？',
        en: 'What is the mora count of the word "Tokyo" (とうきょう) in Japanese phonology?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-mora-concept',
      options: [
        {
          id: 'opt-f03-01-a',
          text: '4 拍（to・u・kyo・u 各佔 1 拍）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。在日語拍定時體系中，兩個長音「う」各佔 1 拍，加上 と 與 きょ，總共為完整的 4 拍。',
            'zh-CN': '正确。在日语拍定时体系中，两个长音「う」各占 1 拍，加上 と 与 きょ，总共为完整的 4 拍。',
            en: 'Correct. In mora phonology, both long "u" sounds claim 1 mora each, combining with to and kyo for 4 morae.',
          },
        },
        {
          id: 'opt-f03-01-b',
          text: '2 拍（因為在西方音節學中只有 2 個音節）',
          isCorrect: false,
          explanation: {
            'zh-TW': '概念錯誤混淆。西方音節學（Syllable）確實為 2 音節，但在日語拍數（Mora）中長音獨立計拍，不可混為一談。',
            'zh-CN': '概念错误混淆。西方音节学（Syllable）确实为 2 音节，但在日语拍数（Mora）中长音独立计拍，不可混为一谈。',
            en: 'Incorrect confusion. While 2 syllables in western linguistics, it constitutes 4 morae in Japanese timing.',
          },
        },
        {
          id: 'opt-f03-01-c',
          text: '3 拍（誤將「きょう」算作 1 個音節並忽視長音「う」獨立占拍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拍數計算錯誤。在日語拍數體系中，長音「う」為獨立特殊拍，加上「きょ」與「とう」，全詞共 4 拍，不可縮減為 3 拍。',
            'zh-CN': '拍数计算错误。在日语拍数体系中，长音「う」为独立特殊拍，加上「きょ」与「とう」，全词共 4 拍，不可缩减为 3 拍。',
            en: 'Calculation error. In mora phonology, prolonged "u" is an autonomous beat, giving 4 full morae.',
          },
        },
        {
          id: 'opt-f03-01-d',
          text: '5 拍（誤將拗音「きょ」拆為「き」與「よ」兩個獨立拍節計算）',
          isCorrect: false,
          explanation: {
            'zh-TW': '拗音拆解錯誤。拗音「きょ」整體僅占 1 拍，若誤拆為 2 拍會導致全詞拍數虛增為 5 拍。',
            'zh-CN': '拗音拆解错误。拗音「きょ」整体仅占 1 拍，若误拆为 2 拍会导致全词拍数虚增为 5 拍。',
            en: 'Yōon decomposition error. "Kyo" counts as a single mora; treating it as two morae artificially inflates the count to 5.',
          },
        },
      ],
    },
    {
      id: 'q-f03-02',
      question: {
        'zh-TW': '關於促音「っ」在日語拍數（Mora）中的計算規則，下列敘述何者正確？',
        'zh-CN': '关于促音「っ」在日语拍数（Mora）中的计算规则，下列叙述何者正确？',
        en: 'Regarding the mora calculation rules for sokuon (っ) in Japanese, which statement is accurate?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-mora-concept',
      options: [
        {
          id: 'opt-f03-02-a',
          text: '促音是後續子音延長所佔的節拍（塞音前閉鎖停頓、擦音前摩擦延長），佔據獨立完整的 1 拍時間',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。促音（っ）在日語韻律學中是獨立的特殊拍，依後續子音類型呈現閉鎖或摩擦延長，時長等同於一般假名的 1 拍。',
            'zh-CN': '正确。促音（っ）在日语韵律学中是独立的特殊拍，依后续辅音类型呈现闭锁或摩擦延长，时长等同于一般假名的 1 拍。',
            en: 'Correct. Sokuon commands an independent 1-mora duration via consonant hold (closure before stops or sustained airflow before fricatives).',
          },
        },
        {
          id: 'opt-f03-02-b',
          text: '促音因為沒有聲音，所以在計拍時必須歸零略過不計',
          isCorrect: false,
          explanation: {
            'zh-TW': '嚴重誤區。促音的「靜默停頓」正是其拍數所在，略過不計會造成「切手（郵票）」與「来て（來）」的詞義混淆。',
            'zh-CN': '严重误区。促音的「静默停顿」正是其拍数所在，略过不计会造成「切手（邮票）」与「来て（來）」的词义混淆。',
            en: 'Critical error. The silence itself constitutes the beat duration; omitting it alters word meaning.',
          },
        },
        {
          id: 'opt-f03-02-c',
          text: '促音只代表前一個母音音調向上滑動，不具備獨立時間拍節',
          isCorrect: false,
          explanation: {
            'zh-TW': '音韻機制混淆錯誤。促音為後續子音的閉鎖或摩擦延長，在日語節奏中嚴格占據獨立完整的 1 拍時長，絕非單純音調滑動。',
            'zh-CN': '音韵机制混淆错误。促音为后续辅音的闭锁或摩擦延长，在日语节奏中严格占据独立完整的 1 拍时长，绝非单纯音调滑动。',
            en: 'Phonetic confusion. Sokuon holds full moraic duration via consonant prolongation, not a mere pitch glide.',
          },
        },
        {
          id: 'opt-f03-02-d',
          text: '促音只能在單詞開頭出現，詞中與詞尾嚴禁使用',
          isCorrect: false,
          explanation: {
            'zh-TW': '正書法與分布規則顛倒。日語固有單詞中促音絕不可能出現在詞頭，只能在詞中延長後續塞音或擦音。',
            'zh-CN': '正书法与分布规则颠倒。日语固有单词中促音绝不可能出现在词头，只能在词中延长后续塞音或擦音。',
            en: 'Inverted phonotactics. In native words sokuon never occurs initially; it operates medially before stops and fricatives.',
          },
        },
      ],
    },
    {
      id: 'q-f03-03',
      question: {
        'zh-TW': '單字「おばあさん（奶奶、老婦人）」在發音時一共包含幾拍（Mora）？',
        'zh-CN': '单字「おばあさん（奶奶、老婦人）」在发音时一共包含几拍（Mora）？',
        en: 'How many morae does the word "obaasan" (grandmother) comprise in pronunciation?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-mora-concept',
      options: [
        {
          id: 'opt-f03-03-a',
          text: '5 拍（お・ば・あ・さ・ん 各佔 1 拍）',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。包含首音 お、第二音 ば、長音 あ、第四音 さ 與末尾撥音 ん，共計 5 個規整拍節。',
            'zh-CN': '正确。包含首音 お、第二音 ば、长音 あ、第四音 さ 与末尾拨音 ん，共计 5 个规整拍节。',
            en: 'Correct. Comprises o (1), ba (1), a (1, long vowel), sa (1), and n (1, hatsuon), totaling 5 morae.',
          },
        },
        {
          id: 'opt-f03-03-b',
          text: '4 拍（因為長音「あ」只是附屬品，不單獨計算）',
          isCorrect: false,
          explanation: {
            'zh-TW': '誤區混淆。若只算 4 拍會變成「おばさん（阿姨）」，日語長音必須獨立計算完整 1 拍，不可視為附屬品。',
            'zh-CN': '误区混淆。若只算 4 拍会变成「おばさん（阿姨）」，日语长音必须独立计算完整 1 拍，不可视为附属品。',
            en: 'Misconception. Omitting the prolonged mora changes the word to obasan (aunt); long vowels count fully.',
          },
        },
        {
          id: 'opt-f03-03-c',
          text: '3 拍（把「おば」算 1 拍、「あさ」算 1 拍、「ん」算 1 拍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '分拍錯誤。相鄰假名不可任意合併為 1 拍；「おばあさん」共 5 拍（お・ば・あ・さ・ん）。此外，書寫假名字數也未必等於拍數，例如拗音「きょ」雖寫作兩個假名字元，仍只佔 1 拍。',
            'zh-CN': '分拍错误。相邻假名不可任意合并为 1 拍；「おばあさん」共 5 拍（お・ば・あ・さ・ん）。此外，书写假名字数也未必等于拍数，例如拗音「きょ」虽写作两个假名字元，仍只占 1 拍。',
            en: 'Mora segmentation error. Adjacent kana cannot be paired arbitrarily into one mora; おばあさん contains 5 morae (お・ば・あ・さ・ん). Moreover, written kana-character count is not always equivalent to mora count—for example, きょ uses two written kana characters yet represents 1 mora.',
          },
        },
        {
          id: 'opt-f03-03-d',
          text: '2 拍（誤以雙音節詞彙為單位計拍）',
          isCorrect: false,
          explanation: {
            'zh-TW': '單位混淆錯誤。日語等時律動以假名拍（Mora）為單位，長音「あ」與撥音「ん」各自獨立計拍，共 5 拍，不可簡化為雙音節。',
            'zh-CN': '单位混淆错误。日语等时律动以假名拍（Mora）为单位，长音「あ」与拨音「ん」各自独立计拍，共 5 拍，不可简化为双音节。',
            en: 'Unit confusion. Japanese counts morae rather than macro-syllables; prolonged vowels and hatsuon count fully.',
          },
        },
      ],
    },
    {
      id: 'q-f03-04',
      question: {
        'zh-TW': '關於日語「拍等時性（Moraic Isochrony）」的節奏特徵，下列敘述何者最符合客觀語言學事實？',
        'zh-CN': '关于日语「拍等时性（Moraic Isochrony）」的节奏特征，下列叙述何者最符合客观语言学事实？',
        en: 'Which description best reflects objective linguistic facts regarding Japanese moraic isochrony?',
      },
      type: 'SINGLE_CHOICE',
      relatedKnowledgePointId: 'kp-fnd-mora-timing',
      options: [
        {
          id: 'opt-f03-04-a',
          text: '拍等時性是母語者的心理認知基準，在自然口語中物理時間有微幅生理彈性，但心理上維持均等節奏',
          isCorrect: true,
          explanation: {
            'zh-TW': '正確。語音學研究指出拍等時性是強大的認知基準，聲學物理時長雖受母音子音微調，但整體維持穩定等時拍感。',
            'zh-CN': '正确。语音学研究指出拍等时性是强大的认知基准，声学物理时长虽受元音辅音微调，但整体维持稳定等时拍感。',
            en: 'Correct. Isochrony serves as the psychological anchor, accommodating natural acoustic micro-elasticity.',
          },
        },
        {
          id: 'opt-f03-04-b',
          text: '日語與英語相同，重音音節長度會放大三倍，弱讀音節則被高度壓縮',
          isCorrect: false,
          explanation: {
            'zh-TW': '節奏類型混淆。英語為重音定時（Stress-timed），弱讀音節確實被大幅壓縮；日語為拍定時，各拍時長心理上維持等時均勻。',
            'zh-CN': '节奏类型混淆。英语为重音定时（Stress-timed），弱读音节确实被大幅压缩；日语为拍定时，各拍时长心理上维持等时均匀。',
            en: 'Typological confusion. Stress-timed languages compress unstressed syllables; Japanese mora timing maintains even beats.',
          },
        },
        {
          id: 'opt-f03-04-c',
          text: '日語和英語完全一樣，都是透過大幅度壓縮弱讀音節來製造節奏感',
          isCorrect: false,
          explanation: {
            'zh-TW': '本質顛倒錯誤。英語是「重音定時（Stress-timed）」，會大幅壓縮非重音音節；日語是「拍定時」，嚴禁隨意壓縮。',
            'zh-CN': '本质颠倒错误。英语是「重音定时（Stress-timed）」，会大幅压缩非重音音节；日语是「拍定时」，严禁随意压缩。',
            en: 'Inverted error. English is stress-timed with vowel reduction; Japanese strictly maintains moraic duration.',
          },
        },
        {
          id: 'opt-f03-04-d',
          text: '拍等時性是指說話時各音節音量大小必須完全維持絕對分貝恆定',
          isCorrect: false,
          explanation: {
            'zh-TW': '聲學維度混淆。拍等時性規範的是時長（Duration）節奏，並非各音節振幅音量（Loudness）的物理恆定。',
            'zh-CN': '声学维度混淆。拍等时性规范的是时长（Duration）节奏，并非各音节振幅音量（Loudness）的物理恒定。',
            en: 'Acoustic dimension confusion. Moraic isochrony dictates rhythmic duration, not decibel amplitude constancy.',
          },
        },
      ],
    },
  ],
  origin: 'ORIGINAL',
  license: 'VERIFIED',
  reviewStatus: 'PENDING_REVIEW',
  publishStatus: 'PENDING_REVIEW',
  provenanceIds: ['ext-fnd-phon-mora-001'],
};
