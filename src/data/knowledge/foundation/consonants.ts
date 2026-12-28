import type { KnowledgePoint } from '../types';

export const CONSONANT_POINTS: KnowledgePoint[] = [
  {
    id: 'kp-fnd-consonant-places',
    schemaVersion: '1.0.0',
    category: 'consonants',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '日語子音的五大主要發音部位',
      'zh-CN': '日语辅音的五大主要发音部位',
      en: 'Five Primary Places of Consonant Articulation',
    },
    canonicalFact: {
      'zh-TW': '日語子音按發音部位可分為：雙唇音（b, p, m, ɸ）、齒齦音（t, d, s, z, n, r）、齒齦硬顎音（ɕ, tɕ, dʑ）、軟顎音（k, g, ŋ）及喉頭音（h）。',
      'zh-CN': '日语辅音按发音部位可分为：双唇音（b, p, m, ɸ）、齿龈音（t, d, s, z, n, r）、齿龈硬腭音（ɕ, tɕ, dʑ）、软腭音（k, g, ŋ）及喉头音（h）。',
      en: 'Japanese consonants are articulated across 5 main anatomical regions: bilabial, alveolar, alveolo-palatal, velar, and glottal.',
    },
    prerequisites: ['kp-fnd-vowels-system'],
    relatedKnowledgeIds: ['kp-fnd-consonant-manners', 'kp-fnd-consonant-voicing'],
    unitIds: ['u0', 'u2', 'u3', 'u4'],
    kanaIds: [],
    assessmentIds: ['q-fnd-consonant-places'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為日語子音與英語發音部位完全對應；例如日語「ふ」[ɸ] 是雙唇音而非唇齒音 [f]。',
        'zh-CN': '误以为日语辅音与英语发音部位完全对应；例如日语「ふ」[ɸ] 是双唇音而非唇齿音 [f]。',
        en: 'Assuming 1-to-1 equivalence with English; e.g. Japanese "fu" [ɸ] is bilabial, not labiodental [f].',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '能指出日語主要子音的發音生理位置，理解氣流阻礙的產生點。',
        'zh-CN': '能指出日语主要辅音的发音生理位置，理解气流阻碍的产生点。',
        en: 'Identify the physical contact points for major Japanese consonants.',
      },
    ],
    provenanceIds: ['ref-phonetics-japanese-overview'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
  {
    id: 'kp-fnd-consonant-manners',
    schemaVersion: '1.0.0',
    category: 'consonants',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '子音發音方法（塞音、擦音、塞擦音、鼻音、閃音）',
      'zh-CN': '辅音发音方法（塞音、擦音、塞擦音、鼻音、闪音）',
      en: 'Manners of Consonant Articulation in Japanese',
    },
    canonicalFact: {
      'zh-TW': '日語子音的發音方法包含：塞音/爆破音（k, g, t, d, p, b，完全閉塞後爆破）、擦音（s, z, ɕ, ʑ, h, ɸ，狹窄縫隙摩擦）、塞擦音（ts, tɕ, dz, dʑ）、鼻音（n, m，軟顎下垂氣流出鼻腔）及齒齦閃音（r，舌尖單次彈擊齒齦）。',
      'zh-CN': '日语辅音的发音方法包含：塞音/爆破音（k, g, t, d, p, b，完全闭塞后爆破）、擦音（s, z, ɕ, ʑ, h, ɸ，狭窄缝隙摩擦）、塞擦音（ts, tɕ, dz, dʑ）、鼻音（n, m，软腭下垂气流出鼻腔）及齿龈闪音（r，舌尖单次弹击齿龈）。',
      en: 'Consonants are classified by manner: plosives (stops), fricatives, affricates, nasals, and alveolar taps (flap r).',
    },
    prerequisites: ['kp-fnd-consonant-places'],
    relatedKnowledgeIds: ['kp-fnd-hiragana-ra-row'],
    unitIds: ['u0', 'u8'],
    kanaIds: ['h_ra', 'h_ri', 'h_ru', 'h_re', 'h_ro'],
    assessmentIds: ['q-fnd-manner-tap-r'],
    commonMisconceptions: [
      {
        'zh-TW': '將日語「ら」行閃音 /r/ 發成英語捲舌音或漢語邊音「l」；實際上是舌尖輕彈齒齦一次的閃音 [ɾ]。',
        'zh-CN': '将日语「ら」行闪音 /r/ 发成英语卷舌音或汉语边音「l」；实际上是舌尖轻弹齿龈一次的闪音 [ɾ]。',
        en: 'Pronouncing the Japanese R as an English retroflex rhotic or lateral L instead of an alveolar tap [ɾ].',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '理解塞音、擦音與閃音的氣流機制差異，掌握舌尖輕觸即離的閃音彈舌技巧。',
        'zh-CN': '理解塞音、擦音与闪音的气流机制差异，掌握舌尖轻触即离的闪音弹舌技巧。',
        en: 'Master the tap mechanic of the Japanese /r/ and distinguish friction vs plosion.',
      },
    ],
    provenanceIds: ['ref-phonetics-japanese-overview'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
  {
    id: 'kp-fnd-consonant-voicing',
    schemaVersion: '1.0.0',
    category: 'consonants',
    level: 'FOUNDATION',
    title: {
      'zh-TW': '清音（無聲）與濁音（有聲）之聲帶振動對立',
      'zh-CN': '清音（无声）与浊音（有声）之声带振动对立',
      en: 'Voiceless (Seion) vs Voiced (Dakuon) Phonological Opposition',
    },
    canonicalFact: {
      'zh-TW': '日語清音（清音，Seion）發音時聲帶不振動（如 k, s, t, h）；濁音（濁音，Dakuon）發音時聲帶開始振動（如 g, z, d, b）。兩者在日語中具有區別詞義的最小音位對立功能（如 た ta ➔ だ da）。',
      'zh-CN': '日语清音（清音，Seion）发音时声带不振动（如 k, s, t, h）；浊音（浊音，Dakuon）发音时声带开始振动（如 g, z, d, b）。两者在日语中具有区别词义的最小音位对立功能（如 た ta ➔ だ da）。',
      en: 'Japanese phonology establishes contrast between voiceless consonants (vocal cords do not vibrate) and voiced consonants (vocal cords vibrate), serving as phonemic distinctions.',
    },
    prerequisites: ['kp-fnd-consonant-manners'],
    relatedKnowledgeIds: ['kp-fnd-dakuon-concept'],
    unitIds: ['u2', 'u10'],
    kanaIds: ['h_ta', 'hd_da', 'h_ka', 'hd_ga'],
    assessmentIds: ['q-fnd-voicing-contrast'],
    commonMisconceptions: [
      {
        'zh-TW': '誤以為清濁音差別在於送氣強弱（像中文的 p/b、t/d）；日語清音在詞中亦多不送氣，核心區別是聲帶是否振動。',
        'zh-CN': '误以为清浊音差别在于送气强弱（像中文的 p/b、t/d）；日语清音在词中亦多不送气，核心区别是声带是否振动。',
        en: 'Confusing voicing with aspiration; in Japanese, the phonemic contrast is vocal fold vibration, not aspiration puff.',
      },
    ],
    learningObjectives: [
      {
        'zh-TW': '能透過觸摸喉頭感受聲帶振動，精準區分清音與濁音的生理差異。',
        'zh-CN': '能通过触摸喉头感受声带振动，精准区分清音与浊音的生理差异。',
        en: 'Distinguish vocal cord vibration physically between voiceless and voiced pairs.',
      },
    ],
    provenanceIds: ['ref-phonetics-japanese-overview'],
    reviewStatus: 'APPROVED',
    publishStatus: 'PUBLIC_APPROVED',
  },
];
