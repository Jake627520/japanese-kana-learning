import { HIRAGANA_DATA, HANDAKUTEN_DATA } from './kanaData';
import { KATAKANA_DATA } from './katakanaData';
import { DAKUTEN_DATA } from './dakutenData';
import { YOUON_DATA } from './youonData';

/**
 * Data-derived kana category counts (two-script basis: Hiragana + Katakana).
 * Used across all 6 locales so UI labels cannot drift from actual datasets.
 */
export const KANA_CATEGORY_COUNTS = {
  basic: HIRAGANA_DATA.length + KATAKANA_DATA.length,
  dakuten: DAKUTEN_DATA.length,
  handakuten: HANDAKUTEN_DATA.length,
  youon: YOUON_DATA.length,
  get total(): number {
    return this.basic + this.dakuten + this.handakuten + this.youon;
  },
} as const;
