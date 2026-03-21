import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { useTranslation } from '../i18n/LanguageContext'
import { education } from '../constants/education'

function ChevronIcon({ open }) {
  return (
    <svg
      className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      fill="none" stroke="currentColor" viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

export default function Education() {
  const [ref, isVisible] = useScrollReveal()
  const [openIndex, setOpenIndex] = useState(null)
  const { t } = useTranslation()

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="education" className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <h2
          ref={ref}
          className={`font-heading text-3xl text-gray-900 dark:text-white mb-10 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          {t('education.heading')}
        </h2>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm divide-y divide-gray-100 dark:divide-gray-700">
          {education.map((edu, i) => (
            <div key={i}>
              <button
                onClick={() => toggle(i)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/40 transition-colors duration-150"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 flex-1 min-w-0">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{edu.degree}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{edu.institution}</p>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap sm:ml-4">{edu.years}</span>
                </div>
                <ChevronIcon open={openIndex === i} />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <ul className="px-6 pb-5 space-y-1.5 border-t border-gray-100 dark:border-gray-700 pt-3">
                  {edu.detailKeys.map((key, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                      {t(key)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
