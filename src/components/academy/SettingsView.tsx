import React, { useState } from 'react';
import {
  Palette,
  Globe,
  Volume2,
  Trash2,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ThemePicker } from '../ThemePicker';
import { LanguageSelector } from '../LanguageSelector';
import { useI18n } from '../../i18n';

export const STUDY_PROGRESS_STORAGE_KEYS = [
  'ai_japanese_learning_progress_v1',
  'ai_japanese_learning_progress_v2',
  'ai_japanese_learning_completed_units_v1',
  'curriculum_progress_v1',
  'learning-events-v1',
  'shadowing-progress-v1',
  'japanese_jlpt_practice_records',
  'chat-tutor-progress-v1',
] as const;

export function resetStudyProgressOnly(): void {
  if (typeof localStorage === 'undefined') return;
  for (const key of STUDY_PROGRESS_STORAGE_KEYS) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore storage errors on individual keys
    }
  }
}

interface SettingsViewProps {
  onResetData?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onResetData }) => {
  const { t } = useI18n();
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleConfirmReset = () => {
    resetStudyProgressOnly();
    setShowConfirmReset(false);
    setResetSuccess(true);
    onResetData?.();
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16" data-testid="settings-view">
      {/* 1. Header Card */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
            {t('settings.badgePrefs')}
          </span>
        </div>
        <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)] tracking-tight">
          {t('settings.title')}
        </h1>
        <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)] leading-relaxed">
          {t('settings.subtitle')}
        </p>
      </div>

      {/* 2. Visual Theme & Language */}
      <div className="bg-[color:var(--paper-bg)] p-6 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[color:var(--paper-88)]">
          <div className="space-y-0.5">
            <h2 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] flex items-center gap-2">
              <Palette className="w-4 h-4 text-[color:var(--moss-50)]" />
              <span>{t('settings.themeTitle')}</span>
            </h2>
            <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)]">
              {t('settings.themeDesc')}
            </p>
          </div>
          <ThemePicker />
        </div>

        <div className="flex items-center justify-between pb-4 border-b border-[color:var(--paper-88)]">
          <div className="space-y-0.5">
            <h2 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[color:var(--moss-50)]" />
              <span>{t('settings.languageTitle')}</span>
            </h2>
            <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)]">
              {t('settings.languageDesc')}
            </p>
          </div>
          <LanguageSelector variant="header" />
        </div>

        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-[length:var(--text-card-title)] font-bold text-[color:var(--ink-24)] flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-[color:var(--moss-50)]" />
              <span>{t('settings.audioTitle')}</span>
            </h2>
            <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)]">
              {t('settings.audioDesc')}
            </p>
          </div>
          <span className="text-[length:var(--text-meta)] font-bold text-[color:var(--moss-50)] bg-[color:var(--moss-93)] px-3 py-1 rounded-full">
            {t('settings.audioReadyBadge')}
          </span>
        </div>
      </div>

      {/* 3. Data Reset Danger Zone */}
      <div className="bg-[color:var(--paper-bg)] p-6 rounded-3xl border border-rose-500/20 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-[length:var(--text-card-title)] font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              <span>{t('settings.resetTitle')}</span>
            </h2>
            <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)]">
              {t('settings.resetDesc')}
            </p>
          </div>

          <button
            onClick={() => setShowConfirmReset(true)}
            className="px-4 py-2 rounded-xl text-[length:var(--text-control)] font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
          >
            {t('settings.resetBtn')}
          </button>
        </div>

        {showConfirmReset && (
          <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-3">
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-[length:var(--text-sub)] font-bold text-rose-700 dark:text-rose-400">
                  {t('settings.confirmResetTitle')}
                </h4>
                <p className="text-[length:var(--text-body)] text-rose-600/80 leading-relaxed mt-1">
                  {t('settings.confirmResetDesc')}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-3 py-1.5 text-[length:var(--text-control)] font-bold rounded-xl bg-[color:var(--paper-bg)] text-[color:var(--ink-33)] border border-[color:var(--paper-85)] cursor-pointer"
              >
                {t('settings.confirmResetCancel')}
              </button>
              <button
                onClick={handleConfirmReset}
                className="px-3 py-1.5 text-[length:var(--text-control)] font-bold rounded-xl bg-rose-600 text-white cursor-pointer hover:bg-rose-700"
              >
                {t('settings.confirmResetConfirm')}
              </button>
            </div>
          </div>
        )}

        {resetSuccess && (
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-700 text-[length:var(--text-meta)] font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('settings.resetSuccessMsg')}</span>
          </div>
        )}
      </div>
    </div>
  );
};
