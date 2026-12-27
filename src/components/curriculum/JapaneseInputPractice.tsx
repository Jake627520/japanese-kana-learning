import React, { useState } from 'react';
import { useI18n, localize, Language } from '../../i18n';

const DEFAULT_IME_LOCALE_TEXT: Record<
  string,
  { meaning: Partial<Record<Language, string>>; hint: Partial<Record<Language, string>> }
> = {
  'ime-p1': {
    meaning: {
      'zh-TW': '郵票', 'zh-CN': '邮票', en: 'Postage stamp', ko: '우표', es: 'Sello postal', 'pt-BR': 'Selo postal',
    },
    hint: {
      'zh-TW': '促音雙寫下一個子音 t：鍵入「kitte」',
      'zh-CN': '促音双写下一个辅音 t：键入“kitte”',
      en: 'Double the following consonant t for sokuon: type "kitte"',
      ko: '촉음은 뒤 자음 t를 겹쳐 적습니다: "kitte" 입력',
      es: 'Duplica la consonante t para sokuon: escribe "kitte"',
      'pt-BR': 'Dobre a consoante t para sokuon: digite "kitte"',
    },
  },
  'ime-p2': {
    meaning: {
      'zh-TW': '今晚', 'zh-CN': '今晚', en: 'Tonight', ko: '오늘 밤', es: 'Esta noche', 'pt-BR': 'Hoje à noite',
    },
    hint: {
      'zh-TW': '撥音在 y-row 前必須連敲兩次 n：鍵入「konnya」',
      'zh-CN': '拨音在 y 行前必须连敲两次 n：键入“konnya”',
      en: 'Type nn before y-row so ん stays separate: type "konnya"',
      ko: 'y행 앞 발음(ん)은 n을 두 번 칩니다: "konnya" 입력',
      es: 'Escribe nn antes de la fila y: "konnya"',
      'pt-BR': 'Digite nn antes da linha y: "konnya"',
    },
  },
  'ime-p3': {
    meaning: {
      'zh-TW': '東京', 'zh-CN': '东京', en: 'Tokyo', ko: '도쿄', es: 'Tokio', 'pt-BR': 'Tóquio',
    },
    hint: {
      'zh-TW': '直接鍵入拗音 kyo：鍵入「toukyou」',
      'zh-CN': '直接键入拗音 kyo：键入“toukyou”',
      en: 'Type contracted kyo + long o as ou: "toukyou"',
      ko: '요음 kyo와 장음 ou를 그대로 입력: "toukyou"',
      es: 'Escribe la sílaba contraída kyo y vocal larga ou: "toukyou"',
      'pt-BR': 'Digite o som contraído kyo e vogal longa ou: "toukyou"',
    },
  },
  'ime-p4': {
    meaning: {
      'zh-TW': '學校', 'zh-CN': '学校', en: 'School', ko: '학교', es: 'Escuela', 'pt-BR': 'Escola',
    },
    hint: {
      'zh-TW': '濁音 ga 與促音雙寫 k：鍵入「gakkou」',
      'zh-CN': '浊音 ga 与促音双写 k：键入“gakkou”',
      en: 'Voiced ga + double k for sokuon: type "gakkou"',
      ko: '탁음 ga와 촉음 kk 결합: "gakkou" 입력',
      es: 'Sonora ga y doble k para sokuon: escribe "gakkou"',
      'pt-BR': 'Sonora ga e kk para sokuon: digite "gakkou"',
    },
  },
  'ime-p5': {
    meaning: {
      'zh-TW': '日本', 'zh-CN': '日本', en: 'Japan', ko: '일본', es: 'Japón', 'pt-BR': 'Japão',
    },
    hint: {
      'zh-TW': '鍵入「nihon」或撥音結尾「nihonn」',
      'zh-CN': '键入“nihon”或拨音结尾“nihonn”',
      en: 'Type "nihon" or double-n ending "nihonn"',
      ko: '"nihon" 또는 끝 발음 "nihonn" 입력',
      es: 'Escribe "nihon" o "nihonn" al final',
      'pt-BR': 'Digite "nihon" ou "nihonn" no final',
    },
  },
  'ime-p6': {
    meaning: {
      'zh-TW': '咖啡', 'zh-CN': '咖啡', en: 'Coffee', ko: '커피', es: 'Café', 'pt-BR': 'Café',
    },
    hint: {
      'zh-TW': '片假名長音符使用減號「-」：鍵入「ko-hi-」',
      'zh-CN': '片假名长音符使用减号“-”：键入“ko-hi-”',
      en: 'Use hyphen "-" for katakana long vowel mark ー: type "ko-hi-"',
      ko: '가타카나 장음 부호 ー에는 하이픈 "-" 사용: "ko-hi-"',
      es: 'Usa el guion "-" para el alargamiento ー en katakana: "ko-hi-"',
      'pt-BR': 'Use hífen "-" para a vogal longa ー em katakana: "ko-hi-"',
    },
  },
};

