import './styles/theme.css'

export function getSavedTheme() {
  return localStorage.getItem('theme') || 'light'
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  localStorage.setItem('theme', theme)
}