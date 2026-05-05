import { useState, useCallback, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

type Theme = {
  class: string
  isLight: boolean
}

const THEMES = {
  LIGHT: { class: 'light', isLight: true },
  TRANSPARENT: { class: 'transp', isLight: false },
  SHADOW: { class: 'shadow', isLight: true },
} as const

const getThemeForPath = (path: string): Theme => {
  return path === '/' ? THEMES.TRANSPARENT : THEMES.LIGHT
}

export const useHeaderTheme = () => {
  const [theme, setTheme] = useState<Theme>(THEMES.TRANSPARENT)
  const location = useLocation()

  const updateTheme = useCallback((newTheme: Theme) => {
    setTheme(newTheme)
  }, [])

  // Update theme on route change
  useEffect(() => {
    updateTheme(getThemeForPath(location.pathname))
  }, [location.pathname, updateTheme])

  // Update theme on scroll
  useEffect(() => {
    const handleScroll = () => {
      const newTheme = window.scrollY > 80 
        ? THEMES.SHADOW 
        : getThemeForPath(location.pathname)
      updateTheme(newTheme)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname, updateTheme])

  return theme
}
