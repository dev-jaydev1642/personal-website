import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { useTranslation } from '../i18n/LanguageContext'
import { accents } from '../constants/accents'
import { stats, work } from '../constants/work'
import Section from './Section'

export default function Work() {
  const { t } = useTranslation()

  return (
    <Section id="work" label={t('work.label')} heading={t('work.heading')}>
      <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
        {work.map(({ key, accent, company }) => (
          <Card key={key} className={`border-l-[6px] ${accents[accent].border} rounded-2xl p-6 sm:p-7 shadow-none`}>
            <div className="flex items-center justify-between gap-3">
              <p className={`font-mono text-sm uppercase tracking-[0.14em] ${accents[accent].text}`}>{t(`work.${key}.label`)}</p>
              <Badge className={`py-1 font-mono font-bold shadow-none text-on ${accents[accent].bg} ${accents[accent].hover}`}>{company}</Badge>
            </div>
            <h3 className="mt-4 text-xl sm:text-2xl font-bold tracking-tight text-ink">{t(`work.${key}.title`)}</h3>
            <p className="mt-3 text-soft leading-relaxed">{t(`work.${key}.note`)}</p>
          </Card>
        ))}
      </div>
      <dl className="mt-4 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map(({ key, value, accent }) => (
          <Card key={key} className="rounded-2xl p-5 sm:p-6 shadow-none flex flex-col-reverse justify-end">
            <dt className="mt-1 font-mono text-[13px] sm:text-sm text-soft">{t(`stats.${key}`)}</dt>
            <dd className={`text-3xl sm:text-4xl font-bold ${accents[accent].text}`}>{value}</dd>
          </Card>
        ))}
      </dl>
    </Section>
  )
}
