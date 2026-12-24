import { describe, it, expect, vi, afterEach } from 'vitest';
import { getInitialLanguage, isLanguage, loadBootMessages, loadMessages, localize, translate, translateAroundCount, LANGUAGES, LANGUAGE_STORAGE_KEY, Language } from './index';
import { DICTIONARIES, messages } from '../test/dictionaries';
import { formatNextReviewText } from '../utils/storage';

const stubBrowserLanguage = (language: string) => vi.stubGlobal('navigator', { language });

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('getInitialLanguage：瀏覽器語言偵測', () => {
  it.each<[string, Language]>([
    ['ko-KR', 'ko'],
    ['ko', 'ko'],
    ['es-ES', 'es'],
    ['es-419', 'es'],
    ['es', 'es'],
    ['pt-BR', 'pt-BR'],
    ['pt-PT', 'pt-BR'],
    ['pt', 'pt-BR'],
    ['en-US', 'en'],
    ['zh-TW', 'zh-TW'],
    ['zh-CN', 'zh-CN'],
    ['ja', 'ja'],
    ['ja-JP', 'ja'],
  ])('%s -> %s', (browser, expected) => {
    stubBrowserLanguage(browser);
    expect(getInitialLanguage()).toBe(expected);
  });

  it('不支援的語言退回 zh-TW', () => {
    stubBrowserLanguage('fr-FR');
    expect(getInitialLanguage()).toBe('zh-TW');
  });

  it('不把 ko、es 開頭的其他語言碼誤判（kok、est）', () => {
    stubBrowserLanguage('kok-IN');
    expect(getInitialLanguage()).toBe('zh-TW');
    stubBrowserLanguage('est');
    expect(getInitialLanguage()).toBe('zh-TW');
  });

  it.each<Language>(['ko', 'es', 'pt-BR', 'ja'])('已儲存的 %s 優先於瀏覽器語言', (saved) => {
    stubBrowserLanguage('en-US');
    localStorage.setItem(LANGUAGE_STORAGE_KEY, saved);
    expect(getInitialLanguage()).toBe(saved);
  });

  it('已儲存的值不是支援的語言時，改用瀏覽器語言', () => {
    stubBrowserLanguage('ko-KR');
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'fr');
    expect(getInitialLanguage()).toBe('ko');
  });
});

describe('isLanguage', () => {
  it('接受 registry 裡的每個語言，拒絕其他值', () => {
    for (const lang of LANGUAGES) expect(isLanguage(lang)).toBe(true);
    for (const bad of ['fr', 'toString', '', null, 3]) expect(isLanguage(bad)).toBe(false);
  });
});

describe('loadMessages：按需載入單一語言的字典', () => {
  it.each(LANGUAGES)('%s', async (lang) => {
    expect(await loadMessages(lang)).toEqual({ language: lang, dictionary: DICTIONARIES[lang] });
  });
});

describe('loadBootMessages：字典載不到時改用其他語言開機', () => {
  const loaderFailing = (failing: Language[]) => {
    const tried: Language[] = [];
    const load = async (language: Language) => {
      tried.push(language);
      if (failing.includes(language)) throw new Error(`offline: ${language}`);
      return { language, dictionary: DICTIONARIES[language] };
    };
    return { tried, load };
  };

  it('想要的語言載得到就只載它', async () => {
    const { tried, load } = loaderFailing([]);
    expect((await loadBootMessages('ko', load))?.language).toBe('ko');
    expect(tried).toEqual(['ko']);
  });

  it('載不到時依 zh-TW、en、其餘語言的順序改用第一個載得到的', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { tried, load } = loaderFailing(['ko', 'zh-TW']);
    expect((await loadBootMessages('ko', load))?.language).toBe('en');
    expect(tried).toEqual(['ko', 'zh-TW', 'en']);
  });

  it('每個語言都試一次，全部失敗回傳 null', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { tried, load } = loaderFailing(LANGUAGES);
    expect(await loadBootMessages('es', load)).toBeNull();
    expect(tried).toEqual(['es', 'zh-TW', 'en', 'zh-CN', 'ko', 'pt-BR', 'ja']);
  });

  it('不改寫已儲存的語言偏好', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'ko');
    await loadBootMessages('ko', loaderFailing(['ko']).load);
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('ko');
  });
});

describe('translate：不跨語言退回', () => {
  it('缺的 key 回傳 key 本身，不借英文', () => {
    const partial = { language: 'ko' as const, dictionary: { header: {} } as unknown as typeof DICTIONARIES.ko };
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(translate(partial, 'header.streak')).toBe('header.streak');
  });
});

describe('localize：缺少的語言退回英文', () => {
  const partial = { 'zh-TW': '學校', en: 'school' };

  it('有當前語言就用當前語言', () => {
    expect(localize({ ...partial, ko: '학교' }, 'ko')).toBe('학교');
  });

  it('缺當前語言時用英文，而不是 zh-TW', () => {
    expect(localize(partial, 'ko')).toBe('school');
    expect(localize(partial, 'es')).toBe('school');
    expect(localize(partial, 'zh-CN')).toBe('school');
    expect(localize(partial, 'ja')).toBe('school');
  });

  it('空字串視為缺少', () => {
    expect(localize({ ...partial, es: '' }, 'es')).toBe('school');
  });
});

