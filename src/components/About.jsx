import useScrollReveal from '../hooks/useScrollReveal'
import { useTranslation } from '../i18n/LanguageContext'
import { OFFICE_MAPS_URL } from '../constants/personal'

export default function About() {
  const [ref, isVisible] = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <div
          ref={ref}
          className={`transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          <h2 className="font-heading text-3xl text-gray-900 dark:text-white mb-10">
            {t('about.heading')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Avatar placeholder */}
            <div className="flex justify-center">
              <div className="w-48 h-48 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center">
                <span className="font-heading text-6xl text-indigo-300">JC</span>
              </div>
            </div>

            {/* Bio */}
            <div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                {t('about.bio')}
              </p>
              <a
                href={OFFICE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-1.5 rounded-full border border-gray-200 dark:border-gray-700 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-200"
              >
                <span>&#128205;</span> {t('about.location')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
