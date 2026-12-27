import React, { useState, useMemo } from 'react';
import {
  Compass,
  Search,
  BookOpen,
  Layers,
  ArrowRight,
  Filter,
  CheckCircle2,
  Tag,
  ExternalLink,
} from 'lucide-react';
import { ALL_KNOWLEDGE_POINTS } from '@knowledge-data';
import { KnowledgePoint, KnowledgeCategory } from '../../data/knowledge/types';
import { FOUNDATION_BLUEPRINT } from '@foundation-blueprint';
import { NavigationTab } from '../../types';
import { useI18n, localize } from '../../i18n';
import { CurriculumFallbackBanner } from '../curriculum/CurriculumFallbackBanner';

interface KnowledgeExplorerViewProps {
  onNavigateToLesson?: (lessonId: string) => void;
  onNavigate: (tab: NavigationTab) => void;
}

const CATEGORY_LABEL_KEYS: Record<KnowledgeCategory, string> = {
  'writing-system': 'knowledge.catWritingSystem',
  vowels: 'knowledge.catVowels',
  consonants: 'knowledge.catConsonants',
  'hiragana-seion': 'knowledge.catHiraganaSeion',
  'katakana-seion': 'knowledge.catKatakanaSeion',
  dakuon: 'knowledge.catDakuon',
  handakuon: 'knowledge.catHandakuon',
  youon: 'knowledge.catYouon',
  chouon: 'knowledge.catChouon',
  sokuon: 'knowledge.catSokuon',
  hatsuon: 'knowledge.catHatsuon',
  mora: 'knowledge.catMora',
  'pitch-accent': 'knowledge.catPitchAccent',
  'confusable-orthography': 'knowledge.catConfusable',
  'input-system': 'knowledge.catInputSystem',
  'perception-shadowing': 'knowledge.catPerceptionShadowing',
};

