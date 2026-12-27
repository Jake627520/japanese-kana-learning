/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'path';
import { defineConfig } from 'vite';

const OFL_LICENSE_FILENAMES = [
  'MPLUSRounded1c-OFL.txt',
  'ShipporiMincho-OFL.txt',
  'ZenKakuGothicNew-OFL.txt',
] as const;

const curriculumAliases = {
  '@': path.resolve(__dirname, '.'),
  '@curriculum-data': path.resolve(__dirname, 'src/data/curriculum/localCurriculum.ts'),
  '@course-provenance-data': path.resolve(__dirname, 'src/data/provenance/publicProvenance.ts'),
  '@practical-assessment-data': path.resolve(
    __dirname,
    'src/data/curriculum/foundation/practicalAssessmentData.ts',
  ),
  '@knowledge-data': path.resolve(__dirname, 'src/data/knowledge/registry.ts'),
  '@foundation-blueprint': path.resolve(__dirname, 'src/data/curriculum/foundationBlueprint.ts'),
};

export default defineConfig({
  base: '/japanese-kana-learning/',
  plugins: [
    {
      name: 'ship-ofl-font-licenses',
      apply: 'build',
      generateBundle() {
        for (const filename of OFL_LICENSE_FILENAMES) {
          const sourcePath = path.resolve(__dirname, 'src/assets/fonts/licenses', filename);
          this.emitFile({
            type: 'asset',
            fileName: `assets/fonts/licenses/${filename}`,
            source: fs.readFileSync(sourcePath),
          });
        }
      },
    },
    react(),
    tailwindcss(),
  ],
  server: {
    // Agent worktrees under .claude/worktrees are full app copies; edits there reload this dev server.
    // Anchored to this root so a dev server started inside a worktree still watches its own files.
    watch: { ignored: [`${path.resolve(__dirname, '.claude')}/**`] },
  },
  resolve: {
    alias: curriculumAliases,
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['e2e/**', 'node_modules/**', 'dist/**'],
    environment: 'node',
    setupFiles: ['src/test/setup.ts'],
    alias: curriculumAliases,
  },
});
