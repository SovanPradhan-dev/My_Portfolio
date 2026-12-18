import { createContext, useCallback, useContext, useEffect, useState } from 'react'

export const ThemeContext = createContext({ theme: 'light', toggle: () => {} })

export const useThemeState = () => useContext(ThemeContext)
export const useTheme = () => useContext(ThemeContext).theme

/** Colors for the WebGL scenes, per theme. */
export const scenePalette = {
  light: {
    planeA: '#f7f9ff',
    planeB: '#b9d3ff',
    planeC: '#e7d6ff',
    node: '#0057c7',
    ring: '#5e5ce6',
    ring2: '#007aff',
    lineA: '#0057c7',
    lineB: '#5e5ce6',
    particleA: '#5e5ce6',
    particleB: '#007aff',
    wire: '#007aff',
    wire2: '#af52de',
    core: '#0b1d40',
  },
  dark: {
    planeA: '#050614',
    planeB: '#1257ff',
    planeC: '#ff2fd0',
    node: '#22e6ff',
    ring: '#7b5cff',
    ring2: '#22e6ff',
    lineA: '#22e6ff',
    lineB: '#7b5cff',
    particleA: '#7b5cff',
    particleB: '#22e6ff',
    wire: '#22e6ff',
    wire2: '#ff3ec8',
    core: '#dffbff',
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
