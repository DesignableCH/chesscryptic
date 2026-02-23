const KEY = 'chesscryptic_theme'
const THEMES = ['natural', 'dark']

export const THEME_LABELS = {
  natural: 'Light',
  dark: 'Dark',
}

export function getTheme() {
  const saved = localStorage.getItem(KEY)
  return THEMES.includes(saved) ? saved : 'natural'
}

export function setTheme(name) {
  if (!THEMES.includes(name)) return
  localStorage.setItem(KEY, name)
  document.documentElement.dataset.theme = name
}

export function cycleTheme() {
  const current = getTheme()
  const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]
  setTheme(next)
  return next
}

export function initTheme() {
  const theme = getTheme()
  document.documentElement.dataset.theme = theme
  return theme
}

export { THEMES }
