/**
 * Local Curriculum Registry (Local QA & Authoring Preview)
 *
 * 專供本機研究、教學預覽與自動化測試使用。
 * 匯入 Foundation 第一批原創課程 (F01–F04) 及 Pilot B/C 課程草稿，並明確標記審查中狀態（PENDING_REVIEW）。
 */

import { CurriculumLesson } from './types';
import { ASSESSMENT_OPTION_TRANSLATIONS } from './foundation/assessmentOptionTranslations';
import { LESSON_F01_WRITING_SYSTEMS } from './foundation/lessonF01WritingSystems';
import { PILOT_VOWELS_LESSON } from './pilots/pilotVowels';
import { LESSON_F03_MORA_RHYTHM } from './foundation/lessonF03MoraRhythm';
import { LESSON_F04_VOWELS_TO_CONSONANTS } from './foundation/lessonF04VowelsToConsonants';
import { LESSON_F05_HIRAGANA_A_KA_ROWS } from './foundation/lessonF05HiraganaAKaRows';
import { LESSON_F06_HIRAGANA_SA_TA_ROWS } from './foundation/lessonF06HiraganaSaTaRows';
import { LESSON_F07_HIRAGANA_NA_HA_ROWS } from './foundation/lessonF07HiraganaNaHaRows';
import { LESSON_F08_HIRAGANA_MA_YA_ROWS } from './foundation/lessonF08HiraganaMaYaRows';
import { LESSON_F09_HIRAGANA_RA_WA_ROWS } from './foundation/lessonF09HiraganaRaWaRows';
import { LESSON_F10_HIRAGANA_CONSOLIDATION_MASTERY } from './foundation/lessonF10HiraganaConsolidationMastery';
import { LESSON_F11_KATAKANA_A_KA_SA_TA_ROWS } from './foundation/lessonF11KatakanaAKaSaTaRows';
import { LESSON_F12_KATAKANA_NA_HA_MA_ROWS } from './foundation/lessonF12KatakanaNaHaMaRows';
import { LESSON_F13_KATAKANA_YA_RA_WA_ROWS } from './foundation/lessonF13KatakanaYaRaWaRows';
import { LESSON_F14_KATAKANA_LOANWORDS_EXTENDED } from './foundation/lessonF14KatakanaLoanwordsExtended';
import { LESSON_F15_VOICED_SEMIVOICED_RENDAKU } from './foundation/lessonF15VoicedSemivoicedRendaku';
import { LESSON_F17_HATSUON_ALLOPHONES_ENVIRONMENT } from './foundation/lessonF17HatsuonAllophonesEnvironment';
import { LESSON_F18_YOUON_CONTRACTED_SOUNDS } from './foundation/lessonF18YouonContractedSounds';
import { PILOT_CONFUSABLE_LESSON } from './pilots/pilotConfusable';
import { PILOT_SPECIAL_SOUNDS_LESSON } from './pilots/pilotSpecialSounds';
import { LESSON_F20_PITCH_ACCENT_BASICS } from './foundation/lessonF20PitchAccentBasics';
import { LESSON_F21_JAPANESE_INPUT_SKILLS } from './foundation/lessonF21JapaneseInputSkills';
import { LESSON_F22_LISTENING_BASIC_SHADOWING } from './foundation/lessonF22ListeningBasicShadowing';
import { LESSON_F23_EVERYDAY_VOCABULARY_SITUATIONS } from './foundation/lessonF23EverydayVocabularySituations';
import { LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT } from './foundation/lessonF24FoundationCapstoneAssessment';

