import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslation } from '../i18n/LanguageContext'
import { CV_URL, NAME } from '../constants/personal'
import TrafficDemo from './TrafficDemo'

export default function Hero() {
  const { t } = useTranslation()

  return (
    <section id="top" className="px-5 sm:px-8 pt-10 pb-10 sm:pt-12">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-center">
        <div className="min-w-0">
          <p className="font-mono text-sm uppercase tracking-[0.16em] text-soft">— {t('hero.label')}</p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.08] sm:text-6xl font-bold tracking-[-0.015em] text-ink">
            {NAME} <span className="block text-amber">{t('hero.headline')}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-soft max-w-xl">{t('hero.tagline')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="hover:bg-amber hover:text-on">
              <a href="#contact">{t('hero.contact')}</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={CV_URL} download><Download />{t('hero.cv')}</a>
            </Button>
          </div>
        </div>
        <TrafficDemo />
      </div>
    </section>
  )
}
