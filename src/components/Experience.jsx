import { useTranslation } from '../i18n/LanguageContext'
import { accents } from '../constants/accents'
import { experiences } from '../constants/experiences'
import Section from './Section'

export default function Experience() {
  const { t } = useTranslation()

  return (
    <Section id="experience" label={t('experience.label')} heading={t('experience.heading')}>
      <ol>
        {experiences.map(({ key, company, companyUrl, accent, tags }) => (
          <li key={key} className="grid md:grid-cols-[210px_1fr] gap-x-10 gap-y-2 py-8 border-t border-line">
            <p className="font-mono text-sm text-soft md:pt-1.5">{t(`experience.${key}.period`)}</p>
            <div className="min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-ink">
                {t(`experience.${key}.role`)},{' '}
                <a href={companyUrl} target="_blank" rel="noopener noreferrer" className={`${accents[accent].text} hover:underline underline-offset-4`}>{company}</a>
              </h3>
              <p className="mt-2 text-soft">{t(`experience.${key}.about`)}</p>
              <ul className="mt-4 space-y-2 max-w-3xl">
                {t(`experience.${key}.points`).map((p) => (
                  <li key={p} className="flex gap-3 text-ink leading-relaxed">
                    <span className={`mt-[0.65em] w-1.5 h-1.5 rounded-full flex-none ${accents[accent].bg}`} />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-mono text-sm text-soft">{tags.join(', ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
