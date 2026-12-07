// Two locales: English at /…, Traditional Chinese at /zh/….
export const LANGS = ['en', 'zh']
export const HTML_LANG = { en: 'en', zh: 'zh-Hant' }
export const OG_LOCALE = { en: 'en_US', zh: 'zh_TW' }

// t({ en, zh }, lang) → text in that language (falls back to English); plain strings pass through.
export function t(obj, lang = 'en') {
  if (obj == null) return ''
  if (typeof obj === 'string') return obj
  return obj[lang] ?? obj.en ?? ''
}

// Internal link for a locale: href('/leetcode/20', 'zh') → '/zh/leetcode/20'
export function href(path, lang = 'en') {
  if (lang === 'en') return path
  if (path === '/') return '/zh'
  if (path.startsWith('/#')) return '/zh' + path.slice(1)
  return '/zh' + path
}

// The same page in the other language, from the current pathname.
export function switchHref(pathname, to) {
  const bare = pathname.replace(/^\/zh(?=\/|$)/, '') || '/'
  return href(bare, to)
}

// getStaticPaths helper for src/pages/[...lang]/…: en has no prefix (lang undefined), zh is /zh
export const langParams = () => [{ params: { lang: undefined }, props: { lang: 'en' } }, { params: { lang: 'zh' }, props: { lang: 'zh' } }]
