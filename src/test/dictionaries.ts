import { Language, Messages, TranslationSchema } from '../i18n';
import { zhTW } from '../i18n/zh-TW';
import { zhCN } from '../i18n/zh-CN';
import { en } from '../i18n/en';
import { ko } from '../i18n/ko';
import { es } from '../i18n/es';
import { ptBR } from '../i18n/pt-BR';
import { ja } from '../i18n/ja';

export const DICTIONARIES: Record<Language, TranslationSchema> = { 'zh-TW': zhTW, 'zh-CN': zhCN, en, ko, es, 'pt-BR': ptBR, ja };

export const messages = (language: Language): Messages => ({ language, dictionary: DICTIONARIES[language] });