export { LESSON_F01_WRITING_SYSTEMS } from './foundation/lessonF01WritingSystems';
export { PILOT_VOWELS_LESSON } from './pilots/pilotVowels';
export { LESSON_F03_MORA_RHYTHM } from './foundation/lessonF03MoraRhythm';
export { LESSON_F04_VOWELS_TO_CONSONANTS } from './foundation/lessonF04VowelsToConsonants';
export { LESSON_F05_HIRAGANA_A_KA_ROWS } from './foundation/lessonF05HiraganaAKaRows';
export { LESSON_F06_HIRAGANA_SA_TA_ROWS } from './foundation/lessonF06HiraganaSaTaRows';
export { LESSON_F07_HIRAGANA_NA_HA_ROWS } from './foundation/lessonF07HiraganaNaHaRows';
export { LESSON_F08_HIRAGANA_MA_YA_ROWS } from './foundation/lessonF08HiraganaMaYaRows';
export { LESSON_F09_HIRAGANA_RA_WA_ROWS } from './foundation/lessonF09HiraganaRaWaRows';
export { LESSON_F10_HIRAGANA_CONSOLIDATION_MASTERY } from './foundation/lessonF10HiraganaConsolidationMastery';
export { LESSON_F11_KATAKANA_A_KA_SA_TA_ROWS } from './foundation/lessonF11KatakanaAKaSaTaRows';
export { LESSON_F12_KATAKANA_NA_HA_MA_ROWS } from './foundation/lessonF12KatakanaNaHaMaRows';
export { LESSON_F13_KATAKANA_YA_RA_WA_ROWS } from './foundation/lessonF13KatakanaYaRaWaRows';
export { LESSON_F14_KATAKANA_LOANWORDS_EXTENDED } from './foundation/lessonF14KatakanaLoanwordsExtended';
export { LESSON_F15_VOICED_SEMIVOICED_RENDAKU } from './foundation/lessonF15VoicedSemivoicedRendaku';
export { LESSON_F17_HATSUON_ALLOPHONES_ENVIRONMENT } from './foundation/lessonF17HatsuonAllophonesEnvironment';
export { LESSON_F18_YOUON_CONTRACTED_SOUNDS } from './foundation/lessonF18YouonContractedSounds';
export { PILOT_CONFUSABLE_LESSON } from './pilots/pilotConfusable';
export { PILOT_SPECIAL_SOUNDS_LESSON } from './pilots/pilotSpecialSounds';
export { LESSON_F20_PITCH_ACCENT_BASICS } from './foundation/lessonF20PitchAccentBasics';
export { LESSON_F21_JAPANESE_INPUT_SKILLS } from './foundation/lessonF21JapaneseInputSkills';
export { LESSON_F22_LISTENING_BASIC_SHADOWING } from './foundation/lessonF22ListeningBasicShadowing';
export { LESSON_F23_EVERYDAY_VOCABULARY_SITUATIONS } from './foundation/lessonF23EverydayVocabularySituations';
export { LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT } from './foundation/lessonF24FoundationCapstoneAssessment';

function withLocalizedOptions(lesson: CurriculumLesson): CurriculumLesson {
  return {
    ...lesson,
    assessmentItems: lesson.assessmentItems.map((item) => ({
      ...item,
      options: item.options.map((opt) => {
        const localizedText = opt.localizedText ?? ASSESSMENT_OPTION_TRANSLATIONS[opt.id];
        return localizedText ? { ...opt, localizedText } : opt;
      }),
    })),
  };
}

/**
 * 試點課程清單（向下相容 CHG-013 契約規範：Pilot A, B, C 共 3 個試點單元）
 */
export const ALL_PILOT_LESSONS: CurriculumLesson[] = [
  PILOT_VOWELS_LESSON,
  PILOT_CONFUSABLE_LESSON,
  PILOT_SPECIAL_SOUNDS_LESSON,
].map(withLocalizedOptions);

/**
 * 學院全量 24 門 Foundation 原創課程清單 (F01–F24 100% 完整收斂)
 */
