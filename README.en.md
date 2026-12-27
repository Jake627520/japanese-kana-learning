# Japanese Kana Learning

[繁體中文](README.md#繁體中文) · [简体中文](README.zh-CN.md) · [English](README.en.md) · [한국어](README.md#한국어) · [Español](README.md#español) · [Português (Brasil)](README.md#português-brasil)

A static, zero-backend, offline-capable Japanese learning web app built around the core loop:
**Recognition → Audio Discrimination → Writing → Minimal Pairs → Speaking → Quizzing → Weakness Diagnostics → Spaced Repetition (SRS)**.

🔗 **Live Web App**: <https://jake627520.github.io/japanese-kana-learning/>

---

## Key Features

### 1. Full 208-Kana Coverage (Not Just 46 Basic Sounds)

| Category | Count |
|---|---:|
| Hiragana (Seion) | 46 |
| Katakana (Seion) | 46 |
| Voiced (Dakuon) | 40 |
| Semi-voiced (Handakuon) | 10 |
| Contracted (Yoon) | 66 |
| **Total** | **208** |

Most starter apps stop at the basic 46 characters. In real-world reading and listening, voiced sounds and contractions (dakuon/yoon) are where learners actually get stuck.

### 2. Pre-rendered Native Voice Audio

All 208 kana, 203 example words, 205 example sentences, 18 shadowing sentences (normal and slow), and the Special Sounds examples use static audio pre-generated with **VOICEVOX** (662 MP3 files, about 6.4 MB). Browser speech synthesis remains only as a fallback, for free input in Chat Tutor and when a clip is missing or fails to play.

Browser-native Web Speech Synthesis is inconsistent across devices and operating systems: some speech engines read isolated characters as raw alphabet labels, and contracted (yoon) or choked (sokuon) sounds frequently distort. Pre-rendering the entire audio catalog ensures consistent pronunciation.

Vocabulary and full sentences share the exact same voice persona across all modules, eliminating jarring timbre shifts between units.

### 3. Writing Practice with Intentional Self-Evaluation

- **Stroke-order diagrams** for 92 basic kana (46 Hiragana and 46 Katakana), drawn from KanjiVG SVGs (CC BY-SA 3.0), with stroke counts and per-stroke direction cues.
- Canvas handwriting area with toggleable **tracing mode** and **blind-recall mode**.
- Crosshair guidelines to assist character proportion and balance.
- **No algorithmic stroke grading**: Automated handwriting score algorithms produce high false-positive/false-negative rates on kana. Inaccurate feedback is more damaging than no score. Instead, learners calibrate by comparing their input directly with standard reference glyphs.

### 4. Easily Confused Kana: Distractors Pulled Strictly from the Same Cluster

21 curated pairs/triplets targeting specific confusion factors:

- **Loop vs. No Loop**: ぬ/め, る/ろ, ね/れ/わ
- **Mirror Symmetry**: さ/ち
- **Single-stroke Variation**: き/さ, は/ほ
- **Katakana Stroke Vector / Direction Traps**: シ/ツ, ソ/ン

In generic random quizzes, a question for ぬ might present distractors like か, さ, or と—options so dissimilar that learners can guess by elimination without recognizing distinctive features. Here, options are **drawn exclusively from the same confusion cluster**. Each set includes specific decision rules so learners know exactly what visual landmark to verify.

### 5. Five-step Shadowing: Self-Monitoring Loop Without Broken Machine Scores

Structured 5-step workflow: **Listen Only → Read & Listen → Whisper Shadowing → Record Output → Side-by-Side Comparison**

- Dual playback speeds (Normal / Slow). The slow clip is the same recording time-stretched to 0.7x, which preserves natural pitch contours.
- In-browser local audio recording with immediate sequential comparison: *Native Sample → Learner Recording*.
- Toggleable text visibility (hide Japanese, kana, or romaji) to train pure auditory processing.
- **No automated acoustic grading**: Pitch accent evaluation algorithms on the client side remain unreliable and frequently mislead beginners. The goal is training the learner's own ear to notice discrepancies.

### 6. Weakness-to-Shadowing Linkage

Missed kana during quizzes automatically link to shadowing sentences containing that sound. Retaining isolated glyphs is hard; practicing them in real spoken context reinforces phonetic recall and creates a closed loop between recognition and speaking.

### 7. JLPT N5 / N4 / N3 Practice: 280 Original Questions with Diagnostic Distractors

- **N5: 100 questions across 30 topics**, covering Kanji readings, rendaku, okurigana, counters, and particles.
- **N4: 90 questions across 30 topics**, adding usage discrimination (mondai 5), causative, passive (`によって`), giving/receiving vectors, appearance vs. hearsay (`そうです`), and 2 reading comprehension passages.
- **N3: 90 questions across 30 topics**, focusing on subtle nuance distinctions where multiple choices are grammatically valid but only one matches natural pragmatic usage (e.g., わけがない / わけではない, おかげで / せいで, ために / ように, ものだ / ことだ), along with short-passage and info-retrieval reading tasks.
- Free switching between N5, N4, and N3 levels anytime.
- **Weakness diagnosis**: Pinpoints recurring error patterns. Every topic has at least 3 questions to filter out noise.
- Distractors are derived from authentic learner pitfalls (e.g., forming て-form directly from ます-stems, aspect omission, or over-generalizing irregular conjugations).

### 8. Spaced Repetition System (SRS) & Progress Tracking

- **What actually schedules your reviews: the 6 fixed stages.** 10 min → 1 day → 3 days → 7 days → 14 days → 30 days. A correct answer moves a kana up one stage; a wrong answer moves it down one. Every due date you see comes from this.
- **An adaptive scheduler runs alongside it, but nothing it computes is used yet.** It tracks stability and difficulty per kana (first review after 10 min to 3 days depending on the rating; stability capped at 365 days), works out its own due date, and logs it next to the fixed-stage one so the two can be compared. Its state is saved and included in backups. Switching the app over to it is a later decision — today it is measurement only.
- Mastery map: 5 rings, one per kana group (Hiragana, Katakana, Dakuon, Handakuon, Yoon), each showing the share of mastered kana (informational only; **no arbitrary progression locks**).
- **Data is stored only on this device.** Progress (kana mastery, SRS schedule, quiz records) is saved in this browser's `localStorage`. There is no account or server, so records do **not** sync across devices or browsers automatically.
- **Using another device?** Open the **Backup & Restore Data** card on the dashboard, **Export** a JSON file here, then **Import** it on the other device. Export before clearing browser data or using private/incognito mode.
- **What a backup contains:** kana mastery, SRS review schedule (including the adaptive scheduler state), answer history (used by the dashboard stats, weak-kana ranking and confusable-pair analysis), shadowing progress, chat-lesson position, JLPT records, and your UI language. Backups exported before this change contain only kana progress and JLPT records; importing one keeps the other data already on the device.

### 9. Progressive Web App (PWA): Installable & Offline-capable

Addable to mobile and desktop home screens. The service worker precaches only the entry page and caches everything else on first use. HTML is network-first and bypasses the HTTP cache, so a new deploy shows up on the next load. Hashed build assets (`/assets/`) and audio (`/audio/`) are cache-first. The manifest and icons are stale-while-revalidate. Offline, the app works with the pages and assets this browser has already loaded. Audio works offline once a clip has been played: the browser fetches audio with Range requests, so the service worker stores the whole file and answers each Range request from it. Clips never played before still need a connection.

### 10. No Gated Content / Artificial Barriers

Kana training and JLPT paths remain completely unlocked from day one. Users may already know basic kana or be studying directly for N4/N3; enforcing arbitrary prerequisites wastes learner time.

### 11. Six Interface Languages

The app is available in 繁體中文, 简体中文, English, 한국어, Español, and Português (Brasil). Translated content covers all UI text, the meanings of example words, sentences, and vocabulary, stroke-order steps and notes, confusable-kana tips, shadowing meanings, focus points, and tips, JLPT topic names and descriptions, and every JLPT explanation. Japanese learning material (kana, words, sentences, questions) stays in Japanese. Pick a language from the selector in the header. The choice is saved in this browser and included in backups. On the first visit, the app follows the browser language.

### 12. Visual Themes

Four color themes: 原版・和紙 (the original washi-paper look), 藍染 (indigo), 桜餅 (sakura pink; it uses the locally bundled rounded M PLUS Rounded 1c font), and 夜学 (dark). Switch with the Theme menu (palette icon) next to the language selector. The menu label is localized for the current UI language (`header.themeLabel`), for example Theme in English, 風格 in Traditional Chinese, and テーマ in Japanese. The choice is saved in this browser only and is not part of backups. A link ending in `?theme=aizome`, `?theme=sakura`, or `?theme=yagaku` opens the app in that theme. Theme names are localized for the current UI language.

### 13. Foundation Original Curriculum (Public Beta)

This branch ships a 24-lesson original Foundation curriculum as Public Beta, next to the existing JLPT N5–N3 practice. Lessons cover writing systems, mora timing, hiragana and katakana, special sounds, input, listening, and a capstone check. Each lesson has Can-Do goals, linked knowledge points, teaching sections, original examples, common-mistake contrasts, practice links, and a formative assessment. Open it from the Curriculum tab (`#curriculum` / `#curriculum/<lesson-id>`).

---

## Tab Modules

| Tab | Details |
|---|---|
| Dashboard | Displays "Today's Actionable Next Step" (Weakness → Due Reviews → New Kana → Shadowing), mastery distribution, and backup tools. |
| Kana Chart | 208-character grid with filters for seion, dakuon, handakuon, yoon, and hiragana/katakana. Cells display live mastery status. |
| Kana Detail Card | Kana, romaji, audio, a representative vocabulary card, example words/sentences, and a mark-as-mastered toggle. |
| Writing | Stroke order guide, onion-skin tracing mode, and freehand practice canvas. |
| Quiz | 4 modes (Kana to Romaji, Audio to Kana, Romaji Typing, Hiragana/Katakana Conversion) with post-quiz mistake review and targeted drills. |
| Confused Kana | 21 confusion groups with visual cues and distinction rules. |
| Review Center | Weakness queue + scheduled SRS due items (mutually exclusive queues to avoid duplicate work). |
| Special Sounds | Sokuon (っ/ッ) and chouon (long vowels): rules and example words with audio. |
| JLPT Practice | 280 original N5/N4/N3 questions with level switcher and diagnostic error analysis. |
| Curriculum | 24 original Foundation lessons (Public Beta), with teaching, examples, practice links, and assessment. |
| Shadowing | 5-step shadowing system with built-in recording and dual-playback comparison. |
| Chat Tutor | Chat-style guided lesson: teaches kana row by row, with a short quiz after each row. |

---

## Tech Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · lucide-react

Pure client-side application. No backend server, no database, no third-party API keys. All progress is persisted locally in `localStorage`, and audio files are served as static assets.

## Getting Started

```bash
# http://localhost:3000, reachable from this machine only
npm install
npm run dev

# Open the dev server from a phone on the same Wi-Fi/LAN (trusted networks only)
npm run dev:lan
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Regenerating Audio

To re-synthesize audio assets, install and start the [VOICEVOX](https://voicevox.hiroshiba.jp/) local engine and ensure `ffmpeg` is installed:

```bash
node scripts/gen-kana-audio.mjs     # 208 kana clips
node scripts/gen-content-audio.mjs  # 418 word, sentence, vocabulary, and special-sound clips
node scripts/gen-audio.mjs          # 18 shadowing sentences, regular and time-stretched slow (36 clips)
```

## Data Validation

```bash
npm run lint            # TypeScript static type check
npm run validate:data   # Consistency check for kana and question datasets
```

---

## Licensing & Attribution

### Source code and original content

Source code, original educational content, original JLPT N5–N3 practice items, and the original 24-lesson Foundation curriculum are released under the **MIT License**. See [LICENSE](./LICENSE). The MIT license does **not** cover third-party assets redistributed with the app. [NOTICE](./NOTICE) states that scope.

### Audio attribution

The 662 MP3 files in this repository were synthesized with **VOICEVOX** using **四国めたん**. They are not under the MIT license. Commercial and non-commercial use, and redistribution inside an application, are permitted only under the VOICEVOX terms and the 四国めたん terms. The required credit is **「VOICEVOX:四国めたん」**.

- VOICEVOX terms: <https://voicevox.hiroshiba.jp/term/>
- 四国めたん terms: <https://zunko.jp/con_ongen_kiyaku.html>

If you fork this repository and keep these audio files, you must keep that credit and comply with both sets of terms. The VOICEVOX terms also require you to pass those obligations on to anyone you permit to use the audio. If you switch to another voice character, update the credit and follow that character's own terms.

### Third-party assets

See [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md) and [ASSET-LICENSE.md](./ASSET-LICENSE.md). UI icons are from Lucide (ISC License). The app self-hosts subsetted WOFF2 fonts (Shippori Mincho, Zen Kaku Gothic New, and M PLUS Rounded 1c) under the SIL Open Font License 1.1. Full license texts ship with the production build in `dist/assets/fonts/licenses/` (source copies live in `src/assets/fonts/licenses/`). Fonts are no longer loaded from Google Fonts. KanjiVG stroke-order SVGs and derived path data are licensed under CC BY-SA 3.0 (`(c) 2009-2026 Ulrich Apel / KanjiVG`).

### Educational content notice

1. Kana characters and standard Hepburn romanization are public linguistic conventions.
2. Vocabulary selections, example sentences, explanations, translations, JLPT practice questions, shadowing passages, stroke-order notes, and the original Foundation curriculum text are **original works created for this project**. Stroke-order vector drawings come from KanjiVG and stay under CC BY-SA 3.0.
3. JLPT questions are marked `license: 'own'` and `origin: 'own'`, and **contain no past official exam questions or copyrighted textbook material**.
4. No proprietary textbook content, paid course material, or third-party copyrighted curriculum was copied into this project.
