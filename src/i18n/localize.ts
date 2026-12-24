import type { Language, LocalizedText } from './types';

export function localize(value: LocalizedText | Partial<Record<Language, string>>, lang: Language): string {
  return value[lang] || value.en || '';
}
