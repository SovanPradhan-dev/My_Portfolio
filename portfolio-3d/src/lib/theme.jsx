import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export const ThemeContext = createContext({ theme: 'light', toggle: () => {} })

export const useThemeState = () => useContext(ThemeContext)
export const useTheme = () => useContext(ThemeContext).theme

/** Colors for the WebGL scenes, per theme. */
export const scenePalette = {
  light: {
    grid: '#8fa6c0',
    panel: '#ffffff',
    edge: '#4a6484',
    codeA: '#007aff',
    codeB: '#8a97ab',
    cursor: '#0057c7',
    pin: '#7c8fa9',
    die: '#16335c',
  },
  dark: {
    grid: '#4da3ff',
    panel: '#0a0f1c',
    edge: '#3d6bb3',
    codeA: '#22d3ee',
    codeB: '#7b8aa5',
    cursor: '#4da3ff',
    pin: '#3d6bb3',
    die: '#12305c',
  },
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light'
    return localStorage.getItem('portfolio-theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggle = useCallback(() => setTheme((value) => (value === 'light' ? 'dark' : 'light')), [])

  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}
