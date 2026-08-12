// src/theme.ts

const STORAGE_KEY = 'theme'

export function initTheme(): void {
  const stored = localStorage.getItem(STORAGE_KEY)
  const dark = stored
    ? stored === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
}

export function toggleTheme(): void {
  const html = document.documentElement
  const next = html.dataset.theme === 'dark' ? 'light' : 'dark'
  html.dataset.theme = next
  localStorage.setItem(STORAGE_KEY, next)

  html.classList.add('theming')
  window.setTimeout(() => html.classList.remove('theming'), 350)
}