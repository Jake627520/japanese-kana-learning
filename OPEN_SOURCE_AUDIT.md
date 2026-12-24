# Open Source & Compliance Audit Report

## 1. Audit Scope & Overview
This audit evaluates the open-source compliance, asset licensing, and intellectual property readiness of the Japanese Kana Learning repository for public release.

## 2. Licensing Breakdown

### 2.1 Original Source Code
- **License**: MIT License (`LICENSE`)
- **Scope**: Stated in [`NOTICE`](./NOTICE). The MIT license covers project-authored React components, TypeScript utility functions, state management, configuration files, and original educational content.
- **Detection**: `LICENSE` is kept as the unmodified MIT text so GitHub can identify the repository license. The audio exception is recorded in `NOTICE` and `ASSET-LICENSE.md`, not by editing the MIT text.

### 2.2 Third-Party Dependencies
- **Details**: Documented in [`THIRD-PARTY-NOTICES.md`](./THIRD-PARTY-NOTICES.md).
- **Licenses**:
  - `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `autoprefixer`, `vitest`, `@types/node`: MIT License
  - `lucide-react`: ISC License
  - `typescript`, `sharp`: Apache-2.0 License
- **Compliance Status**: All third-party packages currently declared in `package.json` are distributed under permissive open-source licenses compatible with commercial and non-commercial redistribution.

### 2.3 Assets & Media
- **Details**: Documented in [`ASSET-LICENSE.md`](./ASSET-LICENSE.md).
- **UI Icons**: Provided by `lucide-react` under the ISC License.
- **App icon**: Original SVG created for this project, covered by the MIT license.
- **Typography**: The app loads Shippori Mincho, Zen Kaku Gothic New, Noto Serif TC, Noto Serif SC, Noto Sans KR, Noto Serif KR, Carlito, Tinos, and (for the 桜餅 theme) M PLUS Rounded 1c from Google Fonts. Those families are under the SIL Open Font License 1.1. The font files are not bundled in this repository. Other names in the CSS stacks are system fonts used as fallbacks.
- **Audio Assets**: 662 MP3 files are bundled (208 kana + 418 content clips + 36 shadowing clips), about 6.4 MB, generated with [VOICEVOX](https://voicevox.hiroshiba.jp/) using the character 四国めたん. These files are **not** under the MIT license. Commercial and non-commercial use and in-app redistribution are permitted only under the [VOICEVOX terms](https://voicevox.hiroshiba.jp/term/) and the [四国めたん terms](https://zunko.jp/con_ongen_kiyaku.html), **conditional on crediting 「VOICEVOX:四国めたん」**. The credit is rendered in the site-wide footer and on the shadowing page. Anyone who redistributes or reuses the audio files, including in a fork, must comply with those terms. See [`ASSET-LICENSE.md`](./ASSET-LICENSE.md).
- **Audio Fallback**: When a pre-generated clip is missing or fails to play, and for free input in Chat Tutor, the app falls back to the user agent's native Web Speech API engine.

### 2.4 Educational Content
- **Linguistic Data**: Kana symbols (Hiragana/Katakana) and standard Hepburn/Nihon-shiki romanizations represent standard linguistic information.
- **Stroke-order notes**: Original written guidance (stroke count and direction). The project does not bundle KanjiVG path data.
- **Example Sentences & Explanations**: Project-authored original content created specifically for this application.
- **Proprietary Materials**: No proprietary textbook materials, copyrighted courseware, or commercial dataset contents are intentionally included.

## 3. Security & Cleanliness Audit
- **Secrets & API Keys**: Verified zero exposure of API keys, environment variables, or private credentials.
- **Legacy Framework Artifacts**: Express server files, `dotenv`, `@google/genai`, and Google AI Studio metadata (`metadata.json`, `DISABLE_HMR` flags, `.aistudio`) have been completely removed.
