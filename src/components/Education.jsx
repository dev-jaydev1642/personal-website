import { Card } from '@/components/ui/card'
import { useTranslation } from '../i18n/LanguageContext'
import Section from './Section'

export default function Education() {
  const { t } = useTranslation()
  const items = [
    { title: 'degree', by: 'school', note: 'years' },
    { title: 'cert', by: 'issuer', note: 'certNote' },
  ]

  return (
    <Section id="education" label={t('education.label')} heading={t('education.heading')}>
      <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
        {items.map(({ title, by, note }) => (
          <Card key={title} className="rounded-2xl p-6 sm:p-7 shadow-none">
            <h3 className="text-xl font-bold tracking-tight text-ink">{t(`education.${title}`)}</h3>
            <p className="mt-2 text-soft">{t(`education.${by}`)}</p>
            <p className="mt-3 font-mono text-sm text-soft">{t(`education.${note}`)}</p>
          </Card>
        ))}
      </div>
    </Section>
  )
}
