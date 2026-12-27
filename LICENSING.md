# Licensing Overview

This document indexes the license that applies to each public part of `japanese-kana-learning`.

## 1. First-party application code, original content, and the 24-lesson Foundation curriculum (`MIT`)

- Application source, tests, build scripts, and documentation
- Original kana, vocabulary, shadowing, and JLPT N5–N3 practice content authored for this project
- Original Foundation lessons, pilots, knowledge points, and assessments under `src/data/curriculum/` and `src/data/knowledge/`

See [LICENSE](./LICENSE).

## 2. KanjiVG stroke assets (`CC BY-SA 3.0`)

- `public/assets/strokes/kanjivg/**`
- Derived path data in `src/data/strokes/strokeAssetRegistry.ts`

These files are never relicensed under MIT. Attribution and share-alike terms are in `public/assets/strokes/kanjivg/LICENSE` and `ATTRIBUTION.md`.

## 3. VOICEVOX audio (`VOICEVOX:四国めたん` terms)

- `public/audio/kana/`, `public/audio/content/`, `public/audio/shadowing/` (662 MP3s)

Mandatory credit: **VOICEVOX:四国めたん**. See [ASSET-LICENSE.md](./ASSET-LICENSE.md).

## 4. Local fonts (`SIL Open Font License 1.1`)

- `src/assets/fonts/*.woff2`
- License texts in `src/assets/fonts/licenses/`

## 5. Runtime dependencies

Browser runtime packages (`react`, `react-dom`, `scheduler`, `lucide-react`) keep their upstream MIT or ISC licenses. See [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md).
