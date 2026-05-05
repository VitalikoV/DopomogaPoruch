import { useState, useEffect, useRef } from 'react'

export const useMobileMenu = () => {
  const [isMobile, setIsMobile] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const closeMenu = () => {
    setIsMobile(false)
  }

  // Handle click outside to close menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Element
      if (!headerRef.current?.contains(target) && !buttonRef.current?.contains(target)) {
        setIsMobile(false)
      }
    }

    if (isMobile) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => document.removeEventListener('click', handleClickOutside)
  }, [isMobile])

  return { isMobile, setIsMobile, headerRef, buttonRef, closeMenu }
}
