import { languages } from './messages.mjs';
export function normalizeLanguage(value) {
  const lang = String(value || '').toLowerCase().split('-')[0];
  return Object.hasOwn(languages, lang) ? lang : null;
}
export function chooseLanguage({query, saved, browser = []} = {}) {
  return [query, saved, ...browser].map(normalizeLanguage).find(Boolean) || 'en';
}
export function archiveUrl(language, hash = '') {
  const url = new URL('/escape-files/', 'https://tankothek.com');
  const lang = normalizeLanguage(language) || 'en';
  url.searchParams.set('lang', lang === 'zh' ? 'zh-CN' : lang);
  url.hash = hash;
  return url.pathname + url.search + url.hash;
}
