import React, { useEffect, useState } from 'react';
import { NavigationTab } from '../types';
import {
  Home,
  Grid,
  BookOpen,
  BrainCircuit,
  RefreshCw,
  Sparkles,
  AudioLines,
  GraduationCap,
  Headphones,
  MessagesSquare,
  PenLine,
  Layers,
  LayoutGrid,
  X,
  Compass,
  Zap,
  TrendingUp,
  Settings,
} from 'lucide-react';
import { useI18n } from '../i18n';
import { LanguageSelector } from './LanguageSelector';
import { ThemePicker } from './ThemePicker';
import { ReadingSizeId, READING_SIZE_PRESETS, applyReadingSize, getInitialReadingSize } from '../readingSize';

const PRIMARY_TABS: NavigationTab[] = ['home', 'grid', 'quiz', 'review'];

interface NavigationProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  wrongCount: number;
}

export function Navigation({ currentTab, onSelectTab, wrongCount }: NavigationProps) {
  const { t } = useI18n();
  const [readingSize, setReadingSize] = React.useState<ReadingSizeId>(getInitialReadingSize);
  const handleReadingSizeChange = (size: ReadingSizeId) => {
    applyReadingSize(size);
    setReadingSize(size);
  };
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    if (!isSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSheetOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isSheetOpen]);

  const navItems: {
    id: NavigationTab;
    label: string;
    shortLabel: string;
    icon: React.ElementType;
    badge?: number;
  }[] = [
    { id: 'home', label: t('nav.home'), shortLabel: t('nav.homeShort'), icon: Home },
    { id: 'curriculum', label: t('nav.curriculum'), shortLabel: t('nav.curriculumShort'), icon: Sparkles },
    { id: 'knowledge', label: t('nav.knowledge'), shortLabel: t('nav.knowledgeShort'), icon: Compass },
    { id: 'practice', label: t('nav.practiceHub'), shortLabel: t('nav.practiceHubShort'), icon: Zap },
    { id: 'progress', label: t('nav.progress'), shortLabel: t('nav.progressShort'), icon: TrendingUp },
    { id: 'grid', label: t('nav.grid'), shortLabel: t('nav.gridShort'), icon: Grid },
    { id: 'study', label: t('nav.study'), shortLabel: t('nav.studyShort'), icon: BookOpen },
    { id: 'writing', label: t('nav.writing'), shortLabel: t('nav.writingShort'), icon: PenLine },
    { id: 'quiz', label: t('nav.quiz'), shortLabel: t('nav.quizShort'), icon: BrainCircuit },
    { id: 'confusable', label: t('nav.confusable'), shortLabel: t('nav.confusableShort'), icon: Layers },
    { id: 'review', label: t('nav.review'), shortLabel: t('nav.reviewShort'), icon: RefreshCw, badge: wrongCount },
    { id: 'special', label: t('nav.special'), shortLabel: t('nav.specialShort'), icon: AudioLines },
    { id: 'jlpt', label: t('nav.jlpt'), shortLabel: t('nav.jlptShort'), icon: GraduationCap },
    { id: 'shadowing', label: t('nav.shadowing'), shortLabel: t('nav.shadowingShort'), icon: Headphones },
    { id: 'chat', label: t('nav.chat'), shortLabel: t('nav.chatShort'), icon: MessagesSquare },
    { id: 'settings', label: t('nav.settings'), shortLabel: t('nav.settingsShort'), icon: Settings },
  ];

  const desktopGroups: { label: string; ids: NavigationTab[] }[] = [
    { label: t('nav.learningPathGroup'), ids: ['home', 'curriculum', 'knowledge'] },
    { label: t('nav.practiceToolsGroup'), ids: ['practice', 'grid', 'study', 'writing', 'quiz', 'confusable', 'review', 'special', 'jlpt', 'shadowing', 'chat'] },
    { label: t('nav.progressSettingsGroup'), ids: ['progress', 'settings'] },
  ];

  const sheetGroups: { label: string; ids: NavigationTab[] }[] = [
    { label: t('nav.learningPathGroup'), ids: ['curriculum', 'knowledge', 'practice'] },
    { label: t('nav.practiceToolsGroup'), ids: ['study', 'writing', 'confusable', 'special', 'jlpt', 'shadowing', 'chat'] },
    { label: t('nav.progressSettingsGroup'), ids: ['progress', 'settings'] },
  ];

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-3xl p-5 elev-2 shrink-0 sticky top-8">
        <div className="flex items-center justify-between gap-3 px-3 py-2 mb-4 border-b border-[color:var(--paper-92)] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] rounded-2xl flex items-center justify-center font-extrabold text-xl elev-green">
              あ
            </div>
            <div>
              <h1 className="font-display font-bold text-base text-[color:var(--ink-24)] tracking-tight">{t('nav.appTitle')}</h1>
              <span className="text-[11px] font-semibold text-[color:var(--moss-50)] bg-[color:var(--moss-93)] px-2 py-0.5 rounded-full inline-block">
                {t('nav.srsBadge')}
              </span>
            </div>
          </div>
        </div>

        <div className="px-3 pb-3 mb-2 flex items-center justify-between border-b border-[color:var(--paper-92)]">
          <span className="text-xs font-bold text-[color:var(--ink-50)]">{t('header.selectLanguage')}</span>
          <LanguageSelector variant="header" />
        </div>
        <div className="px-3 pb-3 mb-2 flex items-center justify-between border-b border-[color:var(--paper-92)]">
          <span className="text-xs font-bold text-[color:var(--ink-50)]">{t('header.themeLabel')}</span>
          <ThemePicker />
        </div>
        <div className="px-3 pb-3 mb-2 flex items-center justify-between border-b border-[color:var(--paper-92)]">
          <span className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)]">{t('header.readingSizeLabel')}</span>
          <div className="flex items-center gap-1" role="group" aria-label={t('header.readingSizeAriaLabel')}>
            {(['standard', 'comfort', 'large'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                data-testid={`reading-size-${sz}`}
                aria-pressed={readingSize === sz}
                onClick={() => handleReadingSizeChange(sz)}
                className={`px-2 py-0.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  readingSize === sz
                    ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] border-[color:var(--moss-50)]'
                    : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-50)] border-[color:var(--paper-85)] hover:text-[color:var(--ink-24)]'
                }`}
              >
                {READING_SIZE_PRESETS[sz].px}
              </button>
            ))}
          </div>
        </div>

        <nav className="space-y-4">
          {desktopGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              <div className="px-4 text-[10px] font-extrabold uppercase tracking-wide text-[color:var(--ink-62)]">
                {group.label}
              </div>
              {group.ids.map((id) => {
                const item = navItems.find((n) => n.id === id);
                if (!item) return null;
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onSelectTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-bold text-[length:var(--text-nav)] transition-all cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] elev-green'
                        : 'text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] hover:bg-[color:var(--paper-bg)] hover:translate-x-0.5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span
                        className={`px-2 py-0.5 text-xs font-extrabold rounded-full ${
                          isActive ? 'bg-[color:var(--paper-bg)]/20 text-[color:var(--paper-95)]' : 'bg-[color:var(--shu-87)] text-[color:var(--shu-52a)]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="mt-8 p-4 bg-gradient-to-br from-[color:var(--moss-95)] to-[color:var(--paper-bg)] rounded-2xl border border-[color:var(--moss-93)] text-xs text-[color:var(--ink-50)] space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-[color:var(--ink-24)]">
            <Sparkles className="w-4 h-4 text-[color:var(--moss-50)]" />
            {t('nav.memoryGuideTitle')}
          </div>
          <p>{t('nav.memoryGuideDesc')}</p>
        </div>
      </aside>

      <div className="lg:hidden w-full flex items-center justify-between px-4 py-3 bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-2xl mb-4 shadow-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[color:var(--moss-50)] to-[color:var(--moss-43)] text-[color:var(--paper-95)] rounded-xl flex items-center justify-center font-extrabold text-sm elev-green">
            あ
          </div>
          <span className="font-display font-bold text-sm text-[color:var(--ink-24)]">{t('nav.appTitle')}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ThemePicker />
          <LanguageSelector variant="compact" />
        </div>
      </div>

      <div
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-[color:var(--paper-bg)] border-t border-[color:var(--paper-85)] px-2 pt-2 z-50 grid grid-cols-5 gap-1 shadow-lg"
        style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}
      >
        {PRIMARY_TABS.map((id) => {
          const item = navItems.find((n) => n.id === id);
          if (!item) return null;
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 min-h-[52px] px-1 rounded-xl transition-all relative cursor-pointer ${
                isActive ? 'text-[color:var(--moss-50)] bg-[color:var(--moss-95)]' : 'text-[color:var(--ink-50)] active:bg-[color:var(--paper-92)]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold whitespace-nowrap">{item.shortLabel}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-0 right-1.5 min-w-4 h-4 px-1 bg-red-500 text-[color:var(--paper-95)] text-[9px] font-extrabold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {(() => {
          const activeInSheet = navItems.find(
            (n) => n.id === currentTab && !PRIMARY_TABS.includes(n.id)
          );
          const Icon = activeInSheet ? activeInSheet.icon : LayoutGrid;
          return (
            <button
              onClick={() => setIsSheetOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isSheetOpen}
              className={`flex flex-col items-center justify-center gap-1 min-h-[52px] px-1 rounded-xl transition-all cursor-pointer ${
                activeInSheet ? 'text-[color:var(--moss-50)] bg-[color:var(--moss-95)]' : 'text-[color:var(--ink-50)] active:bg-[color:var(--paper-92)]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold whitespace-nowrap">
                {activeInSheet ? activeInSheet.shortLabel : t('nav.more')}
              </span>
            </button>
          );
        })()}
      </div>

      {isSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={t('nav.more')}>
          <div
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]"
            onClick={() => setIsSheetOpen(false)}
          />
          <div
            className="absolute bottom-0 left-0 right-0 bg-[color:var(--paper-bg)] rounded-t-3xl border-t border-[color:var(--paper-85)] px-5 pt-3 sheet-up max-h-[85vh] overflow-y-auto"
            style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
          >
            <div className="flex justify-center pb-3">
              <span aria-hidden className="w-10 h-1 rounded-full bg-[color:var(--paper-85)]" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-display font-bold text-[color:var(--ink-24)]">{t('nav.more')}</h2>
              <button
                onClick={() => setIsSheetOpen(false)}
                aria-label={t('common.close')}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[color:var(--ink-50)] active:bg-[color:var(--paper-92)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-[color:var(--paper-94)] border border-[color:var(--paper-90)]">
                <span className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-33)]">{t('header.readingSizeLabel')}</span>
                <div className="flex items-center gap-1.5" role="group" aria-label={t('header.readingSizeAriaLabel')}>
                  {(['standard', 'comfort', 'large'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      data-testid={`mobile-reading-size-${sz}`}
                      aria-pressed={readingSize === sz}
                      onClick={() => handleReadingSizeChange(sz)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        readingSize === sz
                          ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] border-[color:var(--moss-50)]'
                          : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-50)] border-[color:var(--paper-85)]'
                      }`}
                    >
                      {READING_SIZE_PRESETS[sz].px}
                    </button>
                  ))}
                </div>
              </div>
              {sheetGroups.map((group) => (
                <div key={group.label} className="space-y-2.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[13px] font-extrabold text-[color:var(--ink-24)] tracking-tight">
                      {group.label}
                    </span>
                    <span className="flex-1 h-px bg-gradient-to-r from-[color:var(--paper-85)] to-transparent" />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    {group.ids.map((id) => {
                      const item = navItems.find((n) => n.id === id);
                      if (!item) return null;
                      const Icon = item.icon;
                      const isActive = currentTab === item.id;

                      return (
                        <button
                          key={item.id}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => {
                            onSelectTab(item.id);
                            setIsSheetOpen(false);
                          }}
                          className={`flex items-center gap-3 min-h-[56px] px-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                            isActive
                              ? 'border-[color:var(--moss-50)] bg-[color:var(--moss-95)] text-[color:var(--moss-50)]'
                              : 'border-[color:var(--paper-85)] text-[color:var(--ink-24)] active:bg-[color:var(--paper-bg)]'
                          }`}
                        >
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              isActive ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)]' : 'bg-[color:var(--paper-92)] text-[color:var(--ink-50)]'
                            }`}
                          >
                            <Icon className="w-4.5 h-4.5" />
                          </span>
                          <span className="text-[13px] font-bold leading-tight">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