export interface InputPracticePrompt {
  id: string;
  japanese: string;
  reading: string;
  romajiAccepted: string[];
  meaning: string;
  hint: string;
}

export const DEFAULT_IME_PROMPTS: InputPracticePrompt[] = [
  {
    id: 'ime-p1',
    japanese: '切手（きって）',
    reading: 'きって',
    romajiAccepted: ['kitte', 'きって'],
    meaning: '郵票',
    hint: '促音雙寫下一個子音 t：鍵入「kitte」',
  },
  {
    id: 'ime-p2',
    japanese: '今夜（こんや）',
    reading: 'こんや',
    romajiAccepted: ['konnya', 'konn-ya', 'こんや'],
    meaning: '今晚',
    hint: '撥音在 y-row 前必須連敲兩次 n：鍵入「konnya」',
  },
  {
    id: 'ime-p3',
    japanese: '東京（とうきょう）',
    reading: 'とうきょう',
    romajiAccepted: ['toukyou', 'tokyo', 'tookyoo', 'とうきょう'],
    meaning: '東京',
    hint: '直接鍵入拗音 kyo：鍵入「toukyou」',
  },
  {
    id: 'ime-p4',
    japanese: '学校（がっこう）',
    reading: 'がっこう',
    romajiAccepted: ['gakkou', 'gakkoo', 'がっこう'],
    meaning: '學校',
    hint: '濁音 ga 與促音雙寫 k：鍵入「gakkou」',
  },
  {
    id: 'ime-p5',
    japanese: '日本（にほん）',
    reading: 'にほん',
    romajiAccepted: ['nihon', 'nihonn', 'にほん'],
    meaning: '日本',
    hint: '鍵入「nihon」或撥音結尾「nihonn」',
  },
  {
    id: 'ime-p6',
    japanese: 'コーヒー',
    reading: 'コーヒー',
    romajiAccepted: ['ko-hi-', 'ko-hi', 'koohi-', 'コーヒー'],
    meaning: '咖啡',
    hint: '片假名長音符使用減號「-」：鍵入「ko-hi-」',
  },
];

export interface JapaneseInputPracticeProps {
  prompts?: InputPracticePrompt[];
  onComplete?: (score: number, total: number) => void;
  className?: string;
}

