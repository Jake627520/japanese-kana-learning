import React, { useEffect, useRef, useState, useMemo } from 'react';
import { themeColor } from '../utils/themeColor';
import { KanaItem } from '../types';
import { HIRAGANA_DATA, KATAKANA_DATA, ALL_LEARNABLE_KANA } from '../data/kanaData';
import { HIRAGANA_STROKES } from '../data/strokeData';
import { getKanaStrokeData, KanaStrokeData } from '../data/strokes/strokeAssetRegistry';
import { getStoredProgress, toggleKanaMastered } from '../utils/storage';
import { logLearningEvent } from '../utils/learningEvents';
import { speakJapanese } from '../utils/speech';
import { useI18n, localize } from '../i18n';
import {
  Eraser, Volume2, Check, ChevronLeft, ChevronRight, PenLine, Eye, EyeOff, ArrowLeft,
  Play, Pause, RotateCcw, SkipBack, SkipForward, Hash,
} from 'lucide-react';

interface Props {
  initialKanaId?: string | null;
  onProgressChange?: () => void;
  allowedKanaIds?: string[];
  onBackToLesson?: () => void;
  sourceLessonTitle?: string;
}

export function WritingPracticeView({
  initialKanaId,
  onProgressChange,
  allowedKanaIds,
  onBackToLesson,
  sourceLessonTitle,
}: Props) {
  const { t, language } = useI18n();
  const [scriptType, setScriptType] = useState<'hiragana' | 'katakana'>(() =>
    initialKanaId?.startsWith('k_') ? 'katakana' : 'hiragana'
  );

  useEffect(() => {
    if (initialKanaId?.startsWith('k_')) {
      setScriptType('katakana');
    } else if (initialKanaId?.startsWith('h_')) {
      setScriptType('hiragana');
    }
  }, [initialKanaId]);

  const list: KanaItem[] = useMemo(() => {
    if (allowedKanaIds !== undefined) {
      if (allowedKanaIds.length === 0) return [];
      const allowedSet = new Set(allowedKanaIds);
      const filtered = ALL_LEARNABLE_KANA.filter((k) => allowedSet.has(k.id));
      return filtered; // If none matched, returns [] (invalid selection empty state, no silent fallback)
    }
    return scriptType === 'katakana' ? KATAKANA_DATA : HIRAGANA_DATA;
  }, [allowedKanaIds, scriptType]);

  const [index, setIndex] = useState(() => {
    if (initialKanaId) {
      const idx = list.findIndex((k) => k.id === initialKanaId);
      return idx >= 0 ? idx : 0;
    }
    return 0;
  });
  const [showTrace, setShowTrace] = useState(true);
  const [masteredIds, setMasteredIds] = useState<string[]>(
    () => getStoredProgress().masteredKanaIds,
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [hasInk, setHasInk] = useState(false);
  // 換主題時重畫格線與描紅字（canvas 不會自己跟著 CSS 變數改色）
  const [themeVersion, setThemeVersion] = useState(0);

  useEffect(() => {
    const bump = () => setThemeVersion((v) => v + 1);
    window.addEventListener('themechange', bump);
    return () => window.removeEventListener('themechange', bump);
  }, []);

  useEffect(() => {
    if (initialKanaId) {
      const idx = list.findIndex((k) => k.id === initialKanaId);
      if (idx >= 0) {
        setIndex(idx);
        return;
      }
    }
    setIndex(0);
  }, [initialKanaId, list]);

  const kana = list[index] || list[0] || null;
  const guide = kana ? HIRAGANA_STROKES[kana.id] : undefined;
  const strokeData: KanaStrokeData | null = useMemo(
    () => (kana ? getKanaStrokeData(kana.kana) : null),
    [kana?.kana]
  );
  const isMastered = kana ? masteredIds.includes(kana.id) : false;

  const [activeStrokeIndex, setActiveStrokeIndex] = useState<number>(() => (strokeData ? strokeData.strokeCount : 0));
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showNumbers, setShowNumbers] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  // When kana changes, update stroke index to show all strokes initially and stop auto-play
  useEffect(() => {
    setIsPlaying(false);
    if (strokeData) {
      setActiveStrokeIndex(strokeData.strokeCount);
    } else {
      setActiveStrokeIndex(0);
    }
  }, [kana?.id, strokeData?.strokeCount]);

  // Auto-play interval
  useEffect(() => {
    if (!isPlaying || !strokeData) return;
    const intervalMs = Math.round(900 / playbackSpeed);
    const timer = setInterval(() => {
      setActiveStrokeIndex((current) => {
        if (current >= strokeData.strokeCount) {
          setIsPlaying(false);
          return strokeData.strokeCount;
        }
        return current + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, strokeData, playbackSpeed]);

  const handlePlayToggle = () => {
    if (!strokeData) return;
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (activeStrokeIndex >= strokeData.strokeCount) {
        setActiveStrokeIndex(1);
      }
      setIsPlaying(true);
    }
  };

  const handleNextStroke = () => {
    if (!strokeData) return;
    setIsPlaying(false);
    setActiveStrokeIndex((prev) => Math.min(strokeData.strokeCount, prev + 1));
  };

  const handlePrevStroke = () => {
    if (!strokeData) return;
    setIsPlaying(false);
    setActiveStrokeIndex((prev) => Math.max(1, prev - 1));
  };

  const handleReplay = () => {
    if (!strokeData) return;
    setActiveStrokeIndex(1);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!kana) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);

    ctx.strokeStyle = themeColor('--paper-85', '#D9CDB2');
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (showTrace && kana) {
      ctx.fillStyle = themeColor('--moss-93', '#E6EAD5');
      ctx.font = `${Math.floor(canvas.height * 0.72)}px "Hiragino Sans", "Yu Gothic", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(kana.kana, canvas.width / 2, canvas.height / 2 + canvas.height * 0.02);
    }
  }, [kana?.id, showTrace, themeVersion]);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const r = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * (canvas.width / r.width),
      y: (e.clientY - r.top) * (canvas.height / r.height),
    };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    drawingRef.current = true;
    setHasInk(true);
    const p = pos(e);
    ctx.strokeStyle = themeColor('--ink-24', '#221F18');
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    canvasRef.current?.setPointerCapture(e.pointerId);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const end = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    canvasRef.current?.releasePointerCapture(e.pointerId);
  };

  const clearInk = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasInk(false);

    ctx.strokeStyle = themeColor('--paper-85', '#D9CDB2');
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (showTrace) {
      ctx.fillStyle = themeColor('--moss-93', '#E6EAD5');
      ctx.font = `${Math.floor(canvas.height * 0.72)}px "Hiragino Sans", "Yu Gothic", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(kana.kana, canvas.width / 2, canvas.height / 2 + canvas.height * 0.02);
    }
  };

  const handleMastered = () => {
    if (!kana) return;
    const updated = toggleKanaMastered(kana.id);
    logLearningEvent({
      type: 'writing_complete',
      source: 'writing_view',
      kanaId: kana.id,
    });
    setMasteredIds(updated.masteredKanaIds);
    onProgressChange?.();
  };

  const goTo = (i: number) => {
    if (i < 0 || i >= list.length) return;
    setIndex(i);
  };

  return (
    <div className="space-y-6">
      {/* 課程脈絡返回條 */}
      {onBackToLesson && (
        <div className="bg-[color:var(--paper-bg)] p-4 rounded-2xl border border-[color:var(--moss-50)]/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[color:var(--ink-24)] font-medium">
            <span className="text-xs px-2.5 py-1 rounded-md bg-[color:var(--moss-93)] text-[color:var(--moss-50)] font-bold">
              {t('academy.practiceTypeWriting')}
            </span>
            <span>{sourceLessonTitle ? `${t('academy.sourceLabel')}${sourceLessonTitle}` : t('writing.subtitle')}</span>
          </div>
          <button
            onClick={onBackToLesson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[color:var(--paper-95)] bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{sourceLessonTitle ? `${t('writing.backToLessonPrefix')}${sourceLessonTitle}` : t('writing.backToLessonFallback')}</span>
          </button>
        </div>
      )}

      {/* 標題 */}
      <div className="bg-[color:var(--paper-bg)] p-5 sm:p-6 rounded-3xl border border-[color:var(--paper-85)] shadow-xs flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[color:var(--moss-93)] text-[color:var(--moss-50)] rounded-full text-xs font-bold mb-1">
            <PenLine className="w-3.5 h-3.5" />
            {t('writing.title')}
          </div>
          <h2 className="text-[length:var(--text-h2)] font-display font-bold text-[color:var(--ink-24)]">
            {t('writing.title')}
          </h2>
          <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)] mt-0.5">
            {t('writing.subtitle')}
          </p>
        </div>

        {allowedKanaIds === undefined && (
          <div className="inline-flex items-center gap-1 p-1 bg-[color:var(--paper-92a)] rounded-2xl border border-[color:var(--paper-85)]">
            <button
              type="button"
              onClick={() => {
                setScriptType('hiragana');
                setIndex(0);
              }}
              data-testid="writing-script-tab-hiragana"
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                scriptType === 'hiragana'
                  ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] shadow-xs'
                  : 'text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)]'
              }`}
            >
              {t('writing.hiraganaTab')}
            </button>
            <button
              type="button"
              onClick={() => {
                setScriptType('katakana');
                setIndex(0);
              }}
              data-testid="writing-script-tab-katakana"
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                scriptType === 'katakana'
                  ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] shadow-xs'
                  : 'text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)]'
              }`}
            >
              {t('writing.katakanaTab')}
            </button>
          </div>
        )}
      </div>

      {list.length === 0 ? (
        <div className="bg-[color:var(--paper-bg)] p-8 rounded-3xl border border-[color:var(--paper-85)] text-center space-y-4">
          <div className="text-base font-bold text-[color:var(--ink-24)]">
            {t('writing.missingLessonKanaTitle')}
          </div>
          <p className="text-xs text-[color:var(--ink-50)] max-w-md mx-auto">
            {t('writing.missingLessonKanaDesc')}
          </p>
          {onBackToLesson && (
            <button
              onClick={onBackToLesson}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[color:var(--paper-95)] bg-[color:var(--moss-50)] hover:bg-[color:var(--moss-43)] rounded-xl transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{sourceLessonTitle ? `${t('writing.backToLessonPrefix')}${sourceLessonTitle}` : t('writing.backToLessonFallback')}</span>
            </button>
          )}
        </div>
      ) : (
        <>
          {/* 兩欄：左筆順、右手寫區 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 左：示範與筆順 */}
            <div className="bg-[color:var(--paper-bg)] p-5 sm:p-6 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[color:var(--ink-24)]">
                    {strokeData ? t('writing.animatedStrokeTitle') : (guide ? t('writing.strokeOrderTitle') : t('writing.tracingDemoTitle'))}
                  </span>
                  {strokeData && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
                      {t('writing.kanjivgLicenseBadge')}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => speakJapanese(kana.kana)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-bold text-[color:var(--moss-50)] bg-[color:var(--moss-93)] rounded-xl hover:bg-[color:var(--moss-90)] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" /> {t('common.playAudio')}
                </button>
              </div>

              {/* 筆順向量動畫展示或字形展示 */}
              {strokeData ? (
                <div className="space-y-3">
                  <div className="relative flex flex-col items-center justify-center p-6 bg-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--paper-92)]">
                    <svg
                      viewBox={strokeData.viewBox || '0 0 109 109'}
                      className="w-44 h-44 sm:w-52 sm:h-52 select-none"
                      aria-label={`${kana.kana} ${t('writing.strokeOrderTitle')}`}
                      data-testid="kana-stroke-vector-svg"
                    >
                      {/* Grid cross lines (米字格) */}
                      <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="var(--paper-85, #D9CDB2)" strokeWidth="0.8" strokeDasharray="3 3" />
                      <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="var(--paper-85, #D9CDB2)" strokeWidth="0.8" strokeDasharray="3 3" />
                      <line x1="0" y1="0" x2="109" y2="109" stroke="var(--paper-85, #D9CDB2)" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.6" />
                      <line x1="109" y1="0" x2="0" y2="109" stroke="var(--paper-85, #D9CDB2)" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.6" />

                      {/* Ghost/Watermark of all strokes */}
                      <g stroke="var(--paper-85, #D9CDB2)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.4">
                        {strokeData.strokes.map((s) => (
                          <path key={`ghost-${s.index}`} d={s.d} />
                        ))}
                      </g>

                      {/* Active and Completed Strokes */}
                      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                        {strokeData.strokes.slice(0, activeStrokeIndex).map((s) => {
                          const isActive = s.index === activeStrokeIndex;
                          return (
                            <path
                              key={`stroke-${s.index}`}
                              d={s.d}
                              stroke={isActive ? 'var(--moss-50, #4A6B53)' : 'var(--ink-24, #221F18)'}
                              strokeWidth={isActive ? '6' : '5'}
                              className={isActive ? 'transition-all duration-300' : ''}
                            />
                          );
                        })}
                      </g>

                      {/* Stroke number indicators */}
                      {showNumbers && (
                        <g className="font-sans font-bold select-none">
                          {strokeData.strokes.slice(0, activeStrokeIndex).map((s) => {
                            if (!s.labelPoint) return null;
                            const isActive = s.index === activeStrokeIndex;
                            return (
                              <g key={`num-${s.index}`} transform={`translate(${s.labelPoint.x}, ${s.labelPoint.y})`}>
                                <circle
                                  cx="0"
                                  cy="0"
                                  r="5"
                                  fill={isActive ? 'var(--moss-50, #4A6B53)' : 'var(--paper-bg, #F9F8F6)'}
                                  stroke={isActive ? 'var(--moss-50, #4A6B53)' : 'var(--ink-50, #8A8578)'}
                                  strokeWidth="1.2"
                                />
                                <text
                                  x="0"
                                  y="0.5"
                                  textAnchor="middle"
                                  dominantBaseline="central"
                                  fill={isActive ? '#FFFFFF' : 'var(--ink-24, #221F18)'}
                                  fontSize="6.5"
                                  fontWeight="bold"
                                >
                                  {s.index}
                                </text>
                              </g>
                            );
                          })}
                        </g>
                      )}
                    </svg>

                    <div className="absolute top-3 right-3 text-xs font-bold text-[color:var(--moss-50)] uppercase tracking-wider bg-[color:var(--moss-93)] px-2 py-0.5 rounded-md">
                      {kana.romaji}
                    </div>

                    <div className="absolute bottom-3 left-3 text-[11px] font-bold text-[color:var(--ink-50)]" data-testid="stroke-step-indicator">
                      {t('writing.strokeProgress', { current: activeStrokeIndex, total: strokeData.strokeCount })}
                    </div>
                  </div>

                  {/* 筆順播放控制列 */}
                  <div className="flex items-center justify-between gap-1 bg-[color:var(--paper-92a)] p-2 rounded-2xl border border-[color:var(--paper-85)] flex-wrap">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        data-testid="stroke-prev-btn"
                        onClick={handlePrevStroke}
                        disabled={activeStrokeIndex <= 1}
                        title={t('writing.prevStrokeTitle')}
                        className="p-1.5 rounded-lg text-[color:var(--ink-24)] hover:bg-[color:var(--paper-bg)] disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer transition-colors"
                      >
                        <SkipBack className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        data-testid="stroke-play-all-btn"
                        onClick={handlePlayToggle}
                        title={isPlaying ? t('writing.pauseStrokeTitle') : t('writing.playStrokeTitle')}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-xs bg-[color:var(--moss-50)] text-[color:var(--paper-95)] hover:bg-[color:var(--moss-43)] cursor-pointer transition-colors"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlaying ? t('writing.pauseLabel') : t('writing.playLabel')}</span>
                      </button>
                      <button
                        type="button"
                        data-testid="stroke-next-btn"
                        onClick={handleNextStroke}
                        disabled={activeStrokeIndex >= strokeData.strokeCount}
                        title={t('writing.nextStrokeTitle')}
                        className="p-1.5 rounded-lg text-[color:var(--ink-24)] hover:bg-[color:var(--paper-bg)] disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer transition-colors"
                      >
                        <SkipForward className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        data-testid="stroke-replay-btn"
                        onClick={handleReplay}
                        title={t('writing.replayStrokeTitle')}
                        className="p-1.5 rounded-lg text-[color:var(--ink-24)] hover:bg-[color:var(--paper-bg)] cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        data-testid="stroke-toggle-numbers-btn"
                        onClick={() => setShowNumbers(!showNumbers)}
                        title={t('writing.toggleNumbersTitle')}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                          showNumbers
                            ? 'bg-[color:var(--moss-93)] text-[color:var(--moss-50)]'
                            : 'text-[color:var(--ink-50)] hover:bg-[color:var(--paper-bg)]'
                        }`}
                      >
                        <Hash className="w-3.5 h-3.5" />
                        <span>{t('writing.orderLabel')}</span>
                      </button>

                      {/* 速度切換 */}
                      <button
                        type="button"
                        data-testid="stroke-speed-btn"
                        onClick={() => setPlaybackSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 0.75 : 1))}
                        title={t('writing.speedToggleTitle')}
                        className="px-2 py-1 rounded-lg text-xs font-bold text-[color:var(--ink-24)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] hover:bg-[color:var(--paper-93)] cursor-pointer"
                      >
                        {playbackSpeed}x
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center p-8 bg-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--paper-92)]">
                  <div className="text-center space-y-2">
                    <div className="text-7xl font-extrabold text-[color:var(--ink-24)]">{kana.kana}</div>
                    <div className="text-sm font-extrabold text-[color:var(--moss-50)] uppercase tracking-wider">
                      {kana.romaji}
                    </div>
                  </div>
                </div>
              )}

              {guide ? (
                <div className="space-y-2 pt-2 border-t border-[color:var(--paper-92)]">
                  <div className="text-xs font-extrabold text-[color:var(--moss-50)]">
                    {guide.count}
                  </div>
                  <ol className="space-y-1.5">
                    {guide.steps.map((s, i) => (
                      <li key={i} className="text-xs text-[color:var(--ink-24)] leading-relaxed">{localize(s, language)}</li>
                    ))}
                  </ol>
                  {guide.note && (
                    <p className="text-[11px] text-[color:var(--kincha-47)] bg-[color:var(--paper-92a)] rounded-lg px-3 py-2 leading-relaxed">
                      {localize(guide.note, language)}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-2 pt-2 border-t border-[color:var(--paper-92)]">
                  <div className="text-xs font-extrabold text-[color:var(--moss-50)]">
                    {t('writing.strokeCountLabel', {
                      count: strokeData
                        ? (language === 'zh-TW' ? `${strokeData.strokeCount} 畫` : language === 'zh-CN' ? `${strokeData.strokeCount} 画` : strokeData.strokeCount)
                        : t('writing.byStructureLabel'),
                    })}
                  </div>
                  <p className="text-[11px] text-[color:var(--ink-50)] bg-[color:var(--paper-92a)] rounded-lg px-3 py-2 leading-relaxed">
                    {t('writing.vectorFallbackNote')}
                  </p>
                </div>
              )}

              {/* 第三方授權聲明 */}
              <div className="pt-2 border-t border-[color:var(--paper-92)] text-[10px] text-[color:var(--ink-50)] flex items-center justify-between">
                <span>{t('writing.kanjivgSourceFooter')}</span>
                <span>(c) Ulrich Apel</span>
              </div>
            </div>

            {/* 右：手寫區 */}
            <div className="bg-[color:var(--paper-bg)] p-5 sm:p-6 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[color:var(--ink-24)]">{t('writing.title')}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowTrace((v) => !v)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-bold text-[color:var(--ink-24)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-xl hover:bg-[color:var(--paper-93)] cursor-pointer"
                  >
                    {showTrace ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    {showTrace
                      ? (guide ? t('writing.hideStroke') : t('writing.hideTracingLabel'))
                      : (guide ? t('writing.showStroke') : t('writing.showTracingLabel'))}
                  </button>
                  <button
                    onClick={clearInk}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-bold text-[color:var(--ink-24)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-xl hover:bg-[color:var(--paper-93)] cursor-pointer"
                  >
                    <Eraser className="w-4 h-4" /> {t('writing.clearCanvas')}
                  </button>
                </div>
              </div>

              <canvas
                ref={canvasRef}
                width={480}
                height={480}
                onPointerDown={start}
                onPointerMove={move}
                onPointerUp={end}
                onPointerLeave={end}
                className="w-full aspect-square rounded-2xl border-2 border-dashed border-[color:var(--paper-85)] touch-none cursor-crosshair bg-[color:var(--paper-bg)]"
              />

              <button
                onClick={handleMastered}
                disabled={!hasInk && !isMastered}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 font-extrabold text-sm rounded-2xl transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  isMastered
                    ? 'bg-[color:var(--moss-93)] text-[color:var(--moss-50)] border border-[color:var(--moss-50)]/30'
                    : 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] hover:bg-[color:var(--moss-43)]'
                }`}
              >
                <Check className="w-4 h-4" />
                {isMastered ? t('study.unmarkMastered') : t('study.markMastered')}
              </button>
            </div>
          </div>

          {/* 上下一字 */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[color:var(--ink-24)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-xl hover:bg-[color:var(--paper-93)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> {t('common.previous')}
            </button>
            <span className="text-xs text-[color:var(--ink-50)] font-semibold">
              {index + 1} / {list.length}
            </span>
            <button
              onClick={() => goTo(index + 1)}
              disabled={index === list.length - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[color:var(--ink-24)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-xl hover:bg-[color:var(--paper-93)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {t('common.next')} <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
