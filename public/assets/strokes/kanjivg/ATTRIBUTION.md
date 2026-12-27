# KanjiVG Third-Party Attribution

This application includes kana vector stroke order data derived from **KanjiVG**.

- **Project**: KanjiVG
- **Website**: http://kanjivg.tagaini.net
- **Repository**: https://github.com/KanjiVG/kanjivg
- **Author / Copyright Holder**: Ulrich Apel (C) 2009-2026
- **Release**: r20260714
- **Commit**: `d95a97627fd9fe5b2c8d06ca81e38149609c0c1e`
- **License**: Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0)
- **License URL**: https://creativecommons.org/licenses/by-sa/3.0/

## Scope of Incorporation in Japanese Learning Academy
Only the 92 basic modern Japanese kana characters (46 Hiragana: U+3042–U+3093, and 46 Katakana: U+30A2–U+30F3) have been extracted and sanitized.
The original raw SVG files are preserved under `public/assets/strokes/kanjivg/svgs/`.
Vector coordinates are compiled into `src/data/strokes/strokeAssetRegistry.ts` with strict XSS sanitization.
