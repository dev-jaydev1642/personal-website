import { useState } from 'react'
import { useTranslation } from '../i18n/LanguageContext'

const navKeys = [
  { key: 'nav.about', href: '#about' },
  { key: 'nav.experience', href: '#experience' },
  { key: 'nav.skills', href: '#skills' },
  { key: 'nav.education', href: '#education' },
  { key: 'nav.contact', href: '#contact' },
]

function SunIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  )
}

export default function Navbar({ isDark, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const { t, lang, toggleLang } = useTranslation()

  const iconClass = 'p-2 text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200'

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 shadow-sm">
      <div className="max-w-4xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#hero" className="font-heading text-xl text-indigo-600 tracking-tight">
          JC
        </a>

        {/* Desktop: nav links + toggles */}
        <div className="hidden md:flex items-center gap-8">
          {navKeys.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              {t(link.key)}
            </a>
          ))}

          {/* Language toggle */}
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className={`${iconClass} text-xs font-semibold tracking-wide w-9 h-9 flex items-center justify-center`}
          >
            {lang === 'en' ? 'हि' : 'EN'}
          </button>

          {/* Theme toggle */}
          <button onClick={toggleTheme} aria-label="Toggle dark mode" className={iconClass}>
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>

        {/* Mobile: toggles + hamburger */}
        <div className="md:hidden flex items-center gap-1">
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className={`${iconClass} text-xs font-semibold tracking-wide w-9 h-9 flex items-center justify-center`}
          >
            {lang === 'en' ? 'हि' : 'EN'}
          </button>
          <button onClick={toggleTheme} aria-label="Toggle dark mode" className={iconClass}>
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Animated hamburger / close icon */}
          <button
            className="relative w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-300"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {/* Hamburger */}
            <svg
              className={`absolute w-6 h-6 transition-all duration-200 ${open ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            {/* Close */}
            <svg
              className={`absolute w-6 h-6 transition-all duration-200 ${open ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown — always rendered, height animated */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 px-6 py-4 flex flex-col gap-4">
          {navKeys.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
              onClick={() => setOpen(false)}
            >
              {t(link.key)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
