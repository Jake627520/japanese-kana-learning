# Asset License Matrix

Scope of the repository license is also stated in [NOTICE](./NOTICE). Source code and original educational content are MIT. The pre-generated audio files are not.

| Asset Type | Source | License | Attribution Required | Status |
|---|---|---|---|---|
| **Audio (kana, content, shadowing)** | **VOICEVOX:四国めたん** | VOICEVOX terms and 四国めたん terms. **Not MIT.** Commercial and non-commercial use are permitted, and redistribution inside an application is permitted, subject to those terms. | **YES — mandatory: 「VOICEVOX:四国めたん」** | ATTRIBUTED |
| Audio (fallback) | Web Speech API | Native browser speech engine | No | SAFE |
| UI Icons | `lucide-react` | ISC License | Recommended in `THIRD-PARTY-NOTICES.md` | SAFE |
| App Icon | Original SVG (this project) | MIT (same as source) | No | SAFE |
| Webfonts | Google Fonts (not bundled in this repository) | SIL Open Font License 1.1 | Not required in the UI: the font files are loaded from Google Fonts and are not redistributed here | SAFE |
| System fonts | Fonts already installed on the reader's device | OS default | No | SAFE |

## Audio attribution (required)

662 MP3 files ship with this project (6,421,459 bytes, about 6.4 MB):

- `public/audio/kana/` — 208 clips, one per kana
- `public/audio/content/` — 418 clips. These are the unique texts collected for example words (203), example sentences (205), Special Sounds examples that are not already example words (9), and one vocabulary reading that does not appear in the example-word list (1). Identical text is stored once.
- `public/audio/shadowing/` — 36 clips (18 sentences × normal and slow)

All were generated with [VOICEVOX](https://voicevox.hiroshiba.jp/) using the character **四国めたん**.

These audio files are outside the MIT license. Redistributing or reusing them, including in a fork, requires compliance with:

1. the VOICEVOX software terms: <https://voicevox.hiroshiba.jp/term/>
2. the 四国めたん voice terms: <https://zunko.jp/con_ongen_kiyaku.html>

The VOICEVOX terms permit commercial and non-commercial use of generated audio, require a credit that shows VOICEVOX was used, and require that each voice library's own terms are followed. They also require that anyone you permit to use the audio is obligated to follow those same conditions and to pass the obligation on.

四国めたん's terms require the credit **「VOICEVOX:四国めたん」**.

**Where the credit appears:** site-wide footer, visible on every tab (`src/App.tsx`), and again on the shadowing page (`src/components/ShadowingView.tsx`).

> Forks that keep these audio files must keep the credit and must keep complying with the VOICEVOX terms and the 四国めたん terms. Regenerating with a different character requires updating the credit to that character and complying with that character's own terms.

## Webfonts

The app loads these families from Google Fonts. None of the font files are stored in this repository:

- Shippori Mincho
- Zen Kaku Gothic New
- Noto Serif TC and Noto Serif SC
- Noto Sans KR and Noto Serif KR
- Carlito and Tinos (English, Spanish, and Portuguese interfaces, as metric-compatible fallbacks)
- M PLUS Rounded 1c (桜餅 theme only)

Each of those families is published under the SIL Open Font License 1.1. System font names in the CSS stacks are fallbacks and are not redistributed by this project.
