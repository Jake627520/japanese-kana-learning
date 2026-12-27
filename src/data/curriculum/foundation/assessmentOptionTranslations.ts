import type { LocalizedString } from "../types";

/**
 * 三語評量選項文字對照表（CHG-034 Closure / JER-023 / LOC-001）
 * 涵蓋所有含漢字評量選項之 zh-TW / zh-CN / en 完整對照文字。
 */
export const ASSESSMENT_OPTION_TRANSLATIONS: Record<string, LocalizedString> = {
  "opt-f01-01-a": {
    "zh-TW": "標記外來語、外國人名地名及特定強調詞彙",
    "zh-CN": "标记外来语、外国人名地名及特定强调词汇",
    "en": "To mark loanwords, foreign names and places, and specific emphatic terms"
  },
  "opt-f01-01-b": {
    "zh-TW": "標記句子中的所有文法助詞（如 は、を、が）",
    "zh-CN": "标记句子中的所有语法助词（如 は、を、が）",
    "en": "To mark all grammatical particles in a sentence (such as は, を, が)"
  },
  "opt-f01-01-c": {
    "zh-TW": "取代漢字用來書寫所有的名詞與動詞語幹",
    "zh-CN": "取代汉字用来书写所有的名词与动词词干",
    "en": "To replace Kanji for writing all nouns and verb stems"
  },
  "opt-f01-01-d": {
    "zh-TW": "專門用來標記日語固有的名詞與形容詞語幹（與平假名功能顛倒）",
    "zh-CN": "专门用来标记日语固有的名词与形容词词干（与平假名功能颠倒）",
    "en": "Exclusively to mark native Japanese nouns and adjective stems (reversing Hiragana's role)"
  },
  "opt-f01-02-a": {
    "zh-TW": "兩者發音完全一對一對應，同一音節的平假名與片假名讀音完全相同",
    "zh-CN": "两者发音完全一对一对应，同一音节的平假名与片假名读音完全相同",
    "en": "They have an exact 1-to-1 phonetic correspondence; Hiragana and Katakana for the same syllable share the exact same pronunciation"
  },
  "opt-f01-02-b": {
    "zh-TW": "片假名只代表濁音，平假名只代表清音",
    "zh-CN": "片假名只代表浊音，平假名只代表清音",
    "en": "Katakana only represents voiced sounds, while Hiragana only represents voiceless sounds"
  },
  "opt-f01-02-c": {
    "zh-TW": "平假名只代表母音，片假名則專門代表子音",
    "zh-CN": "平假名只代表元音，片假名则专门代表辅音",
    "en": "Hiragana only represents vowels, while Katakana exclusively represents consonants"
  },
  "opt-f01-02-d": {
    "zh-TW": "平假名源自西方拉丁字母，片假名源自中國古代漢字",
    "zh-CN": "平假名源自西方拉丁字母，片假名源自中国古代汉字",
    "en": "Hiragana originated from Western Latin letters, while Katakana originated from ancient Chinese characters"
  },
  "opt-f01-03-a": {
    "zh-TW": "平假名（Hiragana）",
    "zh-CN": "平假名（Hiragana）",
    "en": "Hiragana"
  },
  "opt-f01-03-b": {
    "zh-TW": "片假名（Katakana）",
    "zh-CN": "片假名（Katakana）",
    "en": "Katakana"
  },
  "opt-f01-03-c": {
    "zh-TW": "漢字（Kanji）",
    "zh-CN": "汉字（Kanji）",
    "en": "Kanji"
  },
  "opt-f01-03-d": {
    "zh-TW": "羅馬字（Romaji）",
    "zh-CN": "罗马字（Romaji）",
    "en": "Romaji"
  },
  "opt-f01-04-a": {
    "zh-TW": "是現代電腦/手機鍵盤輸入的核心工具，但因日語無空格分詞且同音詞眾多，無法取代假名與漢字",
    "zh-CN": "是现代电脑/手机键盘输入的核心工具，但因日语无空格分词且同音词众多，无法取代假名与汉字",
    "en": "It is a core tool for modern computer/mobile keyboard input, but due to the lack of word spacing and numerous homophones in Japanese, it cannot replace Kana and Kanji"
  },
  "opt-f01-04-b": {
    "zh-TW": "只要精通羅馬字即可完全看懂所有日本報紙與官方公文，無需學習假名",
    "zh-CN": "只要精通罗马字即可完全看懂所有日本报纸与官方公文，无需学习假名",
    "en": "Mastering Romaji alone is sufficient to read all Japanese newspapers and official documents without learning Kana"
  },
  "opt-f01-04-c": {
    "zh-TW": "羅馬字是日語古代最早的原生文字，後來才演變為假名",
    "zh-CN": "罗马字是日语古代最早的原生文字，后来才演变为假名",
    "en": "Romaji was the earliest native script of ancient Japanese and later evolved into Kana"
  },
  "opt-f01-04-d": {
    "zh-TW": "只要在正式出版品中使用羅馬字，就必須全面取代所有漢字",
    "zh-CN": "只要在正式出版物中使用罗马字，就必须全面取代所有汉字",
    "en": "Whenever Romaji is used in formal publications, it must completely replace all Kanji"
  },
  "opt-v-01-correct": {
    "zh-TW": "雙唇自然放鬆微扁、不向前突出噘起（後高扁唇壓縮音 [ɯᵝ]）",
    "zh-CN": "双唇自然放松微扁、不向前突出撅起（后高扁唇压缩音 [ɯᵝ]）",
    "en": "Lips naturally relaxed and slightly flattened without protruding forward (high back compressed unrounded vowel [ɯᵝ])"
  },
  "opt-v-01-distractor-1": {
    "zh-TW": "雙唇用力縮圓向前突出成圓筒狀，如同吹口哨口型",
    "zh-CN": "双唇用力缩圆向前突出成圆筒状，如同吹口哨口型",
    "en": "Lips forcefully rounded and protruded forward into a tube shape, like whistling"
  },
  "opt-v-01-distractor-2": {
    "zh-TW": "舌位壓至口腔最底層，下顎大幅下垂如同「あ」",
    "zh-CN": "舌位压至口腔最底层，下颌大幅下垂如同「あ」",
    "en": "Tongue pressed to the lowest part of the oral cavity with the jaw dropping wide, just like 「あ」"
  },
  "opt-v-01-distractor-3": {
    "zh-TW": "必須在音節結尾產生明顯向 [w] 滑動的雙母音滑音",
    "zh-CN": "必须在音节结尾产生明显向 [w] 滑动的双元音滑音",
    "en": "Must produce a distinct diphthongal glide toward [w] at the end of the syllable"
  },
  "opt-v-02-correct": {
    "zh-TW": "由 [i] 平滑過渡至 [e]，且兩假名各佔等長的一拍（共兩拍）",
    "zh-CN": "由 [i] 平滑过渡至 [e]，且两假名各占等长的一拍（共两拍）",
    "en": "Smooth transition from [i] to [e], with each kana occupying one equal-length mora (two morae in total)"
  },
  "opt-v-02-distractor-1": {
    "zh-TW": "濃縮為英語 yeah 的單一快速滑音音節（僅佔一拍）",
    "zh-CN": "浓缩为英语 yeah 的单一快速滑音音节（仅占一拍）",
    "en": "Compressed into a single rapid glide syllable like English \"yeah\" (occupying only one mora)"
  },
  "opt-v-02-distractor-2": {
    "zh-TW": "第一個音必須大幅提高音量加重重音，第二個音急速弱化消失",
    "zh-CN": "第一个音必须大幅提高音量加重重音，第二个音急速弱化消失",
    "en": "The first sound must be heavily stressed with much higher volume, while the second rapidly weakens and disappears"
  },
  "opt-v-02-distractor-3": {
    "zh-TW": "尾部母音 [e] 必須鼻音化發出「en」的聲音",
    "zh-CN": "尾部元音 [e] 必须鼻音化发出「en」的声音",
    "en": "The final vowel [e] must be nasalized to produce an \"en\" sound"
  },
  "opt-f03-01-a": {
    "zh-TW": "4 拍（to・u・kyo・u 各佔 1 拍）",
    "zh-CN": "4 拍（to・u・kyo・u 各占 1 拍）",
    "en": "4 morae (to, u, kyo, u each occupy 1 mora)"
  },
  "opt-f03-01-b": {
    "zh-TW": "2 拍（因為在西方音節學中只有 2 個音節）",
    "zh-CN": "2 拍（因为在西方音节学中只有 2 个音节）",
    "en": "2 morae (because there are only 2 syllables in Western phonology)"
  },
  "opt-f03-01-c": {
    "zh-TW": "3 拍（誤將「きょう」算作 1 個音節並忽視長音「う」獨立占拍）",
    "zh-CN": "3 拍（误将「きょう」算作 1 个音节并忽视长音「う」独立占拍）",
    "en": "3 morae (mistakenly counting 「きょう」 as 1 syllable and ignoring that long vowel 「う」 takes its own mora)"
  },
  "opt-f03-01-d": {
    "zh-TW": "5 拍（誤將拗音「きょ」拆為「き」與「よ」兩個獨立拍節計算）",
    "zh-CN": "5 拍（误将拗音「きょ」拆为「き」与「よ」两个独立拍节计算）",
    "en": "5 morae (mistakenly splitting yōon 「きょ」 into two separate morae, 「き」 and 「よ」)"
  },
  "opt-f03-02-a": {
    "zh-TW": "促音是後續子音延長所佔的節拍（塞音前閉鎖停頓、擦音前摩擦延長），佔據獨立完整的 1 拍時間",
    "zh-CN": "促音是后续辅音延长所占的节拍（塞音前闭锁停顿、擦音前摩擦延长），占据独立完整的 1 拍时间",
    "en": "Sokuon is the beat occupied by prolonging the following consonant (closure hold before stops, sustained friction before fricatives), taking 1 full independent mora"
  },
  "opt-f03-02-b": {
    "zh-TW": "促音因為沒有聲音，所以在計拍時必須歸零略過不計",
    "zh-CN": "促音因为没有声音，所以在计拍时必须归零略过不计",
    "en": "Because sokuon has no sound, it must be counted as zero and skipped when counting morae"
  },
  "opt-f03-02-c": {
    "zh-TW": "促音只代表前一個母音音調向上滑動，不具備獨立時間拍節",
    "zh-CN": "促音只代表前一个元音音调向上滑动，不具备独立时间拍节",
    "en": "Sokuon only indicates an upward pitch glide on the preceding vowel and has no independent rhythmic beat"
  },
  "opt-f03-02-d": {
    "zh-TW": "促音只能在單詞開頭出現，詞中與詞尾嚴禁使用",
    "zh-CN": "促音只能在单词开头出现，词中与词尾严禁使用",
    "en": "Sokuon can only appear at the beginning of a word and is strictly prohibited word-medially and word-finally"
  },
  "opt-f03-03-a": {
    "zh-TW": "5 拍（お・ば・あ・さ・ん 各佔 1 拍）",
    "zh-CN": "5 拍（お・ば・あ・さ・ん 各占 1 拍）",
    "en": "5 morae (お, ば, あ, さ, ん each occupy 1 mora)"
  },
  "opt-f03-03-b": {
    "zh-TW": "4 拍（因為長音「あ」只是附屬品，不單獨計算）",
    "zh-CN": "4 拍（因为长音「あ」只是附属品，不单独计算）",
    "en": "4 morae (because the long vowel 「あ」 is merely an appendage and not counted separately)"
  },
  "opt-f03-03-c": {
    "zh-TW": "3 拍（把「おば」算 1 拍、「あさ」算 1 拍、「ん」算 1 拍）",
    "zh-CN": "3 拍（把「おば」算 1 拍、「あさ」算 1 拍、「ん」算 1 拍）",
    "en": "3 morae (counting 「おば」 as 1 mora, 「あさ」 as 1 mora, and 「ん」 as 1 mora)"
  },
  "opt-f03-03-d": {
    "zh-TW": "2 拍（誤以雙音節詞彙為單位計拍）",
    "zh-CN": "2 拍（误以双音节词汇为单位计拍）",
    "en": "2 morae (mistakenly counting by disyllabic word units)"
  },
  "opt-f03-04-a": {
    "zh-TW": "拍等時性是母語者的心理認知基準，在自然口語中物理時間有微幅生理彈性，但心理上維持均等節奏",
    "zh-CN": "拍等时性是母语者的心理认知基准，在自然口语中物理时间有微幅生理弹性，但心理上维持均等节奏",
    "en": "Moraic isochrony is a psychological cognitive baseline for native speakers; in natural speech, physical duration has slight physiological elasticity while maintaining an even psychological rhythm"
  },
  "opt-f03-04-b": {
    "zh-TW": "日語與英語相同，重音音節長度會放大三倍，弱讀音節則被高度壓縮",
    "zh-CN": "日语与英语相同，重音音节长度会放大三倍，弱读音节则被高度压缩",
    "en": "Like English, Japanese triples the length of stressed syllables while heavily compressing unstressed ones"
  },
  "opt-f03-04-c": {
    "zh-TW": "日語和英語完全一樣，都是透過大幅度壓縮弱讀音節來製造節奏感",
    "zh-CN": "日语和英语完全一样，都是通过大幅度压缩弱读音节来制造节奏感",
    "en": "Japanese is identical to English in creating rhythm by heavily compressing unstressed syllables"
  },
  "opt-f03-04-d": {
    "zh-TW": "拍等時性是指說話時各音節音量大小必須完全維持絕對分貝恆定",
    "zh-CN": "拍等时性是指说话时各音节音量大小必须完全维持绝对分贝恒定",
    "en": "Moraic isochrony means the volume of every syllable must remain at an absolutely constant decibel level during speech"
  },
  "opt-f04-01-a": {
    "zh-TW": "「行（Gyou）」代表共通的子音系列（如か行 k），「段（Dan）」代表共通的 5 大母音口型（如あ段 a）",
    "zh-CN": "「行（Gyou）」代表共通的辅音系列（如か行 k），「段（Dan）」代表共通的 5 大元音口型（如あ段 a）",
    "en": "\"Gyou\" (row) represents the shared consonant series (e.g., Ka-row k), and \"Dan\" (column) represents the 5 shared vowel shapes (e.g., A-column a)"
  },
  "opt-f04-01-b": {
    "zh-TW": "「行」代表音調高低變化，「段」代表送氣強弱調節",
    "zh-CN": "「行」代表音调高低变化，「段」代表送气强弱调节",
    "en": "\"Gyou\" represents pitch height changes, and \"Dan\" represents aspiration strength adjustments"
  },
  "opt-f04-01-c": {
    "zh-TW": "行代表母音變化，段代表子音變化（行與段的語音定義顛倒）",
    "zh-CN": "行代表元音变化，段代表辅音变化（行与段的语音定义颠倒）",
    "en": "Gyou represents vowel changes and Dan represents consonant changes (reversing their phonetic definitions)"
  },
  "opt-f04-01-d": {
    "zh-TW": "五十音純粹按照漢字筆劃多寡排序，彼此無語音學關聯",
    "zh-CN": "五十音纯粹按照汉字笔画多少排序，彼此无语音学关联",
    "en": "The Gojuon is ordered purely by Kanji stroke count with no phonetic relationship"
  },
  "opt-f04-02-a": {
    "zh-TW": "氣流較為柔和（不送氣或微送氣），不像中文注音「ㄎ」那樣強烈噴氣",
    "zh-CN": "气流较为柔和（不送气或微送气），不像中文注音「ㄎ」那样强烈喷气",
    "en": "Airflow is relatively gentle (unaspirated or weakly aspirated), unlike the strong burst of Mandarin Bopomofo 「ㄎ」"
  },
  "opt-f04-02-b": {
    "zh-TW": "必須像英語 /k/ 一樣始終伴隨強烈送氣爆破音 [kʰ]",
    "zh-CN": "必须像英语 /k/ 一样始终伴随强烈送气爆破音 [kʰ]",
    "en": "It must always be accompanied by a strongly aspirated plosive [kʰ] like English /k/"
  },
  "opt-f04-02-c": {
    "zh-TW": "必須將舌根完全放鬆不接觸，發成純喉頭擦音 [h]",
    "zh-CN": "必须将舌根完全放松不接触，发成纯喉头擦音 [h]",
    "en": "The tongue root must relax completely without contact to produce a pure glottal fricative [h]"
  },
  "opt-f04-02-d": {
    "zh-TW": "か行假名在任何位置都必須強烈震動聲帶發成濁音 [ɡ]",
    "zh-CN": "か行假名在任何位置都必须强烈振动声带发成浊音 [ɡ]",
    "en": "Ka-row kana must strongly vibrate the vocal folds in all positions to become voiced [ɡ]"
  },
  "opt-f04-03-a": {
    "zh-TW": "「ふ」是雙唇微張輕輕吹氣（雙唇擦音），絕不可像英語 f 那樣咬下唇發音",
    "zh-CN": "「ふ」是双唇微张轻轻吹气（双唇擦音），绝不可像英语 f 那样咬下唇发音",
    "en": "「ふ」 is pronounced by parting the lips slightly and blowing gently (bilabial fricative), never biting the lower lip like English \"f\""
  },
  "opt-f04-03-b": {
    "zh-TW": "發「ふ」時必須用上排牙齒緊緊咬住下嘴唇用力摩擦噴氣",
    "zh-CN": "发「ふ」时必须用上排牙齿紧紧咬住下嘴唇用力摩擦喷气",
    "en": "When pronouncing 「ふ」, you must bite the lower lip tightly with the upper teeth and force air through with strong friction"
  },
  "opt-f04-03-c": {
    "zh-TW": "「し」必須把舌頭用力向後捲起發出中文注音「ㄕ」的強烈捲舌音",
    "zh-CN": "「し」必须把舌头用力向后卷起发出中文注音「ㄕ」的强烈卷舌音",
    "en": "「し」 requires curling the tongue forcefully backward to produce the strong retroflex sound of Mandarin Bopomofo 「ㄕ」"
  },
  "opt-f04-03-d": {
    "zh-TW": "發「ふ」時舌尖必須頂住上齒齦，發成英語 [θ] 的咬舌音",
    "zh-CN": "发「ふ」时舌尖必须顶住上齿龈，发成英语 [θ] 的咬舌音",
    "en": "When pronouncing 「ふ」, the tongue tip must press against the upper alveolar ridge to produce the English dental [θ] sound"
  },
  "opt-f04-04-a": {
    "zh-TW": "對應假名為「す」，念作「su」",
    "zh-CN": "对应假名为「す」，念作「su」",
    "en": "The corresponding kana is 「す」, pronounced \"su\""
  },
  "opt-f04-04-b": {
    "zh-TW": "對應假名為「せ」，念作「se」",
    "zh-CN": "对应假名为「せ」，念作「se」",
    "en": "The corresponding kana is 「せ」, pronounced \"se\""
  },
  "opt-f04-04-c": {
    "zh-TW": "對應假名為「し」，念作「shi」",
    "zh-CN": "对应假名为「し」，念作「shi」",
    "en": "The corresponding kana is 「し」, pronounced \"shi\""
  },
  "opt-f04-04-d": {
    "zh-TW": "對應假名為「そ」，念作「so」",
    "zh-CN": "对应假名为「そ」，念作「so」",
    "en": "The corresponding kana is 「そ」, pronounced \"so\""
  },
  "opt-q-f05-01-a": {
    "zh-TW": "子音 /k/ 在詞中通常為不送氣清音，在塞音閉鎖釋放階段聲帶不振動（後接母音 /a/ 正常帶聲）",
    "zh-CN": "辅音 /k/ 在词中通常为不送气清音，在塞音闭锁释放阶段声带不振动（后接元音 /a/ 正常带声）",
    "en": "Medial consonant /k/ is typically an unaspirated voiceless stop whose vocal folds do not vibrate during closure and release (the following vowel /a/ is normally voiced)"
  },
  "opt-q-f05-01-b": {
    "zh-TW": "因為處於詞中且送氣減弱，子音部分自動濁化為聲帶振動的 [ɡ]",
    "zh-CN": "因为处于词中且送气减弱，辅音部分自动浊化为声带振动的 [ɡ]",
    "en": "Because it is word-medial with reduced aspiration, the consonant automatically voices into [ɡ] with vocal fold vibration"
  },
  "opt-q-f05-01-c": {
    "zh-TW": "必須帶有強烈爆發性送氣氣流 [kʰ]，如同英語單字 \"key\"",
    "zh-CN": "必须带有强烈爆发性送气气流 [kʰ]，如同英语单词 \"key\"",
    "en": "It must carry a strong burst of aspirated airflow [kʰ], just like the English word \"key\""
  },
  "opt-q-f05-01-d": {
    "zh-TW": "發音時舌面緊貼齒齦，氣流轉由鼻腔共鳴流出",
    "zh-CN": "发音时舌面紧贴齿龈，气流转由鼻腔共鸣流出",
    "en": "During articulation, the tongue blade presses tightly against the alveolar ridge and airflow resonates out through the nasal cavity"
  },
  "opt-q-f05-02-a": {
    "zh-TW": "「あ」源自「安」的草書，「か」源自「加」的草書",
    "zh-CN": "「あ」源自「安」的草书，「か」源自「加」的草书",
    "en": "「あ」 derives from the cursive form of 「安」, and 「か」 derives from the cursive form of 「加」"
  },
  "opt-q-f05-02-b": {
    "zh-TW": "「あ」源自「阿」的楷書偏旁，「か」源自「可」的草書",
    "zh-CN": "「あ」源自「阿」的楷书偏旁，「か」源自「可」的草书",
    "en": "「あ」 derives from the regular-script radical of 「阿」, and 「か」 derives from the cursive form of 「可」"
  },
  "opt-q-f05-02-c": {
    "zh-TW": "「い」源自「伊」的楷書部首，「き」源自「幾」的隸書",
    "zh-CN": "「い」源自「伊」的楷书部首，「き」源自「幾」的隶书",
    "en": "「い」 derives from the regular-script radical of 「伊」, and 「き」 derives from the clerical script of 「幾」"
  },
  "opt-q-f05-02-d": {
    "zh-TW": "「お」源自「悪」的草書，「こ」源自「口」的草書",
    "zh-CN": "「お」源自「悪」的草书，「こ」源自「口」的草书",
    "en": "「お」 derives from the cursive form of 「悪」, and 「こ」 derives from the cursive form of 「口」"
  },
  "opt-q-f05-03-a": {
    "zh-TW": "先寫左側橫折彎鈎，再寫第二筆長撇貫穿，最後於右側寫出第三筆短斜畫以取得平衡",
    "zh-CN": "先写左侧横折弯钩，再写第二笔长撇贯穿，最后于右侧写出第三笔短斜画以取得平衡",
    "en": "Draw the left horizontal-turn-curve-hook first, intersect it with the second long diagonal stroke, and finish with the third short diagonal stroke on the right"
  },
  "opt-q-f05-03-b": {
    "zh-TW": "必須先寫右側第三筆短斜畫，再一筆畫完成左邊所有折筆與貫穿撇",
    "zh-CN": "必须先写右侧第三笔短斜画，再一笔画完成左边所有折笔与贯穿撇",
    "en": "Draw the right short diagonal stroke first, then complete all left turning and intersecting strokes in one stroke"
  },
  "opt-q-f05-03-c": {
    "zh-TW": "橫折角必須寫成 90 度方正直角，不可帶任何圓弧過渡",
    "zh-CN": "横折角必须写成 90 度方正直角，不可带任何圆弧过渡",
    "en": "The horizontal-turn corner must be written as a sharp 90-degree right angle without any curved transition"
  },
  "opt-q-f05-03-d": {
    "zh-TW": "第二筆豎撇不可與第一筆相交，必須完全分離於右側",
    "zh-CN": "第二笔竖撇不可与第一笔相交，必须完全分离于右侧",
    "en": "The second downward-left stroke must not intersect the first stroke and must stay completely separated on the right"
  },
  "opt-q-f05-04-a": {
    "zh-TW": "詞中清音無爆發性送氣氣流，不熟悉不送氣清音的耳朵容易誤判為聲帶振動的濁音",
    "zh-CN": "词中清音无爆发性送气气流，不熟悉不送气清音的耳朵容易误判为声带振动的浊音",
    "en": "Medial voiceless stops lack explosive aspiration, so ears unfamiliar with unaspirated voiceless stops easily misperceive them as voiced stops"
  },
  "opt-q-f05-04-b": {
    "zh-TW": "日語母語者在日常口語中一律會把詞中「き」替換成濁音「ぎ」來省力",
    "zh-CN": "日语母语者在日常口语中一律会把词中「き」替换成浊音「ぎ」来省力",
    "en": "Native Japanese speakers uniformly replace medial 「き」 with voiced 「ぎ」 in casual speech to save effort"
  },
  "opt-q-f05-04-c": {
    "zh-TW": "因為「えき」是外來語單字，外來語規則要求所有子音皆濁化",
    "zh-CN": "因为「えき」是外来语单词，外来语规则要求所有辅音皆浊化",
    "en": "Because 「えき」 is a loanword, and loanword rules require all consonants to be voiced"
  },
  "opt-q-f05-04-d": {
    "zh-TW": "這是因為受母音 /e/ 的同化影響，所有塞音自動轉變為摩擦音",
    "zh-CN": "这是因为受元音 /e/ 的同化影响，所有塞音自动转变为摩擦音",
    "en": "This is due to assimilation from the vowel /e/, which automatically turns all stops into fricatives"
  },
  "opt-q-f06-01-a": {
    "zh-TW": "齒齦硬顎清擦音 [ɕi]，雙唇自然放鬆不噘唇，舌面前部朝硬顎抬起形成氣流狹縫",
    "zh-CN": "齿龈硬腭清擦音 [ɕi]，双唇自然放松不撅唇，舌面前部朝硬腭抬起形成气流狭缝",
    "en": "Voiceless alveolo-palatal fricative [ɕi]; lips stay relaxed without rounding, and the front tongue blade rises toward the hard palate to form a narrow air channel"
  },
  "opt-q-f06-01-b": {
    "zh-TW": "齒音清擦音 [si]，舌尖緊貼上下牙齒縫隙吹出尖銳哨音",
    "zh-CN": "齿音清擦音 [si]，舌尖紧贴上下牙齿缝隙吹出尖锐哨音",
    "en": "Voiceless dental fricative [si], pressing the tongue tip against the gap between upper and lower teeth to blow a sharp whistle"
  },
  "opt-q-f06-01-c": {
    "zh-TW": "後齒齦清擦音 [ʃi]，必須用力捲舌並把雙唇向前突出成喇叭狀",
    "zh-CN": "后齿龈清擦音 [ʃi]，必须用力卷舌并把双唇向前突出成喇叭状",
    "en": "Voiceless postalveolar fricative [ʃi], requiring strong tongue curling and protruding the lips into a trumpet shape"
  },
  "opt-q-f06-01-d": {
    "zh-TW": "喉頭聲門擦音 [hi]，氣流直接由聲帶間隙逸出而不經口腔摩擦",
    "zh-CN": "喉头声门擦音 [hi]，气流直接由声带间隙逸出而不经口腔摩擦",
    "en": "Glottal fricative [hi], where airflow escapes directly through the glottis without oral friction"
  },
  "opt-q-f06-02-a": {
    "zh-TW": "歷史語音演化中受母音 /i/ 顎化音變為 [tɕi]，以及受母音 /u/ 影響產生齒齦破擦音化 [tsɯᵝ]",
    "zh-CN": "历史语音演化中受元音 /i/ 腭化音变为 [tɕi]，以及受元音 /u/ 影响产生齿龈塞擦音化 [tsɯᵝ]",
    "en": "Through historical sound change, /ti/ palatalized into [tɕi] before vowel /i/, and /tu/ underwent alveolar affrication into [tsɯᵝ] before vowel /u/"
  },
  "opt-q-f06-02-b": {
    "zh-TW": "按照羅馬字拼寫直覺，在現代標準日語中仍須一律讀成單純塞音 [ti] 與 [tu]",
    "zh-CN": "按照罗马字拼写直觉，在现代标准日语中仍须一律读成单纯塞音 [ti] 与 [tu]",
    "en": "Following Romaji spelling intuition, they must still always be pronounced as plain stops [ti] and [tu] in modern standard Japanese"
  },
  "opt-q-f06-02-c": {
    "zh-TW": "兩者都已失去塞音閉鎖階段，與さ行的「し」「す」完全變成相同擦音",
    "zh-CN": "两者都已失去塞音闭锁阶段，与さ行的「し」「す」完全变成相同擦音",
    "en": "Both have lost their stop closure phase and become identical fricatives to Sa-row 「し」 and 「す」"
  },
  "opt-q-f06-02-d": {
    "zh-TW": "因為受母音 /i/ 與 /u/ 影響而發生濁化，發音時子音必須振動聲帶",
    "zh-CN": "因为受元音 /i/ 与 /u/ 影响而发生浊化，发音时辅音必须振动声带",
    "en": "Because they become voiced under the influence of vowels /i/ and /u/, the vocal folds must vibrate during the consonant"
  },
  "opt-q-f06-03-a": {
    "zh-TW": "以本課示範的範字而言：「さ」採 3 筆手寫體（橫、斜穿回鋒、分離下半弧）；「ち」採 2 筆（上方橫、穿橫接右側大圓肚），印刷與連筆變體亦常出現",
    "zh-CN": "以本课示范的范字而言：「さ」采用 3 笔手写体（横、斜穿回锋、分离下半弧）；「ち」采用 2 笔（上方横、穿横接右侧大圆肚），印刷与连笔变体亦常出现",
    "en": "Using this lesson's model forms: 「さ」 uses a 3-stroke handwritten style (horizontal, diagonal cross with return flick, detached lower arc); 「ち」 uses 2 strokes (top horizontal, crossing stroke into a large right loop), though printed and connected variants also commonly appear"
  },
  "opt-q-f06-03-b": {
    "zh-TW": "「さ」與「ち」是同一個漢字草化的兩種字體，書寫時兩者完全可以互換流通",
    "zh-CN": "「さ」与「ち」是同一个汉字草化的两种字体，书写时两者完全可以互换流通",
    "en": "「さ」 and 「ち」 are two cursive variants of the same Kanji and are completely interchangeable in writing"
  },
  "opt-q-f06-03-c": {
    "zh-TW": "「さ」的手寫筆劃數為 1 筆，「ち」的筆劃數為 4 筆",
    "zh-CN": "「さ」的手写笔画数为 1 笔，「ち」的笔画数为 4 笔",
    "en": "Handwritten 「さ」 has 1 stroke, and 「ち」 has 4 strokes"
  },
  "opt-q-f06-03-d": {
    "zh-TW": "手寫「ち」時，必須在右上角加上一顆像「か」一樣的獨立平衡點筆",
    "zh-CN": "手写「ち」时，必须在右上角加上一颗像「か」一样的独立平衡点笔",
    "en": "When writing 「ち」 by hand, an independent balancing dot like 「か」 must be added at the top right"
  },
  "opt-q-f06-04-a": {
    "zh-TW": "由「す」的齒齦擦音與外壓扁唇，流暢滑動至「し」的舌面抬起硬顎擦音，雙唇全程不向前突出",
    "zh-CN": "由「す」的齿龈擦音与外压扁唇，流畅滑动至「し」的舌面抬起硬腭擦音，双唇全程不向前突出",
    "en": "Glide smoothly from the alveolar fricative and compressed flat lips of 「す」 to the raised palatal fricative of 「し」, without protruding the lips at any point"
  },
  "opt-q-f06-04-b": {
    "zh-TW": "「す」的母音必須帶有中文注音「ㄨ」的強烈向前噘嘴口型",
    "zh-CN": "「す」的元音必须带有中文注音「ㄨ」的强烈向前撅嘴口型",
    "en": "The vowel of 「す」 must have the strongly rounded, protruded lip shape of Mandarin Bopomofo 「ㄨ」"
  },
  "opt-q-f06-04-c": {
    "zh-TW": "「す」必須發成英語的 \"zoo\"，聲帶用力振動發出強濁音",
    "zh-CN": "「す」必须发成英语的 \"zoo\"，声带用力振动发出强浊音",
    "en": "「す」 must be pronounced like English \"zoo\" with forceful vocal fold vibration for a strong voiced sound"
  },
  "opt-q-f06-04-d": {
    "zh-TW": "把兩個音節壓縮成 1 個複合音節發音，類似漢語「碎」的讀音",
    "zh-CN": "把两个音节压缩成 1 个复合音节发音，类似汉语「碎」的读音",
    "en": "Compress both syllables into a single compound syllable, similar to the pronunciation of Chinese 「碎」"
  },
  "opt-q-f07-01-a": {
    "zh-TW": "雙唇清擦音 [ɸɯᵝ]，上下嘴唇微閉形成扁平狹縫自然吹氣，牙齒完全不接觸下唇",
    "zh-CN": "双唇清擦音 [ɸɯᵝ]，上下嘴唇微闭形成扁平狭缝自然吹气，牙齿完全不接触下唇",
    "en": "Voiceless bilabial fricative [ɸɯᵝ]; upper and lower lips close slightly to form a flat slit for gentle airflow, with zero teeth contact on the lower lip"
  },
  "opt-q-f07-01-b": {
    "zh-TW": "唇齒清擦音 [f]，上門牙必須緊緊咬住下嘴唇內側以加強氣流爆發",
    "zh-CN": "唇齿清擦音 [f]，上门牙必须紧紧咬住下嘴唇内侧以加强气流爆发",
    "en": "Voiceless labiodental fricative [f], where upper front teeth tightly bite the inside of the lower lip to intensify the airflow burst"
  },
  "opt-q-f07-01-c": {
    "zh-TW": "軟顎濁鼻音 [ŋ]，氣流完全經由鼻子共鳴且聲帶全力震動",
    "zh-CN": "软腭浊鼻音 [ŋ]，气流完全经由鼻子共鸣且声带全力振动",
    "en": "Voiced velar nasal [ŋ], where airflow resonates completely through the nose with full vocal fold vibration"
  },
  "opt-q-f07-01-d": {
    "zh-TW": "舌尖捲起抵住硬顎，發出類似漢語拼音 \"hu\" 的深喉塞音",
    "zh-CN": "舌尖卷起抵住硬腭，发出类似汉语拼音 \"hu\" 的深喉塞音",
    "en": "Curl the tongue tip against the hard palate to produce a deep glottal stop similar to Pinyin \"hu\""
  },
  "opt-q-f07-02-a": {
    "zh-TW": "必須讀作 [wa]（wa），因為它承擔句子主題標記的文法助詞職能",
    "zh-CN": "必须读作 [wa]（wa），因为它承担句子主题标记的语法助词职能",
    "en": "It must be pronounced [wa] (wa) because it serves as the grammatical topic-marking particle"
  },
  "opt-q-f07-02-b": {
    "zh-TW": "必須讀作 [ha]（ha），嚴格按照五十音圖は行的原始讀音發音",
    "zh-CN": "必须读作 [ha]（ha），严格按照五十音图は行的原始读音发音",
    "en": "It must be pronounced [ha] (ha), strictly following the original Ha-row reading in the Gojuon chart"
  },
  "opt-q-f07-02-c": {
    "zh-TW": "必須讀作 [pa]（pa），因為受到前一個假名「し」的清音逆行同化",
    "zh-CN": "必须读作 [pa]（pa），因为受到前一个假名「し」的清音逆行同化",
    "en": "It must be pronounced [pa] (pa) due to regressive voiceless assimilation from the preceding kana 「し」"
  },
  "opt-q-f07-02-d": {
    "zh-TW": "此處的「は」屬於不發音的默音字母，完全不佔任何拍數",
    "zh-CN": "此处的「は」属于不发音的默音字母，完全不占任何拍数",
    "en": "Here 「は」 is a silent letter and occupies zero morae"
  },
  "opt-q-f07-03-a": {
    "zh-TW": "兩者的結尾筆劃均帶有一個向內封閉的精巧小圓環，但左側主體結構一為斜弧一為直挺豎筆",
    "zh-CN": "两者的结尾笔画均带有一个向内封闭的精巧小圆环，但左侧主体结构一为斜弧一为直挺竖笔",
    "en": "Both end with a neat small inward closed loop, but the left main structure is a slanted curve in one and a straight vertical stem in the other"
  },
  "opt-q-f07-03-b": {
    "zh-TW": "兩者在正書法手寫中均不可帶有任何封閉圓環，圓環是印刷體錯誤",
    "zh-CN": "两者在正书法手写中均不可带有任何封闭圆环，圆环是印刷体错误",
    "en": "Neither may contain any closed loop in standard handwriting; the loop is a printed-font error"
  },
  "opt-q-f07-03-c": {
    "zh-TW": "「ぬ」完全是一筆劃完成，而「ね」則需要分開寫 4 個獨立點筆",
    "zh-CN": "「ぬ」完全是一笔画完成，而「ね」则需要分开写 4 个独立点笔",
    "en": "「ぬ」 is completed in a single stroke, whereas 「ね」 requires 4 separate dotted strokes"
  },
  "opt-q-f07-03-d": {
    "zh-TW": "兩者右側都必須加上像片假名「ト」一樣的方正直角撇折",
    "zh-CN": "两者右侧都必须加上像片假名「ト」一样的方正直角撇折",
    "en": "Both must have a square right-angle stroke on the right side like Katakana 「ト」"
  },
  "opt-q-f07-04-a": {
    "zh-TW": "受前高母音 /i/ 影響產生顎化，子音由齒齦鼻音後移形成齒齦硬顎鼻音 [ɲi]",
    "zh-CN": "受前高元音 /i/ 影响产生腭化，辅音由齿龈鼻音后移形成齿龈硬腭鼻音 [ɲi]",
    "en": "Palatalized by the high front vowel /i/, the consonant shifts backward from an alveolar nasal to an alveolo-palatal nasal [ɲi]"
  },
  "opt-q-f07-04-b": {
    "zh-TW": "子音完全停止鼻腔共鳴，轉變為像「び」一樣的雙唇濁塞音 [bi]",
    "zh-CN": "辅音完全停止鼻腔共鸣，转变为像「び」一样的双唇浊塞音 [bi]",
    "en": "The consonant stops all nasal resonance and turns into a voiced bilabial stop [bi] like 「び」"
  },
  "opt-q-f07-04-c": {
    "zh-TW": "舌尖緊貼硬顎，氣流轉由舌身兩側漏出發出側邊近音 [li]",
    "zh-CN": "舌尖紧贴硬腭，气流转由舌身两侧漏出发出侧边近音 [li]",
    "en": "The tongue tip presses against the hard palate and air escapes along both sides of the tongue to produce a lateral approximant [li]"
  },
  "opt-q-f07-04-d": {
    "zh-TW": "「に」是現代日語中唯一一個由喉頭深處發出的喉壁清塞音",
    "zh-CN": "「に」是现代日语中唯一一个由喉头深处发出的咽壁清塞音",
    "en": "「に」 is the only voiceless pharyngeal stop produced deep in the throat in modern Japanese"
  },
  "opt-q-f08-01-a": {
    "zh-TW": "僅包含「や (ya)、ゆ (yu)、よ (yo)」3 個現代常用假名，表格中另外兩格保留空位而不另設現代假名",
    "zh-CN": "仅包含「や (ya)、ゆ (yu)、よ (yo)」3 个现代常用假名，表格中另外两格保留空位而不另设现代假名",
    "en": "It contains only 3 active modern kana—「や (ya), ゆ (yu), よ (yo)」—while the other two slots remain blank in the chart"
  },
  "opt-q-f08-01-b": {
    "zh-TW": "和所有音行一樣完整保留 5 個假名，只是最後兩個假名禁止在課本中印出",
    "zh-CN": "和所有音行一样完整保留 5 个假名，只是最后两个假名禁止在课本中印出",
    "en": "Like every other row, it retains all 5 kana, except the last two are prohibited from being printed in textbooks"
  },
  "opt-q-f08-01-c": {
    "zh-TW": "「や行」全部都是外來語專用假名，傳統和語文章中完全不可使用",
    "zh-CN": "「や行」全部都是外来语专用假名，传统和语文章中完全不可使用",
    "en": "All Ya-row kana are exclusively for loanwords and cannot be used in traditional native Japanese texts"
  },
  "opt-q-f08-01-d": {
    "zh-TW": "や行的假名在發音時雙唇必須用力閉合，發出類似鼻音的共鳴",
    "zh-CN": "や行的假名在发音时双唇必须用力闭合，发出类似鼻音的共鸣",
    "en": "When pronouncing Ya-row kana, the lips must close tightly to produce a nasal-like resonance"
  },
  "opt-q-f08-02-a": {
    "zh-TW": "「ま」的直豎筆必須穿透上方第一橫並向上出頭，而「ほ」的直筆絕不出頭且左側有獨立豎筆",
    "zh-CN": "「ま」的直竖笔必须穿透上方第一横并向上出头，而「ほ」的直笔绝不出头且左侧有独立竖笔",
    "en": "The vertical stroke of 「ま」 must pass through and extend above the top horizontal stroke, whereas 「ほ」 never extends above and has a separate vertical stroke on the left"
  },
  "opt-q-f08-02-b": {
    "zh-TW": "「ま」是橫筆只有 1 道，而「ほ」的橫筆有 2 道（橫筆數量記反）",
    "zh-CN": "「ま」是横笔只有 1 道，而「ほ」的横笔有 2 道（横笔数量记反）",
    "en": "「ま」 has only 1 horizontal stroke, while 「ほ」 has 2 horizontal strokes (reversing the horizontal stroke counts)"
  },
  "opt-q-f08-02-c": {
    "zh-TW": "「ま」底部帶有圓環，而「ほ」底部必須寫成鋒利的方正直角鉤",
    "zh-CN": "「ま」底部带有圆环，而「ほ」底部必须写成锋利的方正直角钩",
    "en": "「ま」 has a loop at the bottom, whereas 「ほ」 must end in a sharp square right-angle hook"
  },
  "opt-q-f08-02-d": {
    "zh-TW": "「ま」的豎筆不出頭，而「ほ」的豎筆必須向上穿透橫筆",
    "zh-CN": "「ま」的竖笔不出头，而「ほ」的竖笔必须向上穿透横笔",
    "en": "The vertical stroke of 「ま」 does not protrude upward, while that of 「ほ」 must pierce upward through the horizontal stroke"
  },
  "opt-q-f08-03-a": {
    "zh-TW": "雙唇完全閉合阻斷口腔，軟顎下垂使氣流經由鼻腔共鳴逸出的雙唇鼻音 /m/",
    "zh-CN": "双唇完全闭合阻断口腔，软腭下垂使气流经由鼻腔共鸣逸出的双唇鼻音 /m/",
    "en": "Bilabial nasal /m/, where the lips close completely to block the oral cavity and the velum lowers so airflow resonates out through the nasal cavity"
  },
  "opt-q-f08-03-b": {
    "zh-TW": "舌尖用力抵住軟顎，氣流由舌頭兩側強烈噴發的清塞音",
    "zh-CN": "舌尖用力抵住软腭，气流由舌头两侧强烈喷发的清塞音",
    "en": "A voiceless stop formed by pressing the tongue tip hard against the velum with air bursting forcefully past both sides of the tongue"
  },
  "opt-q-f08-03-c": {
    "zh-TW": "完全由喉頭聲門摩擦發出，上下嘴唇全程保持大張不碰觸",
    "zh-CN": "完全由喉头声门摩擦发出，上下嘴唇全程保持大张不碰触",
    "en": "Produced entirely by glottal friction in the larynx, with upper and lower lips kept wide open without touching"
  },
  "opt-q-f08-03-d": {
    "zh-TW": "牙齒緊咬下嘴唇，發出類似英語 \"v\" 的濁摩擦音",
    "zh-CN": "牙齿紧咬下嘴唇，发出类似英语 \"v\" 的浊摩擦音",
    "en": "Teeth bite tightly onto the lower lip to produce a voiced fricative similar to English \"v\""
  },
  "opt-q-f08-04-a": {
    "zh-TW": "舌面自硬顎前高位置順暢滑向扁唇母音 [ɯᵝ]，維持獨立完整 1 拍的均勻長度",
    "zh-CN": "舌面自硬腭前高位置顺畅滑向扁唇元音 [ɯᵝ]，维持独立完整 1 拍的均匀长度",
    "en": "The tongue blade glides smoothly from a high front palatal position into the compressed vowel [ɯᵝ], maintaining an even, full 1-mora duration"
  },
  "opt-q-f08-04-b": {
    "zh-TW": "必須把舌尖捲至硬顎後方發出捲舌音",
    "zh-CN": "必须把舌尖卷至硬腭后方发出卷舌音",
    "en": "You must curl the tongue tip behind the hard palate to produce a retroflex sound"
  },
  "opt-q-f08-04-c": {
    "zh-TW": "將子音讀成濁音 [ɡu]，發成「ぐき」",
    "zh-CN": "将辅音读成浊音 [ɡu]，发成「ぐき」",
    "en": "Pronounce the consonant as voiced [ɡu], making it 「ぐき」"
  },
  "opt-q-f08-04-d": {
    "zh-TW": "把嘴唇噘成圓形突出的長管狀，發出類似法語 \"u\" 的前圓唇音 [y]",
    "zh-CN": "把嘴唇撅成圆形突出的长管状，发出类似法语 \"u\" 的前圆唇音 [y]",
    "en": "Round and protrude the lips into a long tube shape to produce a front rounded vowel [y] like French \"u\""
  },
  "opt-q-f09-01-a": {
    "zh-TW": "齒齦閃音 [ɾ]，舌尖向上齒齦快速輕觸彈擊一次後立即釋放，舌側無氣流溢出",
    "zh-CN": "齿龈闪音 [ɾ]，舌尖向上齿龈快速轻触弹击一次后立即释放，舌侧无气流溢出",
    "en": "Alveolar tap [ɾ], where the tongue tip lightly taps the upper alveolar ridge once and releases immediately without lateral airflow"
  },
  "opt-q-f09-01-b": {
    "zh-TW": "齒齦側邊近音 [l]，舌尖緊貼齒齦不動，氣流長時間自舌身兩側持續流出",
    "zh-CN": "齿龈侧边近音 [l]，舌尖紧贴齿龈不动，气流长时间自舌身两侧持续流出",
    "en": "Alveolar lateral approximant [l], holding the tongue tip fixed against the alveolar ridge while air flows continuously along both sides of the tongue"
  },
  "opt-q-f09-01-c": {
    "zh-TW": "後齒齦捲舌近音 [ɹ]，舌尖必須朝硬顎後方極度彎曲捲起，舌頭全程懸空不碰任何部位",
    "zh-CN": "后齿龈卷舌近音 [ɹ]，舌尖必须朝硬腭后方极度弯曲卷起，舌头全程悬空不碰任何部位",
    "en": "Postalveolar retroflex approximant [ɹ], curling the tongue tip far back toward the rear of the hard palate without touching any surface"
  },
  "opt-q-f09-01-d": {
    "zh-TW": "雙唇清破擦音 [pf]，上下嘴唇劇烈閉合後爆發摩擦",
    "zh-CN": "双唇清塞擦音 [pf]，上下嘴唇剧烈闭合后爆发摩擦",
    "en": "Voiceless bilabial affricate [pf], forcefully closing both lips before bursting into friction"
  },
  "opt-q-f09-02-a": {
    "zh-TW": "發音與母音「お」[o] 完全相同，現代標準口語中不再帶有 \"w\" 滑音",
    "zh-CN": "发音与元音「お」[o] 完全相同，现代标准口语中不再带有 \"w\" 滑音",
    "en": "Pronounced identically to the vowel 「お」 [o], no longer carrying a \"w\" glide in modern standard speech"
  },
  "opt-q-f09-02-b": {
    "zh-TW": "必須強烈圓唇吹出 \"wo\" 的聲音，否則會被視為文法不通順的嚴重錯誤",
    "zh-CN": "必须强烈圆唇吹出 \"wo\" 的声音，否则会被视为语法不通顺的严重错误",
    "en": "Must strongly round the lips to pronounce \"wo\", otherwise it is considered a serious grammatical error"
  },
  "opt-q-f09-02-c": {
    "zh-TW": "因為後面接著動詞，助詞「を」必須完全省略不念，屬於默音字母",
    "zh-CN": "因为后面接着动词，助词「を」必须完全省略不念，属于默音字母",
    "en": "Because a verb follows, particle 「を」 must be completely omitted in speech as a silent letter"
  },
  "opt-q-f09-02-d": {
    "zh-TW": "讀音與「え」完全相同，這是日語助詞共通的強制母音規則",
    "zh-CN": "读音与「え」完全相同，这是日语助词共通的强制元音规则",
    "en": "Pronounced identically to 「え」, which is a mandatory vowel rule shared by all Japanese particles"
  },
  "opt-q-f09-03-a": {
    "zh-TW": "獨立佔據完整的一拍（1 Mora），使「ほん」在日語節奏中成為標準的 2 拍單字（ho-n）",
    "zh-CN": "独立占据完整的一拍（1 Mora），使「ほん」在日语节奏中成为标准的 2 拍单词（ho-n）",
    "en": "Independently occupies 1 full mora, making 「ほん」 a standard 2-mora word (ho-n) in Japanese rhythm"
  },
  "opt-q-f09-03-b": {
    "zh-TW": "只是附屬在「ほ」後方的輕微尾音，不佔據任何拍數，單字全體只有 1 拍",
    "zh-CN": "只是附属在「ほ」后方的轻微尾音，不占据任何拍数，单词整体只有 1 拍",
    "en": "Merely a light trailing ending attached to 「ほ」 occupying zero morae, making the whole word only 1 mora"
  },
  "opt-q-f09-03-c": {
    "zh-TW": "只能在單字開頭出現，出現在結尾屬於非正規書寫",
    "zh-CN": "只能在单词开头出现，出现在结尾属于非正规书写",
    "en": "It can only appear at the start of a word; appearing at the end is non-standard spelling"
  },
  "opt-q-f09-03-d": {
    "zh-TW": "發音時必須完全停止聲帶振動，轉為無聲吸氣音",
    "zh-CN": "发音时必须完全停止声带振动，转为无声吸气音",
    "en": "Vocal fold vibration must stop completely during pronunciation, turning into a voiceless ingressive breath"
  },
  "opt-q-f09-04-a": {
    "zh-TW": "兩者左側皆為直挺豎筆，「わ」右側向內彎成圓潤水滴狀大肚，而「れ」右側向外向上踢出銳利揚筆",
    "zh-CN": "两者左侧皆为直挺竖笔，「わ」右侧向内弯成圆润水滴状大肚，而「れ」右侧向外向上踢出锐利扬笔",
    "en": "Both have a straight vertical stroke on the left; 「わ」 curves inward into a rounded teardrop belly on the right, while 「れ」 kicks sharply outward and upward"
  },
  "opt-q-f09-04-b": {
    "zh-TW": "「わ」的右側向外踢出鉤筆，而「れ」的右側圓潤內收",
    "zh-CN": "「わ」的右侧向外踢出钩笔，而「れ」的右侧圆润内收",
    "en": "The right side of 「わ」 kicks outward with a hook, while the right side of 「れ」 curves smoothly inward"
  },
  "opt-q-f09-04-c": {
    "zh-TW": "「わ」的末端必須打一個封閉小圓環，而「れ」完全沒有任何筆畫起伏",
    "zh-CN": "「わ」的末端必须打一个封闭小圆环，而「れ」完全没有任何笔画起伏",
    "en": "The end of 「わ」 must form a small closed loop, while 「れ」 has no stroke variation at all"
  },
  "opt-q-f09-04-d": {
    "zh-TW": "兩者首筆皆為橫畫，僅次筆轉折方向不同",
    "zh-CN": "两者首笔皆为横画，仅次笔转折方向不同",
    "en": "Both begin with a horizontal stroke and differ only in the turning direction of the second stroke"
  },
  "opt-q-f10-01-a": {
    "zh-TW": "や行（や、ゆ、よ），五十音圖中僅在此行保留 3 個現代常用假名（另兩格為空位）",
    "zh-CN": "や行（や、ゆ、よ），五十音图中仅在此行保留 3 个现代常用假名（另两格为空位）",
    "en": "Ya-row (や, ゆ, よ), the only row in the Gojuon chart retaining 3 active modern kana (with two blank slots)"
  },
  "opt-q-f10-01-b": {
    "zh-TW": "か行（ka、ki、ku、ke、ko），後續兩個假名在現代日語中被廢除",
    "zh-CN": "か行（ka、ki、ku、ke、ko），后续两个假名在现代日语中被废除",
    "en": "Ka-row (ka, ki, ku, ke, ko), where the last two kana were abolished in modern Japanese"
  },
  "opt-q-f10-01-c": {
    "zh-TW": "あ行（a、i、u），母音中的 e 與 o 在古代並不存在",
    "zh-CN": "あ行（a、i、u），元音中的 e 与 o 在古代并不存在",
    "en": "A-row (a, i, u), as vowels \"e\" and \"o\" did not exist in ancient times"
  },
  "opt-q-f10-01-d": {
    "zh-TW": "ま行（ma、mi、mu），因為雙唇鼻音無法發出後兩個母音",
    "zh-CN": "ま行（ma、mi、mu），因为双唇鼻音无法发出后两个元音",
    "en": "Ma-row (ma, mi, mu), because a bilabial nasal cannot articulate the last two vowels"
  },
  "opt-q-f10-02-a": {
    "zh-TW": "「ぬ」與「ね」，兩者結尾皆帶有封閉小圓環，與「め」和「れ」形成關鍵區隔",
    "zh-CN": "「ぬ」与「ね」，两者结尾皆带有封闭小圆环，与「め」和「れ」形成关键区隔",
    "en": "「ぬ」 and 「ね」, both ending with a small closed loop that crucially distinguishes them from 「め」 and 「れ」"
  },
  "opt-q-f10-02-b": {
    "zh-TW": "「あ」與「い」，兩者末筆都必須劃出大圓圈才能收筆",
    "zh-CN": "「あ」与「い」，两者末笔都必须画出大圆圈才能收笔",
    "en": "「あ」 and 「い」, both requiring a large circle at the end of their final stroke"
  },
  "opt-q-f10-02-c": {
    "zh-TW": "「ろ」結尾帶有向內小圓環，而「る」結尾向外自然舒展（特徵顛倒）",
    "zh-CN": "「ろ」结尾带有向内小圆环，而「る」结尾向外自然舒展（特征颠倒）",
    "en": "「ろ」 ends with an inward small loop while 「る」 sweeps naturally outward (features reversed)"
  },
  "opt-q-f10-02-d": {
    "zh-TW": "「そ」與「て」，兩者皆由兩道完全分開的圓弧組成",
    "zh-CN": "「そ」与「て」，两者皆由两道完全分开的圆弧组成",
    "en": "「そ」 and 「て」, both consisting of two completely separate curved strokes"
  },
  "opt-q-f10-03-a": {
    "zh-TW": "由「あ・さ・が・お」共 4 個假名組成，在等時律動中整齊佔據 4 拍（4 Moras）",
    "zh-CN": "由「あ・さ・が・お」共 4 个假名组成，在等时律动中整齐占据 4 拍（4 Moras）",
    "en": "Composed of 4 kana 「あ・さ・が・お」, evenly occupying 4 morae in isochronous rhythm"
  },
  "opt-q-f10-03-b": {
    "zh-TW": "因為母音連在一起，只能算作 1 個英語式的雙音節單字",
    "zh-CN": "因为元音连在一起，只能算作 1 个英语式的双音节单词",
    "en": "Because vowels appear consecutively, it counts only as 1 English-style disyllabic word"
  },
  "opt-q-f10-03-c": {
    "zh-TW": "濁音「が」必須拉長為 2 拍，補償聲帶振動時間",
    "zh-CN": "浊音「が」必须拉长为 2 拍，补偿声带振动时间",
    "en": "Voiced 「が」 must be stretched to 2 morae to compensate for vocal fold vibration time"
  },
  "opt-q-f10-03-d": {
    "zh-TW": "因為是 4 拍詞彙，最後一個母音「お」必須與前面合音為雙母音縮減為 3 拍",
    "zh-CN": "因为是 4 拍词汇，最后一个元音「お」必须与前面合音为双元音缩减为 3 拍",
    "en": "Because it is a 4-mora word, the final vowel 「お」 must merge with the preceding one into a diphthong, reducing it to 3 morae"
  },
  "opt-q-f10-04-a": {
    "zh-TW": "「し」[ɕi]、「ち」[tɕi]、「に」[ɲi] 與「ひ」[çi]",
    "zh-CN": "「し」[ɕi]、「ち」[tɕi]、「に」[ɲi] 与「ひ」[çi]",
    "en": "「し」 [ɕi], 「ち」 [tɕi], 「に」 [ɲi], and 「ひ」 [çi]"
  },
  "opt-q-f10-05-a": {
    "zh-TW": "遵循先橫後豎、由上而下、由左至右，維持圓潤流暢的草書氣脈連貫",
    "zh-CN": "遵循先横后竖、由上而下、由左至右，维持圆润流畅的草书气脉连贯",
    "en": "Follow horizontal-before-vertical, top-to-bottom, and left-to-right order while maintaining smooth, rounded cursive flow"
  },
  "opt-q-f10-05-b": {
    "zh-TW": "一律由右向左、由下而上反向運筆",
    "zh-CN": "一律由右向左、由下而上反向运笔",
    "en": "Uniformly draw strokes in reverse from right to left and bottom to top"
  },
  "opt-q-f10-05-c": {
    "zh-TW": "所有假名都必須嚴格連筆一筆寫完，不可提筆分開",
    "zh-CN": "所有假名都必须严格连笔一笔写完，不可提笔分开",
    "en": "All kana must be strictly written in a single continuous stroke without lifting the pen"
  },
  "opt-q-f10-05-d": {
    "zh-TW": "遇到橫豎相交時，一律先寫垂直豎筆，再寫水平橫筆",
    "zh-CN": "遇到横竖相交时，一律先写垂直竖笔，再写水平横笔",
    "en": "When horizontal and vertical strokes intersect, always write the vertical stroke before the horizontal stroke"
  },
  "opt-q-f10-06-a": {
    "zh-TW": "讀作「ku-ru-ma」，分別由か行・う段、ら行・う段與ま行・あ段組成，共 3 拍",
    "zh-CN": "读作「ku-ru-ma」，分别由か行・う段、ら行・う段与ま行・あ段组成，共 3 拍",
    "en": "Read as \"ku-ru-ma\", composed of Ka-row U-dan, Ra-row U-dan, and Ma-row A-dan, totaling 3 morae"
  },
  "opt-q-f10-06-b": {
    "zh-TW": "讀作「su-shi」，意思為生魚片握壽司",
    "zh-CN": "读作「su-shi」，意思为生鱼片握寿司",
    "en": "Read as \"su-shi\", meaning sliced raw fish nigiri sushi"
  },
  "opt-q-f10-06-c": {
    "zh-TW": "讀作「ka-sa」，意思為遮雨擋光的傘具",
    "zh-CN": "读作「ka-sa」，意思为遮雨挡光的伞具",
    "en": "Read as \"ka-sa\", meaning an umbrella for rain or sun"
  },
  "opt-q-f10-06-d": {
    "zh-TW": "讀作「to-ri」，意思為在空中飛翔的鳥類",
    "zh-CN": "读作「to-ri」，意思为在空中飞翔的鸟类",
    "en": "Read as \"to-ri\", meaning a bird flying in the sky"
  },
  "opt-q-f11-02-a": {
    "zh-TW": "前兩點縱向偏立，第三筆由左下方往右上方挑起",
    "zh-CN": "前两点纵向偏立，第三笔由左下方往右上方挑起",
    "en": "The first two dots align more vertically, and the third stroke flicks upward from bottom-left to top-right"
  },
  "opt-q-f11-02-b": {
    "zh-TW": "前兩點水平橫排，第三筆由右上方往左下方順勢刮下",
    "zh-CN": "前两点水平横排，第三笔由右上方往左下方顺势刮下",
    "en": "The first two dots align horizontally, and the third stroke sweeps downward from top-right to bottom-left"
  },
  "opt-q-f11-02-c": {
    "zh-TW": "前兩點呈現垂直豎線排列，第三筆寫成閉合小圓環",
    "zh-CN": "前两点呈现垂直竖线排列，第三笔写成闭合小圆环",
    "en": "The first two dots form vertical straight lines, and the third stroke is drawn as a closed small loop"
  },
  "opt-q-f11-02-d": {
    "zh-TW": "由一橫一豎垂直十字交叉構成",
    "zh-CN": "由一横一竖垂直十字交叉构成",
    "en": "Formed by one horizontal stroke and one vertical stroke crossing perpendicularly"
  },
  "opt-q-f11-04-a": {
    "zh-TW": "僧侶與學者在研讀漢籍時截取漢字楷書的部首偏旁省劃",
    "zh-CN": "僧侣与学者在研读汉籍时截取汉字楷书的部首偏旁省笔",
    "en": "Monks and scholars extracted simplified radicals and components from regular-script Kanji while annotating Chinese texts"
  },
  "opt-q-f11-04-b": {
    "zh-TW": "宮廷女性將整顆漢字進行高度藝術化連綿草書簡化",
    "zh-CN": "宫廷女性将整个汉字进行高度艺术化连绵草书简化",
    "en": "Court women simplified entire Kanji characters into highly artistic, flowing cursive forms"
  },
  "opt-q-f11-04-c": {
    "zh-TW": "近代明治維新時直接模仿西方拉丁字母重新發明",
    "zh-CN": "近代明治维新时直接模仿西方拉丁字母重新发明",
    "en": "Newly invented during the modern Meiji Restoration by directly imitating Western Latin letters"
  },
  "opt-q-f11-04-d": {
    "zh-TW": "由中國唐朝皇帝特賜給遣唐使的專用印章篆體",
    "zh-CN": "由中国唐朝皇帝特赐给遣唐使的专用印章篆体",
    "en": "A special seal-script font granted by the Tang Dynasty emperor to Japanese envoys"
  },
  "opt-q-f12-02-a": {
    "zh-TW": "「ヌ」第一筆帶有橫折，「メ」則是由純粹兩條斜線交叉構成",
    "zh-CN": "「ヌ」第一笔带有横折，「メ」则是由纯粹两条斜线交叉构成",
    "en": "The first stroke of 「ヌ」 has a horizontal turn, whereas 「メ」 consists purely of two intersecting diagonal strokes"
  },
  "opt-q-f12-02-b": {
    "zh-TW": "「ヌ」只有一筆斜撇，而「メ」有三筆折畫（筆劃數記反）",
    "zh-CN": "「ヌ」只有一笔斜撇，而「メ」有三笔折画（笔画数记反）",
    "en": "「ヌ」 has only one diagonal stroke, whereas 「メ」 has three bent strokes (stroke counts reversed)"
  },
  "opt-q-f12-02-c": {
    "zh-TW": "「メ」的兩筆完全平行不相交，如同漢字「二」",
    "zh-CN": "「メ」的两笔完全平行不相交，如同汉字「二」",
    "en": "The two strokes of 「メ」 are completely parallel without intersecting, like Kanji 「二」"
  },
  "opt-q-f12-02-d": {
    "zh-TW": "「ヌ」的讀音是 [ma]，「メ」的讀音是 [ta]",
    "zh-CN": "「ヌ」的读音是 [ma]，「メ」的读音是 [ta]",
    "en": "「ヌ」 is pronounced [ma] and 「メ」 is pronounced [ta]"
  },
  "opt-q-f12-03-a": {
    "zh-TW": "タ行與マ行",
    "zh-CN": "タ行与マ行",
    "en": "Ta-row and Ma-row"
  },
  "opt-q-f12-03-b": {
    "zh-TW": "サ行與ナ行",
    "zh-CN": "サ行与ナ行",
    "en": "Sa-row and Na-row"
  },
  "opt-q-f12-03-c": {
    "zh-TW": "ハ行與カ行",
    "zh-CN": "ハ行与カ行",
    "en": "Ha-row and Ka-row"
  },
  "opt-q-f12-03-d": {
    "zh-TW": "ア行與ラ行",
    "zh-CN": "ア行与ラ行",
    "en": "A-row and Ra-row"
  },
  "opt-q-f12-04-a": {
    "zh-TW": "漢字「三」的斜化省劃",
    "zh-CN": "汉字「三」的斜化省笔",
    "en": "Slanted simplification of Kanji 「三」"
  },
  "opt-q-f12-04-b": {
    "zh-TW": "漢字「木」之樹枝分叉",
    "zh-CN": "汉字「木」之树枝分叉",
    "en": "Branching shape of Kanji 「木」"
  },
  "opt-q-f12-04-c": {
    "zh-TW": "漢字「美」的下半部",
    "zh-CN": "汉字「美」的下半部",
    "en": "The lower half of Kanji 「美」"
  },
  "opt-q-f12-04-d": {
    "zh-TW": "漢字「見」的部首偏旁",
    "zh-CN": "汉字「見」的部首偏旁",
    "en": "Radical component of Kanji 「見」"
  },
  "opt-q-f13-01-a": {
    "zh-TW": "自右上方起筆，由上往下順勢向左下方撇出",
    "zh-CN": "自右上方起笔，由上往下顺势向左下方撇出",
    "en": "Starts at the top-right and sweeps downward toward the bottom-left"
  },
  "opt-q-f13-01-b": {
    "zh-TW": "自左下方起筆，由下往上快速向右上方挑出",
    "zh-CN": "自左下方起笔，由下往上快速向右上方挑出",
    "en": "Starts at the bottom-left and flicks rapidly upward toward the top-right"
  },
  "opt-q-f13-01-c": {
    "zh-TW": "兩筆皆寫成平行長豎線，如同片假名「リ（ri）」的並列直線",
    "zh-CN": "两笔皆写成平行长竖线，如同片假名「リ（ri）」的并列直线",
    "en": "Both strokes are written as parallel long vertical lines, like the side-by-side lines of Katakana 「リ (ri)」"
  },
  "opt-q-f13-01-d": {
    "zh-TW": "兩筆均為水平橫線，與片假名「ニ」完全相同",
    "zh-CN": "两笔均为水平横线，与片假名「ニ」完全相同",
    "en": "Both strokes are horizontal lines, identical to Katakana 「ニ」"
  },
  "opt-q-f13-02-a": {
    "zh-TW": "3 拍（ワ、イ、ン 各占 1 拍）",
    "zh-CN": "3 拍（ワ、イ、ン 各占 1 拍）",
    "en": "3 morae (ワ, イ, ン each occupy 1 mora)"
  },
  "opt-q-f13-02-b": {
    "zh-TW": "1 拍（因為英語 wine 只有一個音節）",
    "zh-CN": "1 拍（因为英语 wine 只有一个音节）",
    "en": "1 mora (because English \"wine\" has only one syllable)"
  },
  "opt-q-f13-02-c": {
    "zh-TW": "2 拍（因為末尾撥音「ン」不占拍數）",
    "zh-CN": "2 拍（因为末尾拨音「ン」不占拍数）",
    "en": "2 morae (because the trailing moraic nasal 「ン」 occupies no mora)"
  },
  "opt-q-f13-02-d": {
    "zh-TW": "4 拍（誤將長音與撥音各重複加倍計算）",
    "zh-CN": "4 拍（误将长音与拨音各重复加倍计算）",
    "en": "4 morae (mistakenly doubling both the long vowel and the moraic nasal)"
  },
  "opt-q-f13-04-a": {
    "zh-TW": "現代助詞「を」統一使用平假名表記，片假名「ヲ」日常極少使用，僅在特定古典引用或招牌設計中偶見",
    "zh-CN": "现代助词「を」统一使用平假名表记，片假名「ヲ」日常极少使用，仅在特定古典引用或招牌设计中偶见",
    "en": "The modern particle 「を」 is uniformly written in Hiragana; Katakana 「ヲ」 is rarely used in daily life, appearing occasionally only in classical quotes or signage designs"
  },
  "opt-q-f13-04-b": {
    "zh-TW": "現代所有外來語單字中，只要有字母 O 都必須強制寫成「ヲ」",
    "zh-CN": "现代所有外来语单词中，只要有字母 O 都必须强制写成「ヲ」",
    "en": "In all modern loanwords, any letter \"O\" must be mandatorily written as 「ヲ」"
  },
  "opt-q-f13-04-c": {
    "zh-TW": "「ヲ」的發音與「オ」完全不同，必須用力咬下唇發成英語 [v]",
    "zh-CN": "「ヲ」的发音与「オ」完全不同，必须用力咬下唇发成英语 [v]",
    "en": "「ヲ」 is pronounced completely differently from 「オ」 and requires biting the lower lip firmly to produce English [v]"
  },
  "opt-q-f13-04-d": {
    "zh-TW": "因為太罕見，所以已被日本政府從法律上正式永久廢除並禁止書寫",
    "zh-CN": "因为太罕见，所以已被日本政府从法律上正式永久废除并禁止书写",
    "en": "Because it is too rare, it has been legally and permanently abolished and banned from writing by the Japanese government"
  },
  "opt-q-f14-01-a": {
    "zh-TW": "長音符號「ー」獨立占據完整的 1 拍時長，將前一母音均勻延長",
    "zh-CN": "长音符号「ー」独立占据完整的 1 拍时长，将前一元音均匀延长",
    "en": "The long vowel mark 「ー」 independently occupies 1 full mora duration, evenly extending the preceding vowel"
  },
  "opt-q-f14-01-b": {
    "zh-TW": "長音符號「ー」只是裝飾性符號，發音時完全不占拍數",
    "zh-CN": "长音符号「ー」只是装饰性符号，发音时完全不占拍数",
    "en": "The long vowel mark 「ー」 is merely decorative and occupies zero morae when pronounced"
  },
  "opt-q-f14-01-c": {
    "zh-TW": "長音符號「ー」表示必須將舌頭捲起發出英語 /r/ 音",
    "zh-CN": "长音符号「ー」表示必须将舌头卷起发出英语 /r/ 音",
    "en": "The long vowel mark 「ー」 indicates curling the tongue to produce the English /r/ sound"
  },
  "opt-q-f14-01-d": {
    "zh-TW": "長音符號「ー」只能出現在句尾，單字中間絕對不可出現",
    "zh-CN": "长音符号「ー」只能出现在句尾，单词中间绝对不可出现",
    "en": "The long vowel mark 「ー」 can only appear at the end of a sentence and must never appear mid-word"
  },
  "opt-q-f14-02-a": {
    "zh-TW": "葡萄牙語（源自 pão）",
    "zh-CN": "葡萄牙语（源自 pão）",
    "en": "Portuguese (from pão)"
  },
  "opt-q-f14-02-b": {
    "zh-TW": "現代美式英語（源自 pan 平底鍋）",
    "zh-CN": "现代美式英语（源自 pan 平底锅）",
    "en": "Modern American English (from \"pan\", frying pan)"
  },
  "opt-q-f14-02-c": {
    "zh-TW": "俄語（源自 хлеб）",
    "zh-CN": "俄语（源自 хлеб）",
    "en": "Russian (from хлеб)"
  },
  "opt-q-f14-02-d": {
    "zh-TW": "阿拉伯語",
    "zh-CN": "阿拉伯语",
    "en": "Arabic"
  },
  "opt-q-f14-03-a": {
    "zh-TW": "4 拍（コ 1拍 + ー 1拍 + ヒ 1拍 + ー 1拍）",
    "zh-CN": "4 拍（コ 1拍 + ー 1拍 + ヒ 1拍 + ー 1拍）",
    "en": "4 morae (コ 1 mora + ー 1 mora + ヒ 1 mora + ー 1 mora)"
  },
  "opt-q-f14-03-b": {
    "zh-TW": "2 拍（因為只有兩個字母「コ」與「ヒ」發聲）",
    "zh-CN": "2 拍（因为只有两个字母「コ」与「ヒ」发声）",
    "en": "2 morae (because only the two characters 「コ」 and 「ヒ」 are voiced)"
  },
  "opt-q-f14-03-c": {
    "zh-TW": "1 拍（因為英語 coffee 只有一個重音）",
    "zh-CN": "1 拍（因为英语 coffee 只有一个重音）",
    "en": "1 mora (because English \"coffee\" has only one stress)"
  },
  "opt-q-f14-03-d": {
    "zh-TW": "6 拍（任意拖長）",
    "zh-CN": "6 拍（任意拖长）",
    "en": "6 morae (arbitrarily drawn out)"
  },
  "opt-q-f14-04-a": {
    "zh-TW": "除了標記外來語外，還廣泛應用於擬聲擬態詞、動植物日文名稱（標準和名）、視覺強調及特定人名地名",
    "zh-CN": "除了标记外来语外，还广泛应用于拟声拟态词、动植物日文名称（标准和名）、视觉强调及特定人名地名",
    "en": "Beyond marking loanwords, it is widely used for onomatopoeia/mimetic words, standard Japanese names of plants and animals (Wamei), visual emphasis, and specific personal or place names"
  },
  "opt-q-f14-04-b": {
    "zh-TW": "片假名只在非正式的私人日記中使用，公文與報紙嚴禁刊登",
    "zh-CN": "片假名只在非正式的私人日记中使用，公文与报纸严禁刊登",
    "en": "Katakana is used only in informal personal diaries and strictly banned from official documents and newspapers"
  },
  "opt-q-f14-04-c": {
    "zh-TW": "片假名只在小學生一年級教科書中出現，成年人完全不使用",
    "zh-CN": "片假名只在小学生一年级教科书中出现，成年人完全不使用",
    "en": "Katakana appears only in first-grade elementary school textbooks and is never used by adults"
  },
  "opt-q-f14-04-d": {
    "zh-TW": "片假名已經在電腦時代被羅馬字徹底淘汰替代",
    "zh-CN": "片假名已经在电脑时代被罗马字彻底淘汰替代",
    "en": "Katakana has been completely phased out and replaced by Romaji in the computer era"
  },
  "opt-q-f15-01-a": {
    "zh-TW": "濁音的子音階段伴隨聲帶閉合振動，清音的子音階段聲帶保持不振動（兩者後續接上的母音正常帶聲）",
    "zh-CN": "浊音的辅音阶段伴随声带闭合振动，清音的辅音阶段声带保持不振动（两者后续接上的元音正常带声）",
    "en": "Voiced consonants involve vocal fold closure and vibration during the consonant phase, whereas voiceless consonants keep the vocal folds un-vibrated during the consonant phase (the following vowel is voiced in both)"
  },
  "opt-q-f15-01-b": {
    "zh-TW": "清音必須全部送氣，濁音必須全部鼻音化",
    "zh-CN": "清音必须全部送气，浊音必须全部鼻音化",
    "en": "All voiceless sounds must be aspirated, and all voiced sounds must be nasalized"
  },
  "opt-q-f15-01-c": {
    "zh-TW": "清音只在詞首出現，濁音只在詞尾出現",
    "zh-CN": "清音只在词首出现，浊音只在词尾出现",
    "en": "Voiceless sounds only appear word-initially, and voiced sounds only appear word-finally"
  },
  "opt-q-f15-01-d": {
    "zh-TW": "濁音的音長是清音的兩倍，占 2 拍時間",
    "zh-CN": "浊音的音长是清音的两倍，占 2 拍时间",
    "en": "Voiced sounds are twice as long as voiceless sounds, occupying 2 morae"
  },
  "opt-q-f15-02-a": {
    "zh-TW": "は行（形成 ぱ、ぴ、ぷ、ぺ、ぽ）",
    "zh-CN": "は行（形成 ぱ、ぴ、ぷ、ぺ、ぽ）",
    "en": "Ha-row (forming ぱ, ぴ, ぷ, ぺ, ぽ)"
  },
  "opt-q-f15-02-b": {
    "zh-TW": "か行（形成 が、ぎ、ぐ、げ、ご）",
    "zh-CN": "か行（形成 が、ぎ、ぐ、げ、ご）",
    "en": "Ka-row (forming が, ぎ, ぐ, げ, ご)"
  },
  "opt-q-f15-02-c": {
    "zh-TW": "さ行",
    "zh-CN": "さ行",
    "en": "Sa-row"
  },
  "opt-q-f15-02-d": {
    "zh-TW": "母音あ行",
    "zh-CN": "元音あ行",
    "en": "The vowel あ-row"
  },
  "opt-q-f15-03-a": {
    "zh-TW": "兩者在現代標準語中已經完全同音（均為 [dʑi] 或 [ʑi]），聽覺上無任何差異",
    "zh-CN": "两者在现代标准语中已经完全同音（均为 [dʑi] 或 [ʑi]），听觉上无任何差异",
    "en": "Both are completely homophonous in modern standard Japanese (both [dʑi] or [ʑi]), with no auditory difference"
  },
  "opt-q-f15-03-b": {
    "zh-TW": "「じ」是舌尖齒音，「ぢ」是喉頭深處塞音",
    "zh-CN": "「じ」是舌尖齿音，「ぢ」是喉头深处塞音",
    "en": "\"じ\" is an apico-dental sound, while \"ぢ\" is a deep glottal stop"
  },
  "opt-q-f15-03-c": {
    "zh-TW": "「ぢ」只能出現在句尾，「じ」只能出現在句首",
    "zh-CN": "「ぢ」只能出现在句尾，「じ」只能出现在句首",
    "en": "\"ぢ\" can only appear at the end of a sentence, and \"じ\" only at the beginning"
  },
  "opt-q-f15-03-d": {
    "zh-TW": "兩者音調不同，「じ」永遠是一聲，「ぢ」永遠是四聲",
    "zh-CN": "两者音调不同，「じ」永远是一声，「ぢ」永远是四声",
    "en": "They differ in tone: \"じ\" is always first tone and \"ぢ\" is always fourth tone"
  },
  "opt-q-f15-04-a": {
    "zh-TW": "連濁現象（Rendaku）：複合詞後項詞首清音「か」轉變為濁音「が」",
    "zh-CN": "连浊现象（Rendaku）：复合词后项词首清音「か」转变为浊音「が」",
    "en": "Rendaku (sequential voicing): the initial voiceless \"か\" of the second compound element voices to \"が\""
  },
  "opt-q-f15-04-b": {
    "zh-TW": "母音無聲化現象：母音直接消失不發音",
    "zh-CN": "元音无声化现象：元音直接消失不发音",
    "en": "Vowel devoicing: the vowel drops out completely and is not pronounced"
  },
  "opt-q-f15-04-c": {
    "zh-TW": "促音化現象：中間被截斷停頓一拍",
    "zh-CN": "促音化现象：中间被截断停顿一拍",
    "en": "Gemination (sokuon): an abrupt stop/pause of one mora occurs in the middle"
  },
  "opt-q-f15-04-d": {
    "zh-TW": "外來語轉寫現象：從英語 letter 直接音譯而來",
    "zh-CN": "外来语转写现象：从英语 letter 直接音译而来",
    "en": "Loanword transcription: a direct phonetic transliteration from the English word \"letter\""
  },
  "opt-s-01-correct": {
    "zh-TW": "全詞共 3 拍。在「き」發出後，舌尖抵住上齒齦形成閉鎖並維持約 1 拍的阻斷時長（塞音閉鎖延長），隨後釋放發出「て」",
    "zh-CN": "全词共 3 拍。在「き」发出后，舌尖抵住上齿龈形成闭锁并维持约 1 拍的阻断时长（塞音闭锁延长），随后释放发出「て」",
    "en": "3 morae total. After \"き\", the tongue tip seals against the alveolar ridge for a 1-mora closure hold (prolonged stop occlusion) before releasing into \"て\""
  },
  "opt-s-01-distractor-1": {
    "zh-TW": "全詞總共只有 2 拍。促音只是一個連音連接符號，不佔據任何音韻拍數（Mora）時間長度",
    "zh-CN": "全词总共只有 2 拍。促音只是一个连音连接符号，不占据任何音韵拍数（Mora）时间长度",
    "en": "Only 2 morae total. Sokuon is merely a linking symbol and occupies no phonological mora duration"
  },
  "opt-s-01-distractor-2": {
    "zh-TW": "所有促音無論遇到任何子音，都必須完全屏住呼吸維持絕對靜音，不可有任何氣流通過",
    "zh-CN": "所有促音无论遇到任何辅音，都必须完全屏住呼吸维持绝对静音，不可有任何气流通过",
    "en": "Before any consonant, sokuon requires holding one's breath in absolute silence with zero airflow"
  },
  "opt-s-01-distractor-3": {
    "zh-TW": "遇到小「っ」必須發出清脆有聲的「tsu」聲響，全詞共 4 拍",
    "zh-CN": "遇到小「っ」必须发出清脆有声的「tsu」声响，全词共 4 拍",
    "en": "When encountering small \"っ\", you must clearly voice \"tsu\", making 4 morae in total"
  },
  "opt-s-02-correct": {
    "zh-TW": "全詞共 4 拍；其中第一個撥音「ん」受後續雙唇音「ぶ」同化雙唇閉合發為 [m]，兩處撥音各自佔滿 1 拍",
    "zh-CN": "全词共 4 拍；其中第一个拨音「ん」受后续双唇音「ぶ」同化双唇闭合发为 [m]，两处拨音各自占满 1 拍",
    "en": "4 morae total; the first moraic N (\"ん\") assimilates to the following bilabial \"ぶ\" with closed lips as [m], and each \"ん\" occupies 1 full mora"
  },
  "opt-s-02-distractor-1": {
    "zh-TW": "全詞只有 2 拍，撥音只是前面母音的鼻音附屬，不佔任何拍數",
    "zh-CN": "全词只有 2 拍，拨音只是前面元音的鼻音附属，不占任何拍数",
    "en": "Only 2 morae total; moraic N is just a nasal appendage of the preceding vowel and takes no mora count"
  },
  "opt-s-02-distractor-2": {
    "zh-TW": "撥音是絕對固定不變的單一音值，不受後續語音環境產生任何生理同化",
    "zh-CN": "拨音是绝对固定不变的单一音值，不受后续语音环境产生任何生理同化",
    "en": "Moraic N has a strictly fixed, invariant sound value and undergoes no articulatory assimilation from following sounds"
  },
  "opt-s-02-distractor-3": {
    "zh-TW": "只有句尾的「ん」才算拍數，詞中的「ん」直接被吞音省略",
    "zh-CN": "只有句尾的「ん」才算拍数，词中的「ん」直接被吞音省略",
    "en": "Only sentence-final \"ん\" counts as a mora; word-medial \"ん\" is swallowed and omitted"
  },
  "opt-q-f17-01-a": {
    "zh-TW": "2 拍（ほ 占 1 拍，撥音「ん」獨立占 1 拍）",
    "zh-CN": "2 拍（ほ 占 1 拍，拨音「ん」独立占 1 拍）",
    "en": "2 morae (\"ほ\" takes 1 mora, and moraic N \"ん\" independently takes 1 mora)"
  },
  "opt-q-f17-01-b": {
    "zh-TW": "1 拍（因為它只是一個單音節詞）",
    "zh-CN": "1 拍（因为它只是一个单音节词）",
    "en": "1 mora (because it is only a single-syllable word)"
  },
  "opt-q-f17-01-c": {
    "zh-TW": "0 拍（撥音不占任何時間）",
    "zh-CN": "0 拍（拨音不占任何时间）",
    "en": "0 morae (moraic N takes no time at all)"
  },
  "opt-q-f17-01-d": {
    "zh-TW": "3 拍（誤將撥音當作長音加鼻音重複計算）",
    "zh-CN": "3 拍（误将拨音当作长音加鼻音重复计算）",
    "en": "3 morae (mistakenly double-counting moraic N as a long vowel plus a nasal)"
  },
  "opt-q-f17-02-a": {
    "zh-TW": "因後續子音是雙唇音「ぽ（p）」，雙唇會自然閉合發出類似 [m] 的部位同化",
    "zh-CN": "因后续辅音是双唇音「ぽ（p）」，双唇会自然闭合发出类似 [m] 的部位同化",
    "en": "Because the following consonant is bilabial \"ぽ (p)\", the lips naturally close to produce a place-assimilated [m]-like sound"
  },
  "opt-q-f17-02-b": {
    "zh-TW": "舌尖用力頂住上齒齦，發成英語齒齦鼻音 [n]",
    "zh-CN": "舌尖用力顶住上齿龈，发成英语齿龈鼻音 [n]",
    "en": "The tongue tip presses firmly against the upper alveolar ridge to produce the English alveolar nasal [n]"
  },
  "opt-q-f17-02-c": {
    "zh-TW": "舌根抬起緊貼軟顎，發成軟顎鼻音 [ŋ]",
    "zh-CN": "舌根抬起紧贴软腭，发成软腭鼻音 [ŋ]",
    "en": "The tongue back raises tightly against the velum to produce the velar nasal [ŋ]"
  },
  "opt-q-f17-02-d": {
    "zh-TW": "聲帶完全停止振動，轉為無聲氣流",
    "zh-CN": "声带完全停止振动，转为无声气流",
    "en": "The vocal folds stop vibrating completely, turning into voiceless airflow"
  },
  "opt-q-f17-03-a": {
    "zh-TW": "撥音並非固定單一音值，而是會隨後續子音部位產生自然同化（如 [m]、[n]、[ŋ] 等）",
    "zh-CN": "拨音并非固定单一音值，而是会随后续辅音部位产生自然同化（如 [m]、[n]、[ŋ] 等）",
    "en": "Moraic N does not have a single fixed value; it naturally assimilates in place to the following consonant (e.g., [m], [n], [ŋ])"
  },
  "opt-q-f17-03-b": {
    "zh-TW": "撥音在任何情況下都必須強制發出唯一的固定英語 [n] 音標，絕不允許任何變化",
    "zh-CN": "拨音在任何情况下都必须强制发出唯一的固定英语 [n] 音标，绝不允许任何变化",
    "en": "Moraic N must always be pronounced strictly as the fixed English [n] with no variation allowed"
  },
  "opt-q-f17-03-c": {
    "zh-TW": "撥音只能在句首發音，出現在詞中時必須保持沉默",
    "zh-CN": "拨音只能在句首发音，出现在词中时必须保持沉默",
    "en": "Moraic N can only be pronounced at the start of a sentence and must remain silent inside words"
  },
  "opt-q-f17-03-d": {
    "zh-TW": "撥音與長音完全相同，只是一條水平橫線",
    "zh-CN": "拨音与长音完全相同，只是一条水平横线",
    "en": "Moraic N is identical to a long vowel mark—just a horizontal line"
  },
  "opt-q-f17-04-a": {
    "zh-TW": "軟顎部位（舌後部隆起貼近軟顎，發出類似 [ŋ] 的軟顎鼻音）",
    "zh-CN": "软腭部位（舌后部隆起贴近软腭，发出类似 [ŋ] 的软腭鼻音）",
    "en": "Velar position (the back of the tongue rises toward the soft palate, producing a velar nasal like [ŋ])"
  },
  "opt-q-f17-04-b": {
    "zh-TW": "雙唇緊閉（發出類似 [m] 的雙唇音）",
    "zh-CN": "双唇紧闭（发出类似 [m] 的双唇音）",
    "en": "Bilabial closure (lips pressed together, producing a bilabial sound like [m])"
  },
  "opt-q-f17-04-c": {
    "zh-TW": "舌尖緊貼上門齒背",
    "zh-CN": "舌尖紧贴上门齿背",
    "en": "Tongue tip pressed against the back of the upper front teeth"
  },
  "opt-q-f17-04-d": {
    "zh-TW": "氣流由舌身兩側漏出發成邊音",
    "zh-CN": "气流由舌身两侧漏出发成边音",
    "en": "Airflow escapes along both sides of the tongue to form a lateral sound"
  },
  "opt-q-f18-01-a": {
    "zh-TW": "整個拗音組合（大假名＋小假名）嚴格只占據 1 拍（1 Mora）的時長",
    "zh-CN": "整个拗音组合（大假名＋小假名）严格只占据 1 拍（1 Mora）的时长",
    "en": "The entire yōon combination (full-size kana + small kana) strictly occupies only 1 mora in duration"
  },
  "opt-q-f18-01-b": {
    "zh-TW": "因為有兩個假名字元，所以必須強制占據 2 拍時長",
    "zh-CN": "因为有两个假名字符，所以必须强制占据 2 拍时长",
    "en": "Because there are two kana characters, it must take 2 morae in duration"
  },
  "opt-q-f18-01-c": {
    "zh-TW": "時長取決於大字假名，小字「ゃ」不發音純屬裝飾",
    "zh-CN": "时长取决于大字假名，小字「ゃ」不发音纯属装饰",
    "en": "Duration depends on the full-size kana; the small \"ゃ\" is silent and purely decorative"
  },
  "opt-q-f18-01-d": {
    "zh-TW": "拗音只能在片假名外來語中出現，平假名中嚴禁使用",
    "zh-CN": "拗音只能在片假名外来语中出现，平假名中严禁使用",
    "en": "Yōon can only appear in katakana loanwords and is strictly prohibited in hiragana"
  },
  "opt-q-f18-02-a": {
    "zh-TW": "「きや」是由兩個大字組成的 2 拍詞彙，而「きゃ」是單一拗音組合的 1 拍音節",
    "zh-CN": "「きや」是由两个大字组成的 2 拍词汇，而「きゃ」是单一拗音组合的 1 拍音节",
    "en": "\"きや\" (kiya) is a 2-mora word of two full-size kana, whereas \"きゃ\" (kya) is a single 1-mora contracted yōon syllable"
  },
  "opt-q-f18-02-b": {
    "zh-TW": "兩者讀音與拍數完全相同，沒有任何區別",
    "zh-CN": "两者读音与拍数完全相同，没有任何区别",
    "en": "Both have the exact same pronunciation and mora count with no difference"
  },
  "opt-q-f18-02-c": {
    "zh-TW": "「きや」是標準語讀法，「きゃ」是古代關西方言讀法",
    "zh-CN": "「きや」是标准语读法，「きゃ」是古代关西方言读法",
    "en": "\"きや\" is the standard reading, while \"きゃ\" is an archaic Kansai dialect reading"
  },
  "opt-q-f18-02-d": {
    "zh-TW": "兩者發音完全相同，書寫時大小字可以任意混用",
    "zh-CN": "两者发音完全相同，书写时大小字可以任意混用",
    "en": "Both sound identical, and full-size and small kana can be used interchangeably in writing"
  },
  "opt-q-f18-03-a": {
    "zh-TW": "小假名高度與寬度約為正常假名的二分之一（面積約 1/4），橫排時書寫在右下方",
    "zh-CN": "小假名高度与宽度约为正常假名的二分之一（面积约 1/4），横排时书写在右下方",
    "en": "Small kana are about half the height and width of normal kana (roughly 1/4 the area), written at the bottom-right in horizontal text"
  },
  "opt-q-f18-03-b": {
    "zh-TW": "小假名與大假名尺寸完全一模一樣，僅靠書寫深淺區分",
    "zh-CN": "小假名与大假名尺寸完全一模一样，仅靠书写深浅区分",
    "en": "Small kana are the exact same size as full-size kana, distinguished only by stroke darkness"
  },
  "opt-q-f18-03-c": {
    "zh-TW": "橫排時必須置於大假名的正上方，直排時置於正左方",
    "zh-CN": "横排时必须置于大假名的正上方，竖排时置于正左方",
    "en": "They must be placed directly above the full-size kana in horizontal text and directly to the left in vertical text"
  },
  "opt-q-f18-03-d": {
    "zh-TW": "手寫時可以完全忽略小假名，只寫大字即可",
    "zh-CN": "手写时可以完全忽略小假名，只写大字即可",
    "en": "When handwriting, you can completely omit small kana and write only the full-size characters"
  },
  "opt-q-f18-04-a": {
    "zh-TW": "2 拍（きょ 占 1 拍，長音「う」占 1 拍）",
    "zh-CN": "2 拍（きょ 占 1 拍，长音「う」占 1 拍）",
    "en": "2 morae (\"きょ\" takes 1 mora, and long vowel \"う\" takes 1 mora)"
  },
  "opt-q-f18-04-b": {
    "zh-TW": "3 拍（き 1拍 + よ 1拍 + う 1拍）",
    "zh-CN": "3 拍（き 1拍 + よ 1拍 + う 1拍）",
    "en": "3 morae (ki 1 mora + yo 1 mora + u 1 mora)"
  },
  "opt-q-f18-04-c": {
    "zh-TW": "1 拍（長音不占時間）",
    "zh-CN": "1 拍（长音不占时间）",
    "en": "1 mora (long vowels take no duration)"
  },
  "opt-q-f18-04-d": {
    "zh-TW": "4 拍（誤將拗音算 2 拍加上長音算 2 拍）",
    "zh-CN": "4 拍（误将拗音算 2 拍加上长音算 2 拍）",
    "en": "4 morae (mistakenly counting yōon as 2 morae plus the long vowel as 2 morae)"
  },
  "opt-c-01-correct": {
    "zh-TW": "「シ」的前兩點呈縱向垂直排列，第三筆由左下向右上「挑筆」；「ツ」的前兩點呈橫向水平排列，第三筆由右上向左下「撇筆」",
    "zh-CN": "「シ」的前两点呈纵向垂直排列，第三笔由左下向右上「提笔」；「ツ」的前两点呈横向水平排列，第三笔由右上向左下「撇笔」",
    "en": "In \"シ\" (shi), the first two dots align vertically and stroke 3 flicks upward from bottom-left to top-right; in \"ツ\" (tsu), the first two dots align horizontally and stroke 3 slashes downward from top-right to bottom-left"
  },
  "opt-c-01-distractor-1": {
    "zh-TW": "兩者僅是筆劃粗細不同，筆順與起筆位置完全相同",
    "zh-CN": "两者仅是笔画粗细不同，笔顺与起笔位置完全相同",
    "en": "They differ only in stroke thickness; their stroke order and starting positions are identical"
  },
  "opt-c-01-distractor-2": {
    "zh-TW": "「シ」由右上方向左下方重重撇落，而「ツ」由下往上輕挑",
    "zh-CN": "「シ」由右上方往左下方重重撇落，而「ツ」由下往上轻挑",
    "en": "\"シ\" slashes heavily downward from top-right to bottom-left, while \"ツ\" flicks lightly upward from bottom to top"
  },
  "opt-c-01-distractor-3": {
    "zh-TW": "「ツ」最後一筆的尾端必須強制向上勾起呈現反彈",
    "zh-CN": "「ツ」最后一笔的尾端必须强制向上勾起呈现反弹",
    "en": "The tail of the final stroke of \"ツ\" must hook sharply upward with a rebound"
  },
  "opt-c-02-correct": {
    "zh-TW": "片假名撥音「ン」，第一點角度較平緩，第二筆由左下向右上快速挑筆出鋒",
    "zh-CN": "片假名拨音「ン」，第一点角度较平缓，第二笔由左下向右上快速提笔出锋",
    "en": "Katakana moraic N \"ン\": the first dot has a flatter angle, and the second stroke sweeps swiftly upward from bottom-left to top-right"
  },
  "opt-c-02-distractor-1": {
    "zh-TW": "片假名「ソ」，第一點垂直直立，第二筆從右上方向左下方強烈俯衝",
    "zh-CN": "片假名「ソ」，第一点垂直直立，第二笔从右上方往左下方强烈俯冲",
    "en": "Katakana \"ソ\" (so): the first dot stands upright, and the second stroke plunges downward from top-right to bottom-left"
  },
  "opt-c-02-distractor-2": {
    "zh-TW": "平假名「ん」，需使用圓潤的曲線寫出兩座連綿山丘",
    "zh-CN": "平假名「ん」，需使用圆润的曲线写出两座连绵山丘",
    "en": "Hiragana \"ん\": written with smooth curves forming two connected hills"
  },
  "opt-c-02-distractor-3": {
    "zh-TW": "片假名長音符號「ー」，只需在中間拉出一條橫線",
    "zh-CN": "片假名长音符号「ー」，只需在中间拉出一条横线",
    "en": "Katakana prolonged sound mark \"ー\": simply draw a horizontal line across the middle"
  },
  "opt-q-f20-01-a": {
    "zh-TW": "音高的起伏轉換（高音與低音的頻率差別，Pitch Accent）",
    "zh-CN": "音高的起伏转换（高音与低音的频率差别，Pitch Accent）",
    "en": "Pitch rise and fall transitions (frequency contrast between high and low pitch, i.e., Pitch Accent)"
  },
  "opt-q-f20-01-b": {
    "zh-TW": "音量的大聲與小聲（強弱重音，Stress Accent）",
    "zh-CN": "音量的大声与小声（强弱重音，Stress Accent）",
    "en": "Loudness vs. softness of volume (Stress Accent)"
  },
  "opt-q-f20-01-c": {
    "zh-TW": "說話速度的任意忽快忽慢",
    "zh-CN": "说话速度的任意忽快忽慢",
    "en": "Arbitrary speeding up and slowing down of speech rate"
  },
  "opt-q-f20-01-d": {
    "zh-TW": "音節的長度是否被刻意拉長三倍",
    "zh-CN": "音节的长度是否被刻意拉长三倍",
    "en": "Whether a syllable is deliberately stretched to three times its length"
  },
  "opt-q-f20-02-a": {
    "zh-TW": "雨（天上下雨 🌧️）",
    "zh-CN": "雨（天上下雨 🌧️）",
    "en": "Rain (雨, falling from the sky 🌧️)"
  },
  "opt-q-f20-02-b": {
    "zh-TW": "飴（含在嘴裡的糖果 🍬）",
    "zh-CN": "飴（含在嘴里的糖果 🍬）",
    "en": "Candy (飴, sweets in the mouth 🍬)"
  },
  "opt-q-f20-02-c": {
    "zh-TW": "天空中的星星 ✨",
    "zh-CN": "天空中的星星 ✨",
    "en": "Stars in the sky ✨"
  },
  "opt-q-f20-02-d": {
    "zh-TW": "盛開的花朵 🌸",
    "zh-CN": "盛开的花朵 🌸",
    "en": "Blooming flowers 🌸"
  },
  "opt-q-f20-03-a": {
    "zh-TW": "常示為低起後升高；詞內沒有詞彙重音核引發的下降，接助詞時也不出現尾高型那種詞彙性下降",
    "zh-CN": "常示为低起后升高；词内没有词汇重音核引发的下降，接助词时也不出现尾高型那种词汇性下降",
    "en": "Commonly modeled as starting low and rising; there is no lexical accent-kernel drop within the word, nor an odaka-type lexical drop onto a following particle"
  },
  "opt-q-f20-03-b": {
    "zh-TW": "第 1 拍高，後續所有拍驟降為低（誤將平板型與頭高型混淆）",
    "zh-CN": "第 1 拍高，后续所有拍骤降为低（误将平板型与头高型混淆）",
    "en": "Mora 1 is high and all following morae drop sharply to low (confusing heiban with atamadaka)"
  },
  "opt-q-f20-03-c": {
    "zh-TW": "後接助詞時音高必須出現詞彙性驟降",
    "zh-CN": "后接助词时音高必须出现词汇性骤降",
    "en": "Pitch must undergo a lexical sharp drop when followed by a particle"
  },
  "opt-q-f20-03-d": {
    "zh-TW": "第 1 拍與第 2 拍皆為低音，至第 3 拍才突然拔高（依本課普通拍模型）",
    "zh-CN": "第 1 拍与第 2 拍皆为低音，至第 3 拍才突然拔高（依本课普通拍模型）",
    "en": "Both mora 1 and mora 2 are low, rising suddenly only at mora 3 (in this lesson's ordinary-mora model)"
  },
  "opt-q-f20-04-a": {
    "zh-TW": "在單詞後面加上助詞（如 が/を）一起念：尾高型的助詞會驟降為低音，平板型助詞維持高音",
    "zh-CN": "在单词后面加上助词（如 が/を）一起念：尾高型的助词会骤降为低音，平板型助词维持高音",
    "en": "Pronounce the word together with a following particle (such as が/を): in odaka, the particle drops sharply to low, while in heiban it stays high"
  },
  "opt-q-f20-04-b": {
    "zh-TW": "單獨念誦時放大音量，看哪個單詞聽起來比較響亮",
    "zh-CN": "单独念诵时放大音量，看哪个单词听起来比较响亮",
    "en": "Say each word louder in isolation and see which sounds more forceful"
  },
  "opt-q-f20-04-c": {
    "zh-TW": "將單詞的所有母音全部無聲化進行耳語測試",
    "zh-CN": "将单词的所有元音全部无声化进行耳语测试",
    "en": "Devoice all vowels in the word and test by whispering"
  },
  "opt-q-f20-04-d": {
    "zh-TW": "只看假名文字的筆劃多寡來推斷重音核位置",
    "zh-CN": "只看假名文字的笔画多寡来推断重音核位置",
    "en": "Infer the accent kernel position solely from the number of strokes in the kana characters"
  },
  "opt-q-f21-01-a": {
    "zh-TW": "kitte（雙寫子音 t 自動產生小促音「っ」）",
    "zh-CN": "kitte（双写辅音 t 自动产生小促音「っ」）",
    "en": "kitte (doubling the consonant \"t\" automatically produces small sokuon \"っ\")"
  },
  "opt-q-f21-01-b": {
    "zh-TW": "kixtsute（必須先手動輸入小っ再輸入te）",
    "zh-CN": "kixtsute（必须先手动输入小っ再输入te）",
    "en": "kixtsute (manually typing small \"っ\" first and then \"te\")"
  },
  "opt-q-f21-01-c": {
    "zh-TW": "kite（只打一個 t）",
    "zh-CN": "kite（只打一个 t）",
    "en": "kite (typing only a single \"t\")"
  },
  "opt-q-f21-01-d": {
    "zh-TW": "ki-tsu-te（直接打大字 つ）",
    "zh-CN": "ki-tsu-te（直接打大字 つ）",
    "en": "ki-tsu-te (typing full-size \"つ\" directly)"
  },
  "opt-q-f21-02-a": {
    "zh-TW": "若只輸入 konya，輸入法會將 n 與 ya 拼合成平假名「こにゃ」，以 nn（或相容分隔碼如 n'）可確保撥音「ん」獨立轉換",
    "zh-CN": "若只输入 konya，输入法会将 n 与 ya 拼合成平假名「こにゃ」，以 nn（或相容分隔码如 n'）可确保拨音「ん」独立转换",
    "en": "Typing \"konya\" causes the IME to merge \"n\" and \"ya\" into \"こにゃ\"; using \"nn\" (or a compatible separator like \"n'\") keeps moraic N \"ん\" separate"
  },
  "opt-q-f21-02-b": {
    "zh-TW": "直接在 n 後面加上空白鍵：打完 kon 先按一次空白鍵就能當作撥音與後續的 ya 自動分開",
    "zh-CN": "直接在 n 后面加上空格键：打完 kon 先按一次空格键就能当作拨音与后续的 ya 自动分开",
    "en": "Press Space right after \"n\": hitting Space after \"kon\" turns it into moraic N and separates it from \"ya\""
  },
  "opt-q-f21-02-c": {
    "zh-TW": "在子音前補入長音符號變成 ko-nya，輸入法就能把「ん」與後面的 y 隔開",
    "zh-CN": "在辅音前补入长音符号变成 ko-nya，输入法就能把「ん」与后面的 y 隔开",
    "en": "Insert a hyphen before the consonant as \"ko-nya\" so the IME separates \"ん\" from \"y\""
  },
  "opt-q-f21-02-d": {
    "zh-TW": "只敲 konya 會自動將全句切換為片假名模式",
    "zh-CN": "只敲 konya 会自动将全句切换为片假名模式",
    "en": "Typing \"konya\" automatically switches the entire sentence into katakana mode"
  },
  "opt-q-f21-03-a": {
    "zh-TW": "x 或 l（如 xa -> ぁ，xtsu / ltsu -> っ）",
    "zh-CN": "x 或 l（如 xa -> ぁ，xtsu / ltsu -> っ）",
    "en": "x or l (e.g., xa -> ぁ, xtsu / ltsu -> っ)"
  },
  "opt-q-f21-03-b": {
    "zh-TW": "Shift 或 CapsLock 大寫鎖定鍵",
    "zh-CN": "Shift 或 CapsLock 大写锁定键",
    "en": "Shift or CapsLock key"
  },
  "opt-q-f21-03-c": {
    "zh-TW": "s（代表 small）作為前綴（如打 sa 想生出小「ぁ」）",
    "zh-CN": "s（代表 small）作为前缀（如打 sa 想生出小「ぁ」）",
    "en": "\"s\" (for small) as a prefix (e.g., typing \"sa\" to get small \"ぁ\")"
  },
  "opt-q-f21-03-d": {
    "zh-TW": "連續輸入兩次相同母音或加括號（如打 aa 想得到小「ぁ」）",
    "zh-CN": "连续输入两次相同元音或加括号（如打 aa 想得到小「ぁ」）",
    "en": "Typing the same vowel twice or adding parentheses (e.g., \"aa\" to get small \"ぁ\")"
  },
  "opt-q-f21-04-a": {
    "zh-TW": "按「空白鍵（Space）」轉換漢字，按「Enter 鍵」鎖定確認",
    "zh-CN": "按「空格键（Space）」转换汉字，按「Enter 键」锁定确认",
    "en": "Press \"Space\" to convert kanji candidates and \"Enter\" to confirm"
  },
  "opt-q-f21-04-b": {
    "zh-TW": "按「Backspace」轉換漢字，按「Escape」鎖定確認",
    "zh-CN": "按「Backspace」转换汉字，按「Escape」锁定确认",
    "en": "Press \"Backspace\" to convert kanji candidates and \"Escape\" to confirm"
  },
  "opt-q-f21-04-c": {
    "zh-TW": "按「Backspace」鍵變換候選漢字",
    "zh-CN": "按「Backspace」键变换候选汉字",
    "en": "Press \"Backspace\" to cycle through kanji candidates"
  },
  "opt-q-f21-04-d": {
    "zh-TW": "按「Caps Lock」大寫鎖定鍵確認輸入",
    "zh-CN": "按「Caps Lock」大写锁定键确认输入",
    "en": "Press \"Caps Lock\" to confirm the input"
  },
  "opt-q-f22-01-a": {
    "zh-TW": "專注聆聽母語音訊，在其開口後嘴部如影子般即時同步跟隨發聲，不依賴文字稿進行聽覺與發音神經閉環訓練",
    "zh-CN": "专注聆听母语音频，在其开口后嘴部如影子般即时同步跟随发声，不依赖文字稿进行听觉与发音神经闭环训练",
    "en": "Listen intently to native audio and vocalize right behind it like a shadow without a text script, training the auditory-articulatory neural loop"
  },
  "opt-q-f22-01-b": {
    "zh-TW": "等整篇長文完全放完 10 分鐘後，憑記憶背誦全文",
    "zh-CN": "等整篇长文完全放完 10 分钟后，凭记忆背诵全文",
    "en": "Wait 10 minutes after the entire long passage finishes, then recite it from memory"
  },
  "opt-q-f22-01-c": {
    "zh-TW": "每聽完一個假名就按暫停，先在筆記本抄滿整行假名與羅馬字拼音後才開始朗讀",
    "zh-CN": "每听完一个假名就按暂停，先在笔记本抄满整行假名与罗马字拼音后才开始朗读",
    "en": "Pause after every kana, copy full lines of kana and romaji into a notebook, and only then read aloud"
  },
  "opt-q-f22-01-d": {
    "zh-TW": "將日文音訊翻譯為母語中文後，同步用中文口譯輸出",
    "zh-CN": "将日文音频翻译为母语中文后，同步用中文口译输出",
    "en": "Translate the Japanese audio into native Chinese and output simultaneous Chinese interpretation"
  },
  "opt-q-f22-02-a": {
    "zh-TW": "5 拍（ko、n、ni、chi、wa 每一個拍長度均勻相等）",
    "zh-CN": "5 拍（ko、n、ni、chi、wa 每一个拍长度均匀相等）",
    "en": "5 morae (ko, n, ni, chi, wa — each mora is equal in duration)"
  },
  "opt-q-f22-02-b": {
    "zh-TW": "4 拍（誤將撥音與長母音壓縮為 4 個音節）",
    "zh-CN": "4 拍（误将拨音与长元音压缩为 4 个音节）",
    "en": "4 morae (mistakenly compressing moraic N and vowels into 4 syllables)"
  },
  "opt-q-f22-02-c": {
    "zh-TW": "3 拍（誤以三個詞彙單位計拍）",
    "zh-CN": "3 拍（误以三个词汇单位计拍）",
    "en": "3 morae (mistakenly counting by three lexical units)"
  },
  "opt-q-f22-02-d": {
    "zh-TW": "1 拍（誤將整句寒暄視為單一瞬發感嘆音）",
    "zh-CN": "1 拍（误将整句寒暄视为单一瞬发感叹音）",
    "en": "1 mora (mistakenly treating the whole greeting as a single interjection)"
  },
  "opt-q-f22-03-a": {
    "zh-TW": "切換為慢速音軌（如 0.8x）或先進行一輪「看稿同步小聲朗讀」，熟悉口型轉換後再挑戰無稿常速",
    "zh-CN": "切换为慢速音轨（如 0.8x）或先进行一轮「看稿同步小声朗读」，熟悉口型转换后再挑战无稿常速",
    "en": "Switch to a slower track (e.g., 0.8x) or do a round of quiet script-assisted shadowing first, then attempt script-free normal speed"
  },
  "opt-q-f22-03-b": {
    "zh-TW": "立刻將音檔加速調至 1.5x–2.0x 倍速硬跟，認為越快就能練好發音",
    "zh-CN": "立刻将音频加速调至 1.5x–2.0x 倍速硬跟，认为越快就能练好发音",
    "en": "Immediately speed up the audio to 1.5x–2.0x and force yourself to keep up, assuming faster builds better pronunciation"
  },
  "opt-q-f22-03-c": {
    "zh-TW": "全程完全不開口也不聽音檔，只反覆默唸羅馬字筆記直到背起來",
    "zh-CN": "全程完全不开口也不听音频，只反复默念罗马字笔记直到背起来",
    "en": "Never speak aloud or listen to audio; just silently recite romaji notes until memorized"
  },
  "opt-q-f22-03-d": {
    "zh-TW": "一開始就關閉字幕並強迫自己全程盲跟長難句，遇到卡頓也不切換慢速音軌",
    "zh-CN": "一开始就关闭字幕并强迫自己全程盲跟长难句，遇到卡顿也不切换慢速音轨",
    "en": "Turn off captions from the start and force blind shadowing on long difficult sentences without ever switching to slower audio"
  },
  "opt-q-f22-04-a": {
    "zh-TW": "平穩微降，詞尾「す（su）」的母音自然弱化收斂，展現禮貌莊重感",
    "zh-CN": "平稳微降，词尾「す（su）」的元音自然弱化收敛，展现礼貌庄重感",
    "en": "Smooth and gently falling, with the vowel of final \"す (su)\" naturally devoicing/softening to convey polite composure"
  },
  "opt-q-f22-04-b": {
    "zh-TW": "語末必須強烈向上挑高三度，讀成疑問句句調",
    "zh-CN": "语末必须强烈向上挑高三度，读成疑问句句调",
    "en": "The end must rise sharply by three degrees like an interrogative question contour"
  },
  "opt-q-f22-04-c": {
    "zh-TW": "每個音節音量漸次增強，至最後一個字達到最大聲",
    "zh-CN": "每个音节音量渐次增强，至最后一个字达到最大声",
    "en": "Volume increases steadily on each syllable, peaking at the loudest on the final character"
  },
  "opt-q-f22-04-d": {
    "zh-TW": "必須發出英語的顫舌捲舌音",
    "zh-CN": "必须发出英语的颤舌卷舌音",
    "en": "You must produce an English trilled or retroflex R sound"
  },
  "opt-q-f23-01-a": {
    "zh-TW": "でぐち（出口，de-gu-chi）",
    "zh-CN": "でぐち（出口，de-gu-chi）",
    "en": "でぐち (出口 / exit, de-gu-chi)"
  },
  "opt-q-f23-01-b": {
    "zh-TW": "いりぐち（入口，i-ri-gu-chi）",
    "zh-CN": "いりぐち（入口，i-ri-gu-chi）",
    "en": "いりぐち (入口 / entrance, i-ri-gu-chi)"
  },
  "opt-q-f23-01-c": {
    "zh-TW": "のりば（乘車處，no-ri-ba）",
    "zh-CN": "のりば（乘车处，no-ri-ba）",
    "en": "のりば (boarding area, no-ri-ba)"
  },
  "opt-q-f23-01-d": {
    "zh-TW": "のりかえ（轉乘指示，no-ri-ka-e）",
    "zh-CN": "のりかえ（换乘指示，no-ri-ka-e）",
    "en": "のりかえ (transfer signage, no-ri-ka-e)"
  },
  "opt-q-f23-02-a": {
    "zh-TW": "これをください（或 これをおねがいします）",
    "zh-CN": "これをください（或 これをおねがいします）",
    "en": "これをください (or これをおねがいします)"
  },
  "opt-q-f23-02-b": {
    "zh-TW": "これだ！（缺乏禮貌請求句尾）",
    "zh-CN": "これだ！（缺乏礼貌请求句尾）",
    "en": "これだ! (lacks a polite request ending)"
  },
  "opt-q-f23-02-c": {
    "zh-TW": "ごちそうさまでした（餐後致謝）",
    "zh-CN": "ごちそうさまでした（餐后致谢）",
    "en": "ごちそうさまでした (thank you for the meal afterward)"
  },
  "opt-q-f23-02-d": {
    "zh-TW": "いくらですか（請問多少錢）",
    "zh-CN": "いくらですか（请问多少钱）",
    "en": "いくらですか (how much is this?)"
  },
  "opt-q-f23-03-a": {
    "zh-TW": "はじめまして（初次見面，ha-ji-me-ma-shi-te）",
    "zh-CN": "はじめまして（初次见面，ha-ji-me-ma-shi-te）",
    "en": "はじめまして (nice to meet you, ha-ji-me-ma-shi-te)"
  },
  "opt-q-f23-03-b": {
    "zh-TW": "おやすみなさい（晚安好夢）",
    "zh-CN": "おやすみなさい（晚安好梦）",
    "en": "おやすみなさい (good night)"
  },
  "opt-q-f23-03-c": {
    "zh-TW": "いただきます（開動了）",
    "zh-CN": "いただきます（开动了）",
    "en": "いただきます (said before eating a meal)"
  },
  "opt-q-f23-03-d": {
    "zh-TW": "ごちそうさまでした（吃飽了謝謝招待）",
    "zh-CN": "ごちそうさまでした（吃饱了谢谢招待）",
    "en": "ごちそうさまでした (thank you for the meal)"
  },
  "opt-q-f23-04-a": {
    "zh-TW": "きっぷ（ki-p-pu，切符）",
    "zh-CN": "きっぷ（ki-p-pu，切符）",
    "en": "きっぷ (ki-p-pu, 切符 / ticket)"
  },
  "opt-q-f23-04-b": {
    "zh-TW": "きって（ki-t-te，切手）",
    "zh-CN": "きって（ki-t-te，切手）",
    "en": "きって (ki-t-te, 切手 / postage stamp)"
  },
  "opt-q-f23-04-c": {
    "zh-TW": "きつて（ki-tsu-te，未縮小的全形大字）",
    "zh-CN": "きつて（ki-tsu-te，未缩小的全角大字）",
    "en": "きつて (ki-tsu-te, with unshrunk full-size つ)"
  },
  "opt-q-f23-04-d": {
    "zh-TW": "のりば（乘車處月台指標，no-ri-ba）",
    "zh-CN": "のりば（乘车处站台标识，no-ri-ba）",
    "en": "のりば (boarding platform sign, no-ri-ba)"
  },
  "opt-q-f24-hir-01-d": {
    "zh-TW": "ア、イ、ウ、エ、オ（片假名字形）",
    "zh-CN": "ア、イ、ウ、エ、オ（片假名字形）",
    "en": "ア, イ, ウ, エ, オ (katakana glyphs)"
  },
  "opt-q-f24-hir-02-a": {
    "zh-TW": "「幾」的草書字形",
    "zh-CN": "「幾」的草书字形",
    "en": "Cursive form of the kanji 「幾」"
  },
  "opt-q-f24-hir-02-b": {
    "zh-TW": "「安」的楷書字形",
    "zh-CN": "「安」的楷书字形",
    "en": "Regular-script form of the kanji 「安」"
  },
  "opt-q-f24-hir-02-c": {
    "zh-TW": "「天」的隸書字形",
    "zh-CN": "「天」的隶书字形",
    "en": "Clerical-script form of the kanji 「天」"
  },
  "opt-q-f24-hir-02-d": {
    "zh-TW": "「木」的甲骨文",
    "zh-CN": "「木」的甲骨文",
    "en": "Oracle-bone script of 「木」"
  },
  "opt-q-f24-hir-05-a": {
    "zh-TW": "由上而下、由左至右，維持筆畫氣韻連貫（氣脈不斷）",
    "zh-CN": "由上而下、由左至右，维持笔画气韵连贯（气脉不断）",
    "en": "Top-to-bottom and left-to-right, maintaining continuous calligraphic flow across strokes"
  },
  "opt-q-f24-hir-05-b": {
    "zh-TW": "遇到橫劃與豎劃交叉時，一律先寫垂直豎劃，後寫水平橫劃",
    "zh-CN": "遇到横画与竖画交叉时，一律先写垂直竖画，后写水平横画",
    "en": "When horizontal and vertical strokes intersect, always write the vertical stroke first and the horizontal stroke second"
  },
  "opt-q-f24-hir-05-c": {
    "zh-TW": "所有假名都必須嚴格一筆連寫到底，中間不可有任何提筆",
    "zh-CN": "所有假名都必须严格一笔连写到底，中间不可有任何提笔",
    "en": "Every kana must be written strictly in a single unbroken stroke without ever lifting the pen"
  },
  "opt-q-f24-hir-05-d": {
    "zh-TW": "所有弧筆一律由右向左反向逆推收筆",
    "zh-CN": "所有弧笔一律由右向左反向逆推收笔",
    "en": "All curved strokes must be drawn backward from right to left"
  },
  "opt-q-f24-kat-03-a": {
    "zh-TW": "表示將前一個假名的母音延長整整 1 拍時長（與前音合計為 2 拍）",
    "zh-CN": "表示将前一个假名的元音延长整整 1 拍时长（与前音合计为 2 拍）",
    "en": "Extends the preceding kana's vowel by 1 full mora (totaling 2 morae together with the preceding kana)"
  },
  "opt-q-f24-kat-03-b": {
    "zh-TW": "表示該假名必須發成英語捲舌 /r/ 音",
    "zh-CN": "表示该假名必须发成英语卷舌 /r/ 音",
    "en": "Indicates that the kana must be pronounced with an English rhotic /r/"
  },
  "opt-q-f24-kat-03-c": {
    "zh-TW": "表示必須將前一個假名讀作促音停頓一拍",
    "zh-CN": "表示必须将前一个假名读作促音停顿一拍",
    "en": "Indicates that the preceding kana must be read with a 1-mora sokuon stop"
  },
  "opt-q-f24-kat-03-d": {
    "zh-TW": "表示此處音高必須驟降至極低點",
    "zh-CN": "表示此处音高必须骤降至极低点",
    "en": "Indicates that pitch must drop sharply to its lowest point here"
  },
  "opt-q-f24-spe-01-a": {
    "zh-TW": "促使聲帶產生實質閉合振動（清音變為帶聲濁音）",
    "zh-CN": "促使声带产生实质闭合振动（清音变为带声浊音）",
    "en": "Causes vocal fold vibration (turning a voiceless sound into a voiced consonant)"
  },
  "opt-q-f24-spe-01-b": {
    "zh-TW": "表示該假名必須讀作強烈噴氣的送氣清音 [kʰ, tʰ, pʰ]",
    "zh-CN": "表示该假名必须读作强烈喷气的送气清音 [kʰ, tʰ, pʰ]",
    "en": "Indicates the kana must be pronounced as a strongly aspirated voiceless stop [kʰ, tʰ, pʰ]"
  },
  "opt-q-f24-spe-01-c": {
    "zh-TW": "表示這個音必須讀作英語的鼻塞感",
    "zh-CN": "表示这个音必须读作英语的鼻塞感",
    "en": "Indicates the sound must be pronounced with an English nasal quality"
  },
  "opt-q-f24-spe-01-d": {
    "zh-TW": "表示該假名必須讀成英語的咬舌擦音 [θ]",
    "zh-CN": "表示该假名必须读成英语的咬舌擦音 [θ]",
    "en": "Indicates the kana must be pronounced as the English interdental fricative [θ]"
  },
  "opt-q-f24-spe-02-a": {
    "zh-TW": "雙唇清塞音 [p]（不送氣爆破）",
    "zh-CN": "双唇清塞音 [p]（不送气爆破）",
    "en": "Voiceless bilabial plosive [p] (unaspirated stop)"
  },
  "opt-q-f24-spe-02-b": {
    "zh-TW": "齒齦摩擦音 [s]",
    "zh-CN": "齿龈摩擦音 [s]",
    "en": "Alveolar fricative [s]"
  },
  "opt-q-f24-spe-02-c": {
    "zh-TW": "雙唇鼻音 [m]",
    "zh-CN": "双唇鼻音 [m]",
    "en": "Bilabial nasal [m]"
  },
  "opt-q-f24-spe-02-d": {
    "zh-TW": "軟顎塞音 [k]",
    "zh-CN": "软腭塞音 [k]",
    "en": "Velar plosive [k]"
  },
  "opt-q-f24-spe-03-a": {
    "zh-TW": "2 拍（ば 占 1 拍，長音 あ 獨立占 1 拍，合計 2 拍等時長）",
    "zh-CN": "2 拍（ば 占 1 拍，长音 あ 独立占 1 拍，合计 2 拍等时长）",
    "en": "2 morae (\"ば\" takes 1 mora and long vowel \"あ\" independently takes 1 mora, for 2 equal morae total)"
  },
  "opt-q-f24-spe-03-b": {
    "zh-TW": "3 拍（誤將長音重複加倍計算）",
    "zh-CN": "3 拍（误将长音重复加倍计算）",
    "en": "3 morae (mistakenly double-counting the long vowel)"
  },
  "opt-q-f24-spe-03-c": {
    "zh-TW": "4 拍（誤將整個單詞的所有母音重複累計）",
    "zh-CN": "4 拍（误将整个单词的所有元音重复累计）",
    "en": "4 morae (mistakenly accumulating all vowels in the word repeatedly)"
  },
  "opt-q-f24-spe-03-d": {
    "zh-TW": "1 拍（長音純屬裝飾，不占任何時間時長）",
    "zh-CN": "1 拍（长音纯属装饰，不占任何时间时长）",
    "en": "1 mora (the long vowel is purely decorative and takes no duration)"
  },
  "opt-q-f24-spe-04-a": {
    "zh-TW": "在後續子音 te 的齒齦部位形成無聲氣流閉鎖，停頓阻氣整整 1 拍時長",
    "zh-CN": "在后续辅音 te 的齿龈部位形成无声气流闭锁，停顿阻气整整 1 拍时长",
    "en": "Forms a voiceless airflow closure at the alveolar ridge for the following \"te\", holding the occlusion for 1 full mora"
  },
  "opt-q-f24-spe-04-b": {
    "zh-TW": "將前一個母音延長 1 拍發出平順長音（如 きいて）",
    "zh-CN": "将前一个元音延长 1 拍发出平顺长音（如 きいて）",
    "en": "Lengthens the preceding vowel by 1 mora as a smooth long vowel (like きいて)"
  },
  "opt-q-f24-spe-04-c": {
    "zh-TW": "把「つ」大聲完整念出來",
    "zh-CN": "把「つ」大声完整念出来",
    "en": "Pronounces \"つ\" loudly in full"
  },
  "opt-q-f24-spe-04-d": {
    "zh-TW": "將前一個母音音調向上挑高三度，不進行任何氣流阻斷",
    "zh-CN": "将前一个元音音调向上挑高三度，不进行任何气流阻断",
    "en": "Raises the pitch of the preceding vowel sharply without any airflow obstruction"
  },
  "opt-q-f24-spe-05-a": {
    "zh-TW": "整整 1 拍（開拗音顎化合成一個獨立拍節）",
    "zh-CN": "整整 1 拍（开拗音腭化合成一个独立拍节）",
    "en": "Exactly 1 mora (palatalized into a single independent moraic beat)"
  },
  "opt-q-f24-spe-05-b": {
    "zh-TW": "2 拍（拆成 ki 一拍加上 ya 一拍）",
    "zh-CN": "2 拍（拆成 ki 一拍加上 ya 一拍）",
    "en": "2 morae (split into 1 mora for \"ki\" plus 1 mora for \"ya\")"
  },
  "opt-q-f24-spe-05-c": {
    "zh-TW": "3 拍（誤將小字算 2 拍加上大字 1 拍）",
    "zh-CN": "3 拍（误将小字算 2 拍加上大字 1 拍）",
    "en": "3 morae (mistakenly counting the small kana as 2 morae plus the full kana as 1)"
  },
  "opt-q-f24-spe-05-d": {
    "zh-TW": "隨後續母音自由浮動，時長不可預測",
    "zh-CN": "随后续元音自由浮动，时长不可预测",
    "en": "Varies freely with the following vowel with unpredictable duration"
  },
  "opt-q-f24-lis-01-a": {
    "zh-TW": "口腔開度稍小，舌位偏中低，肌肉放鬆不刻意大張嘴",
    "zh-CN": "口腔开度稍小，舌位偏中低，肌肉放松不刻意大张嘴",
    "en": "Slightly smaller mouth opening, central-low tongue position, with relaxed muscles rather than opening the jaw wide"
  },
  "opt-q-f24-lis-01-b": {
    "zh-TW": "舌位極度後縮，發出類似英語 \"hot\" 的後低圓唇音 [ɒ]",
    "zh-CN": "舌位极度后缩，发出类似英语 \"hot\" 的后低圆唇音 [ɒ]",
    "en": "Tongue retracted far back, producing a low back rounded vowel [ɒ] like English \"hot\""
  },
  "opt-q-f24-lis-01-c": {
    "zh-TW": "必須將雙唇用力縮圓向前突出成圓管狀",
    "zh-CN": "必须将双唇用力缩圆向前突出成圆管状",
    "en": "The lips must be strongly rounded and protruded forward into a tight tube"
  },
  "opt-q-f24-lis-01-d": {
    "zh-TW": "必須強烈捲舌發出英語的 r 音",
    "zh-CN": "必须强烈卷舌发出英语的 r 音",
    "en": "Must strongly curl the tongue to produce an English /r/ sound"
  },
  "opt-q-f24-lis-02-a": {
    "zh-TW": "在短語開頭示範時，頭高型常示為 H-L…，其餘基本型常示為 L-H…；以詞彙性下降核的位置或有無區別基本型（屬相對高低示意，非所有實際音高曲線之絕對定律）",
    "zh-CN": "在短语开头示范时，头高型常示为 H-L…，其余基本型常示为 L-H…；以词汇性下降核的位置或有无区别基本型（属相对高低示意，非所有实际音高曲线之绝对定律）",
    "en": "In phrase-initial models, atamadaka is shown as H-L… and other basic types as L-H…, distinguished by the presence and position of the lexical pitch drop (a relative schematic, not an absolute law for all F0 curves)"
  },
  "opt-q-f24-lis-02-b": {
    "zh-TW": "單純語在入門詞彙音型中可以設為上下自由跳躍多次重音核的調型",
    "zh-CN": "单纯词在入门词汇音型中可以设为上下自由跳跃多次重音核的调型",
    "en": "Simple words in introductory pitch models can jump up and down with multiple accent kernels freely"
  },
  "opt-q-f24-lis-02-c": {
    "zh-TW": "每個音節的音量大小必須劇烈忽大忽小（強弱重音）",
    "zh-CN": "每个音节的音量大小必须剧烈忽大忽小（强弱重音）",
    "en": "Each syllable's loudness must alternate dramatically between loud and soft (stress accent)"
  },
  "opt-q-f24-lis-02-d": {
    "zh-TW": "在東京式基本四類名詞的短語起始入門模型中，所有名詞起頭一律以相同 H-H-H 高平調表示且全無高低對比",
    "zh-CN": "在东京式基本四类名词的短语起始入门模型中，所有名词起头一律以相同 H-H-H 高平调表示且全无高低对比",
    "en": "In the introductory phrase-initial model of the four basic Tokyo noun classes, all nouns begin with an identical flat H-H-H contour with no pitch contrast"
  },
  "opt-q-f24-lis-03-a": {
    "zh-TW": "第 1 拍低，第 2 拍起升高並一路平穩延伸至「が」，高音維持不降",
    "zh-CN": "第 1 拍低，第 2 拍起升高并一路平稳延伸至「が」，高音维持不降",
    "en": "Mora 1 is low, pitch rises from mora 2 and stays steadily high through the particle \"が\" without dropping"
  },
  "opt-q-f24-lis-03-b": {
    "zh-TW": "在助詞「が」的位置立刻暴跌至極低點",
    "zh-CN": "在助词「が」的位置立刻暴跌至极低点",
    "en": "Drops sharply to a very low pitch right at the particle \"が\""
  },
  "opt-q-f24-lis-03-c": {
    "zh-TW": "第一拍極高，後續三拍全都微弱無聲",
    "zh-CN": "第一拍极高，后续三拍全都微弱无声",
    "en": "Mora 1 is very high, and all three following morae are faint and voiceless"
  },
  "opt-q-f24-lis-03-d": {
    "zh-TW": "助詞「が」的長度必須縮短為半拍",
    "zh-CN": "助词「が」的长度必须缩短为半拍",
    "en": "The particle \"が\" must be shortened to half a mora"
  },
  "opt-q-f24-lis-04-a": {
    "zh-TW": "在母語者語音開口後如影子般即時同步跟隨發聲，不等待句尾停頓亦不依賴文字視讀",
    "zh-CN": "在母语者语音开口后如影子般即时同步跟随发声，不等待句尾停顿亦不依赖文字视读",
    "en": "Follow and vocalize right behind the native speaker like a shadow without waiting for sentence-end pauses or relying on reading text"
  },
  "opt-q-f24-lis-04-b": {
    "zh-TW": "等整篇短文完全放完 5 分鐘後，憑心像默寫全文",
    "zh-CN": "等整篇短文完全放完 5 分钟后，凭心像默写全文",
    "en": "Wait 5 minutes after the whole passage ends, then write it out from memory"
  },
  "opt-q-f24-lis-04-c": {
    "zh-TW": "搶在音頻播放前搶先念出（預測搶答）",
    "zh-CN": "抢在音频播放前抢先念出（预测抢答）",
    "en": "Speak ahead of the audio before it plays (predictive guessing)"
  },
  "opt-q-f24-lis-04-d": {
    "zh-TW": "邊聽邊看繁體中文字幕，腦中默念中文翻譯",
    "zh-CN": "边听边看繁体中文字幕，脑中默念中文翻译",
    "en": "Watch Traditional Chinese subtitles while listening and silently recite the Chinese translation"
  },
  "opt-q-f24-voc-01-b": {
    "zh-TW": "これはいりません（我不需要這個）",
    "zh-CN": "これはいりません（我不需要这个）",
    "en": "これはいりません (I don't need this)"
  },
  "opt-q-f24-voc-01-c": {
    "zh-TW": "これをどうぞ（這給您，把店員遞物用語誤當點餐請求）",
    "zh-CN": "これをどうぞ（这给您，把店员递物用语误当点餐请求）",
    "en": "これをどうぞ (here you go — confusing a staff offering phrase with an ordering request)"
  },
  "opt-q-f24-voc-01-d": {
    "zh-TW": "いくらですか（請問這個多少錢）",
    "zh-CN": "いくらですか（请问这个多少钱）",
    "en": "いくらですか (how much is this?)"
  },
  "opt-q-f24-voc-02-b": {
    "zh-TW": "ごちそうさまでした（謝謝款待）",
    "zh-CN": "ごちそうさまでした（谢谢款待）",
    "en": "ごちそうさまでした (thank you for the meal)"
  },
  "opt-q-f24-voc-02-c": {
    "zh-TW": "おやすみなさい（晚安）",
    "zh-CN": "おやすみなさい（晚安）",
    "en": "おやすみなさい (good night)"
  },
  "opt-q-f24-voc-02-d": {
    "zh-TW": "いってきます（我出門了）",
    "zh-CN": "いってきます（我出门了）",
    "en": "いってきます (I'm heading out)"
  },
  "opt-q-f24-voc-03-a": {
    "zh-TW": "きっぷ（切符，ki-p-pu）",
    "zh-CN": "きっぷ（切符，ki-p-pu）",
    "en": "きっぷ (切符 / ticket, ki-p-pu)"
  },
  "opt-q-f24-voc-03-b": {
    "zh-TW": "きって（切手，ki-t-te）",
    "zh-CN": "きって（切手，ki-t-te）",
    "en": "きって (切手 / postage stamp, ki-t-te)"
  },
  "opt-q-f24-voc-03-c": {
    "zh-TW": "かいさつ（改札，剪票口）",
    "zh-CN": "かいさつ（改札，检票口）",
    "en": "かいさつ (改札, ticket gate)"
  },
  "opt-q-f24-voc-03-d": {
    "zh-TW": "でぐち（出口，de-gu-chi）",
    "zh-CN": "でぐち（出口，de-gu-chi）",
    "en": "でぐち (出口 / exit, de-gu-chi)"
  },
  "opt-q-f24-voc-04-a": {
    "zh-TW": "でぐち（出口）",
    "zh-CN": "でぐち（出口）",
    "en": "でぐち (出口 / exit)"
  },
  "opt-q-f24-voc-04-b": {
    "zh-TW": "いりぐち（入口）",
    "zh-CN": "いりぐち（入口）",
    "en": "いりぐち (入口 / entrance)"
  },
  "opt-q-f24-voc-04-c": {
    "zh-TW": "えき（車站）",
    "zh-CN": "えき（车站）",
    "en": "えき (station)"
  },
  "opt-q-f24-voc-04-d": {
    "zh-TW": "ほん（書籍）",
    "zh-CN": "ほん（书籍）",
    "en": "ほん (book)"
  },
  "opt-q-f24-ime-01-a": {
    "zh-TW": "直接連續雙寫下一個假名的子音字母（如 kitte -> きって）",
    "zh-CN": "直接连续双写下一个假名的辅音字母（如 kitte -> きって）",
    "en": "Simply double the consonant letter of the following kana (e.g., kitte -> きって)"
  },
  "opt-q-f24-ime-01-b": {
    "zh-TW": "每次都要切換到特殊符號鍵盤手動挑選小っ",
    "zh-CN": "每次都要切换到特殊符号键盘手动挑选小っ",
    "en": "Switch to a special symbol keyboard every time to pick small \"っ\" manually"
  },
  "opt-q-f24-ime-01-c": {
    "zh-TW": "輸入大寫的 TSU",
    "zh-CN": "输入大写的 TSU",
    "en": "Type uppercase TSU"
  },
  "opt-q-f24-ime-01-d": {
    "zh-TW": "按住 Ctrl 鍵同時輸入大寫 TSU",
    "zh-CN": "按住 Ctrl 键同时输入大写 TSU",
    "en": "Hold Ctrl while typing uppercase TSU"
  },
  "opt-q-f24-ime-02-a": {
    "zh-TW": "因為若只輸入 konya，系統會將 n 與 ya 拼合成「こにゃ」，建議連敲兩次 n（konnya）或採相容分隔（如 kon'ya / koxnya）確保撥音獨立",
    "zh-CN": "因为若只输入 konya，系统会将 n 与 ya 拼合成「こにゃ」，建议连敲两次 n（konnya）或采相容分隔（如 kon'ya / koxnya）确保拨音独立",
    "en": "Typing \"konya\" causes the system to merge \"n\" and \"ya\" into \"こにゃ\", so typing double \"n\" (konnya) or a compatible separator (e.g., kon'ya / koxnya) keeps moraic N separate"
  },
  "opt-q-f24-ime-02-b": {
    "zh-TW": "因為輸入法單敲 n 會使日語假名自動切換為片假名模式",
    "zh-CN": "因为输入法单敲 n 会使日语假名自动切换为片假名模式",
    "en": "Because typing a single \"n\" causes the IME to automatically switch kana into katakana mode"
  },
  "opt-q-f24-ime-02-c": {
    "zh-TW": "因為電腦輸入法不認識羅馬字 y",
    "zh-CN": "因为电脑输入法不认识罗马字 y",
    "en": "Because computer IMEs do not recognize the romaji letter \"y\""
  },
  "opt-q-f24-ime-02-d": {
    "zh-TW": "只敲 konya 會使輸入法強制自動校正刪除所有文字",
    "zh-CN": "只敲 konya 会使输入法强制自动校正删除所有文字",
    "en": "Typing \"konya\" triggers forced autocorrect that deletes all text"
  },
  "opt-q-f24-ime-03-a": {
    "zh-TW": "x 或 l（例如 xa -> ぁ，xya -> ゃ）",
    "zh-CN": "x 或 l（例如 xa -> ぁ，xya -> ゃ）",
    "en": "x or l (e.g., xa -> ぁ, xya -> ゃ)"
  },
  "opt-q-f24-ime-03-b": {
    "zh-TW": "Ctrl 或 Alt 組合鍵",
    "zh-CN": "Ctrl 或 Alt 组合键",
    "en": "Ctrl or Alt key combinations"
  },
  "opt-q-f24-ime-03-c": {
    "zh-TW": "Caps Lock 大寫鎖定鍵",
    "zh-CN": "Caps Lock 大写锁定键",
    "en": "Caps Lock key"
  },
  "opt-q-f24-ime-03-d": {
    "zh-TW": "Delete 鍵",
    "zh-CN": "Delete 键",
    "en": "Delete key"
  },
  "opt-q-f24-ime-04-a": {
    "zh-TW": "按「空白鍵（Space）」轉換漢字，按「Enter 鍵」確定鎖定",
    "zh-CN": "按「空格键（Space）」转换汉字，按「Enter 键」确定锁定",
    "en": "Press \"Space\" to convert kanji and \"Enter\" to confirm"
  },
  "opt-q-f24-ime-04-b": {
    "zh-TW": "按「Esc」轉換漢字，按「Backspace」確定鎖定",
    "zh-CN": "按「Esc」转换汉字，按「Backspace」确定锁定",
    "en": "Press \"Esc\" to convert kanji and \"Backspace\" to confirm"
  },
  "opt-q-f24-ime-04-c": {
    "zh-TW": "按「Shift」鍵將全句變換為英語大寫字母",
    "zh-CN": "按「Shift」键将全句变换为英语大写字母",
    "en": "Press \"Shift\" to convert the entire sentence into uppercase English letters"
  },
  "opt-q-f24-ime-04-d": {
    "zh-TW": "按「Delete」鍵變換漢字候選詞",
    "zh-CN": "按「Delete」键变换汉字候选词",
    "en": "Press \"Delete\" to cycle kanji candidates"
  },
  "opt-q-f24-cnf-01-a": {
    "zh-TW": "以本課示範的三筆手寫體為準：「さ」首筆為橫畫且底部為獨立分離弧線（3筆；連筆/印刷體亦可能將下筆相連）；「ち」首筆為上方橫畫，第二筆穿過橫畫向下接出右側圓腹（2筆）",
    "zh-CN": "以本课示范的三笔手写体为准：「さ」首笔为横画且底部为独立分离弧线（3笔；连笔/印刷体亦可能将下笔相连）；「ち」首笔为上方横画，第二笔穿过横画向下接出右侧圆腹（2笔）",
    "en": "Following this lesson's 3-stroke handwritten model: \"さ\" starts with a horizontal stroke and has a detached lower arc (3 strokes; connected/printed styles may link the lower strokes), whereas \"ち\" starts with an upper horizontal stroke and its second stroke crosses through and loops rightward (2 strokes)"
  },
  "opt-q-f24-cnf-01-b": {
    "zh-TW": "「さ」與「ち」在標準手寫中均為 1 筆劃完成，僅開口朝向不同",
    "zh-CN": "「さ」与「ち」在标准手写中均为 1 笔画完成，仅开口朝向不同",
    "en": "Both \"さ\" and \"ち\" are written in 1 stroke in standard handwriting, differing only in opening direction"
  },
  "opt-q-f24-cnf-01-c": {
    "zh-TW": "「さ」的橫筆在最底部，而「ち」的橫筆在最頂部",
    "zh-CN": "「さ」的横笔在最底部，而「ち」的横笔在最顶部",
    "en": "The horizontal stroke of \"さ\" is at the bottom, whereas that of \"ち\" is at the top"
  },
  "opt-q-f24-cnf-01-d": {
    "zh-TW": "「さ」與「ち」是完全相同的假名，手寫時可以任意互換",
    "zh-CN": "「さ」与「ち」是完全相同的假名，手写时可以任意互换",
    "en": "\"さ\" and \"ち\" are identical kana and can be used interchangeably in handwriting"
  },
  "opt-q-f24-cnf-02-a": {
    "zh-TW": "「シ」如三點水由下向上提筆（橫向齊平開闊），「ツ」由上往下順勢撇下（頂部兩點平齊）",
    "zh-CN": "「シ」如三点水由下向上提笔（横向齐平开阔），「ツ」由上往下顺势撇下（顶部两点平齐）",
    "en": "\"シ\" (shi) sweeps upward from the bottom like the 3-dot water radical (wide horizontal opening), whereas \"ツ\" (tsu) slashes downward from top-right (top two dots level)"
  },
  "opt-q-f24-cnf-02-b": {
    "zh-TW": "「シ」前兩點橫排，最後一筆由上往下撇；「ツ」前兩點縱排，最後一筆由下往上挑（兩者特徵完全顛倒）",
    "zh-CN": "「シ」前两点横排，最后一笔由上往下撇；「ツ」前两点纵排，最后一笔由下往上挑（两者特征完全颠倒）",
    "en": "\"シ\" has its first two dots horizontal and final stroke slashing downward, while \"ツ\" has its first two dots vertical and final stroke flicking upward (features completely reversed)"
  },
  "opt-q-f24-cnf-02-c": {
    "zh-TW": "「シ」與「ツ」的筆畫數不同，「シ」有 4 筆而「ツ」只有 2 筆",
    "zh-CN": "「シ」与「ツ」的笔画数不同，「シ」有 4 笔而「ツ」只有 2 笔",
    "en": "\"シ\" and \"ツ\" have different stroke counts: \"シ\" has 4 strokes while \"ツ\" has only 2"
  },
  "opt-q-f24-cnf-02-d": {
    "zh-TW": "兩者皆由右上向左下落筆，僅起點間距略有不同",
    "zh-CN": "两者皆由右上向左下落笔，仅起点间距略有不同",
    "en": "Both sweep downward from top-right to bottom-left, differing only slightly in starting dot spacing"
  },
  "opt-q-f24-cnf-03-a": {
    "zh-TW": "「ソ」如「ツ」之縮影，由右上往左下斜撇；「ン」如「シ」之縮影，由左下往右上仰角挑出",
    "zh-CN": "「ソ」如「ツ」之缩影，由右上往左下斜撇；「ン」如「シ」之缩影，由左下往右上仰角挑出",
    "en": "\"ソ\" (so) mirrors \"ツ\" by slashing diagonally downward from top-right to bottom-left; \"ン\" (n) mirrors \"シ\" by flicking upward from bottom-left to top-right"
  },
  "opt-q-f24-cnf-03-b": {
    "zh-TW": "「ソ」第一點平緩且次筆由左下向上挑；「ン」第一點垂直且次筆由右上向下撇（兩者特徵完全顛倒）",
    "zh-CN": "「ソ」第一点平缓且次笔由左下向上挑；「ン」第一点垂直且次笔由右上向下撇（两者特征完全颠倒）",
    "en": "\"ソ\" has a flatter first dot and an upward-flicking second stroke, while \"ン\" has a vertical first dot and a downward-slashing second stroke (features completely reversed)"
  },
  "opt-q-f24-cnf-03-c": {
    "zh-TW": "兩者筆畫方向完全相同，僅長度差別",
    "zh-CN": "两者笔画方向完全相同，仅长度差别",
    "en": "Both have identical stroke directions and differ only in length"
  },
  "opt-q-f24-cnf-03-d": {
    "zh-TW": "「ソ」只能出現在外來語句首，「ン」只能出現在和語句尾",
    "zh-CN": "「ソ」只能出现在外来语句首，「ン」只能出现在和语句尾",
    "en": "\"ソ\" can only appear at the beginning of loanwords, and \"ン\" only at the end of native Japanese words"
  }
};
