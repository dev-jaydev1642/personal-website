import useScrollReveal from '../hooks/useScrollReveal'
import { useTranslation } from '../i18n/LanguageContext'
import { skillGroups } from '../constants/skills'

function SkillGroup({ group }) {
  const [ref, isVisible] = useScrollReveal()
  const { t } = useTranslation()

  return (
    <div
      ref={ref}
      className={`transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">
        {t(group.labelKey)}
      </p>
      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-full px-3 py-1 text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, isVisible] = useScrollReveal()
  const { t } = useTranslation()

  return (
    <section id="skills" className="py-20 px-6 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto">
        <h2
          ref={ref}
          className={`font-heading text-3xl text-gray-900 dark:text-white mb-10 transition-opacity duration-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        >
          {t('skills.heading')}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <SkillGroup key={group.labelKey} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}
