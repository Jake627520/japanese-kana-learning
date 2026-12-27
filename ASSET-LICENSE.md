# Asset License Matrix

Scope of the repository license is also stated in [NOTICE](./NOTICE) and [LICENSING.md](./LICENSING.md). First-party source code, original educational content, the original 24-lesson Foundation curriculum, and original JLPT N5–N3 practice items are MIT. Third-party assets listed below are not.

| Asset Type | Source | License | Attribution Required | Status |
|---|---|---|---|---|
| **Audio (kana, content, shadowing)** | **VOICEVOX:四国めたん** | VOICEVOX terms and 四国めたん terms. **Not MIT.** Commercial and non-commercial use are permitted, and redistribution inside an application is permitted, subject to those terms. | **YES — mandatory: 「VOICEVOX:四国めたん」** | ATTRIBUTED |
| **Stroke Order Vectors** | **KanjiVG** (`r20260714`, `(c) 2009-2026 Ulrich Apel`) | **CC BY-SA 3.0** (`public/assets/strokes/kanjivg/` and derived entries in `src/data/strokes/strokeAssetRegistry.ts`) | **YES — mandatory** | ATTRIBUTED |
| Audio (fallback) | Web Speech API | Native browser speech engine | No | SAFE |
| UI Icons | `lucide-react` | ISC License | Recommended in `THIRD-PARTY-NOTICES.md` | SAFE |
| App Icon | Original SVG (this project) | MIT (same as source) | No | SAFE |
| Webfonts | Local subsetted WOFF2 files for Shippori Mincho, Zen Kaku Gothic New, and M PLUS Rounded 1c | SIL Open Font License 1.1 | Full OFL texts in `src/assets/fonts/licenses/` | SAFE |
| System fonts | Fonts already installed on the reader's device | OS default | No | SAFE |

## Audio attribution (required)

662 MP3 files ship with this project:

- `public/audio/kana/` — 208 clips, one per kana
- `public/audio/content/` — 418 clips. These are the unique texts collected for example words (203), example sentences (205), Special Sounds examples that are not already example words (9), and one vocabulary reading that does not appear in the example-word list (1). Identical text is stored once.
- `public/audio/shadowing/` — 36 clips (18 sentences × normal and slow)

All were generated with [VOICEVOX](https://voicevox.hiroshiba.jp/) using the character **四国めたん**. The kana clips `h_ha.mp3` and `h_he.mp3` are the current controlled replacements for those two files.

These audio files are outside the MIT license. Redistributing or reusing them, including in a fork, requires compliance with:

1. the VOICEVOX software terms: <https://voicevox.hiroshiba.jp/term/>
2. the 四国めたん voice terms: <https://zunko.jp/con_ongen_kiyaku.html>

The VOICEVOX terms permit commercial and non-commercial use of generated audio, require a credit that shows VOICEVOX was used, and require that each voice library's own terms are followed. They also require that anyone you permit to use the audio is obligated to follow those same conditions and to pass the obligation on.

四国めたん's terms require the credit **「VOICEVOX:四国めたん」**.

**Where the credit appears:** site-wide footer, visible on every tab (`src/App.tsx`).

> Forks that keep these audio files must keep the credit and must keep complying with the VOICEVOX terms and the 四国めたん terms. Regenerating with a different character requires updating the credit to that character and complying with that character's own terms.

## Stroke-order assets

The 92 KanjiVG SVG files under `public/assets/strokes/kanjivg/svgs/` and the derived path data in `src/data/strokes/strokeAssetRegistry.ts` are licensed under Creative Commons Attribution-ShareAlike 3.0 Unported (CC BY-SA 3.0). See `public/assets/strokes/kanjivg/LICENSE` and `public/assets/strokes/kanjivg/ATTRIBUTION.md`.

## Webfonts

The app self-hosts subsetted WOFF2 files for these families. Each family is published under the SIL Open Font License 1.1. Full license texts ship with the fonts:

- Shippori Mincho (500, 700)
- Zen Kaku Gothic New (400, 500, 700)
- M PLUS Rounded 1c (400, 500, 700, 800; 桜餅 theme)

Non-Japanese UI locales fall back to fonts already installed on the reader's device. System font names in the CSS stacks are fallbacks and are not redistributed by this project.