describe('translate：依 count 選複數形', () => {
  it('count 為 1 時，en、es 用 _one 形', () => {
    expect(translate(messages('en'), 'chat.rowQuizIntro', { row: 'ん行', count: 1 })).toBe('ん行 done! Quick quiz: 1 question ✏️');
    expect(translate(messages('es'), 'chat.rowQuizIntro', { row: 'ん行', count: 1 })).toBe('¡Terminaste la fila ん行! Test rápido: 1 pregunta ✏️');
    expect(translate(messages('es'), 'analytics.recommendationSrsDue', { count: 1 })).toMatch(/^Tienes 1 kana pendiente de repaso\./);
  });

  it('其他數量用原本的 key', () => {
    expect(translate(messages('en'), 'chat.rowQuizIntro', { row: 'あ行', count: 5 })).toBe('あ行 done! Quick quiz: 5 questions ✏️');
    expect(translate(messages('es'), 'header.streakDays', { count: 0 })).toBe('0 días');
  });

  it('沒有複數形的語言照常用原本的 key', () => {
    expect(translate(messages('ko'), 'chat.rowQuizIntro', { row: 'ん行', count: 1 })).toBe('ん行 완료! 짧은 퀴즈 1문제 ✏️');
  });

  it('count 是字串時不選複數形', () => {
    expect(translate(messages('en'), 'header.streakDays', { count: '1' })).toBe('1 days');
  });
});

describe('數字＋單位的間距由各語系決定', () => {
  it.each<[Language, string, string]>([
    ['ko', '5일', '5개'],
    ['zh-TW', '5 天', '5 個'],
    ['zh-CN', '5 天', '5 个'],
    ['en', '5 days', '5 kana'],
    ['es', '5 días', '5 kana'],
    ['pt-BR', '5 dias', '5 kana'],
    ['ja', '5日', '5字'],
  ])('%s', (lang, days, kana) => {
    expect(translate(messages(lang), 'header.streakDays', { count: 5 })).toBe(days);
    expect(translate(messages(lang), 'common.kanaCount', { count: 5 })).toBe(kana);
  });

  it('en、es 的 1 用單數', () => {
    expect(translate(messages('en'), 'header.streakDays', { count: 1 })).toBe('1 day');
    expect(translate(messages('es'), 'header.streakDays', { count: 1 })).toBe('1 día');
  });
});

describe('translateAroundCount：數字前後的文字，讓數字能單獨放大', () => {
  it.each<[Language, number, string, string]>([
    ['zh-TW', 5, '', ' 天'],
    ['ko', 5, '', '일'],
    ['en', 5, '', ' days'],
    ['en', 1, '', ' day'],
    ['es', 1, '', ' día'],
    ['pt-BR', 1, '', ' dia'],
    ['ja', 5, '', '日'],
  ])('%s %i -> [%s, %s]', (lang, count, before, after) => {
    expect(translateAroundCount(messages(lang), 'header.streakDays', count)).toEqual([before, after]);
  });

  it('前後文字夾住數字後等於 translate 的結果', () => {
    for (const lang of LANGUAGES) {
      for (const count of [0, 1, 2, 7, 11]) {
        for (const key of ['header.streakDays', 'common.kanaCount']) {
          const [before, after] = translateAroundCount(messages(lang), key, count);
          expect(before + count + after).toBe(translate(messages(lang), key, { count }));
        }
      }
    }
  });
});

describe('formatNextReviewText：下次複習時間依語言顯示', () => {
  const now = Date.UTC(2026, 0, 1);
  const minute = 60 * 1000;
  const fmt = (lang: Language, at: string | number | null) =>
    formatNextReviewText(at, (path, params) => translate(messages(lang), path, params), now);

  it('未排程、已到期', () => {
    expect(fmt('en', null)).toBe('Not scheduled');
    expect(fmt('en', 'not a date')).toBe('Not scheduled');
    expect(fmt('ko', now - minute)).toBe('지금');
    expect(fmt('zh-TW', now)).toBe('已到期');
  });

  it.each<[Language, number, string]>([
    ['zh-TW', 30 * minute, '30 分鐘後'],
    ['en', 30 * minute, 'in 30 minutes'],
    ['en', 20 * 1000, 'in 1 minute'],
    ['ko', 3 * 60 * minute, '3시간 후'],
    ['es', 60 * minute, 'en 1 hora'],
    ['es', 2 * 24 * 60 * minute, 'en 2 días'],
    ['pt-BR', 60 * minute, 'em 1 hora'],
    ['pt-BR', 2 * 24 * 60 * minute, 'em 2 dias'],
    ['ja', 30 * minute, '30分後'],
    ['ja', 60 * minute, '1時間後'],
  ])('%s +%ims -> %s', (lang, offset, expected) => {
    expect(fmt(lang, now + offset)).toBe(expected);
  });
});

describe('chat.welcomeMsg 的 {script} 用句中寫法', () => {
  it('es 句中小寫', () => {
    const script = translate(messages('es'), 'chat.scriptHiragana');
    expect(translate(messages('es'), 'chat.welcomeMsg', { script })).toContain('Te guiaré por el hiragana');
  });
});
