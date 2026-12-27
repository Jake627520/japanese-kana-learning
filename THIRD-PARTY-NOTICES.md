# Third-Party Notices

This project uses third-party software, locally bundled fonts, KanjiVG stroke data, and pre-generated VOICEVOX audio. Those third-party assets are **not** covered by the MIT license; see [NOTICE](./NOTICE), [ASSET-LICENSE.md](./ASSET-LICENSE.md), and [LICENSING.md](./LICENSING.md).

## Runtime libraries

### 1. react / react-dom
- **License**: MIT
- **Repository**: https://github.com/facebook/react

### 2. lucide-react
- **License**: ISC
- **Repository**: https://github.com/lucide-icons/lucide

## Build, test, and tooling

These packages are used to develop, type-check, test, or build the app. They are not the app's runtime UI libraries.

### 3. vite / @vitejs/plugin-react
- **License**: MIT
- **Repository**: https://github.com/vitejs/vite

### 4. tailwindcss / @tailwindcss/vite / autoprefixer
- **License**: MIT
- **Repository**: https://github.com/tailwindlabs/tailwindcss
- **autoprefixer**: https://github.com/postcss/autoprefixer

### 5. typescript
- **License**: Apache-2.0
- **Repository**: https://github.com/microsoft/TypeScript

### 6. vitest
- **License**: MIT
- **Repository**: https://github.com/vitest-dev/vitest

### 7. @types/node
- **License**: MIT
- **Repository**: https://github.com/DefinitelyTyped/DefinitelyTyped

### 8. sharp
- **License**: Apache-2.0
- **Repository**: https://github.com/lovell/sharp
- Used only by `npm run gen:icons` to render PWA icons. The production build does not need it.

## KanjiVG kana stroke assets (CC BY-SA 3.0)

- **Project**: KanjiVG (<http://kanjivg.tagaini.net>, <https://github.com/KanjiVG/kanjivg>)
- **Copyright**: `(c) 2009-2026 Ulrich Apel`
- **License**: Creative Commons Attribution-ShareAlike 3.0 Unported
- **Included assets**: 92 mirrored SVGs under `public/assets/strokes/kanjivg/svgs/` and derived path entries in `src/data/strokes/strokeAssetRegistry.ts`

## Local web fonts (SIL Open Font License 1.1)

The app self-hosts subsetted WOFF2 files. Font files are not requested from Google Fonts at runtime.

- Shippori Mincho — `src/assets/fonts/licenses/ShipporiMincho-OFL.txt`
- Zen Kaku Gothic New — `src/assets/fonts/licenses/ZenKakuGothicNew-OFL.txt`
- M PLUS Rounded 1c (桜餅 theme) — `src/assets/fonts/licenses/MPLUSRounded1c-OFL.txt`

## Audio

VOICEVOX-generated MP3s require the credit 「VOICEVOX:四国めたん」 and remain subject to the VOICEVOX terms and the 四国めたん terms. See [ASSET-LICENSE.md](./ASSET-LICENSE.md).
