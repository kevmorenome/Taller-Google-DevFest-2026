import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'
const preferenceKey = 'devfest-theme'

function systemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(preferenceKey)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function useTheme() {
  const [preference, setPreference] = useState(storedTheme)
  const [system, setSystem] = useState(systemTheme)
  const theme = preference ?? system

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = () => setSystem(systemTheme())
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (preference) document.documentElement.dataset.theme = preference
  }, [preference])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setPreference(next)
    try {
      window.localStorage.setItem(preferenceKey, next)
    } catch {
      // The theme still applies during this visit when storage is unavailable.
    }
  }

  return { theme, toggleTheme }
}