export const JapaneseInputPractice: React.FC<JapaneseInputPracticeProps> = ({
  prompts = DEFAULT_IME_PROMPTS,
  onComplete,
  className = '',
}) => {
  const { language, t } = useI18n();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputText, setInputText] = useState('');
  const [isComposing, setIsComposing] = useState(false);
  const [feedback, setFeedback] = useState<'IDLE' | 'CORRECT' | 'WRONG'>('IDLE');
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentPrompt = prompts[currentIndex];
  const promptLoc = currentPrompt ? DEFAULT_IME_LOCALE_TEXT[currentPrompt.id] : undefined;
  const localizedMeaning = promptLoc ? localize(promptLoc.meaning, language) : currentPrompt.meaning;
  const localizedHint = promptLoc ? localize(promptLoc.hint, language) : currentPrompt.hint;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
    if (feedback !== 'IDLE') {
      setFeedback('IDLE');
    }
  };

  const handleCompositionStart = () => {
    setIsComposing(true);
  };

  const handleCompositionEnd = (e: React.CompositionEvent<HTMLInputElement>) => {
    setIsComposing(false);
    setInputText(e.currentTarget.value);
  };

  const checkInput = (raw: string) => {
    const cleaned = raw.trim().toLowerCase();
    if (!cleaned) return false;

    return currentPrompt.romajiAccepted.some((accepted) => {
      const accClean = accepted.trim().toLowerCase();
      return cleaned === accClean || raw.trim() === accepted.trim();
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isComposing) return;

    const isCorrect = checkInput(inputText);
    if (isCorrect) {
      setFeedback('CORRECT');
      const newScore = score + 1;
      setScore(newScore);

      setTimeout(() => {
        if (currentIndex + 1 < prompts.length) {
          setCurrentIndex(currentIndex + 1);
          setInputText('');
          setFeedback('IDLE');
          setShowHint(false);
        } else {
          setCompleted(true);
          if (onComplete) {
            onComplete(newScore, prompts.length);
          }
        }
      }, 700);
    } else {
      setFeedback('WRONG');
      setShowHint(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setInputText('');
    setFeedback('IDLE');
    setShowHint(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className={`p-6 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800 rounded-xl text-center ${className}`}>
        <div className="text-3xl mb-2">🎉</div>
        <h4 className="text-[length:var(--text-card-title)] font-bold text-emerald-900 dark:text-emerald-200 mb-1">
          {t('academy.imeDoneTitle')}
        </h4>
        <p className="text-[length:var(--text-curriculum-explanation)] text-emerald-700 dark:text-emerald-300 mb-4">
          {t('academy.imeDoneSummary', { score, total: prompts.length, pct: (score / prompts.length * 100).toFixed(0) })}
        </p>
        <button
          onClick={handleRestart}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[length:var(--text-control)] font-medium transition-colors"
        >
          {t('academy.imeRestartBtn')}
        </button>
      </div>
    );
  }

  return (
    <div className={`p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <span className="text-[length:var(--text-meta)] font-semibold px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
          {t('academy.imeTitle')}
        </span>
        <span className="text-[length:var(--text-meta)] text-slate-500 dark:text-slate-400">
          {t('academy.imeProgress', { current: currentIndex + 1, total: prompts.length })}
        </span>
      </div>

      <div className="text-center py-4 bg-slate-50 dark:bg-slate-800/60 rounded-lg mb-4">
        <div className="text-[length:var(--text-sub)] font-medium text-slate-500 dark:text-slate-400 mb-1">
          {t('academy.imeSubtitle')}
        </div>
        <div className="text-[length:var(--text-ja-vocab)] font-bold text-slate-900 dark:text-slate-100 tracking-wider">
          {currentPrompt.japanese}
        </div>
        <div className="text-[length:var(--text-meta)] text-slate-500 dark:text-slate-400 mt-1">
          {t('academy.imeMeaningLabel')}{localizedMeaning}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <input
            type="text"
            value={inputText}
            onChange={handleInputChange}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            placeholder={t('academy.imeInputPlaceholder')}
            data-testid="ime-practice-input"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            className={`w-full px-4 py-3 rounded-lg border text-[length:var(--text-control)] font-mono tracking-wide focus:outline-none focus:ring-2 transition-all ${
              feedback === 'CORRECT'
                ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-100 focus:ring-emerald-400'
                : feedback === 'WRONG'
                ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20 text-rose-900 dark:text-rose-100 focus:ring-rose-400'
                : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-indigo-500'
            }`}
          />
          {feedback === 'CORRECT' && (
            <span className="absolute right-3 top-3.5 text-emerald-600 font-bold text-[length:var(--text-sub)]">
              ✓ {t('academy.imeCorrectMsg')}
            </span>
          )}
        </div>

        {showHint && (
          <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg text-[length:var(--text-meta)] text-amber-800 dark:text-amber-200 flex items-start gap-2">
            <span>{t('academy.imePromptLabel')}</span>
            <span>{localizedHint}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="text-[length:var(--text-control)] text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 underline"
          >
            {t('academy.imeHintShow')}
          </button>
          <button
            type="submit"
            data-testid="ime-practice-submit"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-[length:var(--text-control)] font-medium transition-colors"
          >
            {t('academy.imeCheckBtn')}
          </button>
        </div>
      </form>
    </div>
  );
};
