import { Card } from '@/components/ui/card'
import { useTranslation } from '../i18n/LanguageContext'
import { accents } from '../constants/accents'
import { skillGroups } from '../constants/skills'
import Section from './Section'

export default function Skills() {
  const { t } = useTranslation()

  return (
    <Section id="skills" label={t('skills.label')} heading={t('skills.heading')}>
      <Card className="rounded-2xl px-6 sm:px-8 shadow-none divide-y">
        {skillGroups.map(({ key, accent, skills }) => (
          <div key={key} className="grid sm:grid-cols-[230px_1fr] gap-x-8 gap-y-1 py-5">
            <h3 className={`font-mono text-sm sm:pt-1 ${accents[accent].text}`}>{t(`skills.${key}`)}</h3>
            <p className="text-ink sm:text-lg leading-relaxed">{skills.join(', ')}</p>
          </div>
        ))}
      </Card>
    </Section>
  )
}
