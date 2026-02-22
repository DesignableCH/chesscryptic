const KEY = 'chesscryptic_theme'
const THEMES = ['paper', 'nordic', 'natural']

export const THEME_LABELS = {
  paper: 'Paper & Ink',
  nordic: 'Nordic Twilight',
  natural: 'Natural Studio',
}

export function getTheme() {
  const saved = localStorage.getItem(KEY)
  return THEMES.includes(saved) ? saved : 'paper'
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
