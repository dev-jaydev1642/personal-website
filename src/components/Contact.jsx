import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTranslation } from '../i18n/LanguageContext'
import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from '../constants/personal'
import Section from './Section'

export default function Contact() {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  const link = 'inline-flex items-center min-h-[44px] text-ink underline decoration-line decoration-2 underline-offset-8 hover:decoration-amber'

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // the address is on the page and can be selected
    }
  }

  return (
    <Section id="contact" label={t('contact.label')} heading={t('contact.heading')}>
      <p className="-mt-4 text-lg text-soft">{t('contact.description')}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a href={`mailto:${EMAIL}`} className="text-xl sm:text-3xl font-bold tracking-tight text-amber hover:underline underline-offset-8 [overflow-wrap:anywhere]">{EMAIL}</a>
        <Button variant="outline" size="lg" onClick={copy} aria-live="polite">
          {copied ? <Check /> : <Copy />}
          {copied ? t('contact.copied') : t('contact.copy')}
        </Button>
      </div>
      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
        <a href={CV_URL} download className={link}>{t('hero.cv')}</a>
      </div>
    </Section>
  )
}
