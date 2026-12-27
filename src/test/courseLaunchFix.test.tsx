import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import fs from 'node:fs';
import path from 'node:path';
import { I18nContext, translate, translateAroundCount } from '../i18n';
import { messages } from './dictionaries';

const noop = () => {};
function withI18n(node: React.ReactElement) {
  return (
    <I18nContext.Provider
      value={{
        language: 'zh-TW',
        setLanguage: noop,
        t: (k, vars) => translate(messages('zh-TW'), k, vars),
        pendingLanguage: null,
        failedLanguage: null,
        dismissLanguageError: noop,
        tAroundCount: (path, count) => translateAroundCount(messages('zh-TW'), path, count),
      }}
    >
      {node}
    </I18nContext.Provider>
  );
}
import { CurriculumCatalogView, canLaunchCurriculumLesson } from '../components/curriculum/CurriculumCatalogView';
import { ALL_CURRICULUM_LESSONS } from '../data/curriculum/localCurriculum';
import { FOUNDATION_BLUEPRINT } from '../data/curriculum/foundationBlueprint';

describe('R1B-F16-Bugfix-01: Course Launch in Public Beta Preview', () => {
  it('1. standard public vite aliases ship the 24-lesson curriculum without a local-course env flag', () => {
    const viteSrc = fs.readFileSync(path.resolve(process.cwd(), 'vite.config.ts'), 'utf8');
    expect(viteSrc).toContain("src/data/curriculum/localCurriculum.ts");
    expect(viteSrc).toContain("src/data/provenance/publicProvenance.ts");
  });

  it('2. always allows CurriculumLessonView launch in the standard public build', () => {
    expect(canLaunchCurriculumLesson({ VITE_LOCAL_COURSE_MODE: 'true', VITE_PUBLIC_BETA_PREVIEW: 'false' })).toBe(true);
    expect(canLaunchCurriculumLesson({ VITE_LOCAL_COURSE_MODE: 'false', VITE_PUBLIC_BETA_PREVIEW: 'true' })).toBe(true);
    expect(canLaunchCurriculumLesson({ VITE_LOCAL_COURSE_MODE: 'false', VITE_PUBLIC_BETA_PREVIEW: 'false' })).toBe(true);
  });

  it('3. renders enter-lesson-btn-<id> for all 24 F01–F24 lessons with exact canonical ID mapping', () => {
    const html = renderToStaticMarkup(
      withI18n(<CurriculumCatalogView onNavigate={() => {}} onLessonSelect={() => {}} />)
    );
    expect(ALL_CURRICULUM_LESSONS).toHaveLength(24);
    expect(FOUNDATION_BLUEPRINT).toHaveLength(24);
    for (const lesson of ALL_CURRICULUM_LESSONS) {
      expect(html).toContain(`data-testid="enter-lesson-btn-${lesson.id}"`);
    }
  });

  it('4. renders explicit invalid-lesson-error notice when initialLessonId is invalid', () => {
    const html = renderToStaticMarkup(
      withI18n(
        <CurriculumCatalogView
          onNavigate={() => {}}
          initialLessonId="lesson-does-not-exist"
          onLessonSelect={() => {}}
        />
      )
    );
    expect(html).toContain('data-testid="invalid-lesson-error"');
  });

  it('5. App.tsx synchronizes window.location.hash and clears targetCurriculumLessonId on #curriculum back navigation', () => {
    const appSrc = fs.readFileSync(path.resolve(process.cwd(), 'src/App.tsx'), 'utf8');
    expect(appSrc).toContain("window.location.hash = lessonId ? `#curriculum/${lessonId}` : '#curriculum'");
    expect(appSrc).toContain("if (rawHash === 'curriculum') {\n          setTargetCurriculumLessonId(null);");
  });
});
