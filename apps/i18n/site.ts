// Relative paths work at the site root and under /ui/. An explicit URL always
// wins over browser preferences, including when someone shares a deep link.
export const locale = document.documentElement.lang === 'en' ? 'en' : 'zh-CN'
export const english = locale === 'en'
export const otherLanguage = english
  ? { lang: 'zh-CN', label: '中文', title: '切换到中文', path: '../' }
  : { lang: 'en', label: 'EN', title: 'Switch to English', path: './en/' }

export const links = {
  playground: english ? '../playground/en/' : './playground/',
  html: english ? '../html/en/' : './html/',
  specs: english ? '../' : './',
}
