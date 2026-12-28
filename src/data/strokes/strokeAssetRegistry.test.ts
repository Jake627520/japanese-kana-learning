import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  KANJI_VG_STROKE_DATA,
  getKanaStrokeData,
  hasKanaStrokeData,
  ALL_STROKE_KANA,
} from './strokeAssetRegistry';

describe('KanjiVG Stroke Asset Registry & Security Gate', () => {
  const HIRAGANA_CHARS = [
    'あ', 'い', 'う', 'え', 'お',
    'か', 'き', 'く', 'け', 'こ',
    'さ', 'し', 'す', 'せ', 'そ',
    'た', 'ち', 'つ', 'て', 'と',
    'な', 'に', 'ぬ', 'ね', 'の',
    'は', 'ひ', 'ふ', 'へ', 'ほ',
    'ま', 'み', 'む', 'め', 'も',
    'や', 'ゆ', 'よ',
    'ら', 'り', 'る', 'れ', 'ろ',
    'わ', 'を', 'ん',
  ];

  const KATAKANA_CHARS = [
    'ア', 'イ', 'ウ', 'エ', 'オ',
    'カ', 'キ', 'ク', 'ケ', 'コ',
    'サ', 'シ', 'ス', 'セ', 'ソ',
    'タ', 'チ', 'ツ', 'テ', 'ト',
    'ナ', 'ニ', 'ヌ', 'ネ', 'ノ',
    'ハ', 'ヒ', 'フ', 'ヘ', 'ホ',
    'マ', 'ミ', 'ム', 'メ', 'モ',
    'ヤ', 'ユ', 'ヨ',
    'ラ', 'リ', 'ル', 'レ', 'ロ',
    'ワ', 'ヲ', 'ン',
  ];

  it('contains exactly 92 basic kana characters (46 Hiragana + 46 Katakana)', () => {
    expect(ALL_STROKE_KANA).toHaveLength(92);
    expect(Object.keys(KANJI_VG_STROKE_DATA)).toHaveLength(92);

    const hiraganaEntries = ALL_STROKE_KANA.filter((k) => KANJI_VG_STROKE_DATA[k].type === 'hiragana');
    const katakanaEntries = ALL_STROKE_KANA.filter((k) => KANJI_VG_STROKE_DATA[k].type === 'katakana');

    expect(hiraganaEntries).toHaveLength(46);
    expect(katakanaEntries).toHaveLength(46);

    HIRAGANA_CHARS.forEach((k) => {
      expect(hasKanaStrokeData(k)).toBe(true);
      expect(KANJI_VG_STROKE_DATA[k].type).toBe('hiragana');
    });

    KATAKANA_CHARS.forEach((k) => {
      expect(hasKanaStrokeData(k)).toBe(true);
      expect(KANJI_VG_STROKE_DATA[k].type).toBe('katakana');
    });
  });

  it('enforces strict SVG path syntax and zero-injection sanitization', () => {
    const validPathRegex = /^[MmLlHhVvCcSsQqTtAaZz0-9,.\s-]+$/;

    ALL_STROKE_KANA.forEach((kana) => {
      const data = KANJI_VG_STROKE_DATA[kana];
      expect(data.strokeCount).toBeGreaterThan(0);
      expect(data.strokes).toHaveLength(data.strokeCount);
      expect(data.viewBox).toBe('0 0 109 109');
      expect(data.sourceSha256).toMatch(/^[a-f0-9]{64}$/);

      data.strokes.forEach((stroke, i) => {
        expect(stroke.index).toBe(i + 1);
        expect(stroke.d).toBeDefined();
        expect(stroke.d.length).toBeGreaterThan(0);
        expect(validPathRegex.test(stroke.d)).toBe(true);

        // Security check: no script, html tags, or event handlers in any path or string
        const jsonStr = JSON.stringify(stroke);
        expect(jsonStr).not.toContain('<script');
        expect(jsonStr).not.toContain('onload');
        expect(jsonStr).not.toContain('onerror');
        expect(jsonStr).not.toContain('javascript:');
      });
    });
  });

  it('validates canonical stroke counts for representative kana', () => {
    // Hiragana
    expect(KANJI_VG_STROKE_DATA['あ'].strokeCount).toBe(3);
    expect(KANJI_VG_STROKE_DATA['い'].strokeCount).toBe(2);
    expect(KANJI_VG_STROKE_DATA['う'].strokeCount).toBe(2);
    expect(KANJI_VG_STROKE_DATA['え'].strokeCount).toBe(2);
    expect(KANJI_VG_STROKE_DATA['お'].strokeCount).toBe(3);
    expect(KANJI_VG_STROKE_DATA['ん'].strokeCount).toBe(1);

    // Katakana
    expect(KANJI_VG_STROKE_DATA['ア'].strokeCount).toBe(2);
    expect(KANJI_VG_STROKE_DATA['イ'].strokeCount).toBe(2);
    expect(KANJI_VG_STROKE_DATA['ウ'].strokeCount).toBe(3);
    expect(KANJI_VG_STROKE_DATA['エ'].strokeCount).toBe(3);
    expect(KANJI_VG_STROKE_DATA['オ'].strokeCount).toBe(3);
    expect(KANJI_VG_STROKE_DATA['ン'].strokeCount).toBe(2);
  });

  it('supports helper functions reliably', () => {
    expect(hasKanaStrokeData('あ')).toBe(true);
    expect(hasKanaStrokeData('ア')).toBe(true);
    expect(hasKanaStrokeData('漢')).toBe(false);
    expect(hasKanaStrokeData('')).toBe(false);

    const aData = getKanaStrokeData('あ');
    expect(aData).not.toBeNull();
    expect(aData?.kana).toBe('あ');
    expect(aData?.strokeCount).toBe(3);

    const invalid = getKanaStrokeData('NonExistent');
    expect(invalid).toBeNull();
  });

  it('verifies KanjiVG manifest and licensing attribution files on disk', () => {
    const root = path.resolve(__dirname, '../../../');
    const manifestPath = path.join(root, 'public/assets/strokes/kanjivg/manifest.json');
    const licensePath = path.join(root, 'public/assets/strokes/kanjivg/LICENSE');
    const attributionPath = path.join(root, 'public/assets/strokes/kanjivg/ATTRIBUTION.md');
    const svgsDir = path.join(root, 'public/assets/strokes/kanjivg/svgs');

    expect(fs.existsSync(manifestPath)).toBe(true);
    expect(fs.existsSync(licensePath)).toBe(true);
    expect(fs.existsSync(attributionPath)).toBe(true);

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    expect(manifest.totalCharacters).toBe(92);
    expect(manifest.hiraganaCount).toBe(46);
    expect(manifest.katakanaCount).toBe(46);
    expect(manifest.upstream.commitSha).toBe('d95a97627fd9fe5b2c8d06ca81e38149609c0c1e');
    expect(manifest.upstream.license).toContain('CC BY-SA 3.0');

    // All 92 SVG files exist on disk and match SHA-256 + derivedSha256
    const svgs = fs.readdirSync(svgsDir).filter((f) => f.endsWith('.svg'));
    expect(svgs).toHaveLength(92);

    for (const entry of manifest.characters) {
      expect(entry.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(entry.derivedSha256).toMatch(/^[a-f0-9]{64}$/);
      expect(KANJI_VG_STROKE_DATA[entry.kana]?.sourceSha256).toBe(entry.sha256);
      expect(KANJI_VG_STROKE_DATA[entry.kana]?.derivedSha256).toBe(entry.derivedSha256);
    }

    // License separation check: TypeScript registry explicitly states CC BY-SA 3.0 and NOT MIT
    const registrySrc = fs.readFileSync(path.join(root, 'src/data/strokes/strokeAssetRegistry.ts'), 'utf8');
    expect(registrySrc).toContain('CC BY-SA 3.0');
    expect(registrySrc).toContain('NOT under MIT');
    expect(registrySrc).toContain('Ulrich Apel');
  });

});