export const ALL_CURRICULUM_LESSONS: CurriculumLesson[] = [
  LESSON_F01_WRITING_SYSTEMS,
  PILOT_VOWELS_LESSON,
  LESSON_F03_MORA_RHYTHM,
  LESSON_F04_VOWELS_TO_CONSONANTS,
  LESSON_F05_HIRAGANA_A_KA_ROWS,
  LESSON_F06_HIRAGANA_SA_TA_ROWS,
  LESSON_F07_HIRAGANA_NA_HA_ROWS,
  LESSON_F08_HIRAGANA_MA_YA_ROWS,
  LESSON_F09_HIRAGANA_RA_WA_ROWS,
  LESSON_F10_HIRAGANA_CONSOLIDATION_MASTERY,
  LESSON_F11_KATAKANA_A_KA_SA_TA_ROWS,
  LESSON_F12_KATAKANA_NA_HA_MA_ROWS,
  LESSON_F13_KATAKANA_YA_RA_WA_ROWS,
  LESSON_F14_KATAKANA_LOANWORDS_EXTENDED,
  LESSON_F15_VOICED_SEMIVOICED_RENDAKU,
  PILOT_SPECIAL_SOUNDS_LESSON,
  LESSON_F17_HATSUON_ALLOPHONES_ENVIRONMENT,
  LESSON_F18_YOUON_CONTRACTED_SOUNDS,
  PILOT_CONFUSABLE_LESSON,
  LESSON_F20_PITCH_ACCENT_BASICS,
  LESSON_F21_JAPANESE_INPUT_SKILLS,
  LESSON_F22_LISTENING_BASIC_SHADOWING,
  LESSON_F23_EVERYDAY_VOCABULARY_SITUATIONS,
  LESSON_F24_FOUNDATION_CAPSTONE_ASSESSMENT,
].map(withLocalizedOptions);

// 建立全域索引對照表（支援 canonical id, displayCode, legacyIds 快速解析）
const LOOKUP_MAP = new Map<string, CurriculumLesson>();

for (const lesson of ALL_CURRICULUM_LESSONS) {
  LOOKUP_MAP.set(lesson.id, lesson);
  if (lesson.displayCode) {
    LOOKUP_MAP.set(lesson.displayCode, lesson);
    LOOKUP_MAP.set(lesson.displayCode.toLowerCase(), lesson);
  }
  if (lesson.legacyIds) {
    for (const legacyId of lesson.legacyIds) {
      LOOKUP_MAP.set(legacyId, lesson);
    }
  }
  if (lesson.slug) {
    LOOKUP_MAP.set(lesson.slug, lesson);
  }
}

export const CURRICULUM_LESSON_MAP = new Map<string, CurriculumLesson>(
  ALL_CURRICULUM_LESSONS.map((l) => [l.id, l])
);

export const PILOT_LESSON_MAP = new Map<string, CurriculumLesson>(
  ALL_PILOT_LESSONS.map((l) => [l.id, l])
);

export function getLessonById(id: string): CurriculumLesson | undefined {
  return LOOKUP_MAP.get(id) || CURRICULUM_LESSON_MAP.get(id);
}

/**
 * 依知識點查詢試點課程（向下相容 CHG-013）
 */
export function getLessonsByKnowledgePoint(kpId: string): CurriculumLesson[] {
  return ALL_PILOT_LESSONS.filter((l) => l.knowledgePointIds.includes(kpId));
}

/**
 * 依知識點查詢全量學院課程
 */
export function getAllCurriculumLessonsByKnowledgePoint(kpId: string): CurriculumLesson[] {
  return ALL_CURRICULUM_LESSONS.filter((l) => l.knowledgePointIds.includes(kpId));
}

export function getLessonsByKana(kanaId: string): CurriculumLesson[] {
  return ALL_CURRICULUM_LESSONS.filter((l) => l.kanaIds.includes(kanaId));
}

/**
 * 取得已核准公開發布的課程單元
 * 在教育審查通過前，未核准的試點課程不得納入公開發布版本
 */
export function getPublishedLessons(): CurriculumLesson[] {
  return ALL_CURRICULUM_LESSONS.filter((l) => l.publishStatus === 'PUBLIC_APPROVED');
}
