import translations from './translations.json';
import { withBase } from '../site';

export const LANGS = ['en', 'cn'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export type Dictionary = typeof translations.en;

// Checked in both directions, so a key added to one language but not the other fails `npm run check`.
const dictionaries = translations satisfies Record<Lang, Dictionary & typeof translations.cn>;

export const HTML_LANG: Record<Lang, string> = { en: 'en', cn: 'zh-Hans' };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function localizePath(lang: Lang, path: string): string {
  return withBase(lang === DEFAULT_LANG ? path : `/${lang}${path}`);
}

export function getLangStaticPaths() {
  return LANGS.map((lang) => ({
    params: { lang: lang === DEFAULT_LANG ? undefined : lang },
    props: { lang },
  }));
}
