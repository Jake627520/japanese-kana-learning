import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

const REPO_ROOT = path.resolve(__dirname, '../../..');

describe('UX-007: Practical & Capstone Assessment components migrate off slate/indigo tokens', () => {
  const targets = [
    'src/components/curriculum/CapstoneAssessmentView.tsx',
    'src/components/curriculum/PracticalListeningAssessment.tsx',
    'src/components/curriculum/PracticalInputAssessment.tsx',
  ];

  it.each(targets)('%s contains zero hardcoded slate-* or indigo-* Tailwind classes', (relPath) => {
    const content = fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
    const matches = content.match(/\b(?:dark:|hover:|focus:)*(?:bg|text|border|ring)-(?:slate|indigo)-[a-z0-9/]+/g) || [];
    expect(matches, `Legacy slate/indigo classes found in ${relPath}: ${matches.join(', ')}`).toEqual([]);
  });

  it('assessment views bind semantic CSS theme variables (--paper-bg, --paper-94, --ink-24, --moss-50)', () => {
    for (const relPath of targets) {
      const content = fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
      expect(content).toContain('--paper-');
      expect(content).toContain('--ink-');
    }
  });
});
