import React from 'react';
import { Globe } from 'lucide-react';
import { useI18n } from '../../i18n';

/**
 * Transparently discloses when curriculum and knowledge-point materials fall back
 * to English ('en') for UI-supported languages whose curriculum translation
 * is outside the Foundation release scope (ko, es, pt-BR).
 */
export const CurriculumFallbackBanner: React.FC = () => {
  const { language } = useI18n();

  if (language === 'zh-TW' || language === 'zh-CN' || language === 'en') {
    return null;
  }

  const messages: Record<'ko' | 'es' | 'pt-BR' | 'ja', { title: string; body: string }> = {
    ko: {
      title: '교재 언어 안내 (Curriculum Fallback: English)',
      body: '앱 인터페이스는 한국어로 제공되지만, 현재 Foundation 과정 교재 본문·예문 설명 및 평가는 영어(en)로 표시됩니다.',
    },
    es: {
      title: 'Idioma del currículo (Curriculum Fallback: English)',
      body: 'La interfaz está localizada en español, pero actualmente el contenido de las lecciones y las evaluaciones del nivel Foundation se muestran en inglés (en).',
    },
    'pt-BR': {
      title: 'Idioma do currículo (Curriculum Fallback: English)',
      body: 'A interface está em português, mas o conteúdo das lições e avaliações do módulo Foundation é exibido atualmente em inglês (en).',
    },
    ja: {
      title: '教材言語のお知らせ',
      body: '画面表示は日本語ですが、現在の Foundation 課程の本文・例文の説明・評価は英語で表示されます。',
    },
  };

  const msg = messages[language as 'ko' | 'es' | 'pt-BR' | 'ja'];
  if (!msg) return null;

  return (
    <div
      className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800/60 flex items-start gap-2.5 text-[length:var(--text-curriculum-explanation)] text-sky-900 dark:text-sky-200"
      data-testid="curriculum-locale-fallback-notice"
      role="note"
    >
      <Globe className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
      <div>
        <div className="font-bold">{msg.title}</div>
        <p className="opacity-90 mt-0.5">{msg.body}</p>
      </div>
    </div>
  );
};
