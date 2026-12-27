import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, MessageSquareQuote } from 'lucide-react';
import { LessonExample } from '../../data/curriculum/types';
import { useI18n, localize } from '../../i18n';
import { speakJapanese } from '../../utils/speech';

interface OriginalExamplesViewProps {
  examples: LessonExample[];
}

export const OriginalExamplesView: React.FC<OriginalExamplesViewProps> = ({ examples }) => {
  const { language, t } = useI18n();
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [audioErrorId, setAudioErrorId] = useState<string | null>(null);

  const handlePlay = (id: string, text: string) => {
    try {
      setPlayingId(id);
      setAudioErrorId(null);
      speakJapanese(text);
      setTimeout(() => setPlayingId(null), 1200);
    } catch {
      setAudioErrorId(id);
      setPlayingId(null);
    }
  };

  return (
    <div className="bg-[color:var(--paper-bg)] rounded-3xl border border-[color:var(--paper-85)] shadow-xs overflow-hidden">
      <div className="bg-[color:var(--paper-92a)] px-6 py-4 border-b border-[color:var(--paper-85)] flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)] flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-[color:var(--moss-50)]" />
          <span>{t('academy.examplesTitle')}</span>
        </h2>
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[length:var(--text-meta)] font-bold rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
          <Sparkles className="w-3 h-3" />
          <span>{t('academy.examplesOriginalBadge')}</span>
        </span>
      </div>

      <div className="p-6 space-y-4">
        {examples.map((ex, idx) => {
          const meaningText = localize(ex.meaning, language);
          const sentenceMeaningText = ex.sentenceMeaning ? localize(ex.sentenceMeaning, language) : undefined;
          const usageNoteText = ex.usageNote ? localize(ex.usageNote, language) : undefined;

          return (
            <div
              key={ex.id || idx}
              className="p-5 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)] space-y-3"
            >
              {/* Vocab Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span data-testid="example-japanese" className="text-[length:var(--text-ja-example)] font-bold font-japanese text-[color:var(--ink-24)] tracking-wide">
                    {ex.japanese}
                  </span>
                  <span className="text-[length:var(--text-sub)] font-semibold text-[color:var(--moss-50)] font-japanese">
                    [{ex.reading}]
                  </span>
                  <span className="text-[length:var(--text-romaji)] font-mono text-[color:var(--ink-50)]">
                    {ex.romaji}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handlePlay(`vocab-${idx}`, ex.japanese)}
                    data-testid={`play-btn-${idx}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] hover:border-[color:var(--moss-50)] hover:text-[color:var(--moss-50)] transition-colors cursor-pointer"
                    title={t('common.playAudio')}
                  >
                    {playingId === `vocab-${idx}` ? (
                      <Volume2 className="w-3.5 h-3.5 text-[color:var(--moss-50)] animate-pulse" />
                    ) : audioErrorId === `vocab-${idx}` ? (
                      <VolumeX className="w-3.5 h-3.5 text-red-500" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[color:var(--ink-50)]" />
                    )}
                    <span>{t('common.playAudio')}</span>
                  </button>
                </div>
              </div>

              {/* Vocab Meaning */}
              <p className="text-[length:var(--text-curriculum-explanation)] font-medium text-[color:var(--ink-33)] leading-[var(--lh-cjk-body)]">
                {t('academy.examplesDefPrefix')}{meaningText}
              </p>

              {/* Optional Usage Note */}
              {usageNoteText && (
                <p className="text-[length:var(--text-curriculum-explanation)] text-[color:var(--ink-50)] italic bg-[color:var(--paper-bg)]/60 px-3 py-1.5 rounded-lg border border-[color:var(--paper-90)] leading-[var(--lh-cjk-body)]">
                  {t('academy.examplesUsageNotePrefix')}{usageNoteText}
                </p>
              )}

              {/* Full Contextual Sentence */}
              {ex.sentence && (
                <div className="mt-3 pt-3 border-t border-[color:var(--paper-85)] space-y-1.5 bg-[color:var(--paper-bg)] p-3.5 rounded-xl">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[length:var(--text-meta)] font-extrabold uppercase tracking-wider text-[color:var(--moss-50)] flex items-center gap-1">
                      <MessageSquareQuote className="w-3.5 h-3.5" />
                      {t('academy.examplesSentenceHeader')}
                    </span>

                    <button
                      onClick={() => handlePlay(`sentence-${idx}`, ex.sentence!)}
                      data-testid={`play-sentence-btn-${idx}`}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] hover:text-[color:var(--moss-50)] hover:bg-[color:var(--paper-92)] transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>{t('academy.examplesPlaySentenceBtn')}</span>
                    </button>
                  </div>

                  <p className="text-[length:var(--text-ja-example)] font-bold font-japanese text-[color:var(--ink-24)] leading-[var(--lh-cjk-body)]" lang="ja">
                    {ex.sentence}
                  </p>

                  {ex.sentenceReading && (
                    <p className="text-[length:var(--text-meta)] text-[color:var(--moss-50)] font-japanese" lang="ja">
                      {ex.sentenceReading}
                    </p>
                  )}

                  {sentenceMeaningText && (
                    <p className="text-[length:var(--text-curriculum-explanation)] font-medium text-[color:var(--ink-33)] leading-[var(--lh-cjk-body)]">
                      {sentenceMeaningText}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
