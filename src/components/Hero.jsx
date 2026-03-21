import { useEffect, useState } from 'react'
import { useTranslation } from '../i18n/LanguageContext'

export default function Hero() {
  const [visible, setVisible] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-16 overflow-hidden"
    >
      {/* Background blurred blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-300 dark:bg-indigo-900 rounded-full blur-3xl opacity-25 dark:opacity-20" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-300 dark:bg-violet-900 rounded-full blur-3xl opacity-20 dark:opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-100 dark:bg-indigo-950 rounded-full blur-3xl opacity-30 dark:opacity-20" />
      </div>

      {/* Content */}
      <div
        className={`relative z-10 w-full max-w-5xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16 transition-opacity duration-700 ${visible ? 'opacity-100' : 'opacity-0'}`}
      >
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 tracking-widest uppercase mb-4">
            {t('hero.role')}
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl text-gray-900 dark:text-white mb-4 leading-tight">
            Jaydevsinh Chauhan
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-3">
            {t('hero.subtitle')}
          </p>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-xl mb-10 leading-relaxed mx-auto md:mx-0">
            {t('hero.tagline')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="#experience"
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors duration-200"
            >
              {t('hero.viewWork')}
            </a>
            <a
              href="#contact"
              className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:border-indigo-600 hover:text-indigo-600 dark:hover:border-indigo-400 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              {t('hero.getInTouch')}
            </a>
            <a
              href="/Jaydevsinh_Chauhan_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:border-indigo-600 hover:text-indigo-600 dark:hover:border-indigo-400 dark:hover:text-indigo-400 transition-colors duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {t('hero.downloadCV')}
            </a>
          </div>
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0 flex items-center justify-center">
          {/* Outer glow ring */}
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-indigo-400 dark:bg-indigo-600 blur-2xl opacity-30 scale-110" />
            {/* Dashed orbit ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-300 dark:border-indigo-700 opacity-60 scale-125 animate-spin" style={{ animationDuration: '20s' }} />
            {/* Avatar circle */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-indigo-400 via-indigo-500 to-violet-600 flex items-center justify-center shadow-2xl">
              <span className="font-heading text-white text-6xl sm:text-7xl select-none">JC</span>
            </div>
            {/* Small decorative dot — top right */}
            <span className="absolute top-3 right-3 w-4 h-4 rounded-full bg-indigo-300 dark:bg-indigo-400 opacity-80" />
            {/* Small decorative dot — bottom left */}
            <span className="absolute bottom-4 left-0 w-3 h-3 rounded-full bg-violet-400 dark:bg-violet-500 opacity-70" />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <a
        href="#about"
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 transition-opacity duration-1000 delay-700 hover:opacity-80 ${visible ? 'opacity-40' : 'opacity-0'}`}
      >
        <span className="text-xs text-gray-400 tracking-widest uppercase">Scroll</span>
        <svg className="w-4 h-4 text-gray-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </a>
    </section>
  )
}
