'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { Doodle } from '@/components/illustrations/Doodle'
import { site } from '@/content/site'

export function FloatingDock() {
  const [isMessageOpen, setIsMessageOpen] = useState(false)
  const [isDark, setIsDark] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem('archive-theme') === 'dark',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
    window.localStorage.setItem('archive-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMessageOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function toggleTheme() {
    setIsDark((currentTheme) => !currentTheme)
  }

  return (
    <>
      <nav className="floating-dock" aria-label={site.navigation.label}>
        <Link className="floating-dock__home" href="/" aria-label={site.navigation.items[0].label}>
          <Doodle type="home" size={29} />
        </Link>
        <Link className="floating-dock__navigation" href="/#chapters" aria-label={site.navigation.items[1].label}>
          <Doodle type="compass" size={23} />
        </Link>
        <Link className="floating-dock__robot" href="/career" aria-label={site.navigation.items[2].label}>
          <Doodle type="robot" size={23} />
        </Link>
        <button
          className="floating-dock__theme"
          type="button"
          aria-label={isDark ? site.navigation.themeToLight : site.navigation.themeToDark}
          onClick={toggleTheme}
        >
          <Doodle type={isDark ? 'planet' : 'sun'} size={23} />
        </button>
        <button
          className="floating-dock__message"
          type="button"
          aria-label={site.navigation.message}
          aria-expanded={isMessageOpen}
          onClick={() => setIsMessageOpen((isOpen) => !isOpen)}
        >
          <Doodle type="speech" size={29} />
        </button>
      </nav>

      {isMessageOpen ? (
        <div className="dock-message" role="dialog" aria-label={site.navigation.messageTitle}>
          <div className="dock-message__panel">
            <Doodle type="speech" size={30} />
            <p>{site.navigation.messageTitle}</p>
            <span>{site.navigation.messageBody}</span>
            <button type="button" onClick={() => setIsMessageOpen(false)}>
              {site.navigation.messageClose}
            </button>
          </div>
        </div>
      ) : null}
    </>
  )
}