export const KnowledgeExplorerView: React.FC<KnowledgeExplorerViewProps> = ({
  onNavigateToLesson,
  onNavigate,
}) => {
  const { language, t } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Map each KP ID to its primary Foundation Lesson
  const kpToLessonMap = useMemo(() => {
    const map = new Map<string, { code: string; title: string; lessonId: string }>();
    for (const lesson of FOUNDATION_BLUEPRINT) {
      for (const kpId of lesson.knowledgePointIds) {
        if (!map.has(kpId)) {
          map.set(kpId, {
            code: lesson.code,
            title: localize(lesson.title, language) || lesson.title['zh-TW'] || lesson.title.en,
            lessonId: lesson.canonicalLessonId || lesson.id,
          });
        }
      }
    }
    return map;
  }, [language]);

  // Filter KPs
  const filteredKps = useMemo(() => {
    return ALL_KNOWLEDGE_POINTS.filter((kp) => {
      if (selectedCategory !== 'all' && kp.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const titleZh = kp.title['zh-TW']?.toLowerCase() || '';
        const titleCn = kp.title['zh-CN']?.toLowerCase() || '';
        const titleEn = kp.title.en?.toLowerCase() || '';
        const id = kp.id.toLowerCase();
        const descZh = kp.canonicalFact['zh-TW']?.toLowerCase() || '';
        const descCn = kp.canonicalFact['zh-CN']?.toLowerCase() || '';
        return (
          titleZh.includes(q) ||
          titleCn.includes(q) ||
          titleEn.includes(q) ||
          id.includes(q) ||
          descZh.includes(q) ||
          descCn.includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  if (ALL_KNOWLEDGE_POINTS.length === 0) {
    return (
      <div
        className="max-w-3xl mx-auto p-6 md:p-8 rounded-3xl bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] shadow-xs space-y-3"
        data-testid="public-knowledge-empty"
      >
        <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--moss-50)] uppercase">
          {t('knowledge.badgeTaxonomy')}
        </div>
        <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)]">
          {t('knowledge.title')}
        </h1>
        <p className="text-[length:var(--text-body)] text-[color:var(--ink-50)] leading-relaxed" data-testid="public-knowledge-empty-body">
          {t('knowledge.publicEmptyNotice')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16" data-testid="knowledge-explorer-view">
      {/* 0. Fallback Disclosure */}
      <CurriculumFallbackBanner />

      {/* 1. Header Card */}
      <div className="bg-[color:var(--paper-bg)] p-6 md:p-8 rounded-3xl border border-[color:var(--paper-85)] shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
                {t('knowledge.badgeTaxonomy')}
              </span>
              <span className="text-[length:var(--text-meta)] font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                {t('knowledge.badge81Kps')}
              </span>
            </div>
            <h1 className="text-[length:var(--text-h1)] font-display font-bold text-[color:var(--ink-24)] tracking-tight leading-tight">
              {t('knowledge.title')}
            </h1>
            <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)] leading-relaxed max-w-2xl">
              {t('knowledge.subtitle')}
            </p>
          </div>

          <div className="bg-[color:var(--paper-94)] p-3 rounded-2xl border border-[color:var(--paper-88)] text-right self-start sm:self-center shrink-0">
            <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] uppercase">{t('knowledge.totalKpsLabel')}</div>
            <div className="text-[length:var(--text-card-title)] font-extrabold text-[color:var(--moss-50)]">
              {ALL_KNOWLEDGE_POINTS.length} <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('knowledge.totalKpsValueSuffix')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Controls & Filter Bar */}
      <div className="space-y-3">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold whitespace-nowrap cursor-pointer transition-all ${
              selectedCategory === 'all'
                ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] shadow-xs'
                : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] border border-[color:var(--paper-85)]'
            }`}
          >
            {t('knowledge.allCategoriesCount', { count: ALL_KNOWLEDGE_POINTS.length })}
          </button>
          {Object.entries(CATEGORY_LABEL_KEYS).map(([catKey, labelKey]) => {
            const count = ALL_KNOWLEDGE_POINTS.filter((k) => k.category === catKey).length;
            return (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-xl text-[length:var(--text-control)] font-bold whitespace-nowrap cursor-pointer transition-all ${
                  selectedCategory === catKey
                    ? 'bg-[color:var(--moss-50)] text-[color:var(--paper-95)] shadow-xs'
                    : 'bg-[color:var(--paper-bg)] text-[color:var(--ink-50)] hover:text-[color:var(--ink-24)] border border-[color:var(--paper-85)]'
                }`}
              >
                {t(labelKey)} ({count})
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--ink-50)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('knowledge.searchPlaceholder')}
            className="w-full pl-10 pr-4 py-2 text-[length:var(--text-control)] bg-[color:var(--paper-bg)] border border-[color:var(--paper-85)] rounded-2xl text-[color:var(--ink-24)] focus:outline-none focus:border-[color:var(--moss-50)] shadow-xs"
          />
        </div>
      </div>

      {/* 3. Knowledge Points Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredKps.map((kp) => {
          const linkedLesson = kpToLessonMap.get(kp.id);
          const categoryLabelKey = CATEGORY_LABEL_KEYS[kp.category];
          const categoryName = categoryLabelKey ? t(categoryLabelKey) : kp.category;

          return (
            <div
              key={kp.id}
              className="bg-[color:var(--paper-bg)] rounded-3xl p-5 border border-[color:var(--paper-85)] shadow-xs flex flex-col justify-between space-y-4 hover:border-[color:var(--moss-50)]/40 transition-colors"
            >
              <div className="space-y-2.5">
                {/* Header row: Category & ID */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[length:var(--text-meta)] font-bold px-2 py-0.5 rounded-lg bg-[color:var(--moss-93)] text-[color:var(--moss-50)]">
                    {categoryName}
                  </span>
                  <span className="text-[length:var(--text-meta)] font-mono text-[color:var(--ink-50)] font-semibold break-all">
                    {kp.id}
                  </span>
                </div>

                {/* Name */}
                <div>
                  <h3 className="text-[length:var(--text-card-title)] font-display font-bold text-[color:var(--ink-24)] leading-snug">
                    {localize(kp.title, language)}
                  </h3>
                  {language !== 'en' && (
                    <div className="text-[length:var(--text-meta)] text-[color:var(--ink-50)] font-medium">
                      {kp.title.en}
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-[length:var(--text-dashboard-desc)] text-[color:var(--ink-50)] leading-relaxed">
                  {localize(kp.canonicalFact, language)}
                </p>

                {/* Prerequisites if any */}
                {kp.prerequisites.length > 0 && (
                  <div className="pt-1">
                    <div className="text-[length:var(--text-meta)] font-bold text-[color:var(--ink-50)] mb-1 flex items-center gap-1">
                      <Layers className="w-3 h-3" />
                      <span>{t('knowledge.prerequisitesLabel')}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {kp.prerequisites.map((preId) => (
                        <span
                          key={preId}
                          className="text-[length:var(--text-meta)] font-mono px-2 py-0.5 rounded-md bg-[color:var(--paper-92)] text-[color:var(--ink-40)] border border-[color:var(--paper-88)]"
                        >
                          {preId}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Linked Curriculum Lesson Footer */}
              <div className="pt-3 border-t border-[color:var(--paper-88)] flex items-center justify-between text-[length:var(--text-meta)]">
                {linkedLesson ? (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-1.5 text-[length:var(--text-meta)] text-[color:var(--ink-50)] truncate max-w-[240px]">
                      <BookOpen className="w-3.5 h-3.5 text-[color:var(--moss-50)] shrink-0" />
                      <span className="font-bold text-[color:var(--ink-33)]">{linkedLesson.code}</span>
                      <span className="truncate">{linkedLesson.title}</span>
                    </div>
                    <button
                      onClick={() => {
                        onNavigate('curriculum');
                        if (onNavigateToLesson) {
                          onNavigateToLesson(linkedLesson.lessonId);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-[length:var(--text-control)] font-bold text-[color:var(--moss-50)] hover:underline cursor-pointer ml-2 shrink-0"
                    >
                      <span>{t('knowledge.goToLessonBtn')}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <span className="text-[length:var(--text-meta)] text-[color:var(--ink-50)]">{t('knowledge.universalConceptLabel')}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
