import { useLayoutEffect, useState } from 'react'

// Dark is the default. The old key stored "light" for every visitor, so the choice has a new key.
const KEY = 'theme-v2'

export default function useTheme() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(KEY) !== 'light'
    } catch {
      return true
    }
  })

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    try {
      localStorage.setItem(KEY, next ? 'dark' : 'light')
    } catch {
      // private mode: the choice lasts for this visit
    }
  }

  return [isDark, toggle]
}
