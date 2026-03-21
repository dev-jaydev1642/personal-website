import useScrollReveal from '../hooks/useScrollReveal'
import { useTranslation } from '../i18n/LanguageContext'
import { experiences } from '../constants/experiences'

function ExperienceCard({ exp, isLast }) {
  const [ref, isVisible] = useScrollReveal()
  const { t } = useTranslation()

  return (
    <div
      ref={ref}
      className={`relative pl-12 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Timeline dot */}
      <a
        href={exp.companyUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/40 border-2 border-indigo-200 dark:border-indigo-700 flex items-center justify-center hover:bg-indigo-100 dark:hover:bg-indigo-800/60 hover:border-indigo-400 transition-colors duration-200"
      >
        <span className="text-xs font-bold text-indigo-600">{exp.initials}</span>
      </a>

      {/* Timeline connector line */}
      {!isLast && (
        <div className="absolute left-4 top-10 bottom-0 w-px bg-gray-200 dark:bg-gray-700" />
      )}

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow duration-200 p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3 gap-1">
          <div>
            <h3 className="font-heading text-lg text-gray-900 dark:text-white">{exp.role}</h3>
            <p className="text-sm text-indigo-600 font-medium">{exp.company}</p>
          </div>
          <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">{exp.period}</span>
        </div>
        <ul className="space-y-1.5 mb-4">
          {exp.bulletKeys.map((key, i) => (
            <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex gap-2">
              <span className="text-indigo-300 mt-0.5 flex-shrink-0">&#9658;</span>
              {t(key)}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {exp.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const [ref, isVisible] = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="experience" className="py-20 px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <h2
          ref={ref}
          className={`font-heading text-3xl text-gray-900 dark:text-white mb-10 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          {t('experience.heading')}
        </h2>
        <div>
          {experiences.map((exp, i) => (
            <ExperienceCard key={i} exp={exp} isLast={i === experiences.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
