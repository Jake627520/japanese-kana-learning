# Third-Party Notices

This project uses third-party software and remotely loaded fonts. Pre-generated VOICEVOX audio is **not** covered by the MIT license; see [NOTICE](./NOTICE) and [ASSET-LICENSE.md](./ASSET-LICENSE.md).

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

## Webfonts (loaded from Google Fonts, not bundled)

These families are requested from Google Fonts at runtime. Their font files are not stored in this repository. Each is published under the SIL Open Font License 1.1.

- Shippori Mincho
- Zen Kaku Gothic New
- Noto Serif TC, Noto Serif SC
- Noto Sans KR, Noto Serif KR
- Carlito, Tinos
- M PLUS Rounded 1c (桜餅 theme)

## Audio

VOICEVOX-generated MP3s require the credit 「VOICEVOX:四国めたん」 and remain subject to the VOICEVOX terms and the 四国めたん terms. See [ASSET-LICENSE.md](./ASSET-LICENSE.md).
