import { reactive } from 'vue'

// English is the default; the choice is remembered in this browser only.
function initial() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'zh') return saved
  } catch (e) {
    /* storage unavailable */
  }
  return 'en'
}

export const i18n = reactive({ lang: initial() })

export function setLang(lang) {
  i18n.lang = lang
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en'
  try {
    localStorage.setItem('lang', lang)
  } catch (e) {
    /* storage unavailable */
  }
}

// t({ en, zh }) → text in the current language (falls back to English)
export function t(obj) {
  if (obj == null) return ''
  if (typeof obj === 'string') return obj
  return obj[i18n.lang] ?? obj.en ?? ''
}
